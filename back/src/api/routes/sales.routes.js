/* Rutas ventas */

import { Router } from "express";
import { validateSale } from "../middlewares/middlewares.js";
import { createSale } from "../controllers/sales.controllers.js";

const router = Router();

// POST create new sale
router.post("/", validateSale, createSale);

export default router;