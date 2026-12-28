const BEST_WPM_STORAGE_KEY = 'keyflow:best-wpm';

export function loadBestWpm(): number {
  try {
    const raw = localStorage.getItem(BEST_WPM_STORAGE_KEY);
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

export function saveBestWpm(wpm: number): void {
  try {
    localStorage.setItem(BEST_WPM_STORAGE_KEY, String(wpm));
  } catch {
    // Ignore storage errors (e.g., private browsing)
  }
}
