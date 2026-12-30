import { useCallback, useEffect, useRef, useState } from 'react';
import { ConfigBar } from './components/ConfigBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LiveMetrics } from './components/LiveMetrics';
import { ResultsView } from './components/ResultsView';
import { TypingArea } from './components/TypingArea';
import { useTypingEngine } from './hooks/useTypingEngine';
import type { TestConfig, TestStatus } from './types';
import { getConfigOption, trackEvent } from './utils/analytics';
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
    trackEvent('test_restarted', {
      mode: snapshot.config.mode,
      option: getConfigOption(snapshot.config),
      from_results: snapshot.status === 'finished',
    });
    reset();
    focusInput();
  }, [snapshot.config, snapshot.status, reset, focusInput]);

  const handleRepeat = useCallback(() => {
    trackEvent('test_repeated', {
      mode: snapshot.config.mode,
      option: getConfigOption(snapshot.config),
    });
    repeat();
    focusInput();
  }, [snapshot.config, repeat, focusInput]);

  const handleUpdateConfig = useCallback(
    (partial: Partial<TestConfig>) => {
      const nextConfig = { ...snapshot.config, ...partial };
      trackEvent('config_changed', {
        mode: nextConfig.mode,
        option: getConfigOption(nextConfig),
      });
      updateConfig(partial);
      focusInput();
    },
    [snapshot.config, updateConfig, focusInput],
  );

  // Focus hidden input on initial mount
  useEffect(() => {
    focusInput();
  }, [focusInput]);

  // Track test lifecycle events and launch confetti on new personal best
  useEffect(() => {
    const prev = prevStatusRef.current;

    if (prev === 'idle' && snapshot.status === 'running') {
      trackEvent('test_started', {
        mode: snapshot.config.mode,
        option: getConfigOption(snapshot.config),
      });
    }

    if (prev !== 'finished' && snapshot.status === 'finished') {
      trackEvent('test_completed', {
        mode: snapshot.config.mode,
        option: getConfigOption(snapshot.config),
        wpm: snapshot.stats.wpm,
        raw_wpm: snapshot.stats.rawWpm,
        accuracy: snapshot.stats.accuracy,
        is_new_best: snapshot.stats.isNewBest,
      });
      if (snapshot.stats.isNewBest) {
        launchConfetti();
      }
    }

    prevStatusRef.current = snapshot.status;
  }, [snapshot.status, snapshot.config, snapshot.stats]);

  // Global keyboard shortcuts (desktop focus recovery, Esc restart, Enter next test)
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

      // If the hidden input is already focused, let its own onChange / onKeyDown handle typing
      if (document.activeElement === inputRef.current) return;

      if (e.key === ' ' || e.key === 'Backspace' || e.key.length === 1) {
        focusInput();
        if (e.key === ' ') e.preventDefault();
        handleKey(e.key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [snapshot.status, focusInput, handleRestart, handleKey]);

  return (
    <div className="mx-auto flex min-h-dvh max-w-4xl flex-col px-4 py-5 sm:px-8 sm:py-8">
      <Header bestWpm={snapshot.stats.bestWpm} />
      <ConfigBar config={snapshot.config} onUpdateConfig={handleUpdateConfig} />

      <main className="my-auto py-6 sm:py-10">
        {snapshot.status === 'finished' ? (
          <ResultsView snapshot={snapshot} onRestart={handleRestart} onRepeat={handleRepeat} />
        ) : (
          <div className="space-y-5 sm:space-y-6">
            <LiveMetrics snapshot={snapshot} />
            <TypingArea
              snapshot={snapshot}
              isFocused={isFocused}
              inputRef={inputRef}
              onFocusChange={setIsFocused}
              onAreaClick={focusInput}
              onKey={handleKey}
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
