"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Auth Routes
 */
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
router.post('/login', authController_1.AuthController.login);
router.post('/signup', authController_1.AuthController.signup);
router.get('/profile', authController_1.AuthController.getProfile);
exports.default = router;
