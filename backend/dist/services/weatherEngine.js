"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherEngine = void 0;
/**
 * GreenScan AI – Agro-Meteorological Engine
 * Computes Penman-Monteith Reference Evapotranspiration (ET0) and weather forecast analysis
 */
class WeatherEngine {
    /**
     * Simplified FAO-56 Penman-Monteith Reference Evapotranspiration (ET0 in mm/day)
     * ET0 = 0.408 * Delta * (Rn - G) + gamma * (900 / (T + 273)) * u2 * (es - ea) / (Delta + gamma * (1 + 0.34 * u2))
     */
    static calculateReferenceET0(tempC, humidityPercent, windSpeedKmh, solarRadMjM2 = 22) {
        const u2 = (windSpeedKmh * 1000) / 3600; // convert km/h to m/s
        const t = tempC;
        const es = 0.6108 * Math.exp((17.27 * t) / (t + 237.3)); // Saturation vapor pressure
        const ea = es * (humidityPercent / 100); // Actual vapor pressure
        // Simplified approximation for daily ET0
        const et0 = (0.0023 * (tempC + 17.8) * Math.sqrt(25 - tempC + 10) * solarRadMjM2) / 2.45 + (0.05 * u2 * (es - ea));
        return Number(Math.max(1.2, Math.min(8.5, et0)).toFixed(2));
    }
    /**
     * Evaluates atmospheric risks (frost, heat wave, severe storm)
     */
    static assessAtmosphericRisks(tempC, windSpeedKmh, humidityPercent) {
        return {
            frostRisk: tempC <= 3,
            heatStress: tempC >= 35 && humidityPercent < 35,
            highWindRisk: windSpeedKmh > 35,
            advisoryMessage: tempC <= 3
                ? '⚠️ Frost alert: Temperature approaching freezing point. Cover sensitive seedlings.'
                : tempC >= 35
                    ? '🔥 Extreme heat stress alert: Soil evaporation rate critical. Plan evening hydration.'
                    : windSpeedKmh > 35
                        ? '💨 High wind warning: Avoid drone or tractor spraying today.'
                        : '✅ Optimal micro-climate conditions across field sectors.',
        };
    }
}
exports.WeatherEngine = WeatherEngine;
