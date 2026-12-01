/* Controladores de autenticacion */

import bcrypt from "bcryptjs";
import { selectUserByEmail } from "../models/user.models.js";

// Mostrar el formulario de login
export const showLogin = (req, res) => {
    res.render("login", {
        title: "Login usuario",
        about: "Login de usuario admin"
    });
};

// Loguear a un admin
export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.render("login", {
                title: "Login usuario",
                about: "Login de usuario admin",
                error: "Todos los campos son requeridos"
            });
        }

        const [rows] = await selectUserByEmail(email);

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
};

// Cerrar sesion
export const logout = (req, res) => {
    req.session.destroy((err) => {

        if (err) {
            console.log("Error al destruir la sesion: ", err);

            return res.status(500).json({
                message: "Error al cerrar la sesion"
            });
        }

        res.redirect("/login");
    });
};