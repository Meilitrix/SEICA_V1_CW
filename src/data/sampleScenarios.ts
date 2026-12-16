import { CleaningEvent, EnvironmentalConditions, InstallationProfile, SampleScenario } from '../types/solar';

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() - days);
  return date.toISOString().split('T')[0];
}

export const INITIAL_INSTALLATION_PROFILE: InstallationProfile = {
  installationName: 'Gulberg Rooftop Array',
  city: 'Islamabad',
  installationType: 'Residential',
  systemCapacityKw: 10,
  panelCount: 18,
  lastCleaningDate: daysAgoIso(18),
};

export const INITIAL_ENVIRONMENTAL_CONDITIONS: EnvironmentalConditions = {
  aqi: 118,
  recentRainfallMm: 4.0,
  weatherCondition: 'partly_cloudy',
  updatedAt: 'Demonstration baseline · Session start',
  dataSourceLabel: 'DEMONSTRATION DATA · Representative local baseline (not live sensor feed)',
  isDemonstrationData: true,
};

export const INITIAL_CLEANING_HISTORY: CleaningEvent[] = [
  {
    id: 'evt-initial-1',
    date: daysAgoIso(18),
    method: 'Manual Water Wash',
    notes: 'Morning soft-water rinse across all 18 panels.',
  },
  {
    id: 'evt-initial-2',
    date: daysAgoIso(47),
    method: 'Soft Brush & Wiper',
    notes: 'Removed dry dust buildup following a two-week dry spell.',
  },
  {
    id: 'evt-initial-3',
    date: daysAgoIso(79),
    method: 'Professional Service',
    notes: 'Routine quarterly inspection and array wash.',
  },
];

export const SAMPLE_SCENARIOS: SampleScenario[] = [
  {
    id: 'recent-cleaning-substantial-rain',
    title: 'Recent cleaning with substantial rainfall',
    shortLabel: 'Recent wash + Heavy rain',
    description:
      'Hypothetical example: An installation cleaned 6 days ago that also received 26 mm of recent rainfall in Islamabad.',
    profile: {
      installationName: 'Margalla Residence Array',
      city: 'Islamabad',
      installationType: 'Residential',
      systemCapacityKw: 12,
      panelCount: 22,
      lastCleaningDate: daysAgoIso(6),
    },
    environment: {
      aqi: 58,
      recentRainfallMm: 26.0,
      weatherCondition: 'heavy_rain',
      updatedAt: 'Hypothetical scenario · Demonstration preset',
      dataSourceLabel: 'DEMONSTRATION DATA · Hypothetical scenario preset',
      isDemonstrationData: true,
    },
    history: [
      {
        id: 'scen-1-a',
        date: daysAgoIso(6),
        method: 'Manual Water Wash',
        notes: 'Hypothetical recent cleaning prior to rain showers.',
      },
      {
        id: 'scen-1-b',
        date: daysAgoIso(39),
        method: 'Soft Brush & Wiper',
        notes: 'Hypothetical earlier session entry.',
      },
    ],
  },
  {
    id: 'longer-interval-limited-rain',
    title: 'Longer time since cleaning with limited rainfall',
    shortLabel: '34 days + Limited rain',
    description:
      'Hypothetical example: A commercial rooftop in Multan last cleaned 34 days ago with only 1.5 mm of rainfall and dry conditions.',
    profile: {
      installationName: 'Bosan Road Textile Unit',
      city: 'Multan',
      installationType: 'Commercial',
      systemCapacityKw: 45,
      panelCount: 82,
      lastCleaningDate: daysAgoIso(34),
    },
    environment: {
      aqi: 138,
      recentRainfallMm: 1.5,
      weatherCondition: 'clear_dry',
      updatedAt: 'Hypothetical scenario · Demonstration preset',
      dataSourceLabel: 'DEMONSTRATION DATA · Hypothetical scenario preset',
      isDemonstrationData: true,
    },
    history: [
      {
        id: 'scen-2-a',
        date: daysAgoIso(34),
        method: 'Professional Service',
        notes: 'Hypothetical commercial array cleaning.',
      },
      {
        id: 'scen-2-b',
        date: daysAgoIso(71),
        method: 'Professional Service',
        notes: 'Hypothetical prior scheduled wash.',
      },
    ],
  },
  {
    id: 'elevated-aqi-little-rain',
    title: 'Elevated AQI with little recent rainfall',
    shortLabel: 'Elevated AQI + Dry spell',
    description:
      'Hypothetical example: A Lahore rooftop facing an elevated ambient AQI of 235, hazy air, 0.5 mm rain, and 27 days since cleaning.',
    profile: {
      installationName: 'Model Town Solar Array',
      city: 'Lahore',
      installationType: 'Residential',
      systemCapacityKw: 15,
      panelCount: 28,
      lastCleaningDate: daysAgoIso(27),
    },
    environment: {
      aqi: 235,
      recentRainfallMm: 0.5,
      weatherCondition: 'hazy_dusty',
      updatedAt: 'Hypothetical scenario · Demonstration preset',
      dataSourceLabel: 'DEMONSTRATION DATA · Hypothetical scenario preset',
      isDemonstrationData: true,
    },
    history: [
      {
        id: 'scen-3-a',
        date: daysAgoIso(27),
        method: 'Manual Water Wash',
        notes: 'Hypothetical prior wash before elevated haze period.',
      },
      {
        id: 'scen-3-b',
        date: daysAgoIso(58),
        method: 'Soft Brush & Wiper',
        notes: 'Hypothetical earlier cleaning entry.',
      },
    ],
  },
];
