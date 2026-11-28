/* Modelos de producto */
import connection from "../database/db.js";

// Obtener todos los productos
const selectAllProducts = () => {
    return connection.query("SELECT * FROM productos");
}

// Obtener productos activos
const selectActiveProducts = () => {
    const sql = "SELECT * FROM productos WHERE productos.activo = ?";
    return connection.query(sql, [1]);
}

// Obtener producto por id
const selectProductById = (id) => {
    const sql = `SELECT * FROM productos WHERE productos.id = ?`
    return connection.query(sql, [id]);
}

// Crear producto
const insertNewProduct = (name, image, category, price) => {
    const sql = "INSERT INTO productos (nombre, imagen, categoria, precio) VALUES (?, ?, ?, ?)";
    return connection.query(sql, [name, image, category, price]);
}

// Modificar producto
const updateProduct = (name, image, price, category, active, id) => {
    const sql = "UPDATE productos SET nombre = ?, imagen = ?, precio = ?, categoria = ?, activo = ? WHERE id = ?";
    return connection.query(sql, [name, image, price, category, active, id]);
}

// Eliminar producto
const deleteProduct = (id) => {
    const sql = "DELETE FROM productos WHERE id = ?";
    return connection.query(sql, [id]);
}

export default {
    selectAllProducts,
    selectProductById,
    insertNewProduct,
    updateProduct,
    deleteProduct,
    selectActiveProducts
}