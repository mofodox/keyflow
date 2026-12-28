import type { TestConfig, TestMode, WordCategory } from '../types';
import { pillClass } from './html';

const TIME_OPTIONS = [15, 30, 60, 120] as const;
const WORD_OPTIONS = [10, 25, 50, 100] as const;

const CATEGORY_OPTIONS: { id: WordCategory; label: string }[] = [
  { id: 'english', label: 'English' },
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

export function renderControls(containers: ControlContainers, config: TestConfig): void {
  containers.categoryControls.innerHTML = CATEGORY_OPTIONS.map(
    (cat) =>
      `<button type="button" data-category="${cat.id}" class="${pillClass(config.category === cat.id)}">${cat.label}</button>`,
  ).join('');

  containers.modeControls.innerHTML = MODE_OPTIONS.map(
    (mode) =>
      `<button type="button" data-mode="${mode.id}" class="${pillClass(config.mode === mode.id)}">${mode.label}</button>`,
  ).join('');

  if (config.mode === 'time') {
    containers.valueControls.innerHTML = TIME_OPTIONS.map(
      (sec) =>
        `<button type="button" data-duration="${sec}" class="${pillClass(config.duration === sec)}">${sec}s</button>`,
    ).join('');
  } else {
    containers.valueControls.innerHTML = WORD_OPTIONS.map(
      (count) =>
        `<button type="button" data-word-count="${count}" class="${pillClass(config.wordCount === count)}">${count}</button>`,
    ).join('');
  }
}
