"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoilEngine = void 0;
const cropCatalogService_1 = require("./cropCatalogService");
class SoilEngine {
    /**
     * Calculate overall soil fertility index (0 - 100) & Grade
     */
    static evaluateSoilQuality(soil) {
        let score = 40;
        // 1. pH Score (20% weight)
        if (soil.phLevel >= 6.2 && soil.phLevel <= 7.2) {
            score += 20;
        }
        else if (soil.phLevel >= 5.5 && soil.phLevel <= 7.8) {
            score += 12;
        }
        else {
            score += 4;
        }
        // 2. Nitrogen (15% weight)
        if (soil.nitrogenMgKg >= 120) {
            score += 15;
        }
        else if (soil.nitrogenMgKg >= 80) {
            score += 10;
        }
        else {
            score += 4;
        }
        // 3. Phosphorus (15% weight)
        if (soil.phosphorusMgKg >= 40) {
            score += 15;
        }
        else if (soil.phosphorusMgKg >= 25) {
            score += 9;
        }
        else {
            score += 3;
        }
        // 4. Potassium (15% weight)
        if (soil.potassiumMgKg >= 180) {
            score += 15;
        }
        else if (soil.potassiumMgKg >= 120) {
            score += 9;
        }
        else {
            score += 3;
        }
        // 5. Organic Matter (15% weight)
        if (soil.organicMatterPercent >= 3.5) {
            score += 15;
        }
        else if (soil.organicMatterPercent >= 2.0) {
            score += 10;
        }
        else {
            score += 5;
        }
        const finalScore = Math.min(100, Math.max(10, score));
        const grade = finalScore >= 80 ? 'Grade A' : finalScore >= 60 ? 'Grade B' : 'Grade C';
        return { score: finalScore, grade };
    }
    /**
     * "What to Grow" AI Matching Algorithm
     * Scores each crop based on pH tolerance, NPK availability, soil texture, and season.
     */
    static rankCropRecommendations(soil, currentAvgTempC = 22) {
        const crops = Object.values(cropCatalogService_1.CROP_DATABASE);
        const scoredCrops = crops.map(crop => {
            let score = 50;
            const reasons = [];
            // 1. pH Match (Weight 25%)
            const [minPh, maxPh] = crop.optimalPhRange;
            if (soil.phLevel >= minPh && soil.phLevel <= maxPh) {
                score += 25;
                reasons.push(`Optimal pH ${soil.phLevel} matches required range (${minPh} - ${maxPh}).`);
            }
            else {
                const phDiff = Math.min(Math.abs(soil.phLevel - minPh), Math.abs(soil.phLevel - maxPh));
                score += Math.max(0, 25 - phDiff * 15);
            }
            // 2. Soil Texture Match (Weight 25%)
            if (crop.idealSoilTexture.includes(soil.soilTexture)) {
                score += 25;
                reasons.push(`${soil.soilTexture} texture provides the ideal aeration and root penetration.`);
            }
            else {
                score += 10;
            }
            // 3. Nutrient Match (Weight 25%)
            const nAdequate = (soil.nitrogenMgKg / 140) * crop.nutrientDemand.nitrogenRatio;
            const pAdequate = (soil.phosphorusMgKg / 45) * crop.nutrientDemand.phosphorusRatio;
            const kAdequate = (soil.potassiumMgKg / 200) * crop.nutrientDemand.potassiumRatio;
            const nutrientScore = Math.min(25, ((nAdequate + pAdequate + kAdequate) / 3) * 25);
            score += nutrientScore;
            // 4. Temperature Match (Weight 25%)
            const [minTemp, maxTemp] = crop.optimalTempRangeC;
            if (currentAvgTempC >= minTemp && currentAvgTempC <= maxTemp) {
                score += 25;
            }
            else {
                score += 12;
            }
            const finalSuitability = Math.min(99, Math.round(score));
            const estYield = crop.expectedYieldKgPerAcre * (finalSuitability / 100);
            const revenue = Math.round(estYield * crop.marketPricePerKgUsd);
            return {
                cropId: crop.id,
                cropName: crop.name,
                cropEmoji: crop.emoji,
                suitabilityScore: finalSuitability,
                ranking: 0,
                rationale: reasons.join(' ') || `Well balanced for ${soil.soilTexture} soil under current climate conditions.`,
                estimatedYieldKgPerAcre: Math.round(estYield),
                potentialRevenueEstimateUsd: revenue,
                fertilizerSchedule: this.generateFertilizerSchedule(crop, soil),
                waterRequirement: {
                    cycleDays: crop.waterCycleDays,
                    volumeMmPerCycle: crop.waterVolumeMmPerCycle,
                    criticalGrowthPeriods: crop.criticalStages,
                },
            };
        });
        // Sort descending by suitability score and assign ranks
        scoredCrops.sort((a, b) => b.suitabilityScore - a.suitabilityScore);
        return scoredCrops.map((c, idx) => ({ ...c, ranking: idx + 1 }));
    }
    static generateFertilizerSchedule(crop, soil) {
        return [
            {
                stage: 'Basal / Sowing',
                product: 'Bio-Organic Compost + Single Super Phosphate (SSP)',
                dosageKgPerAcre: 50,
                timingWeeks: 0,
            },
            {
                stage: 'Vegetative Growth',
                product: `Urea / N-Booster (Adjusted for ${soil.nitrogenMgKg} mg/kg baseline)`,
                dosageKgPerAcre: 35,
                timingWeeks: 3,
            },
            {
                stage: 'Flowering / Tuber Initiation',
                product: 'Muriate of Potash (MOP) + Micronutrient Foliar Spray',
                dosageKgPerAcre: 25,
                timingWeeks: 6,
            },
        ];
    }
}
exports.SoilEngine = SoilEngine;
