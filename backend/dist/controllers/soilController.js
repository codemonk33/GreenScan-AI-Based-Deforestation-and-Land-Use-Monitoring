"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SoilController = void 0;
const soilEngine_1 = require("../services/soilEngine");
const fieldController_1 = require("./fieldController");
class SoilController {
    /**
     * GET /api/v1/soil/analysis/:fieldId
     */
    static getSoilAnalysis(req, res) {
        const { fieldId } = req.params;
        const field = fieldController_1.FIELDS_DATA_STORE.find(f => f.id === fieldId) || fieldController_1.FIELDS_DATA_STORE[0];
        const soilData = {
            phLevel: field.id === 'sunrise-rice-field-g2' ? 7.1 : 6.6,
            nitrogenMgKg: field.id === 'sunrise-rice-field-g2' ? 98 : 142,
            phosphorusMgKg: field.id === 'sunrise-rice-field-g2' ? 32 : 48,
            potassiumMgKg: field.id === 'sunrise-rice-field-g2' ? 160 : 210,
            organicMatterPercent: field.id === 'sunrise-rice-field-g2' ? 2.9 : 3.8,
            soilTexture: (field.id === 'sunrise-rice-field-g2' ? 'Clay' : 'Silt Loam'),
        };
        const evaluation = soilEngine_1.SoilEngine.evaluateSoilQuality(soilData);
        const result = {
            fieldId: field.id,
            phLevel: soilData.phLevel,
            nitrogenMgKg: soilData.nitrogenMgKg,
            phosphorusMgKg: soilData.phosphorusMgKg,
            potassiumMgKg: soilData.potassiumMgKg,
            organicMatterPercent: soilData.organicMatterPercent,
            cationExchangeCapacity: 22.4,
            soilMoisturePercent: field.soilMoisture,
            soilTexture: soilData.soilTexture,
            fertilityScore: evaluation.score,
            fertilityGrade: evaluation.grade,
        };
        const response = {
            success: true,
            data: result,
            meta: {
                timestamp: new Date().toISOString(),
                version: '1.0.0',
            },
        };
        res.json(response);
    }
    /**
     * GET /api/v1/soil/recommendations/:fieldId
     * What to Grow AI recommendations
     */
    static getRecommendations(req, res) {
        const { fieldId } = req.params;
        const field = fieldController_1.FIELDS_DATA_STORE.find(f => f.id === fieldId) || fieldController_1.FIELDS_DATA_STORE[0];
        const soilAnalysis = {
            fieldId: field.id,
            phLevel: 6.6,
            nitrogenMgKg: 142,
            phosphorusMgKg: 48,
            potassiumMgKg: 210,
            organicMatterPercent: 3.8,
            cationExchangeCapacity: 22.4,
            soilMoisturePercent: field.soilMoisture,
            soilTexture: 'Silt Loam',
            fertilityScore: 88,
            fertilityGrade: 'Grade A',
        };
        const recommendations = soilEngine_1.SoilEngine.rankCropRecommendations(soilAnalysis, field.temperatureC);
        const response = {
            success: true,
            data: recommendations,
            meta: {
                timestamp: new Date().toISOString(),
                version: '1.0.0',
            },
        };
        res.json(response);
    }
}
exports.SoilController = SoilController;
