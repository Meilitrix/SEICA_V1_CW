export type NavigationSection =
  | 'overview'
  | 'profile'
  | 'environment'
  | 'assessment'
  | 'history';

export type InstallationType = 'Residential' | 'Commercial';

export type PakistanCity =
  | 'Peshawar'
  | 'Islamabad'
  | 'Rawalpindi'
  | 'Lahore'
  | 'Karachi'
  | 'Quetta'
  | 'Multan'
  | 'Faisalabad'
  | 'Hyderabad'
  | 'Sialkot'
  | 'Abbottabad';

export type WeatherCondition =
  | 'clear_dry'
  | 'hazy_dusty'
  | 'partly_cloudy'
  | 'light_rain'
  | 'heavy_rain';

export type RiskCategory = 'low' | 'moderate' | 'elevated';

export type CleaningMethod =
  | 'Manual Water Wash'
  | 'Soft Brush & Wiper'
  | 'Professional Service'
  | 'Rain-Assisted Rinse'
  | 'Other';

export interface InstallationProfile {
  installationName: string;
  city: PakistanCity;
  installationType: InstallationType;
  systemCapacityKw: number;
  panelCount?: number;
  lastCleaningDate: string; // ISO YYYY-MM-DD
}

export interface EnvironmentalConditions {
  aqi: number;
  recentRainfallMm: number;
  weatherCondition: WeatherCondition;
  updatedAt: string;
  dataSourceLabel: string;
  isDemonstrationData: true;
}

export interface CleaningEvent {
  id: string;
  date: string; // ISO YYYY-MM-DD
  method: CleaningMethod;
  notes?: string;
}

export interface ThresholdBand {
  maxInclusive: number;
  points: number;
  label: string;
}

export interface AssessmentThresholds {
  versionLabel: string;
  daysSinceCleaningBands: ThresholdBand[];
  aqiBands: ThresholdBand[];
  rainfallMitigationBands: {
    minMmInclusive: number;
    pointsAdjustment: number;
    label: string;
  }[];
  weatherConditionPoints: Record<WeatherCondition, number>;
  categoryCutoffs: {
    lowMax: number;
    moderateMax: number;
  };
}

export interface ContributingFactor {
  id: 'days_since_cleaning' | 'ambient_aqi' | 'rainfall_mitigation' | 'weather_context';
  label: string;
  inputValueDisplay: string;
  pointsImpact: number; // positive adds risk, negative reduces risk
  maxPossibleImpact: number;
  statusText: string;
  explanation: string;
}

export interface CleaningAssessmentResult {
  score: number; // 0 to 100 illustrative score
  category: RiskCategory;
  categoryLabel: string;
  recommendationHeadline: string;
  recommendationAction: string;
  plainLanguageSummary: string;
  daysSinceLastCleaning: number | null;
  contributingFactors: ContributingFactor[];
  warnings: string[];
  methodologyLabel: string;
  assessedAt: string;
}

export interface SampleScenario {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  profile: InstallationProfile;
  environment: EnvironmentalConditions;
  history: CleaningEvent[];
}

export interface CityDemonstrationProfile {
  city: PakistanCity;
  provinceOrTerritory: string;
  climateNote: string;
  defaultAqi: number;
  defaultRainfallMm: number;
  defaultWeather: WeatherCondition;
}

/**
 * Future backend integration contract (e.g., Python FastAPI + live weather/AQI APIs).
 * Currently backed by DemonstrationEnvironmentalService using local rules and sample data.
 */
export interface EnvironmentalDataService {
  getDemonstrationConditionsForCity(city: PakistanCity): Promise<EnvironmentalConditions>;
  runAssessment(
    profile: InstallationProfile,
    environment: EnvironmentalConditions,
    referenceDate?: Date
  ): Promise<CleaningAssessmentResult>;
}
