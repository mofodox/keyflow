import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { QuoteLength, TestConfig, TestMode } from '../types';

interface OptionItem<T extends string | number> {
  id: T;
  label: string;
}

const MODE_OPTIONS: OptionItem<TestMode>[] = [
  { id: 'time', label: 'Time' },
  { id: 'words', label: 'Words' },
  { id: 'quotes', label: 'Quotes' },
];

const TIME_OPTIONS: OptionItem<number>[] = [
  { id: 15, label: '15s' },
  { id: 30, label: '30s' },
  { id: 60, label: '60s' },
  { id: 120, label: '120s' },
];

const WORD_OPTIONS: OptionItem<number>[] = [
  { id: 10, label: '10' },
  { id: 25, label: '25' },
  { id: 50, label: '50' },
  { id: 100, label: '100' },
];

const QUOTE_OPTIONS: OptionItem<QuoteLength>[] = [
  { id: 'short', label: 'Short' },
  { id: 'medium', label: 'Medium' },
  { id: 'long', label: 'Long' },
];

interface PillGroupProps<T extends string | number> {
  options: OptionItem<T>[];
  value: T;
  onChange: (value: T) => void;
  resetKey?: string;
}

function PillGroup<T extends string | number>({
  options,
  value,
  onChange,
  resetKey,
}: PillGroupProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef(new Map<T, HTMLButtonElement>());
  const hasMeasuredRef = useRef(false);
  const lastResetKeyRef = useRef(resetKey);

  const [indicator, setIndicator] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
    instant: true,
  });

  const measure = useCallback(
    (instant: boolean) => {
      const btn = buttonRefs.current.get(value);
      if (!btn) return;
      setIndicator({
        left: btn.offsetLeft,
        top: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        ready: true,
        instant,
      });
    },
    [value],
  );

  useLayoutEffect(() => {
    const isReset = lastResetKeyRef.current !== resetKey;
    lastResetKeyRef.current = resetKey;
    const instant = !hasMeasuredRef.current || isReset;
    hasMeasuredRef.current = true;
    measure(instant);

    const handleResize = () => measure(true);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [measure, resetKey]);

  return (
    <div ref={containerRef} className="relative flex flex-wrap items-center gap-1">
      {indicator.ready && (
        <span
          aria-hidden="true"
          style={{
            width: `${indicator.width}px`,
            height: `${indicator.height}px`,
            transform: `translate3d(${indicator.left}px, ${indicator.top}px, 0)`,
            transition: indicator.instant ? 'none' : undefined,
          }}
          className="pointer-events-none absolute top-0 left-0 rounded-lg bg-amber-400/15 ring-1 ring-amber-400/30 transition-[transform,width,height] duration-200 ease-out"
        />
      )}

      {options.map((opt) => {
        const isActive = opt.id === value;
        return (
          <button
            key={String(opt.id)}
            ref={(el) => {
              if (el) buttonRefs.current.set(opt.id, el);
              else buttonRefs.current.delete(opt.id);
            }}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(opt.id)}
            className={`relative z-10 rounded-lg px-3 py-1.5 font-medium transition-colors duration-200 ${
              isActive ? 'text-amber-300' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

interface ConfigBarProps {
  config: TestConfig;
  onUpdateConfig: (partial: Partial<TestConfig>) => void;
}

export function ConfigBar({ config, onUpdateConfig }: ConfigBarProps) {
  return (
    <section
      aria-label="Test configuration"
      className="mt-5 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2 text-xs sm:mt-6 sm:justify-between sm:gap-3"
    >
      <PillGroup
        options={MODE_OPTIONS}
        value={config.mode}
        onChange={(mode) => onUpdateConfig({ mode })}
      />

      <div className="hidden h-4 w-px bg-slate-800 sm:block" />

      {config.mode === 'time' && (
        <PillGroup
          options={TIME_OPTIONS}
          value={config.duration}
          resetKey="time"
          onChange={(duration) => onUpdateConfig({ duration })}
        />
      )}

      {config.mode === 'words' && (
        <PillGroup
          options={WORD_OPTIONS}
          value={config.wordCount}
          resetKey="words"
          onChange={(wordCount) => onUpdateConfig({ wordCount })}
        />
      )}

      {config.mode === 'quotes' && (
        <PillGroup
          options={QUOTE_OPTIONS}
          value={config.quoteLength}
          resetKey="quotes"
          onChange={(quoteLength) => onUpdateConfig({ quoteLength })}
        />
      )}
    </section>
  );
}
