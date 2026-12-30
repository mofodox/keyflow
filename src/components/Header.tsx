interface HeaderProps {
  bestWpm: number;
}

export function Header({ bestWpm }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
      <div className="flex items-center gap-3">
        <img
          src="/keyflow-logo.png"
          alt="KeyFlow logo"
          className="h-10 w-10 rounded-xl object-cover ring-1 ring-amber-400/30"
        />
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold tracking-tight text-slate-100">KeyFlow</h1>
            <span className="rounded-md border border-slate-800 bg-slate-900/80 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400">
              v{__APP_VERSION__}
            </span>
          </div>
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
