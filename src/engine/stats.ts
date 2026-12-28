import type { TestConfig, TestStats, WpmSample } from '../types';

export interface StatsInput {
  config: TestConfig;
  words: string[];
  typedWords: string[];
  currentWordIndex: number;
  elapsedSeconds: number;
  totalKeystrokes: number;
  correctKeystrokes: number;
  bestWpm: number;
  isNewBest: boolean;
  samples: WpmSample[];
}

export function computeStats(input: StatsInput): TestStats {
  const {
    config,
    words,
    typedWords,
    currentWordIndex,
    elapsedSeconds,
    totalKeystrokes,
    correctKeystrokes,
    bestWpm,
    isNewBest,
    samples,
  } = input;

  let correctChars = 0;
  let incorrectChars = 0;
  let extraChars = 0;
  let missedChars = 0;

  for (let i = 0; i <= currentWordIndex && i < words.length; i++) {
    const target = words[i];
    const typed = typedWords[i];
    const isCompletedWord = i < currentWordIndex;

    if (isCompletedWord && typed === target) {
      correctChars += 1; // Count the space after an accurately completed word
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
  const rawWpm = minutes > 0.01 ? Math.round(totalKeystrokes / 5 / minutes) : 0;
  const accuracy =
    totalKeystrokes > 0 ? Math.round((correctKeystrokes / totalKeystrokes) * 100) : 100;

  const remainingSeconds =
    config.mode === 'time' ? Math.max(0, Math.ceil(config.duration - elapsedSeconds)) : 0;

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
    completedWords: currentWordIndex,
    totalWords: config.mode === 'words' ? config.wordCount : words.length,
    bestWpm,
    isNewBest,
    samples: [...samples],
  };
}
