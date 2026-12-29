interface HeaderProps {
  bestWpm: number;
}

export function Header({ bestWpm }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
          </svg>
        </div>
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-slate-100">KeyFlow</h1>
          <p className="text-xs text-slate-400">Typing Speed Test</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs">
          <span className="text-slate-400">Best</span>
          <span className="font-mono font-semibold text-amber-400">{bestWpm}</span>
          <span className="text-slate-500">WPM</span>
        </div>
      </div>
    </header>
  );
}
