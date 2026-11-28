/* Rutas de autenticacion */
import { Router } from "express";
import connection from "../database/db.js";
import bcrypt from "bcryptjs";
const router = Router();

// Vista del login
router.get("/login", (req, res) => {
    res.render("login", {
        title: "Login usuario",
        about: "Login de usuario admin"
    });
});

// Endpoint para loguear a un admin 
router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Todos los campos son requeridos"
            });
        }

        const sql = "SELECT * FROM usuarios WHERE mail = ?";
        const [rows] = await connection.query(sql, [email]);

        if (rows.length === 0) {
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Credenciales incorrectas"
            });
        }

        const user = rows[0];

        const coincide = await bcrypt.compare(password, user.contrasena);

        if (!coincide) {
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Credenciales incorrectas"
            });
        }

        req.session.user = {
            id: user.id,
            name: user.nombre,
            email: user.mail
        };

        res.redirect("/dashboard/principal");

    } catch (error) {
        console.log("Error en el login: ", error);
        res.status(500).json({
            message: "Error interno del servidor"
        });
    }
});

// Endpoint para destruir session
router.post("/logout", (req, res) => {

    // Destruye la sesion
    req.session.destroy((err) => {

        // Si saltara algun error 
        if (err) {
            console.log("Error al destruir la sesion: ", err);

            return res.status(500).json({
                message: "Error al cerrar la sesion"
            });
        }

        // Al terminar, redirigimos la login
        res.redirect("/login");

    })
})

export default router;