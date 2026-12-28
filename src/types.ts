export type WordCategory = 'word' | 'code' | 'quotes';
export type TestMode = 'time' | 'words';
export type TestStatus = 'idle' | 'running' | 'finished';

export interface TestConfig {
  mode: TestMode;
  duration: number;
  wordCount: number;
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
  isLoading: boolean;
  config: TestConfig;
  words: string[];
  typedWords: string[];
  currentWordIndex: number;
  stats: TestStats;
}
