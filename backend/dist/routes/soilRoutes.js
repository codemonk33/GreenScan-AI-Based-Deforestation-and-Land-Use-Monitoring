"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Soil Routes
 */
const express_1 = require("express");
const soilController_1 = require("../controllers/soilController");
const router = (0, express_1.Router)();
router.get('/analysis/:fieldId', soilController_1.SoilController.getSoilAnalysis);
router.get('/recommendations/:fieldId', soilController_1.SoilController.getRecommendations);
exports.default = router;
