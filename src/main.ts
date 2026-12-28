import './style.css';
import { TypingEngine, type EngineSnapshot, type TestMode, type WpmSample } from './engine';
import type { WordCategory } from './words';

const TIME_OPTIONS = [15, 30, 60, 120] as const;
const WORD_OPTIONS = [10, 25, 50, 100] as const;
const CATEGORY_OPTIONS: { id: WordCategory; label: string }[] = [
  { id: 'english', label: 'English' },
  { id: 'code', label: 'Code' },
  { id: 'quotes', label: 'Quotes' },
];

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('Missing #app root element');
}

const engine = new TypingEngine({
  mode: 'time',
  duration: 30,
  wordCount: 25,
  category: 'english',
});

let isFocused = true;
let lastStatus: EngineSnapshot['status'] = 'idle';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderSparkline(samples: WpmSample[]): string {
  if (samples.length < 2) {
    return `
      <div class="flex h-36 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/40 text-sm text-slate-500">
        Type for at least 2 seconds to view your speed curve
      </div>
    `;
  }

  const width = 640;
  const height = 144;
  const padX = 20;
  const padY = 18;
  const maxWpm = Math.max(20, ...samples.map((s) => Math.max(s.wpm, s.rawWpm)));

  const toX = (idx: number) =>
    padX + (idx / Math.max(1, samples.length - 1)) * (width - padX * 2);
  const toY = (val: number) =>
    height - padY - (val / maxWpm) * (height - padY * 2);

  const wpmPoints = samples.map((s, i) => `${toX(i).toFixed(1)},${toY(s.wpm).toFixed(1)}`).join(' ');
  const rawPoints = samples.map((s, i) => `${toX(i).toFixed(1)},${toY(s.rawWpm).toFixed(1)}`).join(' ');

  const areaPath = [
    `M ${toX(0).toFixed(1)} ${(height - padY).toFixed(1)}`,
    ...samples.map((s, i) => `L ${toX(i).toFixed(1)} ${toY(s.wpm).toFixed(1)}`),
    `L ${toX(samples.length - 1).toFixed(1)} ${(height - padY).toFixed(1)}`,
    'Z',
  ].join(' ');

  return `
    <div class="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
      <div class="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>WPM over time</span>
        <div class="flex items-center gap-4">
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-amber-400"></span> Net WPM
          </span>
          <span class="flex items-center gap-1.5">
            <span class="h-2 w-2 rounded-full bg-slate-500"></span> Raw WPM
          </span>
        </div>
      </div>
      <svg viewBox="0 0 ${width} ${height}" class="h-36 w-full overflow-visible" role="img" aria-label="WPM over time chart">
        <defs>
          <linearGradient id="wpmFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#fbbf24" stop-opacity="0.0" />
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="#1e293b" stroke-width="1" />
        <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="#1e293b" stroke-dasharray="4 4" stroke-width="1" />
        <path d="${areaPath}" fill="url(#wpmFill)" />
        <polyline fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" points="${rawPoints}" />
        <polyline fill="none" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${wpmPoints}" />
      </svg>
    </div>
  `;
}

function renderWordsHtml(snapshot: EngineSnapshot): string {
  const { words, typedWords, currentWordIndex } = snapshot;

  return words
    .map((word, wordIdx) => {
      const typed = typedWords[wordIdx] ?? '';
      const isCurrent = wordIdx === currentWordIndex;
      const isPast = wordIdx < currentWordIndex;
      const hasError = isPast && typed !== word;

      const chars: string[] = [];

      for (let i = 0; i < word.length; i++) {
        const expected = word[i];
        let cls = 'text-slate-500';
        if (i < typed.length) {
          cls = typed[i] === expected ? 'text-slate-100' : 'text-rose-400';
        }
        const isCaretHere = isCurrent && i === typed.length;
        chars.push(
          `<span class="relative ${cls}">${
            isCaretHere
              ? '<span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span>'
              : ''
          }${escapeHtml(expected)}</span>`,
        );
      }

      if (typed.length > word.length) {
        const extra = typed.slice(word.length);
        for (let i = 0; i < extra.length; i++) {
          chars.push(
            `<span class="text-rose-500/80 underline decoration-rose-500/60">${escapeHtml(extra[i])}</span>`,
          );
        }
      }

      if (isCurrent && typed.length >= word.length) {
        chars.push(
          '<span class="relative inline-block w-0"><span class="caret-blink pointer-events-none absolute -left-[1px] top-0.5 bottom-0.5 w-[2px] rounded-full bg-amber-400"></span></span>',
        );
      }

      const wordClasses = [
        'inline-flex whitespace-pre rounded px-0.5 transition-colors',
        hasError ? 'underline decoration-rose-500/70 decoration-wavy underline-offset-4' : '',
      ].join(' ');

      return `<span class="${wordClasses}" data-word-index="${wordIdx}">${chars.join('')}</span>`;
    })
    .join(' ');
}

