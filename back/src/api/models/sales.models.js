/* Modelos de ventas */

import connection from "../database/db.js";

// Crear una venta con sus productos
export const insertNewSale = async (userName, items) => {
    const conn = await connection.getConnection();

    try {
        await conn.beginTransaction();

        // Los precios los tomamos de la base, no del navegador
        const ids = items.map((item) => item.id);
        const [productos] = await conn.query(
            "SELECT id, precio FROM productos WHERE id IN (?) AND activo = 1",
            [ids]
        );

        // Si falta alguno, esta inactivo o no existe
        if (productos.length !== ids.length) {
            throw new Error("PRODUCTO_NO_DISPONIBLE");
        }

        let total = 0;
        const filas = [];

        items.forEach((item) => {
            const producto = productos.find((producto) => producto.id === item.id);
            const precio = Number(producto.precio);

            total += precio * item.quantity;
            filas.push([item.id, item.quantity, precio]);
        });

        const [venta] = await conn.query(
            "INSERT INTO ventas (nombre_usuario, precio_total) VALUES (?, ?)",
            [userName, total]
        );

        // Agregamos el id de la venta a cada fila del detalle
        const detalle = filas.map((fila) => [venta.insertId, ...fila]);

        await conn.query(
            "INSERT INTO ventas_productos (id_venta, id_producto, cantidad, precio_unitario) VALUES ?",
            [detalle]
        );

        await conn.commit();

        return { saleId: venta.insertId, total };

    } catch (error) {
        // Si algo falla, no se guarda nada
        await conn.rollback();
        throw error;

    } finally {
        conn.release();
    }
};