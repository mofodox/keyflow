import { generateWords, type WordCategory } from './words';

export type TestMode = 'time' | 'words';
export type TestStatus = 'idle' | 'running' | 'finished';

export interface TestConfig {
  mode: TestMode;
  duration: number; // seconds, used when mode === 'time'
  wordCount: number; // words, used when mode === 'words'
  category: WordCategory;
}

export interface WpmSample {
  second: number;
  wpm: number;
  rawWpm: number;
}

export interface TestStats {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  missedChars: number;
  elapsedSeconds: number;
  remainingSeconds: number;
  completedWords: number;
  totalWords: number;
  bestWpm: number;
  isNewBest: boolean;
  samples: WpmSample[];
}

export interface EngineSnapshot {
  status: TestStatus;
  config: TestConfig;
  words: string[];
  typedWords: string[];
  currentWordIndex: number;
  stats: TestStats;
}

const BEST_WPM_STORAGE_KEY = 'keyflow:best-wpm';

function loadBestWpm(): number {
  try {
    const raw = localStorage.getItem(BEST_WPM_STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveBestWpm(wpm: number): void {
  try {
    localStorage.setItem(BEST_WPM_STORAGE_KEY, String(wpm));
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
}

export class TypingEngine {
  private config: TestConfig;
  private status: TestStatus = 'idle';
  private words: string[] = [];
  private typedWords: string[] = [];
  private currentWordIndex = 0;

  private startTimeMs: number | null = null;
  private endTimeMs: number | null = null;
  private timerId: number | null = null;

  private totalKeystrokes = 0;
  private correctKeystrokes = 0;
  private samples: WpmSample[] = [];
  private bestWpm = loadBestWpm();
  private isNewBest = false;

  private listeners = new Set<(snapshot: EngineSnapshot) => void>();

  constructor(initialConfig: Partial<TestConfig> = {}) {
    this.config = {
      mode: initialConfig.mode ?? 'time',
      duration: initialConfig.duration ?? 30,
      wordCount: initialConfig.wordCount ?? 25,
      category: initialConfig.category ?? 'english',
    };
    this.reset();
  }

  public subscribe(listener: (snapshot: EngineSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  public updateConfig(partial: Partial<TestConfig>): void {
    this.config = { ...this.config, ...partial };
    this.reset();
  }

  public reset(): void {
    this.stopTimer();
    this.status = 'idle';
    const initialCount = this.config.mode === 'words' ? this.config.wordCount : 120;
    this.words = generateWords(this.config.category, initialCount);
    this.typedWords = this.words.map(() => '');
    this.currentWordIndex = 0;
    this.startTimeMs = null;
    this.endTimeMs = null;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.samples = [];
    this.isNewBest = false;
    this.emit();
  }

  public handleKey(key: string): void {
    if (this.status === 'finished') return;

    if (key === 'Backspace') {
      this.handleBackspace();
      this.emit();
      return;
    }

    if (key === ' ') {
      this.handleSpace();
      this.emit();
      return;
    }

    // Printable single character
    if (key.length === 1) {
      this.startIfIdle();
      const targetWord = this.words[this.currentWordIndex];
      const currentTyped = this.typedWords[this.currentWordIndex];

      // Cap extra characters to keep layout tidy
      if (currentTyped.length >= targetWord.length + 10) {
        return;
      }

      const charIndex = currentTyped.length;
      this.totalKeystrokes += 1;
      if (charIndex < targetWord.length && key === targetWord[charIndex]) {
        this.correctKeystrokes += 1;
      }

      this.typedWords[this.currentWordIndex] = currentTyped + key;

      // In 'words' mode, auto-finish when the last word is typed completely and accurately
      if (
        this.config.mode === 'words' &&
        this.currentWordIndex === this.words.length - 1 &&
        this.typedWords[this.currentWordIndex] === targetWord
      ) {
        this.finish();
        return;
      }

      this.emit();
    }
  }

  private handleSpace(): void {
    if (this.status === 'idle') return;

    const currentTyped = this.typedWords[this.currentWordIndex];
    // Ignore space if nothing has been typed in the current word
    if (currentTyped.length === 0) return;

    this.totalKeystrokes += 1;
    if (currentTyped === this.words[this.currentWordIndex]) {
      this.correctKeystrokes += 1;
    }

    if (this.currentWordIndex >= this.words.length - 1) {
      this.finish();
      return;
    }

    this.currentWordIndex += 1;

    // Top up words in time mode so the user never runs out
    if (this.config.mode === 'time' && this.words.length - this.currentWordIndex < 40) {
      const more = generateWords(this.config.category, 60);
      this.words.push(...more);
      this.typedWords.push(...more.map(() => ''));
    }
  }

  private handleBackspace(): void {
    if (this.status === 'idle') return;

    const currentTyped = this.typedWords[this.currentWordIndex];
    if (currentTyped.length > 0) {
      this.typedWords[this.currentWordIndex] = currentTyped.slice(0, -1);
      return;
    }

    // Allow stepping back to the previous word if it was typed incorrectly
    if (this.currentWordIndex > 0) {
      const prevIndex = this.currentWordIndex - 1;
      if (this.typedWords[prevIndex] !== this.words[prevIndex]) {
        this.currentWordIndex = prevIndex;
      }
    }
  }

  private startIfIdle(): void {
    if (this.status !== 'idle') return;
    this.status = 'running';
    this.startTimeMs = performance.now();

    this.timerId = window.setInterval(() => {
      if (this.status !== 'running' || this.startTimeMs === null) return;

      const elapsed = (performance.now() - this.startTimeMs) / 1000;
      const wholeSec = Math.floor(elapsed);

      if (wholeSec > 0 && (this.samples.length === 0 || this.samples[this.samples.length - 1].second < wholeSec)) {
        const stats = this.computeStats(elapsed);
        this.samples.push({
          second: wholeSec,
          wpm: stats.wpm,
          rawWpm: stats.rawWpm,
        });
      }

      if (this.config.mode === 'time' && elapsed >= this.config.duration) {
        this.finish();
        return;
      }

      this.emit();
    }, 100);
  }

  private finish(): void {
    if (this.status === 'finished') return;
    this.stopTimer();
    this.status = 'finished';
    this.endTimeMs = performance.now();

    const elapsed = this.getElapsedSeconds();
    const finalStats = this.computeStats(elapsed);

    const lastSampleSec = this.samples.length > 0 ? this.samples[this.samples.length - 1].second : 0;
    const finalSec = Math.max(1, Math.round(elapsed));
    if (finalSec > lastSampleSec) {
      this.samples.push({
        second: finalSec,
        wpm: finalStats.wpm,
        rawWpm: finalStats.rawWpm,
      });
    }

    if (finalStats.wpm > this.bestWpm) {
      this.bestWpm = finalStats.wpm;
      this.isNewBest = true;
      saveBestWpm(this.bestWpm);
    }

    this.emit();
  }

  private stopTimer(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private getElapsedSeconds(): number {
    if (this.startTimeMs === null) return 0;
    const now = this.endTimeMs ?? performance.now();
    const raw = Math.max(0, (now - this.startTimeMs) / 1000);
    if (this.config.mode === 'time') {
      return Math.min(raw, this.config.duration);
    }
    return raw;
  }

  private computeStats(elapsedSeconds: number): TestStats {
    let correctChars = 0;
    let incorrectChars = 0;
    let extraChars = 0;
    let missedChars = 0;

    const lastIndex = this.status === 'finished' ? this.currentWordIndex : this.currentWordIndex;

    for (let i = 0; i <= lastIndex && i < this.words.length; i++) {
      const target = this.words[i];
      const typed = this.typedWords[i];
      const isCompletedWord = i < this.currentWordIndex;

      if (isCompletedWord) {
        // Count the space after a completed word as correct if the word matched
        if (typed === target) {
          correctChars += 1;
        }
      }

      const maxLen = Math.max(target.length, typed.length);
      for (let c = 0; c < maxLen; c++) {
        if (c < typed.length && c < target.length) {
          if (typed[c] === target[c]) {
            correctChars += 1;
          } else {
            incorrectChars += 1;
          }
        } else if (c >= target.length) {
          extraChars += 1;
        } else if (isCompletedWord) {
          missedChars += 1;
        }
      }
    }

    const minutes = elapsedSeconds / 60;
    const wpm = minutes > 0.01 ? Math.round(correctChars / 5 / minutes) : 0;
    const rawWpm = minutes > 0.01 ? Math.round(this.totalKeystrokes / 5 / minutes) : 0;
    const accuracy =
      this.totalKeystrokes > 0
        ? Math.round((this.correctKeystrokes / this.totalKeystrokes) * 100)
        : 100;

    const remainingSeconds =
      this.config.mode === 'time'
        ? Math.max(0, Math.ceil(this.config.duration - elapsedSeconds))
        : 0;

    return {
      wpm,
      rawWpm,
      accuracy,
      correctChars,
      incorrectChars,
      extraChars,
      missedChars,
      elapsedSeconds,
      remainingSeconds,
      completedWords: this.currentWordIndex,
      totalWords: this.config.mode === 'words' ? this.config.wordCount : this.words.length,
      bestWpm: this.bestWpm,
      isNewBest: this.isNewBest,
      samples: [...this.samples],
    };
  }

  public getSnapshot(): EngineSnapshot {
    return {
      status: this.status,
      config: { ...this.config },
      words: this.words,
      typedWords: this.typedWords,
      currentWordIndex: this.currentWordIndex,
      stats: this.computeStats(this.getElapsedSeconds()),
    };
  }

  private emit(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
