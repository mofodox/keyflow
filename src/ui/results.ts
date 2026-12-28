import type { EngineSnapshot } from '../types';
import { renderSparkline } from './sparkline';

export function renderResults(
  container: HTMLElement,
  snapshot: EngineSnapshot,
  onRestart: () => void,
  onRepeat: () => void,
): void {
  const { stats, config } = snapshot;
  const modeSummary =
    config.mode === 'time'
      ? `time &middot; ${config.duration}s`
      : config.mode === 'words'
        ? `words &middot; ${config.wordCount}`
        : `quotes &middot; ${config.quoteLength}`;

  container.innerHTML = `
    <div class="space-y-6 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 sm:p-8">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wider text-slate-400">
            Test Complete &middot; ${modeSummary}
          </p>
          <h2 class="mt-1 text-2xl font-semibold text-slate-100">Your Typing Summary</h2>
        </div>
        ${
          stats.isNewBest
            ? '<span class="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300 ring-1 ring-amber-400/30">New Personal Best!</span>'
            : ''
        }
      </div>

      <div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">WPM</div>
          <div class="mt-1 font-mono text-4xl font-bold text-amber-400">${stats.wpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Accuracy</div>
          <div class="mt-1 font-mono text-4xl font-bold text-emerald-400">${stats.accuracy}%</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Raw WPM</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${stats.rawWpm}</div>
        </div>
        <div class="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div class="text-xs uppercase tracking-wider text-slate-400">Time</div>
          <div class="mt-1 font-mono text-3xl font-semibold text-slate-200">${stats.elapsedSeconds.toFixed(1)}s</div>
        </div>
      </div>

      ${renderSparkline(stats.samples)}

      <div class="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
        <div class="flex flex-wrap items-center gap-4 font-mono">
          <span>Correct: <strong class="text-slate-200">${stats.correctChars}</strong></span>
          <span>Incorrect: <strong class="text-rose-400">${stats.incorrectChars}</strong></span>
          <span>Extra: <strong class="text-rose-400">${stats.extraChars}</strong></span>
          <span>Missed: <strong class="text-slate-300">${stats.missedChars}</strong></span>
        </div>

        <div class="flex items-center gap-3">
          <button
            id="repeat-test-btn"
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Repeat Test
          </button>
          <button
            id="next-test-btn"
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            Next Test
          </button>
        </div>
      </div>
    </div>
  `;

  container.querySelector<HTMLButtonElement>('#repeat-test-btn')?.addEventListener('click', onRepeat);
  container.querySelector<HTMLButtonElement>('#next-test-btn')?.addEventListener('click', onRestart);
}
