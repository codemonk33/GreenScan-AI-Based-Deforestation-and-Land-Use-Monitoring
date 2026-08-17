"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SatelliteEngine = void 0;
class SatelliteEngine {
    /**
     * Compute NDVI: (NIR - Red) / (NIR + Red)
     * Measures green vegetation density and plant health vigor
     */
    static computeNDVI(nir, red) {
        const denom = nir + red;
        if (denom === 0) {
            return 0;
        }
        const val = (nir - red) / denom;
        return Number(Math.max(-1, Math.min(1, val)).toFixed(3));
    }
    /**
     * Compute NDWI (Gao 1996): (NIR - SWIR) / (NIR + SWIR)
     * Measures canopy liquid water content & water stress
     */
    static computeNDWI(nir, swir) {
        const denom = nir + swir;
        if (denom === 0) {
            return 0;
        }
        const val = (nir - swir) / denom;
        return Number(Math.max(-1, Math.min(1, val)).toFixed(3));
    }
    /**
     * Compute NDRE (RedEdge Chlorophyll): (NIR - RedEdge) / (NIR + RedEdge)
     * Effective for dense crops (Corn, Wheat, Sugarcane) where NDVI saturates
     */
    static computeNDRE(nir, redEdge) {
        const denom = nir + redEdge;
        if (denom === 0) {
            return 0;
        }
        const val = (nir - redEdge) / denom;
        return Number(Math.max(-1, Math.min(1, val)).toFixed(3));
    }
    /**
     * Compute EVI (Enhanced Vegetation Index)
     * Reduces atmospheric aerosol influences & background soil reflection
     */
    static computeEVI(nir, red, blue) {
        const denom = nir + 6 * red - 7.5 * blue + 1;
        if (denom === 0) {
            return 0;
        }
        const val = 2.5 * ((nir - red) / denom);
        return Number(Math.max(-1, Math.min(1, val)).toFixed(3));
    }
    /**
     * Process raw multispectral bands into comprehensive indices
     */
    static processSpectralBands(bands) {
        return {
            ndvi: this.computeNDVI(bands.B08_NIR, bands.B04_Red),
            ndwi: this.computeNDWI(bands.B08_NIR, bands.B11_SWIR1),
            ndre: this.computeNDRE(bands.B08_NIR, bands.B05_RedEdge1),
            evi: this.computeEVI(bands.B08_NIR, bands.B04_Red, bands.B02_Blue),
        };
    }
    /**
     * Evaluate health status from spectral indices
     */
    static evaluateFieldHealth(indices) {
        const { ndvi, ndwi, ndre } = indices;
        const score = Math.round(ndvi * 100);
        let status = 'optimal';
        let waterStress = 'Low';
        let chlorophyll = 'High';
        if (ndwi < 0.0) {
            waterStress = 'Severe';
        }
        else if (ndwi < 0.25) {
            waterStress = 'Moderate';
        }
        if (ndre < 0.40) {
            chlorophyll = 'Deficient';
        }
        else if (ndre < 0.65) {
            chlorophyll = 'Moderate';
        }
        if (ndvi >= 0.75 && waterStress === 'Low') {
            status = 'optimal';
        }
        else if (ndvi >= 0.50 || waterStress === 'Moderate') {
            status = 'warning';
        }
        else {
            status = 'critical';
        }
        return {
            status,
            scorePercent: Math.max(15, Math.min(99, score)),
            canopyWaterStress: waterStress,
            chlorophyllVigor: chlorophyll,
        };
    }
    /**
     * Fetch satellite scene metadata for a given coordinates bounding box
     */
    static getFieldSatelliteTile(lat, lng, source = 'Sentinel-2') {
        // Realistic multi-spectral bands sample
        const bands = {
            B02_Blue: 0.045,
            B03_Green: 0.078,
            B04_Red: 0.052,
            B05_RedEdge1: 0.210,
            B08_NIR: 0.485,
            B11_SWIR1: 0.160,
            B12_SWIR2: 0.090,
        };
        const indices = this.processSpectralBands(bands);
        const healthEvaluation = this.evaluateFieldHealth(indices);
        return {
            mission: source,
            acquisitionTimestamp: new Date().toISOString(),
            cloudCoveragePercent: 2.1,
            resolutionMeters: source === 'Sentinel-2' ? 10 : source === 'Landsat 9' ? 30 : 250,
            tileUrl: `https://tiles.greenscan.ai/v1/processed/${source.toLowerCase()}/${lat.toFixed(4)}_${lng.toFixed(4)}.png`,
            indices,
            healthEvaluation,
        };
    }
}
exports.SatelliteEngine = SatelliteEngine;
