import type { EngineSnapshot } from '../types';
import { escapeHtml } from './html';

const CARET_HTML =
  '<span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span>';

export function renderWordsHtml(snapshot: EngineSnapshot): string {
  const { words, typedWords, currentWordIndex } = snapshot;

  return words
    .map((word, wordIdx) => {
      const typed = typedWords[wordIdx] ?? '';
      const isCurrent = wordIdx === currentWordIndex;
      const isPast = wordIdx < currentWordIndex;
      const hasError = isPast && typed !== word;

      const chars: string[] = [];

      for (let i = 0; i < word.length; i++) {
        const expected = word[i];
        let cls = 'text-slate-500';
        if (i < typed.length) {
          cls = typed[i] === expected ? 'text-slate-100' : 'text-rose-400';
        }
        const isCaretHere = isCurrent && i === typed.length;
        chars.push(
          `<span class="relative ${cls}">${isCaretHere ? CARET_HTML : ''}${escapeHtml(expected)}</span>`,
        );
      }

      if (typed.length > word.length) {
        const extra = typed.slice(word.length);
        for (let i = 0; i < extra.length; i++) {
          chars.push(
            `<span class="text-rose-500/80 underline decoration-rose-500/60">${escapeHtml(extra[i])}</span>`,
          );
        }
      }

      if (isCurrent && typed.length >= word.length) {
        chars.push(`<span class="relative inline-block w-0">${CARET_HTML}</span>`);
      }

      const wordClasses = [
        'inline-flex whitespace-pre rounded px-0.5 transition-colors',
        hasError ? 'underline decoration-rose-500/70 decoration-wavy underline-offset-4' : '',
      ].join(' ');

      return `<span class="${wordClasses}" data-word-index="${wordIdx}">${chars.join('')}</span>`;
    })
    .join(' ');
}

export function scrollActiveWordIntoView(container: HTMLElement, currentWordIndex: number): void {
  const activeEl = container.querySelector<HTMLElement>(`[data-word-index="${currentWordIndex}"]`);
  if (!activeEl) return;
  const lineHeight = activeEl.offsetHeight + 8; // gap-y-2 = 8px
  const scrollY = Math.max(0, activeEl.offsetTop - lineHeight);
  container.style.transform = `translateY(-${scrollY}px)`;
}
