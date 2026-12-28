export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function pillClass(active: boolean): string {
  return active
    ? 'rounded-lg bg-amber-400/15 px-3 py-1.5 font-medium text-amber-300 ring-1 ring-amber-400/30 transition'
    : 'rounded-lg px-3 py-1.5 font-medium text-slate-400 transition hover:bg-slate-800/70 hover:text-slate-200';
}
