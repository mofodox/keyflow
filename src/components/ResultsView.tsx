import type { EngineSnapshot } from '../types';
import { Sparkline } from './Sparkline';

interface ResultsViewProps {
  snapshot: EngineSnapshot;
  onRestart: () => void;
  onRepeat: () => void;
}

export function ResultsView({ snapshot, onRestart, onRepeat }: ResultsViewProps) {
  const { stats, config } = snapshot;

  const modeSummary =
    config.mode === 'time'
      ? `time · ${config.duration}s`
      : config.mode === 'words'
        ? `words · ${config.wordCount}`
        : `quotes · ${config.quoteLength}`;

  return (
    <div className="space-y-6 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Test Complete &middot; {modeSummary}
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-100">Your Typing Summary</h2>
        </div>

        {stats.isNewBest && (
          <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">
            New Personal Best!
          </span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="text-xs uppercase tracking-wider text-slate-400">WPM</div>
          <div className="mt-1 font-mono text-4xl font-bold text-amber-400">{stats.wpm}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="text-xs uppercase tracking-wider text-slate-400">Accuracy</div>
          <div className="mt-1 font-mono text-4xl font-bold text-emerald-400">{stats.accuracy}%</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="text-xs uppercase tracking-wider text-slate-400">Raw WPM</div>
          <div className="mt-1 font-mono text-3xl font-semibold text-slate-200">{stats.rawWpm}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="text-xs uppercase tracking-wider text-slate-400">Time</div>
          <div className="mt-1 font-mono text-3xl font-semibold text-slate-200">
            {stats.elapsedSeconds.toFixed(1)}s
          </div>
        </div>
      </div>

      <Sparkline samples={stats.samples} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-4 font-mono">
          <span>
            Correct: <strong className="text-slate-200">{stats.correctChars}</strong>
          </span>
          <span>
            Incorrect: <strong className="text-rose-400">{stats.incorrectChars}</strong>
          </span>
          <span>
            Extra: <strong className="text-rose-400">{stats.extraChars}</strong>
          </span>
          <span>
            Missed: <strong className="text-slate-300">{stats.missedChars}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRepeat}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Repeat Test
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Next Test
          </button>
        </div>
      </div>
    </div>
  );
}
