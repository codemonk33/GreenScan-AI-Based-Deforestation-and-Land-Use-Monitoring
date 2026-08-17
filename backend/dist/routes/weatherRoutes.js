"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Weather & Irrigation Routes
 */
const express_1 = require("express");
const weatherController_1 = require("../controllers/weatherController");
const router = (0, express_1.Router)();
router.get('/advisory/:fieldId', weatherController_1.WeatherController.getAdvisory);
exports.default = router;
