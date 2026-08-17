/**
 * GreenScan AI – Backend API Type Contracts & Schemas
 */

export type HealthStatus = 'optimal' | 'warning' | 'critical';

export interface GeoCoordinate {
  lat: number;
  lng: number;
}

export interface GeoPolygon {
  type: 'Polygon';
  coordinates: number[][][]; // [ [ [lng, lat], [lng, lat], ... ] ]
}

export interface SpectralBands {
  B02_Blue: number;
  B03_Green: number;
  B04_Red: number;
  B05_RedEdge1: number;
  B08_NIR: number;
  B11_SWIR1: number;
  B12_SWIR2: number;
}

export interface SpectralIndices {
  ndvi: number; // Normalized Difference Vegetation Index: (NIR - Red) / (NIR + Red)
  ndwi: number; // Normalized Difference Water Index: (NIR - SWIR) / (NIR + SWIR)
  ndre: number; // Normalized Difference Red Edge: (NIR - RedEdge) / (NIR + RedEdge)
  evi: number;  // Enhanced Vegetation Index
}

export interface SatelliteTileMetadata {
  mission: 'Sentinel-2' | 'NASA GIBS' | 'Landsat 9' | 'Google Earth Engine';
  acquisitionTimestamp: string;
  cloudCoveragePercent: number;
  resolutionMeters: number;
  tileUrl: string;
  indices: SpectralIndices;
  healthEvaluation: {
    status: HealthStatus;
    scorePercent: number;
    canopyWaterStress: 'Low' | 'Moderate' | 'Severe';
    chlorophyllVigor: 'High' | 'Moderate' | 'Deficient';
  };
}

export interface SoilAnalysis {
  fieldId: string;
  phLevel: number;
  nitrogenMgKg: number;
  phosphorusMgKg: number;
  potassiumMgKg: number;
  organicMatterPercent: number;
  cationExchangeCapacity: number; // meq/100g
  soilMoisturePercent: number;
  soilTexture: 'Loamy' | 'Clay' | 'Sandy' | 'Silt Loam' | 'Peat';
  fertilityScore: number; // 0 - 100
  fertilityGrade: 'Grade A' | 'Grade B' | 'Grade C';
}

export interface CropRecommendation {
  cropId: string;
  cropName: string;
  cropEmoji: string;
  suitabilityScore: number; // 0 - 100
  ranking: number;
  rationale: string;
  estimatedYieldKgPerAcre: number;
  potentialRevenueEstimateUsd: number;
  fertilizerSchedule: {
    stage: string;
    product: string;
    dosageKgPerAcre: number;
    timingWeeks: number;
  }[];
  waterRequirement: {
    cycleDays: number;
    volumeMmPerCycle: number;
    criticalGrowthPeriods: string[];
  };
}

export interface WeatherAdvisory {
  current: {
    temperatureC: number;
    feelsLikeC: number;
    humidityPercent: number;
    windSpeedKmh: number;
    windDirection: string;
    pressureHpa: number;
    condition: string;
    conditionIcon: string;
    uvIndex: number;
  };
  evapotranspirationET0: number; // mm/day (Penman-Monteith)
  irrigationAdvisory: {
    needsWater: boolean;
    urgency: 'low' | 'moderate' | 'high';
    recommendedVolumeLitersPerAcre: number;
    nextWateringWindow: string;
    advisoryText: string;
  };
  frostRiskAlert: boolean;
  heatStressAlert: boolean;
}

export interface CultivatedFieldRecord {
  id: string;
  farmerId: string;
  name: string;
  code: string;
  cropType: string;
  cropEmoji: string;
  areaAcres: number;
  locationName: string;
  centerCoordinates: GeoCoordinate;
  boundary: GeoPolygon;
  healthStatus: HealthStatus;
  healthScore: number;
  soilQuality: number;
  soilMoisture: number;
  pestRisk: number;
  temperatureC: number;
  windSpeedKmh: number;
  pressureHpa: number;
  activitiesCount: number;
  statusLabel: string;
  satelliteLastUpdated: string;
  satelliteSource: 'Sentinel-2' | 'NASA GIBS' | 'Landsat 9' | 'Google Earth Engine';
  subSectors: {
    id: string;
    name: string;
    location: string;
    healthScore: number;
    status: HealthStatus;
  }[];
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    timestamp: string;
    version: string;
    executionTimeMs?: number;
  };
}
