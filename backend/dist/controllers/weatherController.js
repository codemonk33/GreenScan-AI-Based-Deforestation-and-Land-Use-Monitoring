"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherController = void 0;
const irrigationAdvisor_1 = require("../services/irrigationAdvisor");
const weatherEngine_1 = require("../services/weatherEngine");
const fieldController_1 = require("./fieldController");
class WeatherController {
    /**
     * GET /api/v1/weather/advisory/:fieldId
     */
    static getAdvisory(req, res) {
        const { fieldId } = req.params;
        const field = fieldController_1.FIELDS_DATA_STORE.find(f => f.id === fieldId) || fieldController_1.FIELDS_DATA_STORE[0];
        const tempC = field.temperatureC;
        const humidity = 58;
        const windSpeed = field.windSpeedKmh;
        const et0 = weatherEngine_1.WeatherEngine.calculateReferenceET0(tempC, humidity, windSpeed);
        const risks = weatherEngine_1.WeatherEngine.assessAtmosphericRisks(tempC, windSpeed, humidity);
        const irrigation = irrigationAdvisor_1.IrrigationAdvisor.evaluateIrrigationNeed({
            cropId: field.cropType.toLowerCase().includes('wheat') ? 'wheat' : field.cropType.toLowerCase().includes('rice') ? 'rice' : 'soybean',
            soilMoisturePercent: field.soilMoisture,
            ndwi: field.healthStatus === 'optimal' ? 0.35 : 0.08,
            tempC,
            humidityPercent: humidity,
            windSpeedKmh: windSpeed,
            areaAcres: field.areaAcres,
            rainChancePercent: 5,
        });
        const advisory = {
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
        const response = {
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
exports.WeatherController = WeatherController;
