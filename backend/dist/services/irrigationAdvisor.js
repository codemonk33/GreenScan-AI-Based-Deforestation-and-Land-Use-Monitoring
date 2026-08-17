"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IrrigationAdvisor = void 0;
/**
 * GreenScan AI – Smart Irrigation & Water Deficit Engine
 * Integrates ET0, Crop Coefficient Kc, Soil Moisture %, and NDWI Canopy Index
 */
const cropCatalogService_1 = require("./cropCatalogService");
const weatherEngine_1 = require("./weatherEngine");
class IrrigationAdvisor {
    /**
     * Calculate exact irrigation water deficit and next watering schedule
     */
    static evaluateIrrigationNeed(params) {
        const crop = cropCatalogService_1.CROP_DATABASE[params.cropId] || cropCatalogService_1.CROP_DATABASE.corn;
        const et0 = weatherEngine_1.WeatherEngine.calculateReferenceET0(params.tempC, params.humidityPercent, params.windSpeedKmh);
        // Crop Evapotranspiration: ETc = Kc * ET0
        const kc = crop.cropCoefficientKc.midSeason;
        const etcDailyMm = et0 * kc;
        const isRainingSoon = params.rainChancePercent > 65;
        const moistureDeficit = Math.max(0, 75 - params.soilMoisturePercent);
        let needsWater = false;
        let urgency = 'low';
        let advisoryText = '';
        if (isRainingSoon) {
            needsWater = false;
            urgency = 'low';
            advisoryText = `High chance of rainfall (${params.rainChancePercent}%). Hold artificial irrigation to conserve water and prevent root hypoxia.`;
        }
        else if (params.soilMoisturePercent < 45 || params.ndwi < 0.05) {
            needsWater = true;
            urgency = 'high';
            advisoryText = `Critical water deficit! Canopy moisture index (NDWI ${params.ndwi}) indicates severe transpiration stress. Water immediately.`;
        }
        else if (params.soilMoisturePercent < 65) {
            needsWater = true;
            urgency = 'moderate';
            advisoryText = `Soil moisture at ${params.soilMoisturePercent}%. Daily crop water use is ${etcDailyMm.toFixed(1)} mm/day. Schedule irrigation within 24-48 hours.`;
        }
        else {
            needsWater = false;
            urgency = 'low';
            advisoryText = `Soil moisture (${params.soilMoisturePercent}%) is optimal. Next scheduled cycle in ${crop.waterCycleDays} days.`;
        }
        // 1 mm water over 1 acre = ~4046.86 liters (approx 4,047 L)
        const recommendedVolumeLitersPerAcre = needsWater ? Math.round(moistureDeficit * 0.4 * 4047) : 0;
        return {
            needsWater,
            urgency,
            etcDailyMm: Number(etcDailyMm.toFixed(2)),
            referenceET0: et0,
            recommendedVolumeLitersPerAcre,
            totalFieldVolumeLiters: Math.round(recommendedVolumeLitersPerAcre * params.areaAcres),
            nextWateringWindow: urgency === 'high' ? 'Today (Early Evening 18:00 - 20:00)' : urgency === 'moderate' ? 'Tomorrow Morning (06:00 - 08:00)' : `In ${crop.waterCycleDays} days`,
            advisoryText,
        };
    }
}
exports.IrrigationAdvisor = IrrigationAdvisor;
