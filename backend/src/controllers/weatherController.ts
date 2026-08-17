/**
 * GreenScan AI – Weather & Irrigation Controller
 */
import { Request, Response } from 'express';
import { IrrigationAdvisor } from '../services/irrigationAdvisor';
import { WeatherEngine } from '../services/weatherEngine';
import { ApiResponse, WeatherAdvisory } from '../types/api';
import { FIELDS_DATA_STORE } from './fieldController';

export class WeatherController {
  /**
   * GET /api/v1/weather/advisory/:fieldId
   */
  static getAdvisory(req: Request, res: Response): void {
    const { fieldId } = req.params;
    const field = FIELDS_DATA_STORE.find(f => f.id === fieldId) || FIELDS_DATA_STORE[0];

    const tempC = field.temperatureC;
    const humidity = 58;
    const windSpeed = field.windSpeedKmh;

    const et0 = WeatherEngine.calculateReferenceET0(tempC, humidity, windSpeed);
    const risks = WeatherEngine.assessAtmosphericRisks(tempC, windSpeed, humidity);

    const irrigation = IrrigationAdvisor.evaluateIrrigationNeed({
      cropId: field.cropType.toLowerCase().includes('wheat') ? 'wheat' : field.cropType.toLowerCase().includes('rice') ? 'rice' : 'soybean',
      soilMoisturePercent: field.soilMoisture,
      ndwi: field.healthStatus === 'optimal' ? 0.35 : 0.08,
      tempC,
      humidityPercent: humidity,
      windSpeedKmh: windSpeed,
      areaAcres: field.areaAcres,
      rainChancePercent: 5,
    });

    const advisory: WeatherAdvisory = {
      current: {
        temperatureC: tempC,
        feelsLikeC: tempC - 1,
        humidityPercent: humidity,
        windSpeedKmh: windSpeed,
        windDirection: 'NE',
        pressureHpa: field.pressureHpa,
        condition: 'Sunny with Clear Sky',
        conditionIcon: '☀️',
        uvIndex: 5,
      },
      evapotranspirationET0: et0,
      irrigationAdvisory: {
        needsWater: irrigation.needsWater,
        urgency: irrigation.urgency,
        recommendedVolumeLitersPerAcre: irrigation.recommendedVolumeLitersPerAcre,
        nextWateringWindow: irrigation.nextWateringWindow,
        advisoryText: irrigation.advisoryText,
      },
      frostRiskAlert: risks.frostRisk,
      heatStressAlert: risks.heatStress,
    };

    const response: ApiResponse<WeatherAdvisory> = {
      success: true,
      data: advisory,
      meta: {
        timestamp: new Date().toISOString(),
        version: '1.0.0',
      },
    };

    res.json(response);
  }
}
