import { useLayoutEffect, useRef, type ChangeEvent, type KeyboardEvent, type RefObject } from 'react';
import type { EngineSnapshot } from '../types';

interface TypingAreaProps {
  snapshot: EngineSnapshot;
  isFocused: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onFocusChange: (focused: boolean) => void;
  onAreaClick: () => void;
  onKey: (key: string) => void;
}

function Caret() {
  return (
    <span className="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400" />
  );
}

export function TypingArea({
  snapshot,
  isFocused,
  inputRef,
  onFocusChange,
  onAreaClick,
  onKey,
}: TypingAreaProps) {
  const wordsContainerRef = useRef<HTMLDivElement>(null);
  const { words, typedWords, currentWordIndex, isLoading, config } = snapshot;

  useLayoutEffect(() => {
    const container = wordsContainerRef.current;
    if (!container) return;

    if (isLoading) {
      container.style.transform = 'translateY(0)';
      return;
    }

    const activeEl = container.querySelector<HTMLElement>(`[data-word-index="${currentWordIndex}"]`);
    if (!activeEl) return;
    const lineHeight = activeEl.offsetHeight + 8; // gap-y-2 = 8px
    const scrollY = Math.max(0, activeEl.offsetTop - lineHeight);
    container.style.transform = `translateY(-${scrollY}px)`;
  }, [currentWordIndex, isLoading, words]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (!value) return;
    for (const ch of value) {
      onKey(ch);
    }
    e.target.value = '';
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'Backspace') {
      e.preventDefault();
      onKey('Backspace');
    } else if (e.key === ' ') {
      e.preventDefault();
      onKey(' ');
    }
  };

  return (
    <div
      onClick={onAreaClick}
      className="relative cursor-text rounded-2xl border border-slate-800/90 bg-slate-900/40 p-4 transition focus-within:border-amber-400/40 sm:p-8"
    >
      <input
        ref={inputRef}
        type="text"
        inputMode="text"
        enterKeyHint="done"
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        aria-label="Typing input"
        onChange={handleInputChange}
        onKeyDown={handleInputKeyDown}
        onFocus={() => onFocusChange(true)}
        onBlur={() => onFocusChange(false)}
        className="absolute inset-0 h-full w-full cursor-text opacity-0"
      />

      <div className="word-viewport pointer-events-none relative h-[8.5rem] overflow-hidden select-none">
        <div
          ref={wordsContainerRef}
          className="flex flex-wrap gap-x-2.5 gap-y-2 font-mono text-lg leading-relaxed transition-transform duration-150 sm:gap-x-3 sm:text-2xl"
        >
          {isLoading ? (
            <div className="flex h-[8.5rem] w-full items-center justify-center font-sans text-sm text-slate-400">
              {config.mode === 'quotes' ? 'Loading quotes…' : 'Loading words…'}
            </div>
          ) : (
            words.map((word, wordIdx) => {
              const typed = typedWords[wordIdx] ?? '';
              const isCurrent = wordIdx === currentWordIndex;
              const isPast = wordIdx < currentWordIndex;
              const hasError = isPast && typed !== word;
              const extra = typed.length > word.length ? typed.slice(word.length) : '';

              return (
                <span
                  key={wordIdx}
                  data-word-index={wordIdx}
                  className={`inline-flex whitespace-pre rounded px-0.5 transition-colors ${
                    hasError ? 'underline decoration-rose-500/70 decoration-wavy underline-offset-4' : ''
                  }`}
                >
                  {word.split('').map((expected, charIdx) => {
                    let cls = 'text-slate-500';
                    if (charIdx < typed.length) {
                      cls = typed[charIdx] === expected ? 'text-slate-100' : 'text-rose-400';
                    }
                    const isCaretHere = isCurrent && charIdx === typed.length;

                    return (
                      <span key={charIdx} className={`relative ${cls}`}>
                        {isCaretHere && <Caret />}
                        {expected}
                      </span>
                    );
                  })}

                  {extra &&
                    extra.split('').map((ch, extraIdx) => (
                      <span
                        key={`extra-${extraIdx}`}
                        className="text-rose-500/80 underline decoration-rose-500/60"
                      >
                        {ch}
                      </span>
                    ))}

                  {isCurrent && typed.length >= word.length && (
                    <span className="relative inline-block w-0">
                      <Caret />
                    </span>
                  )}
                </span>
              );
            })
          )}
        </div>
      </div>

      {!isFocused && !isLoading && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-950/70 backdrop-blur-xs">
          <span className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-center text-sm font-medium text-slate-200 shadow-lg">
            Tap or click here to start typing
          </span>
        </div>
      )}
    </div>
  );
}