function buildShell(): void {
  app!.innerHTML = `
    <div class="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-8 sm:px-8">
      <!-- Header -->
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

      <!-- Config Toolbar -->
      <section aria-label="Test configuration" class="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2 text-xs">
        <div class="flex flex-wrap items-center gap-1" id="category-controls"></div>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="mode-controls"></div>
        <div class="h-4 w-px bg-slate-800 hidden sm:block"></div>
        <div class="flex flex-wrap items-center gap-1" id="value-controls"></div>
      </section>

      <!-- Main Stage -->
      <main class="my-auto py-10">
        <!-- Active Typing View -->
        <div id="typing-view" class="space-y-6">
          <!-- Live Metrics -->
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
                <div id="live-acc" class="font-mono text-2xl font-semibold text-slate-200">100%</div>
                <div class="text-xs uppercase tracking-wider text-slate-500">accuracy</div>
              </div>
            </div>
          </div>

          <!-- Typing Box -->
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

          <!-- Actions -->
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

        <!-- Results View -->
        <div id="results-view" class="hidden space-y-6"></div>
      </main>

      <!-- Footer -->
      <footer class="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-xs text-slate-500">
        <div class="flex items-center gap-3">
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Esc</kbd> restart</span>
          <span><kbd class="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-slate-300">Backspace</kbd> correct</span>
        </div>
        <span>Built with Vite, TypeScript &amp; Tailwind CSS</span>
      </footer>
    </div>
  `;
}

buildShell();

const bestWpmEl = document.querySelector<HTMLSpanElement>('#best-wpm')!;
const categoryControlsEl = document.querySelector<HTMLDivElement>('#category-controls')!;
const modeControlsEl = document.querySelector<HTMLDivElement>('#mode-controls')!;
const valueControlsEl = document.querySelector<HTMLDivElement>('#value-controls')!;
const typingViewEl = document.querySelector<HTMLDivElement>('#typing-view')!;
const resultsViewEl = document.querySelector<HTMLDivElement>('#results-view')!;
const primaryCounterEl = document.querySelector<HTMLDivElement>('#primary-counter')!;
const primaryCounterLabelEl = document.querySelector<HTMLDivElement>('#primary-counter-label')!;
const liveWpmEl = document.querySelector<HTMLDivElement>('#live-wpm')!;
const liveAccEl = document.querySelector<HTMLDivElement>('#live-acc')!;
const typingAreaEl = document.querySelector<HTMLDivElement>('#typing-area')!;
const hiddenInputEl = document.querySelector<HTMLInputElement>('#hidden-input')!;
const wordsContainerEl = document.querySelector<HTMLDivElement>('#words-container')!;
const blurOverlayEl = document.querySelector<HTMLDivElement>('#blur-overlay')!;
const restartBtnEl = document.querySelector<HTMLButtonElement>('#restart-btn')!;

function focusInput(): void {
  hiddenInputEl.focus({ preventScroll: true });
}

function pillClass(active: boolean): string {
  return active
    ? 'rounded-lg bg-amber-400/15 px-3 py-1.5 font-medium text-amber-300 ring-1 ring-amber-400/30 transition'
    : 'rounded-lg px-3 py-1.5 font-medium text-slate-400 transition hover:bg-slate-800/70 hover:text-slate-200';
}

function renderControls(snapshot: EngineSnapshot): void {
  const { config } = snapshot;

  categoryControlsEl.innerHTML = CATEGORY_OPTIONS.map(
    (cat) =>
      `<button type="button" data-category="${cat.id}" class="${pillClass(config.category === cat.id)}">${cat.label}</button>`,
  ).join('');

  const modes: { id: TestMode; label: string }[] = [
    { id: 'time', label: 'Time' },
    { id: 'words', label: 'Words' },
  ];
  modeControlsEl.innerHTML = modes
    .map(
      (m) =>
        `<button type="button" data-mode="${m.id}" class="${pillClass(config.mode === m.id)}">${m.label}</button>`,
    )
    .join('');

  if (config.mode === 'time') {
    valueControlsEl.innerHTML = TIME_OPTIONS.map(
      (sec) =>
        `<button type="button" data-duration="${sec}" class="${pillClass(config.duration === sec)}">${sec}s</button>`,
    ).join('');
  } else {
    valueControlsEl.innerHTML = WORD_OPTIONS.map(
      (count) =>
        `<button type="button" data-word-count="${count}" class="${pillClass(config.wordCount === count)}">${count}</button>`,
    ).join('');
  }
}

