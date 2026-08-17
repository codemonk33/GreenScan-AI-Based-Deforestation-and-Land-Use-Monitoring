/**
 * GreenScan AI – Backend Configuration
 */
import dotenv from 'dotenv';
dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5001', 10),
  apiVersion: 'v1',
  corsOrigin: process.env.CORS_ORIGIN || '*',

  // Satellite APIs
  copernicus: {
    clientId: process.env.COPERNICUS_CLIENT_ID || 'demo-copernicus-client',
    clientSecret: process.env.COPERNICUS_CLIENT_SECRET || 'demo-secret',
    tokenUrl: 'https://identity.dataspace.copernicus.eu/auth/realms/CDSE/protocol/openid-connect/token',
    processApiUrl: 'https://sh.dataspace.copernicus.eu/api/v1/process',
  },
  nasaGibs: {
    wmtsBaseUrl: 'https://gibs.earthdata.nasa.gov/wmts/epsg4326/best',
    wmsBaseUrl: 'https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi',
  },
  planetaryComputer: {
    stacApiUrl: 'https://planetarycomputer.microsoft.com/api/stac/v1',
  },

  // Weather & Soil APIs
  openMeteo: {
    forecastUrl: 'https://api.open-meteo.com/v1/forecast',
    soilUrl: 'https://soil-meteo.com/v1/soil',
  },
  soilGrids: {
    restUrl: 'https://rest.isric.org/soilgrids/v2.0/properties/query',
  },

  jwtSecret: process.env.JWT_SECRET || 'greenscan-ai-secure-super-secret-key',
};
