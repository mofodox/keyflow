import type { WordCategory } from '../types';
import englishWords from './banks/english.json';
import codeWords from './banks/code.json';
import quotes from './banks/quotes.json';

type BankStrategy = 'words' | 'quotes';

interface WordBank {
  strategy: BankStrategy;
  items: readonly string[];
}

const WORD_BANKS: Record<WordCategory, WordBank> = {
  english: { strategy: 'words', items: englishWords },
  code: { strategy: 'words', items: codeWords },
  quotes: { strategy: 'quotes', items: quotes },
};

function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(category: WordCategory, count: number): string[] {
  const { strategy, items } = WORD_BANKS[category];

  if (strategy === 'quotes') {
    const words: string[] = [];
    let lastQuote = '';
    while (words.length < count) {
      let quote = randomItem(items);
      if (quote === lastQuote && items.length > 1) {
        quote = randomItem(items);
      }
      lastQuote = quote;
      words.push(...quote.split(' '));
    }
    return words.slice(0, count);
  }

  const result: string[] = [];
  let prev = '';

  for (let i = 0; i < count; i++) {
    let next = randomItem(items);
    if (next === prev && items.length > 1) {
      next = randomItem(items);
    }
    result.push(next);
    prev = next;
  }

  return result;
}
