import { CloudRain, RefreshCw, ShieldAlert, Wind } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { getCityDemonstrationProfile } from '../data/pakistanCities';
import { WEATHER_CONDITION_LABELS } from '../data/thresholds';
import {
  EnvironmentalConditions,
  PakistanCity,
  WeatherCondition,
} from '../types/solar';

interface EnvironmentalConditionsPageProps {
  city: PakistanCity;
  environment: EnvironmentalConditions;
  onUpdateEnvironment: (updated: EnvironmentalConditions) => void;
  onApplyCityBaseline: () => void;
}

function describeAqiBand(aqi: number): string {
  if (aqi <= 50) return 'Good ambient air';
  if (aqi <= 100) return 'Moderate ambient air';
  if (aqi <= 150) return 'Elevated particulate air';
  if (aqi <= 250) return 'High ambient AQI';
  return 'Severe ambient haze';
}

function describeRainfallBand(mm: number): string {
  if (mm >= 20) return 'Substantial natural rinsing potential';
  if (mm >= 8) return 'Moderate rainfall · partial rinsing';
  if (mm >= 2) return 'Light shower · minimal panel wash-off';
  return 'Negligible rainfall';
}

export function EnvironmentalConditionsPage({
  city,
  environment,
  onUpdateEnvironment,
  onApplyCityBaseline,
}: EnvironmentalConditionsPageProps) {
  const cityBaseline = getCityDemonstrationProfile(city);

  const handleAqiChange = (rawVal: number) => {
    const safeVal = Number.isFinite(rawVal) ? Math.min(Math.max(rawVal, 0), 500) : 0;
    onUpdateEnvironment({
      ...environment,
      aqi: safeVal,
      updatedAt: 'Manual demonstration adjustment · Current session',
      dataSourceLabel: 'DEMONSTRATION DATA · User-adjusted simulation values',
    });
  };

  const handleRainfallChange = (rawVal: number) => {
    const safeVal = Number.isFinite(rawVal) ? Math.min(Math.max(rawVal, 0), 150) : 0;
    onUpdateEnvironment({
      ...environment,
      recentRainfallMm: Math.round(safeVal * 10) / 10,
      updatedAt: 'Manual demonstration adjustment · Current session',
      dataSourceLabel: 'DEMONSTRATION DATA · User-adjusted simulation values',
    });
  };

  const handleWeatherChange = (weatherCondition: WeatherCondition) => {
    onUpdateEnvironment({
      ...environment,
      weatherCondition,
      updatedAt: 'Manual demonstration adjustment · Current session',
      dataSourceLabel: 'DEMONSTRATION DATA · User-adjusted simulation values',
    });
  };

  const aqiPercent = Math.min(Math.round((environment.aqi / 350) * 100), 100);
  const rainPercent = Math.min(Math.round((environment.recentRainfallMm / 40) * 100), 100);

  return (
    <div className="space-y-6">
      <DisclaimerBanner
        title="DEMONSTRATION DATA · Not Live Sensor Readings"
        message="These figures are offline demonstration values designed to test how environmental indicators influence the provisional cleaning calculator. In a future release, this section will connect to live weather and AQI APIs via a backend service."
      />

      {/* Current Environmental Indicators Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Air Quality Index (AQI)</span>
            <Wind className="h-4 w-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-neutral-900 tabular-nums">
            {Math.round(environment.aqi)}
          </p>
          <p className="mt-1 text-xs text-neutral-600">{describeAqiBand(environment.aqi)}</p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Recent Rainfall (7-day)</span>
            <CloudRain className="h-4 w-4 text-neutral-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-mono text-2xl font-semibold text-neutral-900 tabular-nums">
            {environment.recentRainfallMm.toFixed(1)} mm
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            {describeRainfallBand(environment.recentRainfallMm)}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="flex items-center justify-between text-xs text-neutral-500">
            <span>Recent Weather Conditions</span>
            <span className="text-[11px] text-neutral-400">{city}</span>
          </div>
          <p className="mt-2 text-lg font-semibold text-neutral-900">
            {WEATHER_CONDITION_LABELS[environment.weatherCondition]}
          </p>
          <p className="mt-1 text-xs text-neutral-600 truncate">
            Updated: {environment.updatedAt}
          </p>
        </div>
      </div>

      {/* Interactive Controls + Distinction Explanation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 pb-4">
            <div>
              <div className="text-xs font-medium text-[#144332]">Interactive Simulation Controls</div>
              <h2 className="mt-0.5 text-lg font-semibold text-neutral-900">
                Adjust Demonstration Conditions
              </h2>
            </div>

            <button
              type="button"
              onClick={onApplyCityBaseline}
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap shrink-0"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Load {city} Baseline</span>
            </button>
          </div>

          <div className="mt-5 space-y-6">
            {/* AQI Control */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="env-aqi-input" className="text-sm font-medium text-neutral-900">
                  Ambient Air Quality Index (AQI)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="env-aqi-input"
                    type="number"
                    min={0}
                    max={500}
                    value={Math.round(environment.aqi)}
                    onChange={(e) => handleAqiChange(Number(e.target.value))}
                    className="w-20 rounded-md border border-neutral-300 px-2.5 py-1 text-right font-mono text-sm text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
                  />
                </div>
              </div>
              <input
                type="range"
                aria-label="Adjust ambient AQI"
                min={0}
                max={400}
                step={5}
                value={Math.min(environment.aqi, 400)}
                onChange={(e) => handleAqiChange(Number(e.target.value))}
                className="solar-range w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-neutral-500 tabular-nums">
                <span>0 (Good)</span>
                <span>150 (Elevated)</span>
                <span>300+ (Severe)</span>
              </div>
            </div>

            {/* Rainfall Control */}
            <div className="space-y-2.5 border-t border-neutral-100 pt-5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="env-rain-input" className="text-sm font-medium text-neutral-900">
                  Recent 7-Day Rainfall (mm)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="env-rain-input"
                    type="number"
                    min={0}
                    max={150}
                    step={0.5}
                    value={environment.recentRainfallMm}
                    onChange={(e) => handleRainfallChange(Number(e.target.value))}
                    className="w-20 rounded-md border border-neutral-300 px-2.5 py-1 text-right font-mono text-sm text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
                  />
                  <span className="text-xs text-neutral-500">mm</span>
                </div>
              </div>
              <input
                type="range"
                aria-label="Adjust recent rainfall in millimetres"
                min={0}
                max={50}
                step={0.5}
                value={Math.min(environment.recentRainfallMm, 50)}
                onChange={(e) => handleRainfallChange(Number(e.target.value))}
                className="solar-range w-full"
              />
              <div className="flex justify-between text-[11px] font-mono text-neutral-500 tabular-nums">
                <span>0 mm (Dry)</span>
                <span>8 mm (Moderate)</span>
                <span>20+ mm (Substantial)</span>
              </div>
            </div>

            {/* Weather Condition Control */}
            <div className="space-y-2.5 border-t border-neutral-100 pt-5">
              <span className="block text-sm font-medium text-neutral-900">
                Recent Weather Pattern
              </span>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {(Object.keys(WEATHER_CONDITION_LABELS) as WeatherCondition[]).map((key) => {
                  const active = environment.weatherCondition === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleWeatherChange(key)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#144332] bg-[#f2f9f5] text-[#144332]'
                          : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      {WEATHER_CONDITION_LABELS[key]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-neutral-100 pt-4 text-xs text-neutral-500">
            <div>Source label: {environment.dataSourceLabel}</div>
            <div className="mt-0.5">
              {city} demonstration default: AQI {cityBaseline.defaultAqi} · {cityBaseline.defaultRainfallMm} mm · {WEATHER_CONDITION_LABELS[cityBaseline.defaultWeather]}
            </div>
          </div>
        </section>

        {/* Right Column: Visual Threshold Context & AQI vs Panel Dust Distinction */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <h3 className="text-base font-semibold text-neutral-900">
              Indicator Reference Scale
            </h3>
            <p className="mt-1 text-xs text-neutral-600">
              Relative position of your current demonstration inputs against provisional thresholds.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-neutral-700">Ambient AQI Level</span>
                  <span className="font-mono text-neutral-900 tabular-nums">
                    {Math.round(environment.aqi)} / 350+
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      environment.aqi > 150 ? 'bg-amber-600' : 'bg-neutral-600'
                    }`}
                    style={{ width: `${aqiPercent}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-neutral-700">Natural Rain Rinse Potential</span>
                  <span className="font-mono text-neutral-900 tabular-nums">
                    {environment.recentRainfallMm.toFixed(1)} / 40 mm
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    className="h-full rounded-full bg-[#1a563f] transition-all duration-200"
                    style={{ width: `${rainPercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#144332]" aria-hidden="true" />
              <div>
                <h3 className="text-base font-semibold text-neutral-900">
                  Ambient Indicators vs. Actual Panel Soiling
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-neutral-600">
                  <li>
                    <strong className="font-semibold text-neutral-800">What AQI tells us:</strong>{' '}
                    Ambient AQI reflects fine suspended particles in regional air. High AQI often coincides with dusty conditions, but it is <em>not</em> a direct measurement of dust settled on your solar glass.
                  </li>
                  <li>
                    <strong className="font-semibold text-neutral-800">What affects actual panel dirt:</strong>{' '}
                    Panel tilt angle, local wind turbulence, nearby construction or trees, bird droppings, and inverter performance trends all determine real soiling.
                  </li>
                  <li>
                    <strong className="font-semibold text-neutral-800">No fabricated loss figures:</strong>{' '}
                    This prototype does not claim to calculate exact kWh or financial energy losses from environmental inputs alone.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
