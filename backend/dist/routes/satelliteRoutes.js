"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Satellite Routes
 */
const express_1 = require("express");
const satelliteController_1 = require("../controllers/satelliteController");
const router = (0, express_1.Router)();
router.get('/indices', satelliteController_1.SatelliteController.getFieldIndices);
router.post('/calculate', satelliteController_1.SatelliteController.calculateCustomIndices);
exports.default = router;
