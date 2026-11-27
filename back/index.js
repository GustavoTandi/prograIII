import express from "express";
import environments from "./src/api/config/environments.js";
import connection from "./src/api/db/db.js";
import cors from"cors";

const app = express();
const PORT = environments.port;

/* Middlewares */
app.use((req, res, next) => {
    const fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    next();
});

/* Endpoints */
app.get("/", (req, res) => {
    res.send("ok");
});

app.get("/api/productos", async (req, res) => {
    const [rows] = await connection.query("SELECT * FROM productos");

    res.status(200).json({
        payload: rows
    });
});

app.get("/api/productos/:id", async (req, res) => {

    const id = req.params.id;

    const [rows] = await connection.query("SELECT * FROM productos WHERE productos.id = ?",[id]);
    
    res.status(200).json({
        payload: rows
    });
});

app.listen(PORT, () => {
    console.log(`servidor corriendo en http://localhost:${PORT}`);
});