"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SatelliteController = void 0;
const satelliteEngine_1 = require("../services/satelliteEngine");
const fieldController_1 = require("./fieldController");
class SatelliteController {
    /**
     * GET /api/v1/satellite/indices
     * Query multispectral indices for a specific field or coordinate
     */
    static getFieldIndices(req, res) {
        const { fieldId, lat, lng, mission } = req.query;
        let latitude = 23.8103;
        let longitude = 90.4125;
        let source = mission || 'Sentinel-2';
        if (fieldId) {
            const field = fieldController_1.FIELDS_DATA_STORE.find(f => f.id === fieldId);
            if (field) {
                latitude = field.centerCoordinates.lat;
                longitude = field.centerCoordinates.lng;
                source = field.satelliteSource;
            }
        }
        else if (lat && lng) {
            latitude = parseFloat(lat);
            longitude = parseFloat(lng);
        }
        const tileData = satelliteEngine_1.SatelliteEngine.getFieldSatelliteTile(latitude, longitude, source);
        const response = {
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
    static calculateCustomIndices(req, res) {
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
        const indices = satelliteEngine_1.SatelliteEngine.processSpectralBands(bands);
        const health = satelliteEngine_1.SatelliteEngine.evaluateFieldHealth(indices);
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
exports.SatelliteController = SatelliteController;
