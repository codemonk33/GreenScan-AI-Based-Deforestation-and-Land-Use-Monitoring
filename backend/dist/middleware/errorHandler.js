"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = errorHandler;
function errorHandler(err, req, res, _next) {
    const statusCode = err.status || err.statusCode || 500;
    const message = err.message || 'Internal Agro-Service Server Error';
    console.error(`[Error] ${req.method} ${req.originalUrl} - ${message}`, err.stack);
    res.status(statusCode).json({
        success: false,
        message,
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    });
}
