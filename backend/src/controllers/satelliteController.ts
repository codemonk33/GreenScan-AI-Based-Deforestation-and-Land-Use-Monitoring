/**
 * GreenScan AI – Satellite Controller
 */
import { Request, Response } from 'express';
import { SatelliteEngine } from '../services/satelliteEngine';
import { ApiResponse, SatelliteTileMetadata } from '../types/api';
import { FIELDS_DATA_STORE } from './fieldController';

export class SatelliteController {
  /**
   * GET /api/v1/satellite/indices
   * Query multispectral indices for a specific field or coordinate
   */
  static getFieldIndices(req: Request, res: Response): void {
    const { fieldId, lat, lng, mission } = req.query;

    let latitude = 23.8103;
    let longitude = 90.4125;
    let source = (mission as any) || 'Sentinel-2';

    if (fieldId) {
      const field = FIELDS_DATA_STORE.find(f => f.id === fieldId);
      if (field) {
        latitude = field.centerCoordinates.lat;
        longitude = field.centerCoordinates.lng;
        source = field.satelliteSource;
      }
    } else if (lat && lng) {
      latitude = parseFloat(lat as string);
      longitude = parseFloat(lng as string);
    }

    const tileData = SatelliteEngine.getFieldSatelliteTile(latitude, longitude, source);

    const response: ApiResponse<SatelliteTileMetadata> = {
      success: true,
      data: tileData,
      meta: {
        timestamp: new Date().toISOString(),
        version: '1.0.0',
      },
    };

    res.json(response);
  }

  /**
   * POST /api/v1/satellite/calculate
   * Compute custom indices given raw spectral band reflectance values
   */
  static calculateCustomIndices(req: Request, res: Response): void {
    const { B02_Blue, B03_Green, B04_Red, B05_RedEdge1, B08_NIR, B11_SWIR1, B12_SWIR2 } = req.body;

    const bands = {
      B02_Blue: Number(B02_Blue) || 0.05,
      B03_Green: Number(B03_Green) || 0.08,
      B04_Red: Number(B04_Red) || 0.06,
      B05_RedEdge1: Number(B05_RedEdge1) || 0.22,
      B08_NIR: Number(B08_NIR) || 0.50,
      B11_SWIR1: Number(B11_SWIR1) || 0.15,
      B12_SWIR2: Number(B12_SWIR2) || 0.08,
    };

    const indices = SatelliteEngine.processSpectralBands(bands);
    const health = SatelliteEngine.evaluateFieldHealth(indices);

    res.json({
      success: true,
      data: {
        bands,
        indices,
        health,
      },
    });
  }
}
