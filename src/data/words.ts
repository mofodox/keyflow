import type { QuoteLength, TestMode } from '../types';
import wordsCsv from './banks/words.csv?raw';

const words = wordsCsv
  .split(/\r?\n/)
  .map((line) => line.trim().replace(/^"|"$/g, ''))
  .filter((word) => word.length > 0);

const quoteCache: Partial<Record<QuoteLength, readonly string[]>> = {};
const quoteLoaders: Partial<Record<QuoteLength, Promise<readonly string[]>>> = {};

const QUOTE_IMPORTERS: Record<QuoteLength, () => Promise<{ default: string[] }>> = {
  short: () => import('./banks/quotes-short.json'),
  medium: () => import('./banks/quotes-medium.json'),
  long: () => import('./banks/quotes-long.json'),
};

export function isBankLoaded(mode: TestMode, quoteLength: QuoteLength): boolean {
  return mode !== 'quotes' || quoteCache[quoteLength] !== undefined;
}

export async function loadBank(mode: TestMode, quoteLength: QuoteLength): Promise<void> {
  if (mode !== 'quotes' || quoteCache[quoteLength] !== undefined) return;

  if (!quoteLoaders[quoteLength]) {
    quoteLoaders[quoteLength] = QUOTE_IMPORTERS[quoteLength]().then((mod) => {
      quoteCache[quoteLength] = mod.default;
      return mod.default;
    });
  }

  await quoteLoaders[quoteLength];
}

function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(count: number): string[] {
  if (words.length === 0) return [];

  const result: string[] = [];
  let prev = '';

  for (let i = 0; i < count; i++) {
    let next = randomItem(words);
    if (next === prev && words.length > 1) {
      next = randomItem(words);
    }
    result.push(next);
    prev = next;
  }

  return result;
}

export function generateQuoteWords(length: QuoteLength): string[] {
  const pool = quoteCache[length];
  if (!pool || pool.length === 0) return [];
  return randomItem(pool).split(/\s+/);
}
