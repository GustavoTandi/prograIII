import express from "express";
import environments from "./src/api/config/environments.js";
import connection from "./src/api/db/db.js";

const app = express();
const PORT = environments.port;

app.get("/", (req, res) => {
    res.send("ok");
});

app.get("/api/products", async (req, res) => {
    const [rows] = await connection.query("SELECT * FROM products");

    res.status(200).json({
        payload: rows
    });
});

app.get("/api/products/:id", async (req, res) => {

    const id = req.params.id;

    const [rows] = await connection.query("SELECT * FROM products WHERE products.id = ?",[id]);
    
    res.status(200).json({
        payload: rows
    });
});

app.listen(PORT, () => {
    console.log(`servidor corriendo en http://localhost:${PORT}`);
});