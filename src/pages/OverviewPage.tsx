import { ArrowRight, Building2, Calendar, CloudRain, Wind } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { RiskMeter } from '../components/RiskMeter';
import { RiskStatusIndicator } from '../components/RiskStatusBadge';
import { ScenarioLoader } from '../components/ScenarioLoader';
import { DEFAULT_ASSESSMENT_THRESHOLDS, WEATHER_CONDITION_LABELS } from '../data/thresholds';
import {
  CleaningAssessmentResult,
  EnvironmentalConditions,
  InstallationProfile,
  NavigationSection,
  SampleScenario,
} from '../types/solar';

interface OverviewPageProps {
  profile: InstallationProfile;
  environment: EnvironmentalConditions;
  assessment: CleaningAssessmentResult;
  activeScenarioId: string | null;
  onNavigate: (section: NavigationSection) => void;
  onSelectScenario: (scenario: SampleScenario) => void;
  onResetDefault: () => void;
}

export function OverviewPage({
  profile,
  environment,
  assessment,
  activeScenarioId,
  onNavigate,
  onSelectScenario,
  onResetDefault,
}: OverviewPageProps) {
  const daysDisplay =
    assessment.daysSinceLastCleaning === null
      ? 'Date needed'
      : assessment.daysSinceLastCleaning === 0
        ? 'Cleaned today'
        : `${assessment.daysSinceLastCleaning} ${assessment.daysSinceLastCleaning === 1 ? 'day' : 'days'} ago`;

  return (
    <div className="space-y-6">
      <DisclaimerBanner
        title="Decision-Support Prototype"
        message="Environmental readings below use demonstration data and provisional rules-based logic. Ambient AQI is a regional air-quality indicator and does not directly measure dust deposited on your solar panels or exact energy losses."
      />

      {/* Top 4-Card Summary Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Installation Location</span>
            <Building2 className="h-4 w-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-lg font-semibold text-neutral-900">{profile.city}, Pakistan</p>
          <p className="mt-1 text-xs text-neutral-600 truncate">
            {profile.installationType} · {profile.installationName}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>System Capacity</span>
            <span className="font-mono text-[11px] text-neutral-400">DC / AC</span>
          </div>
          <p className="mt-2 font-mono text-lg font-semibold text-neutral-900 tabular-nums">
            {profile.systemCapacityKw} kW
          </p>
          <p className="mt-1 text-xs text-neutral-600 font-mono tabular-nums">
            {profile.panelCount ? `${profile.panelCount} solar panels` : 'Panel count not specified'}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Last Cleaning</span>
            <Calendar className="h-4 w-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-lg font-semibold text-neutral-900 tabular-nums">{daysDisplay}</p>
          <p className="mt-1 text-xs text-neutral-600 font-mono tabular-nums">
            Recorded: {profile.lastCleaningDate || 'Not set'}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Demonstration Environment</span>
            <CloudRain className="h-4 w-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-lg font-semibold text-neutral-900 tabular-nums">
            AQI {Math.round(environment.aqi)} · {environment.recentRainfallMm.toFixed(1)} mm
          </p>
          <p className="mt-1 text-xs text-neutral-600 truncate">
            {WEATHER_CONDITION_LABELS[environment.weatherCondition]}
          </p>
        </div>
      </div>

      {/* Primary Focal Anchor: Latest Cleaning Assessment + Environmental Snapshot */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Latest Assessment Card */}
        <section className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span>Latest Cleaning Assessment</span>
                  <span aria-hidden="true">·</span>
                  <span>Demonstration Logic</span>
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

            <div className="mt-6 border-t border-neutral-100 pt-5">
              <RiskMeter
                score={assessment.score}
                category={assessment.category}
                categoryLabel={assessment.categoryLabel}
                thresholds={DEFAULT_ASSESSMENT_THRESHOLDS}
              />
            </div>

            <div className="mt-5 rounded-lg bg-neutral-50 p-4">
              <p className="text-xs font-semibold text-neutral-800">Plain-Language Explanation</p>
              <p className="mt-1 text-sm leading-relaxed text-neutral-700">
                {assessment.plainLanguageSummary}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600">
                {assessment.recommendationAction}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 pt-4">
            <span className="text-xs text-neutral-500 font-mono tabular-nums">
              Assessed: {assessment.assessedAt}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('assessment')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#144332] hover:text-[#1a563f] focus-visible:outline-2 focus-visible:outline-[#144332] whitespace-nowrap shrink-0"
            >
              <span>Inspect full factor breakdown</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Environmental Conditions & Quick Controls Summary */}
        <section className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs text-neutral-500">DEMONSTRATION DATA</div>
                <h2 className="mt-1 text-lg font-semibold text-neutral-900">
                  Environmental Summary
                </h2>
              </div>
              <Wind className="h-4 w-4 text-neutral-400" aria-hidden="true" />
            </div>

            <dl className="mt-5 divide-y divide-neutral-100 border-t border-b border-neutral-100 text-sm">
              <div className="flex items-center justify-between py-3">
                <dt className="text-neutral-600">Ambient AQI Indicator</dt>
                <dd className="font-mono font-semibold text-neutral-900 tabular-nums">
                  {Math.round(environment.aqi)}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-neutral-600">Recent Rainfall (7-day)</dt>
                <dd className="font-mono font-semibold text-neutral-900 tabular-nums">
                  {environment.recentRainfallMm.toFixed(1)} mm
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-neutral-600">Weather Conditions</dt>
                <dd className="font-medium text-neutral-900">
                  {WEATHER_CONDITION_LABELS[environment.weatherCondition]}
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-neutral-600">Dataset Timestamp</dt>
                <dd className="text-xs text-neutral-700 text-right">{environment.updatedAt}</dd>
              </div>
            </dl>

            <p className="mt-4 text-xs leading-relaxed text-neutral-600">
              Source: {environment.dataSourceLabel}. Adjust AQI or rainfall values to explore how local weather shifts the provisional cleaning risk score.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-neutral-100 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('environment')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap"
            >
              <span>Adjust Weather Inputs</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-800 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap"
            >
              <span>Edit Installation</span>
            </button>
          </div>
        </section>
      </div>

      {/* Hypothetical Sample Scenarios */}
      <ScenarioLoader
        activeScenarioId={activeScenarioId}
        onSelectScenario={onSelectScenario}
        onResetDefault={onResetDefault}
      />
    </div>
  );
}
