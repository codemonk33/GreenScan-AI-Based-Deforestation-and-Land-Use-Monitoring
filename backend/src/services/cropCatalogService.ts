/**
 * GreenScan AI – Agricultural Crop Knowledge Base & Modeling
 */

export interface CropProfile {
  id: string;
  name: string;
  emoji: string;
  optimalPhRange: [number, number];
  idealSoilTexture: string[];
  optimalTempRangeC: [number, number];
  nutrientDemand: {
    nitrogenRatio: number; // 0 - 1
    phosphorusRatio: number; // 0 - 1
    potassiumRatio: number; // 0 - 1
  };
  cropCoefficientKc: {
    initial: number;
    midSeason: number;
    harvest: number;
  };
  growingDays: number;
  expectedYieldKgPerAcre: number;
  marketPricePerKgUsd: number;
  waterRequirementCategory: 'Low' | 'Medium' | 'High';
  waterVolumeMmPerCycle: number;
  waterCycleDays: number;
  criticalStages: string[];
}

export const CROP_DATABASE: Record<string, CropProfile> = {
  corn: {
    id: 'corn',
    name: 'Sweet Hybrid Corn',
    emoji: '🌽',
    optimalPhRange: [6.0, 7.2],
    idealSoilTexture: ['Silt Loam', 'Loamy', 'Clay'],
    optimalTempRangeC: [18, 32],
    nutrientDemand: { nitrogenRatio: 0.9, phosphorusRatio: 0.7, potassiumRatio: 0.8 },
    cropCoefficientKc: { initial: 0.4, midSeason: 1.2, harvest: 0.6 },
    growingDays: 95,
    expectedYieldKgPerAcre: 4800,
    marketPricePerKgUsd: 0.28,
    waterRequirementCategory: 'Medium',
    waterVolumeMmPerCycle: 35,
    waterCycleDays: 3,
    criticalStages: ['Early Tasseling', 'Silking', 'Grain Filling'],
  },
  soybean: {
    id: 'soybean',
    name: 'High-Yield Soybeans',
    emoji: '🌱',
    optimalPhRange: [6.0, 7.0],
    idealSoilTexture: ['Loamy', 'Silt Loam'],
    optimalTempRangeC: [20, 30],
    nutrientDemand: { nitrogenRatio: 0.4, phosphorusRatio: 0.8, potassiumRatio: 0.7 },
    cropCoefficientKc: { initial: 0.4, midSeason: 1.15, harvest: 0.5 },
    growingDays: 110,
    expectedYieldKgPerAcre: 1950,
    marketPricePerKgUsd: 0.52,
    waterRequirementCategory: 'Medium',
    waterVolumeMmPerCycle: 30,
    waterCycleDays: 5,
    criticalStages: ['Flowering', 'Pod Development', 'Seed Enlargement'],
  },
  wheat: {
    id: 'wheat',
    name: 'Durum Amber Wheat',
    emoji: '🌾',
    optimalPhRange: [6.2, 7.5],
    idealSoilTexture: ['Silt Loam', 'Clay', 'Loamy'],
    optimalTempRangeC: [15, 25],
    nutrientDemand: { nitrogenRatio: 0.8, phosphorusRatio: 0.6, potassiumRatio: 0.5 },
    cropCoefficientKc: { initial: 0.3, midSeason: 1.15, harvest: 0.4 },
    growingDays: 120,
    expectedYieldKgPerAcre: 3400,
    marketPricePerKgUsd: 0.32,
    waterRequirementCategory: 'Medium',
    waterVolumeMmPerCycle: 28,
    waterCycleDays: 7,
    criticalStages: ['Crown Root Initiation', 'Tillering', 'Booting', 'Milk Stage'],
  },
  tomato: {
    id: 'tomato',
    name: 'Crimson Vine Tomato',
    emoji: '🍅',
    optimalPhRange: [6.0, 6.8],
    idealSoilTexture: ['Sandy Loam', 'Loamy'],
    optimalTempRangeC: [18, 28],
    nutrientDemand: { nitrogenRatio: 0.6, phosphorusRatio: 0.7, potassiumRatio: 0.95 },
    cropCoefficientKc: { initial: 0.6, midSeason: 1.15, harvest: 0.8 },
    growingDays: 80,
    expectedYieldKgPerAcre: 14000,
    marketPricePerKgUsd: 0.65,
    waterRequirementCategory: 'Medium',
    waterVolumeMmPerCycle: 25,
    waterCycleDays: 2,
    criticalStages: ['Flowering', 'Fruit Set', 'Fruit Enlargement'],
  },
  rice: {
    id: 'rice',
    name: 'Basmati Paddy Rice',
    emoji: '🌾',
    optimalPhRange: [5.5, 7.2],
    idealSoilTexture: ['Clay', 'Silt Loam'],
    optimalTempRangeC: [22, 36],
    nutrientDemand: { nitrogenRatio: 0.85, phosphorusRatio: 0.6, potassiumRatio: 0.75 },
    cropCoefficientKc: { initial: 1.05, midSeason: 1.20, harvest: 0.90 },
    growingDays: 130,
    expectedYieldKgPerAcre: 2600,
    marketPricePerKgUsd: 0.75,
    waterRequirementCategory: 'High',
    waterVolumeMmPerCycle: 60,
    waterCycleDays: 2,
    criticalStages: ['Panicle Initiation', 'Flowering', 'Milking'],
  },
  potato: {
    id: 'potato',
    name: 'Russet Gold Potato',
    emoji: '🥔',
    optimalPhRange: [5.2, 6.5],
    idealSoilTexture: ['Sandy Loam', 'Loamy'],
    optimalTempRangeC: [15, 24],
    nutrientDemand: { nitrogenRatio: 0.75, phosphorusRatio: 0.85, potassiumRatio: 0.95 },
    cropCoefficientKc: { initial: 0.5, midSeason: 1.15, harvest: 0.75 },
    growingDays: 100,
    expectedYieldKgPerAcre: 11000,
    marketPricePerKgUsd: 0.38,
    waterRequirementCategory: 'Medium',
    waterVolumeMmPerCycle: 30,
    waterCycleDays: 3,
    criticalStages: ['Stolonization', 'Tuber Initiation', 'Tuber Bulking'],
  },
  sunflower: {
    id: 'sunflower',
    name: 'Helianthus Oil Sunflower',
    emoji: '🌻',
    optimalPhRange: [6.0, 7.5],
    idealSoilTexture: ['Loamy', 'Sandy Loam', 'Clay'],
    optimalTempRangeC: [20, 30],
    nutrientDemand: { nitrogenRatio: 0.6, phosphorusRatio: 0.6, potassiumRatio: 0.8 },
    cropCoefficientKc: { initial: 0.35, midSeason: 1.15, harvest: 0.45 },
    growingDays: 90,
    expectedYieldKgPerAcre: 1400,
    marketPricePerKgUsd: 0.58,
    waterRequirementCategory: 'Low',
    waterVolumeMmPerCycle: 22,
    waterCycleDays: 6,
    criticalStages: ['Budding', 'Flowering', 'Seed Formation'],
  },
};
