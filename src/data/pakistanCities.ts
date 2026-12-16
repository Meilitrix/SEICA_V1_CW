import { CityDemonstrationProfile, PakistanCity } from '../types/solar';

export const PAKISTAN_CITIES: CityDemonstrationProfile[] = [
  {
    city: 'Islamabad',
    provinceOrTerritory: 'Islamabad Capital Territory',
    climateNote: 'Foothill climate with periodic rain showers and seasonal pollen or dry spells.',
    defaultAqi: 88,
    defaultRainfallMm: 14.5,
    defaultWeather: 'partly_cloudy',
  },
  {
    city: 'Rawalpindi',
    provinceOrTerritory: 'Punjab',
    climateNote: 'Urban corridor adjacent to Islamabad with moderate traffic particulates and seasonal rain.',
    defaultAqi: 118,
    defaultRainfallMm: 11.0,
    defaultWeather: 'partly_cloudy',
  },
  {
    city: 'Lahore',
    provinceOrTerritory: 'Punjab',
    climateNote: 'Dense urban basin with frequent elevated ambient AQI during dry autumn and winter months.',
    defaultAqi: 196,
    defaultRainfallMm: 1.5,
    defaultWeather: 'hazy_dusty',
  },
  {
    city: 'Peshawar',
    provinceOrTerritory: 'Khyber Pakhtunkhwa',
    climateNote: 'Valley geography where suspended urban dust and dry spells can accumulate between showers.',
    defaultAqi: 162,
    defaultRainfallMm: 3.0,
    defaultWeather: 'hazy_dusty',
  },
  {
    city: 'Karachi',
    provinceOrTerritory: 'Sindh',
    climateNote: 'Coastal humidity and sea breeze mixed with urban dust and long dry stretches outside monsoon.',
    defaultAqi: 134,
    defaultRainfallMm: 0.5,
    defaultWeather: 'clear_dry',
  },
  {
    city: 'Quetta',
    provinceOrTerritory: 'Balochistan',
    climateNote: 'High-altitude arid plateau with crisp air, windborne mineral dust, and low annual rainfall.',
    defaultAqi: 112,
    defaultRainfallMm: 0.0,
    defaultWeather: 'clear_dry',
  },
  {
    city: 'Multan',
    provinceOrTerritory: 'Punjab',
    climateNote: 'Warm southern plains with low rainfall and periodic agricultural or windborne dust.',
    defaultAqi: 184,
    defaultRainfallMm: 0.0,
    defaultWeather: 'hazy_dusty',
  },
  {
    city: 'Faisalabad',
    provinceOrTerritory: 'Punjab',
    climateNote: 'Industrial plains center with elevated seasonal particulates and extended dry periods.',
    defaultAqi: 175,
    defaultRainfallMm: 2.0,
    defaultWeather: 'hazy_dusty',
  },
  {
    city: 'Hyderabad',
    provinceOrTerritory: 'Sindh',
    climateNote: 'Breezy arid plains with steady wind exposure and sparse rainfall outside monsoon.',
    defaultAqi: 128,
    defaultRainfallMm: 0.0,
    defaultWeather: 'clear_dry',
  },
  {
    city: 'Sialkot',
    provinceOrTerritory: 'Punjab',
    climateNote: 'Northern Punjab plains with higher seasonal rainfall than central Punjab and moderate haze.',
    defaultAqi: 142,
    defaultRainfallMm: 9.5,
    defaultWeather: 'partly_cloudy',
  },
  {
    city: 'Abbottabad',
    provinceOrTerritory: 'Khyber Pakhtunkhwa',
    climateNote: 'Mountain valley with lower ambient particulate levels and more frequent natural rain showers.',
    defaultAqi: 54,
    defaultRainfallMm: 22.0,
    defaultWeather: 'light_rain',
  },
];

export function getCityDemonstrationProfile(city: PakistanCity): CityDemonstrationProfile {
  return PAKISTAN_CITIES.find((entry) => entry.city === city) ?? PAKISTAN_CITIES[0];
}
