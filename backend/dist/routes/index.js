"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – API Route Aggregator
 */
const express_1 = require("express");
const authRoutes_1 = __importDefault(require("./authRoutes"));
const fieldRoutes_1 = __importDefault(require("./fieldRoutes"));
const satelliteRoutes_1 = __importDefault(require("./satelliteRoutes"));
const soilRoutes_1 = __importDefault(require("./soilRoutes"));
const weatherRoutes_1 = __importDefault(require("./weatherRoutes"));
const router = (0, express_1.Router)();
router.use('/auth', authRoutes_1.default);
router.use('/fields', fieldRoutes_1.default);
router.use('/satellite', satelliteRoutes_1.default);
router.use('/soil', soilRoutes_1.default);
router.use('/weather', weatherRoutes_1.default);
exports.default = router;
