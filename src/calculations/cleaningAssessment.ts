import {
  DEFAULT_ASSESSMENT_THRESHOLDS,
  WEATHER_CONDITION_LABELS,
} from '../data/thresholds';
import {
  AssessmentThresholds,
  CleaningAssessmentResult,
  ContributingFactor,
  EnvironmentalConditions,
  InstallationProfile,
  RiskCategory,
} from '../types/solar';

export interface AssessmentCalculationInput {
  profile: InstallationProfile;
  environment: EnvironmentalConditions;
  referenceDate?: Date;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes whole calendar days elapsed between an ISO YYYY-MM-DD date string and referenceDate.
 * Returns null if the input date is missing or invalid.
 */
export function computeDaysSinceDate(
  isoDateString: string | undefined | null,
  referenceDate: Date = new Date()
): { days: number | null; warning?: string } {
  if (!isoDateString || typeof isoDateString !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(isoDateString.trim())) {
    return {
      days: null,
      warning: 'Last cleaning date is missing or invalid. A conservative provisional fallback was used.',
    };
  }

  const [year, month, day] = isoDateString.split('-').map(Number);
  const parsed = new Date(year, month - 1, day, 12, 0, 0, 0);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return {
      days: null,
      warning: 'Last cleaning date could not be parsed. A conservative provisional fallback was used.',
    };
  }

  const refNormalized = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate(),
    12,
    0,
    0,
    0
  );

  const diffMs = refNormalized.getTime() - parsed.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return {
      days: 0,
      warning: 'Last cleaning date is set in the future; elapsed days were treated as 0.',
    };
  }

  return { days: diffDays };
}

/**
 * Transparent, provisional rules-based calculation module.
 * Isolated from UI code so it can be replaced later with a Python FastAPI endpoint
 * and scientifically calibrated soiling models.
 */
