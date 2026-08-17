/**
 * GreenScan AI – Satellite Imagery & Multispectral Analytics Service
 * Interfaces with Sentinel-2 (Copernicus), NASA GIBS, and Landsat 8/9
 */
import { HealthStatus, SpectralIndices } from '../types/agri';

export class SatelliteService {
  /**
   * Calculate NDVI: (NIR - Red) / (NIR + Red)
   * Sentinel-2 Bands: (B8 - B4) / (B8 + B4)
   */
  static calculateNdvi(nir: number, red: number): number {
    const sum = nir + red;
    if (sum === 0) { return 0; }
    const val = (nir - red) / sum;
    return Math.round(Math.max(-1, Math.min(1, val)) * 100) / 100;
  }

  /**
   * Calculate NDWI: (NIR - SWIR) / (NIR + SWIR)
   * Normalized Difference Water Index for crop canopy moisture & water stress
   */
  static calculateNdwi(nir: number, swir: number): number {
    const sum = nir + swir;
    if (sum === 0) { return 0; }
    const val = (nir - swir) / sum;
    return Math.round(Math.max(-1, Math.min(1, val)) * 100) / 100;
  }

  /**
   * Evaluate Health Status from Spectral Indices
   */
  static evaluateHealth(spectral: SpectralIndices): {
    status: HealthStatus;
    score: number;
    description: string;
    irrigationUrgent: boolean;
  } {
    const { ndvi, ndwi } = spectral;
    const healthScore = Math.round(ndvi * 100);

    if (ndvi >= 0.75 && ndwi >= 0.25) {
      return {
        status: 'optimal',
        score: healthScore,
        description: 'Vigorous chlorophyll density, optimal canopy moisture',
        irrigationUrgent: false,
      };
    }

    if (ndvi >= 0.50 || (ndwi >= 0.05 && ndwi < 0.25)) {
      return {
        status: 'warning',
        score: healthScore,
        description: 'Mild water deficit or sparse canopy density detected',
        irrigationUrgent: ndwi < 0.15,
      };
    }

    return {
      status: 'critical',
      score: Math.max(20, healthScore),
      description: 'Severe crop stress, potential dehydration or disease infestation',
      irrigationUrgent: true,
    };
  }

  /**
   * Returns satellite mission information and resolution details
   */
  static getMissionCapabilities(source: 'Sentinel-2' | 'NASA GIBS' | 'Landsat 9' | 'Google Earth Engine') {
    switch (source) {
      case 'Sentinel-2':
        return {
          revisitDays: 5,
          spatialResolution: '10m - 20m per pixel',
          bestFor: 'NDVI crop health, chlorophyll & vegetation vigor',
          provider: 'ESA Copernicus / Sentinel Hub',
        };
      case 'NASA GIBS':
        return {
          revisitDays: 1,
          spatialResolution: '250m - 1km per pixel',
          bestFor: 'Daily thermal anomalies, weather, wildfire & smoke',
          provider: 'NASA EOSDIS Worldview',
        };
      case 'Landsat 9':
        return {
          revisitDays: 8,
          spatialResolution: '30m per pixel',
          bestFor: 'Long-term land use, thermal band surface temperature',
          provider: 'USGS / NASA',
        };
      case 'Google Earth Engine':
        return {
          revisitDays: 5,
          spatialResolution: '10m - 30m multi-layer',
          bestFor: 'Multi-year geospatial time series & custom algorithms',
          provider: 'Google Earth Engine Cloud API',
        };
    }
  }
}
