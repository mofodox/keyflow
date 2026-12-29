export function Footer() {
  return (
    <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
      <div className="flex items-center gap-3">
        <span>
          <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
            Esc
          </kbd>{' '}
          restart
        </span>
        <span>
          <kbd className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">
            Backspace
          </kbd>{' '}
          correct
        </span>
      </div>
      <span>Built by <a href="https://twitter.com/mofodox">mofodox</a> with ❤️</span>
    </footer>
  );
}
