/**
 * GreenScan AI – Weather & Climate Intelligence Service
 */
import { WeatherMetrics } from '../types/agri';

export class WeatherService {
  static getIrrigationAdvisory(weather: WeatherMetrics, soilMoisture: number): {
    needsWater: boolean;
    urgency: 'low' | 'moderate' | 'high';
    advice: string;
  } {
    if (weather.precipitationChance > 70) {
      return {
        needsWater: false,
        urgency: 'low',
        advice: `Rain predicted (${weather.precipitationChance}% chance). Hold off on artificial irrigation to prevent waterlogging.`,
      };
    }

    if (soilMoisture < 45 || (weather.temperatureC > 30 && soilMoisture < 55)) {
      return {
        needsWater: true,
        urgency: 'high',
        advice: `Moisture at ${soilMoisture}% under ${weather.temperatureC}°C heat. Irrigate early morning or dusk to minimize evapotranspiration.`,
      };
    }

    if (soilMoisture < 65) {
      return {
        needsWater: true,
        urgency: 'moderate',
        advice: `Moisture level is at ${soilMoisture}%. Schedule light irrigation within 24–48 hours.`,
      };
    }

    return {
      needsWater: false,
      urgency: 'low',
      advice: `Soil moisture (${soilMoisture}%) is in the optimal range. No irrigation required today.`,
    };
  }
}
