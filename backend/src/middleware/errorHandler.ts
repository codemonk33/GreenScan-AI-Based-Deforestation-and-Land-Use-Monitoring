/**
 * GreenScan AI – Centralized Error Handling Middleware
 */
import { NextFunction, Request, Response } from 'express';

export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || 'Internal Agro-Service Server Error';

  console.error(`[Error] ${req.method} ${req.originalUrl} - ${message}`, err.stack);

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
}
