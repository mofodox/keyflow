import type { QuoteLength, TestMode } from '../types';
import words from './banks/word.json';

interface QuoteBuckets {
  short: string[];
  medium: string[];
  long: string[];
  all: string[];
}

let quoteBuckets: QuoteBuckets | null = null;
let quotesLoadPromise: Promise<QuoteBuckets> | null = null;

function parseQuotesCsv(raw: string): QuoteBuckets {
  const buckets: QuoteBuckets = { short: [], medium: [], long: [], all: [] };
  const lines = raw.split(/\r?\n/).slice(1); // Skip CSV header ("Quote")

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    buckets.all.push(trimmed);
    const wordCount = trimmed.split(/\s+/).length;
    if (wordCount <= 20) {
      buckets.short.push(trimmed);
    } else if (wordCount <= 45) {
      buckets.medium.push(trimmed);
    } else {
      buckets.long.push(trimmed);
    }
  }

  return buckets;
}

export function isBankLoaded(mode: TestMode): boolean {
  return mode !== 'quotes' || quoteBuckets !== null;
}

export async function loadBank(mode: TestMode): Promise<void> {
  if (mode !== 'quotes' || quoteBuckets !== null) return;

  if (!quotesLoadPromise) {
    quotesLoadPromise = import('./banks/quotes.csv?raw').then((mod) => {
      quoteBuckets = parseQuotesCsv(mod.default);
      return quoteBuckets;
    });
  }

  await quotesLoadPromise;
}

function randomItem<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateWords(count: number): string[] {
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
  if (!quoteBuckets || quoteBuckets.all.length === 0) return [];
  const pool = quoteBuckets[length].length > 0 ? quoteBuckets[length] : quoteBuckets.all;
  return randomItem(pool).split(/\s+/);
}
