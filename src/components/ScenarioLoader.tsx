import { RotateCcw } from 'lucide-react';
import { SAMPLE_SCENARIOS } from '../data/sampleScenarios';
import { SampleScenario } from '../types/solar';

interface ScenarioLoaderProps {
  activeScenarioId: string | null;
  onSelectScenario: (scenario: SampleScenario) => void;
  onResetDefault: () => void;
  compact?: boolean;
}

export function ScenarioLoader({
  activeScenarioId,
  onSelectScenario,
  onResetDefault,
  compact = false,
}: ScenarioLoaderProps) {
  return (
    <section
      aria-label="Hypothetical sample scenarios"
      className="rounded-xl border border-neutral-200 bg-white p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
            <span className="font-medium text-[#144332]">Hypothetical Examples</span>
            <span aria-hidden="true">·</span>
            <span>Test how the demonstration calculator responds</span>
          </div>
          <h2 className="mt-1 text-base font-semibold text-neutral-900">
            Sample Scenarios
          </h2>
        </div>

        {activeScenarioId !== null && (
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Baseline</span>
          </button>
        )}
      </div>

      <div className={`mt-4 grid gap-3 ${compact ? 'grid-cols-1 md:grid-cols-3' : 'grid-cols-1 lg:grid-cols-3'}`}>
        {SAMPLE_SCENARIOS.map((scenario) => {
          const isActive = activeScenarioId === scenario.id;
          return (
            <button
              key={scenario.id}
              type="button"
              onClick={() => onSelectScenario(scenario)}
              className={`group flex flex-col justify-between rounded-lg border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] ${
                isActive
                  ? 'border-[#144332] bg-[#f2f9f5]'
                  : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-300 hover:bg-neutral-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-neutral-500">
                  <span>Hypothetical example</span>
                  <span className="font-mono tabular-nums">{scenario.profile.city}</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-neutral-900 group-hover:text-[#144332]">
                  {scenario.title}
                </p>
                {!compact && (
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                    {scenario.description}
                  </p>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-neutral-200/80 pt-2.5 text-xs">
                <span className="font-mono text-neutral-600 tabular-nums">
                  AQI {scenario.environment.aqi} · {scenario.environment.recentRainfallMm} mm
                </span>
                <span className="font-medium text-[#144332] whitespace-nowrap shrink-0">
                  {isActive ? 'Loaded' : 'Load scenario'}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