export function calculateCleaningAssessment(
  input: AssessmentCalculationInput,
  thresholds: AssessmentThresholds = DEFAULT_ASSESSMENT_THRESHOLDS
): CleaningAssessmentResult {
  const warnings: string[] = [];
  const referenceDate = input.referenceDate ?? new Date();

  const { days: rawDays, warning: dateWarning } = computeDaysSinceDate(
    input.profile?.lastCleaningDate,
    referenceDate
  );
  if (dateWarning) {
    warnings.push(dateWarning);
  }

  // Fallback to 21 days for scoring if date is missing/invalid, while reporting daysSinceLastCleaning as null
  const effectiveDays = rawDays === null ? 21 : rawDays;

  // Validate AQI
  let aqi = Number(input.environment?.aqi);
  if (!Number.isFinite(aqi)) {
    aqi = 100;
    warnings.push('Ambient AQI value was invalid; defaulted to 100 for this demonstration calculation.');
  } else if (aqi < 0 || aqi > 500) {
    aqi = clamp(aqi, 0, 500);
    warnings.push('Ambient AQI was outside the 0–500 range and was clamped for calculation.');
  }

  // Validate rainfall
  let rainfallMm = Number(input.environment?.recentRainfallMm);
  if (!Number.isFinite(rainfallMm)) {
    rainfallMm = 0;
    warnings.push('Recent rainfall value was invalid; defaulted to 0 mm.');
  } else if (rainfallMm < 0 || rainfallMm > 300) {
    rainfallMm = clamp(rainfallMm, 0, 300);
    warnings.push('Recent rainfall was clamped to the 0–300 mm range.');
  }

  const weatherCondition = input.environment?.weatherCondition ?? 'clear_dry';

  // 1. Days since cleaning factor
  const matchedDayBand =
    thresholds.daysSinceCleaningBands.find((band) => effectiveDays <= band.maxInclusive) ??
    thresholds.daysSinceCleaningBands[thresholds.daysSinceCleaningBands.length - 1];
  const maxDayPoints = Math.max(...thresholds.daysSinceCleaningBands.map((b) => b.points));

  // 2. Ambient AQI factor
  const matchedAqiBand =
    thresholds.aqiBands.find((band) => aqi <= band.maxInclusive) ??
    thresholds.aqiBands[thresholds.aqiBands.length - 1];
  const maxAqiPoints = Math.max(...thresholds.aqiBands.map((b) => b.points));

  // 3. Weather condition context factor
  const weatherPoints = thresholds.weatherConditionPoints[weatherCondition] ?? 10;
  const maxWeatherPoints = Math.max(...Object.values(thresholds.weatherConditionPoints));

  // 4. Rainfall mitigation credit (sorted descending by minMmInclusive to match highest threshold first)
  const sortedRainBands = [...thresholds.rainfallMitigationBands].sort(
    (a, b) => b.minMmInclusive - a.minMmInclusive
  );
  const matchedRainBand =
    sortedRainBands.find((band) => rainfallMm >= band.minMmInclusive) ??
    sortedRainBands[sortedRainBands.length - 1];

  const rawScore =
    matchedDayBand.points +
    matchedAqiBand.points +
    weatherPoints +
    matchedRainBand.pointsAdjustment;

  const score = clamp(Math.round(rawScore), 0, 100);

  let category: RiskCategory;
  let categoryLabel: string;
  let recommendationHeadline: string;
  let recommendationAction: string;

  if (score <= thresholds.categoryCutoffs.lowMax) {
    category = 'low';
    categoryLabel = 'Low potential risk';
    recommendationHeadline = 'Continue routine monitoring';
    recommendationAction =
      'Current environmental indicators and cleaning recency suggest low potential soiling pressure. Continue periodic monitoring without scheduling an immediate wash.';
  } else if (score <= thresholds.categoryCutoffs.moderateMax) {
    category = 'moderate';
    categoryLabel = 'Moderate potential risk';
    recommendationHeadline = 'Consider a visual panel inspection';
    recommendationAction =
      'Environmental indicators suggest moderate potential dust exposure. Inspect panels visually from a safe vantage point before deciding whether cleaning is needed.';
  } else {
    category = 'elevated';
    categoryLabel = 'Elevated potential risk';
    recommendationHeadline = 'Review cleaning needs & inspect array';
    recommendationAction =
      'Time since last cleaning combined with dry or hazy ambient conditions indicates elevated potential soiling risk. Check the array surface and inverter output trends to decide on cleaning.';
  }

  const daysText =
    rawDays === null
      ? 'an unverified cleaning date (provisional 21-day fallback applied)'
      : rawDays === 0
        ? 'a cleaning logged today'
        : rawDays === 1
          ? '1 day since the last cleaning'
          : `${rawDays} days since the last cleaning`;

  const rainText =
    rainfallMm >= 20
      ? `substantial recent rainfall (${rainfallMm.toFixed(1)} mm) that likely helped rinse loose surface dust`
      : rainfallMm >= 8
        ? `moderate recent rainfall (${rainfallMm.toFixed(1)} mm) offering partial natural rinsing`
        : rainfallMm >= 2
          ? `light recent rainfall (${rainfallMm.toFixed(1)} mm), which offers limited surface rinsing`
          : `minimal recent rainfall (${rainfallMm.toFixed(1)} mm)`;

  const plainLanguageSummary = `This installation in ${input.profile.city} has ${daysText}, an ambient AQI indicator of ${Math.round(aqi)}, ${WEATHER_CONDITION_LABELS[weatherCondition].toLowerCase()} conditions, and ${rainText}. Based on provisional demonstration rules, this places potential soiling risk in the "${categoryLabel.toLowerCase()}" range as decision support—confirm actual panel cleanliness visually before washing.`;

  const contributingFactors: ContributingFactor[] = [
    {
      id: 'days_since_cleaning',
      label: 'Time Since Last Cleaning',
      inputValueDisplay: rawDays === null ? 'Date missing' : `${rawDays} ${rawDays === 1 ? 'day' : 'days'}`,
      pointsImpact: matchedDayBand.points,
      maxPossibleImpact: maxDayPoints,
      statusText: matchedDayBand.label,
      explanation:
        'Longer intervals between washes generally increase the window for airborne particulates and bird droppings to settle on glass.',
    },
    {
      id: 'ambient_aqi',
      label: 'Ambient Air Quality (AQI)',
      inputValueDisplay: `AQI ${Math.round(aqi)}`,
      pointsImpact: matchedAqiBand.points,
      maxPossibleImpact: maxAqiPoints,
      statusText: matchedAqiBand.label,
      explanation:
        'Ambient AQI reflects surrounding air particulate context—not a direct measurement of dust deposited on panels.',
    },
    {
      id: 'weather_context',
      label: 'Recent Weather Conditions',
      inputValueDisplay: WEATHER_CONDITION_LABELS[weatherCondition],
      pointsImpact: weatherPoints,
      maxPossibleImpact: maxWeatherPoints,
      statusText: WEATHER_CONDITION_LABELS[weatherCondition],
      explanation:
        'Dry or visibly hazy conditions provide fewer natural rinsing opportunities than unsettled or rainy weather.',
    },
    {
      id: 'rainfall_mitigation',
      label: 'Recent Rainfall Mitigation',
      inputValueDisplay: `${rainfallMm.toFixed(1)} mm`,
      pointsImpact: matchedRainBand.pointsAdjustment,
      maxPossibleImpact: 28,
      statusText: matchedRainBand.label,
      explanation:
        'Substantial rainfall reduces the provisional risk score because heavy showers can wash away loose surface dust; light sprinkles have minimal effect.',
    },
  ];

  return {
    score,
    category,
    categoryLabel,
    recommendationHeadline,
    recommendationAction,
    plainLanguageSummary,
    daysSinceLastCleaning: rawDays,
    contributingFactors,
    warnings,
    methodologyLabel: 'DEMONSTRATION LOGIC · Pending scientific validation',
    assessedAt: referenceDate.toLocaleString('en-PK', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
  };
}
