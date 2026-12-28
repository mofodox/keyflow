export interface AppElements {
  bestWpm: HTMLSpanElement;
  categoryControls: HTMLDivElement;
  modeControls: HTMLDivElement;
  valueControls: HTMLDivElement;
  typingView: HTMLDivElement;
  resultsView: HTMLDivElement;
  primaryCounter: HTMLDivElement;
  primaryCounterLabel: HTMLDivElement;
  liveWpm: HTMLDivElement;
  liveAcc: HTMLDivElement;
  typingArea: HTMLDivElement;
  hiddenInput: HTMLInputElement;
  wordsContainer: HTMLDivElement;
  blurOverlay: HTMLDivElement;
  restartBtn: HTMLButtonElement;
}

export function mountShell(root: HTMLElement): AppElements {
  root.innerHTML = `
    <div class="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-8">
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-400 ring-1 ring-amber-400/30">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-semibold tracking-tight text-slate-100">KeyFlow</h1>
            <p class="text-xs text-slate-400">Typing Speed Test</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <div class="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs">
            <span class="text-slate-400">Best</span>
            <span id="best-wpm" class="font-mono font-semibold text-amber-400">0</span>
            <span class="text-slate-500">WPM</span>
          </div>
        </div>
      </header>

      <section aria-label="Test configuration" class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2 text-xs">
        <div class="relative flex flex-wrap items-center gap-1" id="category-controls"></div>
        <div class="hidden h-4 w-px bg-slate-800 sm:block"></div>
        <div class="relative flex flex-wrap items-center gap-1" id="mode-controls"></div>
        <div class="hidden h-4 w-px bg-slate-800 sm:block"></div>
        <div class="relative flex flex-wrap items-center gap-1" id="value-controls"></div>
      </section>

      <main class="my-auto py-10">
        <div id="typing-view" class="space-y-6">
          <div class="flex items-end justify-between">
            <div>
              <div id="primary-counter" class="font-mono text-3xl font-semibold text-amber-400">30</div>
              <div id="primary-counter-label" class="text-xs uppercase tracking-wider text-slate-500">seconds</div>
            </div>
            <div class="flex items-center gap-6 text-right">
              <div>
                <div id="live-wpm" class="font-mono text-2xl font-semibold text-slate-200">0</div>
                <div class="text-xs uppercase tracking-wider text-slate-500">wpm</div>
              </div>
              <div>
                <div id="live-acc" class="font-mono text-2xl font-semibold text-slate-200">0%</div>
                <div class="text-xs uppercase tracking-wider text-slate-500">accuracy</div>
              </div>
            </div>
          </div>

          <div
            id="typing-area"
            class="relative cursor-text rounded-2xl border border-slate-800/90 bg-slate-900/40 p-6 transition focus-within:border-amber-400/40 sm:p-8"
          >
            <input
              id="hidden-input"
              type="text"
              autocomplete="off"
              autocapitalize="off"
              autocorrect="off"
              spellcheck="false"
              aria-label="Typing input"
              class="sr-only"
            />

            <div class="word-viewport relative h-[8.5rem] overflow-hidden">
              <div
                id="words-container"
                class="flex flex-wrap gap-x-3 gap-y-2 font-mono text-xl leading-relaxed transition-transform duration-150 sm:text-2xl"
              ></div>
            </div>

            <div
              id="blur-overlay"
              class="pointer-events-none absolute inset-0 hidden items-center justify-center rounded-2xl bg-slate-950/70 backdrop-blur-xs"
            >
              <span class="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 shadow-lg">
                Click here or press any key to focus
              </span>
            </div>
          </div>

          <div class="flex items-center justify-center gap-4 pt-2">
            <button
              id="restart-btn"
              type="button"
              class="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-800 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              Restart
            </button>
          </div>
        </div>

        <div id="results-view" class="hidden space-y-6"></div>
      </main>

      <footer class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
        <div class="flex items-center gap-3">
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Esc</kbd> restart</span>
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Backspace</kbd> correct</span>
        </div>
        <span>Built by <a href="https://linkedin.com/in/kaigrammer" target="_blank">mofodox</a> with ❤️</span>
      </footer>
    </div>
  `;

  return {
    bestWpm: root.querySelector<HTMLSpanElement>('#best-wpm')!,
    categoryControls: root.querySelector<HTMLDivElement>('#category-controls')!,
    modeControls: root.querySelector<HTMLDivElement>('#mode-controls')!,
    valueControls: root.querySelector<HTMLDivElement>('#value-controls')!,
    typingView: root.querySelector<HTMLDivElement>('#typing-view')!,
    resultsView: root.querySelector<HTMLDivElement>('#results-view')!,
    primaryCounter: root.querySelector<HTMLDivElement>('#primary-counter')!,
    primaryCounterLabel: root.querySelector<HTMLDivElement>('#primary-counter-label')!,
    liveWpm: root.querySelector<HTMLDivElement>('#live-wpm')!,
    liveAcc: root.querySelector<HTMLDivElement>('#live-acc')!,
    typingArea: root.querySelector<HTMLDivElement>('#typing-area')!,
    hiddenInput: root.querySelector<HTMLInputElement>('#hidden-input')!,
    wordsContainer: root.querySelector<HTMLDivElement>('#words-container')!,
    blurOverlay: root.querySelector<HTMLDivElement>('#blur-overlay')!,
    restartBtn: root.querySelector<HTMLButtonElement>('#restart-btn')!,
  };
}
