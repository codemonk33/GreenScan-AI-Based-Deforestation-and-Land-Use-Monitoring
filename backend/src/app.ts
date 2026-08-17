/**
 * GreenScan AI – Express Application Setup
 */
import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import apiRoutes from './routes';

export function createApp(): Application {
  const app: Application = express();

  // Core Middlewares
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(requestLogger);

  // Health Check & System Status
  app.get('/health', (_req: Request, res: Response) => {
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
  app.use(`/api/${config.apiVersion}`, apiRoutes);

  // 404 Handler
  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      message: 'API route not found on GreenScan AI Server',
    });
  });

  // Central Error Handler
  app.use(errorHandler);

  return app;
}
