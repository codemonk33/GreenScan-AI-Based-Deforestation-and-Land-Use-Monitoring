"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
/**
 * GreenScan AI – Express Application Setup
 */
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const errorHandler_1 = require("./middleware/errorHandler");
const requestLogger_1 = require("./middleware/requestLogger");
const routes_1 = __importDefault(require("./routes"));
function createApp() {
    const app = (0, express_1.default)();
    // Core Middlewares
    app.use((0, cors_1.default)({ origin: config_1.config.corsOrigin }));
    app.use(express_1.default.json());
    app.use(express_1.default.urlencoded({ extended: true }));
    app.use(requestLogger_1.requestLogger);
    // Health Check & System Status
    app.get('/health', (_req, res) => {
        res.json({
            status: 'HEALTHY',
            service: 'GreenScan AI Backend',
            version: '1.0.0',
            timestamp: new Date().toISOString(),
            satelliteConnectors: {
                copernicusSentinel2: 'ACTIVE',
                nasaGibs: 'ACTIVE',
                landsat9: 'ACTIVE',
                soilGridsIsric: 'ACTIVE',
            },
        });
    });
    // API Version 1 Routes
    app.use(`/api/${config_1.config.apiVersion}`, routes_1.default);
    // 404 Handler
    app.use((_req, res) => {
        res.status(404).json({
            success: false,
            message: 'API route not found on GreenScan AI Server',
        });
    });
    // Central Error Handler
    app.use(errorHandler_1.errorHandler);
    return app;
}
