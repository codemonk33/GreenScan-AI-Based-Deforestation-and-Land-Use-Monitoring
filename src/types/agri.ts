/**
 * GreenScan AI – AgriTech Core Type Definitions
 */

export type HealthStatus = 'optimal' | 'warning' | 'critical';

export interface SpectralIndices {
  ndvi: number; // Normalized Difference Vegetation Index (0.0 to 1.0)
  ndwi: number; // Normalized Difference Water Index (-1.0 to 1.0)
  ndre: number; // Normalized Difference Red Edge (chlorophyll)
  evi: number;  // Enhanced Vegetation Index
}

export interface SoilMetrics {
  qualityScore: number; // 0 - 100%
  moisturePercentage: number; // 0 - 100%
  phLevel: number; // e.g. 6.5
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  organicMatter: number; // %
  soilType: 'Loamy' | 'Clay' | 'Sandy' | 'Silt Loam' | 'Peat';
}

export interface WeatherMetrics {
  temperatureC: number;
  feelsLikeC: number;
  condition: string;
  conditionIcon: string;
  windSpeedKmh: number;
  windDirection: string;
  barometricPressureHpa: number;
  humidityPercentage: number;
  precipitationChance: number;
  uvIndex: number;
}

export interface CropInfo {
  id: string;
  name: string;
  variety?: string;
  plantedDate: string;
  growthStage: 'Germination' | 'Vegetative' | 'Flowering' | 'Ripening' | 'Ready for Harvest';
  progressPercent: number;
  healthStatus: HealthStatus;
  pestRiskPercentage: number;
  irrigationNeeded: boolean;
  irrigationRecommendation: string;
}

export interface CultivatedField {
  id: string;
  name: string;
  code: string; // e.g., "Field A1", "North Field Alpha"
  cropType: string;
  cropEmoji: string;
  areaAcres: number;
  locationName: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  healthStatus: HealthStatus;
  healthScore: number; // e.g. 96%
  soilQuality: number; // e.g. 88%
  soilMoisture: number; // e.g. 82% or 68%
  pestRisk: number; // e.g. 10%
  temperatureC: number; // e.g. 24°C
  windSpeedKmh: number; // e.g. 6.2 km/h
  pressureHpa: number; // e.g. 450 hpa / 1013 hpa
  activitiesCount: number; // e.g. 4 Activities
  statusLabel: string; // e.g. "Ready for Harvest", "Optimal Growth", "Irrigation Alert"
  spectral: SpectralIndices;
  soil: SoilMetrics;
  weather: WeatherMetrics;
  satelliteLastUpdated: string; // e.g. "Sentinel-2 • 4h ago"
  satelliteSource: 'Sentinel-2' | 'NASA GIBS' | 'Landsat 9' | 'Google Earth Engine';
  subSectors?: {
    id: string;
    name: string;
    location: string;
    healthScore: number;
    status: HealthStatus;
  }[];
}

export interface ProduceCategory {
  id: string;
  name: string;
  emoji: string;
  idealSoil: string;
  optimalTempRange: string;
  waterRequirement: 'Low' | 'Medium' | 'High';
  growingSeason: string;
  suitabilityScore: number; // 0 - 100%
}

export interface SoilRecommendation {
  cropId: string;
  cropName: string;
  emoji: string;
  suitabilityScore: number;
  matchReason: string;
  estimatedYieldKgPerAcre: number;
  fertilizerAdvice: string;
  waterSchedule: string;
}
