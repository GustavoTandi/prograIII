/* Rutas de autenticacion */

import { Router } from "express";
import { showLogin, login, logout } from "../controllers/auth.controllers.js";

const router = Router();

// Vista del login
router.get("/login", showLogin);

// Loguear a un admin
router.post("/login", login);

// Cerrar sesion
router.post("/logout", logout);

export default router;