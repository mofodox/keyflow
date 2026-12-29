import type { EngineSnapshot } from '../types';

interface LiveMetricsProps {
  snapshot: EngineSnapshot;
}

export function LiveMetrics({ snapshot }: LiveMetricsProps) {
  const { config, status, stats } = snapshot;

  const primaryValue =
    config.mode === 'time'
      ? String(status === 'idle' ? config.duration : stats.remainingSeconds)
      : `${stats.completedWords} / ${stats.totalWords}`;

  const primaryLabel = config.mode === 'time' ? 'seconds' : 'words';

  return (
    <div className="flex items-end justify-between">
      <div>
        <div className="font-mono text-3xl font-semibold text-amber-400">{primaryValue}</div>
        <div className="text-xs uppercase tracking-wider text-slate-500">{primaryLabel}</div>
      </div>
      <div className="flex items-center gap-6 text-right">
        <div>
          <div className="font-mono text-2xl font-semibold text-slate-200">{stats.wpm}</div>
          <div className="text-xs uppercase tracking-wider text-slate-500">wpm</div>
        </div>
        <div>
          <div className="font-mono text-2xl font-semibold text-slate-200">{stats.accuracy}%</div>
          <div className="text-xs uppercase tracking-wider text-slate-500">accuracy</div>
        </div>
      </div>
    </div>
  );
}
