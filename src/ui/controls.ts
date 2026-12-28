import type { TestConfig, TestMode, WordCategory } from '../types';

const TIME_OPTIONS = [15, 30, 60, 120] as const;
const WORD_OPTIONS = [10, 25, 50, 100] as const;

const CATEGORY_OPTIONS: { id: WordCategory; label: string }[] = [
  { id: 'word', label: 'Words' },
  { id: 'code', label: 'Code' },
  { id: 'quotes', label: 'Quotes' },
];

const MODE_OPTIONS: { id: TestMode; label: string }[] = [
  { id: 'time', label: 'Time' },
  { id: 'words', label: 'Words' },
];

export interface ControlContainers {
  categoryControls: HTMLElement;
  modeControls: HTMLElement;
  valueControls: HTMLElement;
}

const INDICATOR_HTML =
  '<span data-pill-indicator aria-hidden="true" class="pointer-events-none absolute top-0 left-0 rounded-lg bg-amber-400/15 ring-1 ring-amber-400/30 transition-[transform,width,height,opacity] duration-200 ease-out"></span>';

const BTN_BASE =
  'relative z-10 rounded-lg px-3 py-1.5 font-medium transition-colors duration-200';
const BTN_ACTIVE = 'text-amber-300';
const BTN_INACTIVE = 'text-slate-400 hover:text-slate-200';

let lastRenderedMode: TestMode | null = null;
let resizeBound = false;

function buildGroup(container: HTMLElement, buttonsHtml: string): void {
  container.innerHTML = `${INDICATOR_HTML}${buttonsHtml}`;
}

function syncGroupState(
  container: HTMLElement,
  activeSelector: string,
  instant = false,
): void {
  const buttons = container.querySelectorAll<HTMLButtonElement>('button');
  const activeBtn = container.querySelector<HTMLButtonElement>(activeSelector);
  const indicator = container.querySelector<HTMLSpanElement>('[data-pill-indicator]');

  for (const btn of buttons) {
    const isActive = btn === activeBtn;
    btn.className = `${BTN_BASE} ${isActive ? BTN_ACTIVE : BTN_INACTIVE}`;
    btn.setAttribute('aria-pressed', String(isActive));
  }

  if (!indicator || !activeBtn) return;

  if (instant) {
    indicator.style.transition = 'none';
  }

  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.height = `${activeBtn.offsetHeight}px`;
  indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, ${activeBtn.offsetTop}px, 0)`;
  indicator.style.opacity = '1';

  if (instant) {
    // Force layout flush so subsequent changes animate smoothly
    void indicator.offsetWidth;
    indicator.style.transition = '';
  }
}

export function renderControls(containers: ControlContainers, config: TestConfig): void {
  const isInitial = !containers.categoryControls.querySelector('[data-pill-indicator]');

  if (isInitial) {
    buildGroup(
      containers.categoryControls,
      CATEGORY_OPTIONS.map(
        (cat) => `<button type="button" data-category="${cat.id}">${cat.label}</button>`,
      ).join(''),
    );

    buildGroup(
      containers.modeControls,
      MODE_OPTIONS.map(
        (mode) => `<button type="button" data-mode="${mode.id}">${mode.label}</button>`,
      ).join(''),
    );
  }

  const modeChanged = lastRenderedMode !== config.mode;
  if (modeChanged) {
    const valueButtons =
      config.mode === 'time'
        ? TIME_OPTIONS.map(
            (sec) => `<button type="button" data-duration="${sec}">${sec}s</button>`,
          ).join('')
        : WORD_OPTIONS.map(
            (count) => `<button type="button" data-word-count="${count}">${count}</button>`,
          ).join('');

    buildGroup(containers.valueControls, valueButtons);
    lastRenderedMode = config.mode;
  }

  const valueSelector =
    config.mode === 'time'
      ? `[data-duration="${config.duration}"]`
      : `[data-word-count="${config.wordCount}"]`;

  syncGroupState(containers.categoryControls, `[data-category="${config.category}"]`, isInitial);
  syncGroupState(containers.modeControls, `[data-mode="${config.mode}"]`, isInitial);
  syncGroupState(containers.valueControls, valueSelector, isInitial || modeChanged);

  if (!resizeBound) {
    resizeBound = true;
    window.addEventListener('resize', () => {
      syncGroupState(containers.categoryControls, '[aria-pressed="true"]', true);
      syncGroupState(containers.modeControls, '[aria-pressed="true"]', true);
      syncGroupState(containers.valueControls, '[aria-pressed="true"]', true);
    });
  }
}
