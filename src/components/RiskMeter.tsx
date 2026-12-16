import { AssessmentThresholds, RiskCategory } from '../types/solar';

interface RiskMeterProps {
  score: number;
  category: RiskCategory;
  categoryLabel: string;
  thresholds: AssessmentThresholds;
}

export function RiskMeter({
  score,
  category,
  categoryLabel,
  thresholds,
}: RiskMeterProps) {
  const { lowMax, moderateMax } = thresholds.categoryCutoffs;
  const lowWidth = lowMax;
  const moderateWidth = moderateMax - lowMax;
  const elevatedWidth = 100 - moderateMax;

  const markerColor =
    category === 'low'
      ? 'bg-[#144332] ring-[#c5e2d2]'
      : category === 'moderate'
        ? 'bg-amber-700 ring-amber-200'
        : 'bg-red-700 ring-red-200';

  const clampedMarker = Math.min(Math.max(score, 2), 98);

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-neutral-500">
            Illustrative Potential-Soiling Index
          </span>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="font-mono text-3xl font-semibold tracking-tight text-neutral-900 tabular-nums">
              {score}
            </span>
            <span className="font-mono text-sm text-neutral-500 tabular-nums">/ 100</span>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-neutral-500">Provisional category</span>
          <p className="text-sm font-semibold text-neutral-900">{categoryLabel}</p>
        </div>
      </div>

      {/* Segmented horizontal scale */}
      <div className="relative pt-1 pb-2">
        <div
          className="flex h-2.5 w-full overflow-hidden rounded-full bg-neutral-100"
          role="meter"
          aria-valuenow={score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Illustrative potential soiling score ${score} out of 100 (${categoryLabel})`}
        >
          <div
            style={{ width: `${lowWidth}%` }}
            className="h-full bg-[#2b8a64]/35 border-r border-white"
            title={`Low potential risk (0–${lowMax})`}
          />
          <div
            style={{ width: `${moderateWidth}%` }}
            className="h-full bg-amber-500/40 border-r border-white"
            title={`Moderate potential risk (${lowMax + 1}–${moderateMax})`}
          />
          <div
            style={{ width: `${elevatedWidth}%` }}
            className="h-full bg-red-500/40"
            title={`Elevated potential risk (${moderateMax + 1}–100)`}
          />
        </div>

        {/* Indicator Thumb */}
        <div
          className={`absolute top-0 h-4.5 w-2.5 -translate-x-1/2 rounded-sm ring-2 transition-all duration-200 ${markerColor}`}
          style={{ left: `${clampedMarker}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 tabular-nums">
        <span>0 · Low (0–{lowMax})</span>
        <span>Moderate ({lowMax + 1}–{moderateMax})</span>
        <span>Elevated ({moderateMax + 1}–100)</span>
      </div>
    </div>
  );
}
