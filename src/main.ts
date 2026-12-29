import './style.css';
import { TypingEngine } from './engine/TypingEngine';
import type { EngineSnapshot, QuoteLength, TestMode } from './types';
import { launchConfetti } from './ui/confetti';
import { renderControls } from './ui/controls';
import { renderResults } from './ui/results';
import { mountShell } from './ui/shell';
import { renderWordsHtml, scrollActiveWordIntoView } from './ui/wordRenderer';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('Missing #app root element');
}

const els = mountShell(app);
const engine = new TypingEngine({
  mode: 'time',
  duration: 30,
  wordCount: 25,
  quoteLength: 'medium',
});

let isFocused = true;
let lastStatus: EngineSnapshot['status'] = 'idle';

function focusInput(): void {
  els.hiddenInput.focus({ preventScroll: true });
}

function restart(): void {
  engine.reset();
  focusInput();
}

function repeat(): void {
  engine.repeat();
  focusInput();
}

function setBlurOverlayVisible(visible: boolean): void {
  els.blurOverlay.classList.toggle('hidden', !visible);
  els.blurOverlay.classList.toggle('flex', visible);
}

function render(snapshot: EngineSnapshot): void {
  els.bestWpm.textContent = String(snapshot.stats.bestWpm);
  renderControls(els, snapshot.config);

  if (snapshot.status === 'finished') {
    els.typingView.classList.add('hidden');
    els.resultsView.classList.remove('hidden');
    if (lastStatus !== 'finished') {
      renderResults(els.resultsView, snapshot, restart, repeat);
      if (snapshot.stats.isNewBest) {
        launchConfetti();
      }
    }
    lastStatus = snapshot.status;
    return;
  }

  els.typingView.classList.remove('hidden');
  els.resultsView.classList.add('hidden');

  if (snapshot.config.mode === 'time') {
    els.primaryCounter.textContent = String(
      snapshot.status === 'idle' ? snapshot.config.duration : snapshot.stats.remainingSeconds,
    );
    els.primaryCounterLabel.textContent = 'seconds';
  } else {
    els.primaryCounter.textContent = `${snapshot.stats.completedWords} / ${snapshot.stats.totalWords}`;
    els.primaryCounterLabel.textContent = 'words';
  }

  els.liveWpm.textContent = String(snapshot.stats.wpm);
  els.liveAcc.textContent = `${snapshot.stats.accuracy}%`;

  if (snapshot.isLoading) {
    const label = snapshot.config.mode === 'quotes' ? 'Loading quotes…' : 'Loading words…';
    els.wordsContainer.style.transform = 'translateY(0)';
    els.wordsContainer.innerHTML = `<div class="flex h-[8.5rem] w-full items-center justify-center text-sm text-slate-400">${label}</div>`;
  } else {
    els.wordsContainer.innerHTML = renderWordsHtml(snapshot);
    scrollActiveWordIntoView(els.wordsContainer, snapshot.currentWordIndex);
  }
  setBlurOverlayVisible(!isFocused && !snapshot.isLoading);

  lastStatus = snapshot.status;
}

els.modeControls.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-mode]');
  if (!btn?.dataset.mode) return;
  engine.updateConfig({ mode: btn.dataset.mode as TestMode });
  focusInput();
});

els.valueControls.addEventListener('click', (e) => {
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
    return;
  }
  const quoteBtn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-quote-length]');
  if (quoteBtn?.dataset.quoteLength) {
    engine.updateConfig({ quoteLength: quoteBtn.dataset.quoteLength as QuoteLength });
    focusInput();
  }
});

els.typingArea.addEventListener('click', focusInput);
els.restartBtn.addEventListener('click', restart);

els.hiddenInput.addEventListener('focus', () => {
  isFocused = true;
  setBlurOverlayVisible(false);
});

els.hiddenInput.addEventListener('blur', () => {
  isFocused = false;
  if (engine.getSnapshot().status !== 'finished') {
    setBlurOverlayVisible(true);
  }
});

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === 'Escape') {
    e.preventDefault();
    restart();
    return;
  }

  if (engine.getSnapshot().status === 'finished') {
    if (e.key === 'Enter') {
      e.preventDefault();
      restart();
    }
    return;
  }

  if (e.key === ' ' || e.key === 'Backspace' || e.key.length === 1) {
    if (!isFocused) focusInput();
    if (e.key === ' ') e.preventDefault();
    engine.handleKey(e.key);
  }
});

engine.subscribe(render);
focusInput();
