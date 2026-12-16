import { AlertTriangle, SlidersHorizontal } from 'lucide-react';
import { FactorBreakdownChart } from '../components/FactorBreakdownChart';
import { RiskMeter } from '../components/RiskMeter';
import { RiskStatusIndicator } from '../components/RiskStatusBadge';
import { ScenarioLoader } from '../components/ScenarioLoader';
import { computeDaysSinceDate } from '../calculations/cleaningAssessment';
import { DEFAULT_ASSESSMENT_THRESHOLDS, WEATHER_CONDITION_LABELS } from '../data/thresholds';
import {
  CleaningAssessmentResult,
  EnvironmentalConditions,
  InstallationProfile,
  SampleScenario,
  WeatherCondition,
} from '../types/solar';

interface CleaningAssessmentPageProps {
  profile: InstallationProfile;
  environment: EnvironmentalConditions;
  assessment: CleaningAssessmentResult;
  activeScenarioId: string | null;
  onUpdateProfileDate: (newDate: string) => void;
  onUpdateEnvironment: (updated: EnvironmentalConditions) => void;
  onSelectScenario: (scenario: SampleScenario) => void;
  onResetDefault: () => void;
}

export function CleaningAssessmentPage({
  profile,
  environment,
  assessment,
  activeScenarioId,
  onUpdateProfileDate,
  onUpdateEnvironment,
  onSelectScenario,
  onResetDefault,
}: CleaningAssessmentPageProps) {
  const todayIso = new Date().toISOString().split('T')[0];

  const handleDaysQuickAdjust = (daysAgo: number) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - daysAgo);
    onUpdateProfileDate(d.toISOString().split('T')[0]);
  };

  const currentDays = computeDaysSinceDate(profile.lastCleaningDate).days ?? 21;

  return (
    <div className="space-y-6">
      {/* Main Assessment Result + Interactive Inputs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Assessment Outcome & Factor Breakdown */}
        <section className="space-y-6 lg:col-span-7">
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-[#144332]">
                  {assessment.methodologyLabel}
                </div>
                <h2 className="mt-1 text-xl font-semibold text-neutral-900">
                  {assessment.recommendationHeadline}
                </h2>
              </div>
              <RiskStatusIndicator
                category={assessment.category}
                label={assessment.categoryLabel}
              />
            </div>

            {assessment.warnings.length > 0 && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                <div className="space-y-1">
                  {assessment.warnings.map((w, idx) => (
                    <p key={idx}>{w}</p>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 border-t border-neutral-100 pt-5">
              <RiskMeter
                score={assessment.score}
                category={assessment.category}
                categoryLabel={assessment.categoryLabel}
                thresholds={DEFAULT_ASSESSMENT_THRESHOLDS}
              />
            </div>

            <div className="mt-5 rounded-lg bg-neutral-50 p-4 space-y-2">
              <div className="text-xs font-semibold text-neutral-800">
                Decision-Support Guidance (Plain Language)
              </div>
              <p className="text-sm leading-relaxed text-neutral-700">
                {assessment.plainLanguageSummary}
              </p>
              <p className="text-xs leading-relaxed text-neutral-600">
                <strong className="font-semibold text-neutral-800">Suggested next step:</strong>{' '}
                {assessment.recommendationAction}
              </p>
            </div>
          </div>

          {/* Factor Breakdown */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="border-b border-neutral-100 pb-4">
              <h3 className="text-base font-semibold text-neutral-900">
                Contributing Factors Breakdown
              </h3>
              <p className="mt-1 text-xs text-neutral-600">
                Each input contributes provisional points toward the 0–100 illustrative risk index. Substantial rainfall applies a mitigation credit.
              </p>
            </div>
            <div className="mt-4">
              <FactorBreakdownChart factors={assessment.contributingFactors} />
            </div>
          </div>
        </section>

        {/* Right: Live Calculator Controls & Configurable Rules Transparency */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="flex items-center gap-2 border-b border-neutral-100 pb-4">
              <SlidersHorizontal className="h-4 w-4 text-[#144332]" aria-hidden="true" />
              <div>
                <h3 className="text-base font-semibold text-neutral-900">
                  Calculator Inputs
                </h3>
                <p className="text-xs text-neutral-500">
                  Adjust any value to recalculate immediately
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-5">
              {/* Days / Date */}
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-days-range" className="font-medium text-neutral-800">
                    Days Since Last Cleaning
                  </label>
                  <span className="font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                    {assessment.daysSinceLastCleaning !== null
                      ? `${assessment.daysSinceLastCleaning} days`
                      : 'Fallback (21d)'}
                  </span>
                </div>
                <input
                  id="calc-days-range"
                  type="range"
                  min={0}
                  max={60}
                  step={1}
                  value={Math.min(currentDays, 60)}
                  onChange={(e) => handleDaysQuickAdjust(Number(e.target.value))}
                  className="solar-range mt-2 w-full"
                />
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-xs text-neutral-500">Or set exact date:</span>
                  <input
                    type="date"
                    max={todayIso}
                    value={profile.lastCleaningDate}
                    onChange={(e) => onUpdateProfileDate(e.target.value)}
                    aria-label="Last cleaning date"
                    className="rounded-md border border-neutral-300 px-2 py-1 font-mono text-xs text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none"
                  />
                </div>
              </div>

              {/* AQI */}
              <div className="border-t border-neutral-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-aqi-range" className="font-medium text-neutral-800">
                    Ambient AQI Indicator
                  </label>
                  <span className="font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                    {Math.round(environment.aqi)}
                  </span>
                </div>
                <input
                  id="calc-aqi-range"
                  type="range"
                  min={0}
                  max={400}
                  step={5}
                  value={Math.min(environment.aqi, 400)}
                  onChange={(e) =>
                    onUpdateEnvironment({
                      ...environment,
                      aqi: Number(e.target.value),
                      updatedAt: 'Calculator test adjustment · Current session',
                      dataSourceLabel: 'DEMONSTRATION DATA · Interactive calculator input',
                    })
                  }
                  className="solar-range mt-2 w-full"
                />
              </div>

              {/* Rainfall */}
              <div className="border-t border-neutral-100 pt-4">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-rain-range" className="font-medium text-neutral-800">
                    Recent Rainfall (7-day)
                  </label>
                  <span className="font-mono text-sm font-semibold text-neutral-900 tabular-nums">
                    {environment.recentRainfallMm.toFixed(1)} mm
                  </span>
                </div>
                <input
                  id="calc-rain-range"
                  type="range"
                  min={0}
                  max={50}
                  step={0.5}
                  value={Math.min(environment.recentRainfallMm, 50)}
                  onChange={(e) =>
                    onUpdateEnvironment({
                      ...environment,
                      recentRainfallMm: Number(e.target.value),
                      updatedAt: 'Calculator test adjustment · Current session',
                      dataSourceLabel: 'DEMONSTRATION DATA · Interactive calculator input',
                    })
                  }
                  className="solar-range mt-2 w-full"
                />
              </div>

              {/* Weather */}
              <div className="border-t border-neutral-100 pt-4">
                <label
                  htmlFor="calc-weather-select"
                  className="block text-sm font-medium text-neutral-800"
                >
                  Weather Condition
                </label>
                <select
                  id="calc-weather-select"
                  value={environment.weatherCondition}
                  onChange={(e) =>
                    onUpdateEnvironment({
                      ...environment,
                      weatherCondition: e.target.value as WeatherCondition,
                      updatedAt: 'Calculator test adjustment · Current session',
                      dataSourceLabel: 'DEMONSTRATION DATA · Interactive calculator input',
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-xs text-neutral-900 focus:border-[#144332] focus:outline-none"
                >
                  {(Object.keys(WEATHER_CONDITION_LABELS) as WeatherCondition[]).map((key) => (
                    <option key={key} value={key}>
                      {WEATHER_CONDITION_LABELS[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Transparent Rules Table */}
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h3 className="text-base font-semibold text-neutral-900">
              Provisional Rules & Thresholds
            </h3>
            <p className="mt-1 text-xs text-neutral-600">
              {DEFAULT_ASSESSMENT_THRESHOLDS.versionLabel}. Configured separately for future scientific calibration.
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="text-neutral-600">Low potential risk</span>
                <span className="font-mono font-medium text-neutral-900 tabular-nums">
                  0 – {DEFAULT_ASSESSMENT_THRESHOLDS.categoryCutoffs.lowMax} pts
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="text-neutral-600">Moderate potential risk</span>
                <span className="font-mono font-medium text-neutral-900 tabular-nums">
                  {DEFAULT_ASSESSMENT_THRESHOLDS.categoryCutoffs.lowMax + 1} –{' '}
                  {DEFAULT_ASSESSMENT_THRESHOLDS.categoryCutoffs.moderateMax} pts
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <span className="text-neutral-600">Elevated potential risk</span>
                <span className="font-mono font-medium text-neutral-900 tabular-nums">
                  {DEFAULT_ASSESSMENT_THRESHOLDS.categoryCutoffs.moderateMax + 1} – 100 pts
                </span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-neutral-600">Substantial rain credit (20+ mm)</span>
                <span className="font-mono font-medium text-[#144332] tabular-nums">
                  -28 pts
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Hypothetical Sample Scenarios */}
      <ScenarioLoader
        activeScenarioId={activeScenarioId}
        onSelectScenario={onSelectScenario}
        onResetDefault={onResetDefault}
        compact
      />
    </div>
  );
}
