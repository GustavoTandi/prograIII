/* Controladores ventas */

import { insertNewSale } from "../models/sales.models.js";

// Registrar una venta
export const createSale = async (req, res) => {
    try {
        const { user_name, products } = req.body;

        const resultado = await insertNewSale(user_name, products);

        res.status(201).json({
            message: "Venta registrada exitosamente",
            saleId: resultado.saleId,
            total: resultado.total
        });

    } catch (error) {
        console.log("Error registrando la venta: ", error);

        // El modelo avisa si algun producto no existe o esta inactivo
        if (error.message === "PRODUCTO_NO_DISPONIBLE") {
            return res.status(400).json({
                message: "Algun producto ya no esta disponible"
            });
        }

        res.status(500).json({
            message: "Error interno al registrar la venta"
        });
    }
};