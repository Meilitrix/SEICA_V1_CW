import { ContributingFactor } from '../types/solar';

interface FactorBreakdownChartProps {
  factors: ContributingFactor[];
}

export function FactorBreakdownChart({ factors }: FactorBreakdownChartProps) {
  return (
    <div className="space-y-4">
      {factors.map((factor) => {
        const isMitigation = factor.pointsImpact < 0;
        const absImpact = Math.abs(factor.pointsImpact);
        const barPercent =
          factor.maxPossibleImpact > 0
            ? Math.min(Math.round((absImpact / factor.maxPossibleImpact) * 100), 100)
            : 0;

        const barColor = isMitigation
          ? 'bg-[#1a563f]'
          : factor.pointsImpact >= factor.maxPossibleImpact * 0.7
            ? 'bg-amber-600'
            : 'bg-neutral-600';

        const impactLabel =
          factor.pointsImpact > 0
            ? `+${factor.pointsImpact} pts`
            : factor.pointsImpact < 0
              ? `${factor.pointsImpact} pts`
              : '0 pts';

        return (
          <div key={factor.id} className="space-y-1.5 border-b border-neutral-100 pb-3.5 last:border-b-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-medium text-neutral-900">{factor.label}</span>
                <span className="text-xs text-neutral-500 font-mono tabular-nums">
                  ({factor.inputValueDisplay})
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-neutral-500">{factor.statusText}</span>
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    isMitigation
                      ? 'text-[#144332]'
                      : factor.pointsImpact > 0
                        ? 'text-neutral-900'
                        : 'text-neutral-500'
                  }`}
                >
                  {impactLabel}
                </span>
              </div>
            </div>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className={`h-full rounded-full transition-all duration-200 ${barColor}`}
                style={{ width: `${Math.max(barPercent, absImpact > 0 ? 4 : 0)}%` }}
              />
            </div>

            <p className="text-xs leading-relaxed text-neutral-600">{factor.explanation}</p>
          </div>
        );
      })}
    </div>
  );
}
