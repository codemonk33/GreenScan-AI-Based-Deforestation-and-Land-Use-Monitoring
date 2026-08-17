/**
 * GreenScan AI – Server Entry Point
 */
import { createApp } from './app';
import { config } from './config';

const app = createApp();

app.listen(config.port, () => {
  console.log(`
  🌿 ====================================================== 🌿
  🚀 GreenScan AI Precision AgriTech Server Running!
  📡 Port: ${config.port} | Mode: ${config.env}
  🛰️  Satellite Pipelines: Sentinel-2 • NASA GIBS • Landsat 9
  🧪 Soil & Crop Intelligence API: Active
  🌐 Base URL: http://localhost:${config.port}/api/v1
  🌿 ====================================================== 🌿
  `);
});
