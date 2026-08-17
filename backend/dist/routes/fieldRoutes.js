"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * GreenScan AI – Field Routes
 */
const express_1 = require("express");
const fieldController_1 = require("../controllers/fieldController");
const router = (0, express_1.Router)();
router.get('/', fieldController_1.FieldController.getAllFields);
router.get('/:id', fieldController_1.FieldController.getFieldById);
router.post('/', fieldController_1.FieldController.createField);
exports.default = router;
