import { generateQuoteWords, generateWords, isBankLoaded, loadBank } from '../data/words';
import type { EngineSnapshot, TestConfig, TestStatus, WpmSample } from '../types';
import { computeStats } from './stats';
import { loadBestWpm, saveBestWpm } from './storage';

export class TypingEngine {
  private config: TestConfig;
  private status: TestStatus = 'idle';
  private isLoading = false;
  private loadSeq = 0;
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
  private snapshot!: EngineSnapshot;

  constructor(initialConfig: Partial<TestConfig> = {}) {
    this.config = {
      mode: initialConfig.mode ?? 'time',
      duration: initialConfig.duration ?? 30,
      wordCount: initialConfig.wordCount ?? 25,
      quoteLength: initialConfig.quoteLength ?? 'medium',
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
    this.currentWordIndex = 0;
    this.startTimeMs = null;
    this.endTimeMs = null;
    this.totalKeystrokes = 0;
    this.correctKeystrokes = 0;
    this.samples = [];
    this.isNewBest = false;

    const seq = ++this.loadSeq;
    const { mode, quoteLength } = this.config;

    if (!isBankLoaded(mode, quoteLength)) {
      this.isLoading = true;
      this.words = [];
      this.typedWords = [];
      this.emit();

      void loadBank(mode, quoteLength).then(() => {
        if (seq !== this.loadSeq) return;
        this.isLoading = false;
        this.words = this.buildWordsForConfig();
        this.typedWords = this.words.map(() => '');
        this.emit();
      });
      return;
    }

    this.isLoading = false;
    this.words = this.buildWordsForConfig();
    this.typedWords = this.words.map(() => '');
    this.emit();
  }

  public repeat(): void {
    this.stopTimer();
    this.status = 'idle';
    this.isLoading = false;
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

  private buildWordsForConfig(): string[] {
    if (this.config.mode === 'quotes') {
      return generateQuoteWords(this.config.quoteLength);
    }
    const count = this.config.mode === 'words' ? this.config.wordCount : 120;
    return generateWords(count);
  }

  public handleKey(key: string): void {
    if (this.status === 'finished' || this.isLoading) return;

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

    if (key.length === 1) {
      this.handleCharacter(key);
    }
  }

  public getSnapshot(): EngineSnapshot {
    return this.snapshot;
  }

  private createSnapshot(): EngineSnapshot {
    return {
      status: this.status,
      isLoading: this.isLoading,
      config: { ...this.config },
      words: this.words,
      typedWords: this.typedWords,
      currentWordIndex: this.currentWordIndex,
      stats: this.getStats(this.getElapsedSeconds()),
    };
  }

  private handleCharacter(key: string): void {
    this.startIfIdle();
    const targetWord = this.words[this.currentWordIndex];
    const currentTyped = this.typedWords[this.currentWordIndex];

    if (currentTyped.length >= targetWord.length + 10) return;

    const charIndex = currentTyped.length;
    this.totalKeystrokes += 1;
    if (charIndex < targetWord.length && key === targetWord[charIndex]) {
      this.correctKeystrokes += 1;
    }

    this.typedWords[this.currentWordIndex] = currentTyped + key;

    if (
      this.config.mode !== 'time' &&
      this.currentWordIndex === this.words.length - 1 &&
      this.typedWords[this.currentWordIndex] === targetWord
    ) {
      this.finish();
      return;
    }

    this.emit();
  }

  private handleSpace(): void {
    if (this.status === 'idle') return;

    const currentTyped = this.typedWords[this.currentWordIndex];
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

    if (this.config.mode === 'time' && this.words.length - this.currentWordIndex < 40) {
      const more = generateWords(60);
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

      if (
        wholeSec > 0 &&
        (this.samples.length === 0 || this.samples[this.samples.length - 1].second < wholeSec)
      ) {
        const stats = this.getStats(elapsed);
        this.samples.push({ second: wholeSec, wpm: stats.wpm, rawWpm: stats.rawWpm });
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
    const finalStats = this.getStats(elapsed);

    const lastSampleSec = this.samples.length > 0 ? this.samples[this.samples.length - 1].second : 0;
    const finalSec = Math.max(1, Math.round(elapsed));
    if (finalSec > lastSampleSec) {
      this.samples.push({ second: finalSec, wpm: finalStats.wpm, rawWpm: finalStats.rawWpm });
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
    return this.config.mode === 'time' ? Math.min(raw, this.config.duration) : raw;
  }

  private getStats(elapsedSeconds: number) {
    return computeStats({
      config: this.config,
      words: this.words,
      typedWords: this.typedWords,
      currentWordIndex: this.currentWordIndex,
      elapsedSeconds,
      totalKeystrokes: this.totalKeystrokes,
      correctKeystrokes: this.correctKeystrokes,
      bestWpm: this.bestWpm,
      isNewBest: this.isNewBest,
      samples: this.samples,
    });
  }

  private emit(): void {
    this.snapshot = this.createSnapshot();
    for (const listener of this.listeners) {
      listener(this.snapshot);
    }
  }
}
