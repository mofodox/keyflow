import type { WordCategory } from '../types';
import words from './banks/word.json';
import codeWords from './banks/code.json';

type BankStrategy = 'words' | 'quotes';

interface WordBank {
  strategy: BankStrategy;
  items: readonly string[] | null;
}

const WORD_BANKS: Record<WordCategory, WordBank> = {
  word: { strategy: 'words', items: words },
  code: { strategy: 'words', items: codeWords },
  quotes: { strategy: 'quotes', items: null },
};

let quotesLoadPromise: Promise<readonly string[]> | null = null;

function parseQuotesCsv(raw: string): string[] {
  return raw
    .split(/\r?\n/)
    .slice(1) // Skip CSV header ("Quote")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

export function isBankLoaded(category: WordCategory): boolean {
  return WORD_BANKS[category].items !== null;
}

export async function loadBank(category: WordCategory): Promise<void> {
  if (WORD_BANKS[category].items !== null) return;

  if (category === 'quotes') {
    if (!quotesLoadPromise) {
      quotesLoadPromise = import('./banks/quotes.csv?raw').then((mod) => {
        const parsed = parseQuotesCsv(mod.default);
        WORD_BANKS.quotes.items = parsed;
        return parsed;
      });
    }
    await quotesLoadPromise;
  }
}

function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(category: WordCategory, count: number): string[] {
  const { strategy, items } = WORD_BANKS[category];
  if (!items || items.length === 0) return [];

  if (strategy === 'quotes') {
    const result: string[] = [];
    let lastQuote = '';
    while (result.length < count) {
      let quote = randomItem(items);
      if (quote === lastQuote && items.length > 1) {
        quote = randomItem(items);
      }
      lastQuote = quote;
      result.push(...quote.split(' '));
    }
    return result.slice(0, count);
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
