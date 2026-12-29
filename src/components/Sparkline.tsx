import type { WpmSample } from '../types';

interface SparklineProps {
  samples: WpmSample[];
}

export function Sparkline({ samples }: SparklineProps) {
  if (samples.length < 2) {
    return (
      <div className="flex h-36 items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/40 text-sm text-slate-500">
        Type for at least 2 seconds to view your speed curve
      </div>
    );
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

  return (
    <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4">
      <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
        <span>WPM over time</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" /> Net WPM
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-slate-500" /> Raw WPM
          </span>
        </div>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-36 w-full overflow-visible"
        role="img"
        aria-label="WPM over time chart"
      >
        <defs>
          <linearGradient id="wpmFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#1e293b" strokeWidth="1" />
        <line
          x1={padX}
          y1={padY}
          x2={width - padX}
          y2={padY}
          stroke="#1e293b"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <path d={areaPath} fill="url(#wpmFill)" />
        <polyline
          fill="none"
          stroke="#64748b"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          points={rawPoints}
        />
        <polyline
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={wpmPoints}
        />
      </svg>
    </div>
  );
}
