import { useCallback, useEffect, useRef, useState } from 'react';
import { ConfigBar } from './components/ConfigBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LiveMetrics } from './components/LiveMetrics';
import { ResultsView } from './components/ResultsView';
import { TypingArea } from './components/TypingArea';
import { useTypingEngine } from './hooks/useTypingEngine';
import type { TestConfig, TestStatus } from './types';
import { launchConfetti } from './utils/confetti';

export function App() {
  const { snapshot, updateConfig, reset, repeat, handleKey } = useTypingEngine();
  const [isFocused, setIsFocused] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const prevStatusRef = useRef<TestStatus>(snapshot.status);

  const focusInput = useCallback(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleRestart = useCallback(() => {
    reset();
    focusInput();
  }, [reset, focusInput]);

  const handleRepeat = useCallback(() => {
    repeat();
    focusInput();
  }, [repeat, focusInput]);

  const handleUpdateConfig = useCallback(
    (partial: Partial<TestConfig>) => {
      updateConfig(partial);
      focusInput();
    },
    [updateConfig, focusInput],
  );

  // Focus hidden input on initial mount
  useEffect(() => {
    focusInput();
  }, [focusInput]);

  // Launch confetti when transitioning into finished with a new personal best
  useEffect(() => {
    if (prevStatusRef.current !== 'finished' && snapshot.status === 'finished') {
      if (snapshot.stats.isNewBest) {
        launchConfetti();
      }
    }
    prevStatusRef.current = snapshot.status;
  }, [snapshot.status, snapshot.stats.isNewBest]);

  // Global keyboard handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        handleRestart();
        return;
      }

      if (snapshot.status === 'finished') {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleRestart();
        }
        return;
      }

      if (e.key === ' ' || e.key === 'Backspace' || e.key.length === 1) {
        if (!isFocused) focusInput();
        if (e.key === ' ') e.preventDefault();
        handleKey(e.key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [snapshot.status, isFocused, focusInput, handleRestart, handleKey]);

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-8">
      <Header bestWpm={snapshot.stats.bestWpm} />
      <ConfigBar config={snapshot.config} onUpdateConfig={handleUpdateConfig} />

      <main className="my-auto py-10">
        {snapshot.status === 'finished' ? (
          <ResultsView snapshot={snapshot} onRestart={handleRestart} onRepeat={handleRepeat} />
        ) : (
          <div className="space-y-6">
            <LiveMetrics snapshot={snapshot} />
            <TypingArea
              snapshot={snapshot}
              isFocused={isFocused}
              inputRef={inputRef}
              onFocusChange={setIsFocused}
              onAreaClick={focusInput}
            />
            <div className="flex items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Restart
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