function scrollActiveWordIntoView(currentWordIndex: number): void {
  const activeEl = wordsContainerEl.querySelector<HTMLElement>(`[data-word-index="${currentWordIndex}"]`);
  if (!activeEl) return;
  const lineHeight = activeEl.offsetHeight + 8; // gap-y-2 = 8px
  const offsetTop = activeEl.offsetTop;
  const scrollY = Math.max(0, offsetTop - lineHeight);
  wordsContainerEl.style.transform = `translateY(-${scrollY}px)`;
}

function renderResults(snapshot: EngineSnapshot): void {
  const { stats, config } = snapshot;

  resultsViewEl.innerHTML = `
    <div class="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6 sm:p-8 space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wider text-slate-400">
            Test Complete &middot; ${config.category} &middot; ${config.mode === 'time' ? `${config.duration}s` : `${config.wordCount} words`}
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

        <button
          id="next-test-btn"
          type="button"
          class="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          Next Test
        </button>
      </div>
    </div>
  `;

  const nextBtn = resultsViewEl.querySelector<HTMLButtonElement>('#next-test-btn');
  nextBtn?.addEventListener('click', () => {
    engine.reset();
    focusInput();
  });
}

function render(snapshot: EngineSnapshot): void {
  bestWpmEl.textContent = String(snapshot.stats.bestWpm);
  renderControls(snapshot);

  if (snapshot.status === 'finished') {
    typingViewEl.classList.add('hidden');
    resultsViewEl.classList.remove('hidden');
    if (lastStatus !== 'finished') {
      renderResults(snapshot);
    }
    lastStatus = snapshot.status;
    return;
  }

  typingViewEl.classList.remove('hidden');
  resultsViewEl.classList.add('hidden');

  if (snapshot.config.mode === 'time') {
    primaryCounterEl.textContent = String(
      snapshot.status === 'idle' ? snapshot.config.duration : snapshot.stats.remainingSeconds,
    );
    primaryCounterLabelEl.textContent = 'seconds';
  } else {
    primaryCounterEl.textContent = `${snapshot.stats.completedWords} / ${snapshot.config.wordCount}`;
    primaryCounterLabelEl.textContent = 'words';
  }

  liveWpmEl.textContent = String(snapshot.stats.wpm);
  liveAccEl.textContent = `${snapshot.stats.accuracy}%`;

  wordsContainerEl.innerHTML = renderWordsHtml(snapshot);
  scrollActiveWordIntoView(snapshot.currentWordIndex);

  blurOverlayEl.classList.toggle('hidden', isFocused);
  blurOverlayEl.classList.toggle('flex', !isFocused);

  lastStatus = snapshot.status;
}

// Event delegation for config buttons
categoryControlsEl.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-category]');
  if (!btn?.dataset.category) return;
  engine.updateConfig({ category: btn.dataset.category as WordCategory });
  focusInput();
});

modeControlsEl.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mode]');
  if (!btn?.dataset.mode) return;
  engine.updateConfig({ mode: btn.dataset.mode as TestMode });
  focusInput();
});

valueControlsEl.addEventListener('click', (e) => {
  const durationBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-duration]');
  if (durationBtn?.dataset.duration) {
    engine.updateConfig({ duration: Number(durationBtn.dataset.duration) });
    focusInput();
    return;
  }
  const wordBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-word-count]');
  if (wordBtn?.dataset.wordCount) {
    engine.updateConfig({ wordCount: Number(wordBtn.dataset.wordCount) });
    focusInput();
  }
});

typingAreaEl.addEventListener('click', () => {
  focusInput();
});

restartBtnEl.addEventListener('click', () => {
  engine.reset();
  focusInput();
});

hiddenInputEl.addEventListener('focus', () => {
  isFocused = true;
  blurOverlayEl.classList.add('hidden');
  blurOverlayEl.classList.remove('flex');
});

hiddenInputEl.addEventListener('blur', () => {
  isFocused = false;
  if (engine.getSnapshot().status !== 'finished') {
    blurOverlayEl.classList.remove('hidden');
    blurOverlayEl.classList.add('flex');
  }
});

// Capture typing via global keydown so the user can start typing immediately
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    engine.reset();
    focusInput();
    return;
  }

  const snapshot = engine.getSnapshot();
  if (snapshot.status === 'finished') {
    if (e.key === 'Enter') {
      e.preventDefault();
      engine.reset();
      focusInput();
    }
    return;
  }

  if (e.key === ' ' || e.key === 'Backspace' || e.key.length === 1) {
    if (!isFocused) {
      focusInput();
    }
    if (e.key === ' ') {
      e.preventDefault();
    }
    engine.handleKey(e.key);
  }
});

engine.subscribe(render);
focusInput();
