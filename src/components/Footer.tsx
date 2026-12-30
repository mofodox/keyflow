import { trackEvent } from '../utils/analytics';

const TALLY_FORM_ID = import.meta.env.VITE_TALLY_FORM_ID?.trim();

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

      <div className="flex items-center gap-4">
        {TALLY_FORM_ID && (
          <button
            type="button"
            data-tally-open={TALLY_FORM_ID}
            data-tally-layout="modal"
            data-tally-overlay="1"
            data-tally-width="640"
            data-tally-emoji-text="👋"
            data-tally-emoji-animation="wave"
            data-tally-auto-close="2000"
            onClick={() => trackEvent('feedback_opened')}
            className="text-slate-400 transition hover:text-amber-300"
          >
            Feedback
          </button>
        )}
        <span>Built by <a href="https://twitter.com/mofodox" className="text-slate-400 transition hover:text-amber-300" target='_blank'>mofodox</a> with ❤️</span>
      </div>
    </footer>
  );
}
