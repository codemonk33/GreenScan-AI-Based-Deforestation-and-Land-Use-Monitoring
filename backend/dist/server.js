"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Server Entry Point
 */
const app_1 = require("./app");
const config_1 = require("./config");
const app = (0, app_1.createApp)();
app.listen(config_1.config.port, () => {
    console.log(`
  🌿 ====================================================== 🌿
  🚀 GreenScan AI Precision AgriTech Server Running!
  📡 Port: ${config_1.config.port} | Mode: ${config_1.config.env}
  🛰️  Satellite Pipelines: Sentinel-2 • NASA GIBS • Landsat 9
  🧪 Soil & Crop Intelligence API: Active
  🌐 Base URL: http://localhost:${config_1.config.port}/api/v1
  🌿 ====================================================== 🌿
  `);
});
