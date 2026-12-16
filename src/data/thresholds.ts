import { AssessmentThresholds, WeatherCondition } from '../types/solar';

export const WEATHER_CONDITION_LABELS: Record<WeatherCondition, string> = {
  clear_dry: 'Clear & Dry',
  hazy_dusty: 'Hazy / Dusty Air',
  partly_cloudy: 'Partly Cloudy',
  light_rain: 'Light Rain Showers',
  heavy_rain: 'Heavy Rain / Storm',
};

/**
 * Provisional rules-based thresholds for the demonstration calculator.
 * All cutoffs and point weights live here so they can be tuned or replaced
 * by calibrated empirical models from a future backend service.
 */
export const DEFAULT_ASSESSMENT_THRESHOLDS: AssessmentThresholds = {
  versionLabel: 'Provisional Demonstration Ruleset (v0.1 · Uncalibrated)',
  daysSinceCleaningBands: [
    { maxInclusive: 7, points: 6, label: 'Recently cleaned (0–7 days)' },
    { maxInclusive: 14, points: 15, label: 'Short interval (8–14 days)' },
    { maxInclusive: 24, points: 26, label: 'Moderate interval (15–24 days)' },
    { maxInclusive: 35, points: 36, label: 'Extended interval (25–35 days)' },
    { maxInclusive: Infinity, points: 45, label: 'Long interval (36+ days)' },
  ],
  aqiBands: [
    { maxInclusive: 50, points: 4, label: 'Good ambient air (0–50)' },
    { maxInclusive: 100, points: 11, label: 'Moderate ambient air (51–100)' },
    { maxInclusive: 150, points: 19, label: 'Elevated particulate air (101–150)' },
    { maxInclusive: 250, points: 27, label: 'High ambient AQI (151–250)' },
    { maxInclusive: Infinity, points: 35, label: 'Severe ambient haze (251+)' },
  ],
  rainfallMitigationBands: [
    { minMmInclusive: 20, pointsAdjustment: -28, label: 'Substantial rainfall (20+ mm)' },
    { minMmInclusive: 8, pointsAdjustment: -14, label: 'Moderate rainfall (8–19.9 mm)' },
    { minMmInclusive: 2, pointsAdjustment: -4, label: 'Light shower (2–7.9 mm)' },
    { minMmInclusive: 0, pointsAdjustment: 0, label: 'Minimal or no rainfall (< 2 mm)' },
  ],
  weatherConditionPoints: {
    heavy_rain: 0,
    light_rain: 4,
    partly_cloudy: 9,
    clear_dry: 14,
    hazy_dusty: 20,
  },
  categoryCutoffs: {
    lowMax: 34,
    moderateMax: 64,
  },
};
