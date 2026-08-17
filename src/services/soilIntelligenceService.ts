/**
 * GreenScan AI – Soil Intelligence & "What to Grow" Advisor Engine
 */
import { FARM_PRODUCES } from '../data/mockAgriData';
import { SoilMetrics, SoilRecommendation } from '../types/agri';

export class SoilIntelligenceService {
  /**
   * Calculate overall soil fertility index (0 - 100)
   */
  static computeFertilityScore(soil: SoilMetrics): number {
    let score = 50;

    // pH balance (ideal 6.0 - 7.2)
    if (soil.phLevel >= 6.2 && soil.phLevel <= 7.0) {
      score += 20;
    } else if (soil.phLevel >= 5.5 && soil.phLevel <= 7.8) {
      score += 10;
    }

    // Nitrogen (mg/kg)
    if (soil.nitrogen >= 120) { score += 10; }
    else if (soil.nitrogen >= 80) { score += 5; }

    // Phosphorus (mg/kg)
    if (soil.phosphorus >= 35) { score += 10; }
    else if (soil.phosphorus >= 20) { score += 5; }

    // Potassium (mg/kg)
    if (soil.potassium >= 180) { score += 10; }
    else if (soil.potassium >= 120) { score += 5; }

    return Math.min(100, Math.max(0, score));
  }

  /**
   * Recommend optimal crops given current soil metrics & season
   */
  static recommendCrops(soil: SoilMetrics): SoilRecommendation[] {
    return FARM_PRODUCES.map(produce => {
      let match = 70;
      let reason = 'Compatible with local soil condition.';

      if (produce.id === 'corn' && soil.nitrogen > 110) {
        match = 96;
        reason = `Rich Nitrogen (${soil.nitrogen} mg/kg) & pH ${soil.phLevel} are ideal for rapid corn development.`;
      } else if (produce.id === 'rice' && (soil.soilType === 'Clay' || soil.soilType === 'Silt Loam')) {
        match = 94;
        reason = `${soil.soilType} retains water efficiently for paddy growth with minimal seepage.`;
      } else if (produce.id === 'tomato' && soil.phLevel >= 6.0 && soil.phLevel <= 6.8) {
        match = 88;
        reason = `Slightly acidic pH ${soil.phLevel} and balanced potassium (${soil.potassium} mg/kg) maximize fruit quality.`;
      } else if (produce.id === 'potato' && soil.soilType === 'Loamy') {
        match = 89;
        reason = 'Loamy porosity allows uniform tuber expansion and prevents rot.';
      } else if (produce.id === 'sunflower' && soil.moisturePercentage < 60) {
        match = 85;
        reason = 'Deep taproots thrive in moderate-to-low moisture and high sunlight.';
      } else {
        match = produce.suitabilityScore;
      }

      return {
        cropId: produce.id,
        cropName: produce.name,
        emoji: produce.emoji,
        suitabilityScore: match,
        matchReason: reason,
        estimatedYieldKgPerAcre: produce.id === 'potato' ? 11000 : produce.id === 'corn' ? 4800 : 2500,
        fertilizerAdvice: `Maintain balanced N-P-K (current: ${soil.nitrogen}-${soil.phosphorus}-${soil.potassium}).`,
        waterSchedule: produce.waterRequirement === 'High' ? 'Every 2 days' : 'Every 4-5 days',
      };
    }).sort((a, b) => b.suitabilityScore - a.suitabilityScore);
  }
}
