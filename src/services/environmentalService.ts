import { calculateCleaningAssessment } from '../calculations/cleaningAssessment';
import { getCityDemonstrationProfile } from '../data/pakistanCities';
import { DEFAULT_ASSESSMENT_THRESHOLDS } from '../data/thresholds';
import {
  CleaningAssessmentResult,
  EnvironmentalConditions,
  EnvironmentalDataService,
  InstallationProfile,
  PakistanCity,
} from '../types/solar';

/**
 * Demonstration implementation of EnvironmentalDataService.
 * Designed with an async interface so a future Python FastAPI client can swap in
 * without changing UI components.
 */
export class DemonstrationEnvironmentalService implements EnvironmentalDataService {
  async getDemonstrationConditionsForCity(city: PakistanCity): Promise<EnvironmentalConditions> {
    const cityProfile = getCityDemonstrationProfile(city);
    return {
      aqi: cityProfile.defaultAqi,
      recentRainfallMm: cityProfile.defaultRainfallMm,
      weatherCondition: cityProfile.defaultWeather,
      updatedAt: 'Demonstration baseline · City preset',
      dataSourceLabel: `DEMONSTRATION DATA · ${cityProfile.city} representative profile`,
      isDemonstrationData: true,
    };
  }

  async runAssessment(
    profile: InstallationProfile,
    environment: EnvironmentalConditions,
    referenceDate?: Date
  ): Promise<CleaningAssessmentResult> {
    return calculateCleaningAssessment(
      { profile, environment, referenceDate },
      DEFAULT_ASSESSMENT_THRESHOLDS
    );
  }
}

export const environmentalService = new DemonstrationEnvironmentalService();
