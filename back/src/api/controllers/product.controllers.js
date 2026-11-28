/* Controladores producto */
import ProductModels from "../models/product.models.js";

// Obtener todos los productos
export const getAllProducts = async (req, res) => {
    try {

        const [rows] = await ProductModels.selectAllProducts();

        if (rows.length === 0) {
            return res.status(404).json({
                message: "No se encontraron productos"
            });
        }

        res.status(200).json({
            payload: rows,
            total: rows.length
        });

    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}

// GET active products
export const getActiveProducts = async (req, res) => {
    try {

        const [rows] = await ProductModels.selectActiveProducts();

        if (rows.length === 0) {
            return res.status(404).json({
                message: "No se encontraron productos activos"
            });
        }

        res.status(200).json({
            payload: rows
        });

    } catch (error) {
        console.log("Error obteniendo productos activos: ", error);

        res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}

// Obtener producto por id
export const getProductById = async (req, res) => {
    try {

        const [rows] = await ProductModels.selectProductById(req.id);

        if (rows.length === 0) {
            return res.status(404).json({
                message: `No se encontro producto con id ${req.id}`
            });
        }

        res.status(200).json({
            payload: rows
        })

    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}

// Crear producto
export const createProduct = async (req, res) => {

    try {

        const { category, image, name, price } = req.body;

        const [result] = await ProductModels.insertNewProduct(name, image, category, price);

        console.log(result);

        res.status(201).json({
            message: "Producto creado exitosamente",
            productId: result.insertId
        });


    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}

// Modificar producto
export const modifyProduct = async (req, res) => {

    try {

        const { id, name, image, price, category, active } = req.body;

        const [result] = await ProductModels.updateProduct(name, image, price, category, active, id);

        console.log(result);

        if (result.changedRows === 0) {
            return res.status(404).json({
                message: "No se actualizo el producto"
            })
        }

        res.status(200).json({
            message: "Producto actualizado exitosamente"
        });


    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno al modificar productos"
        });
    }
}

// Eliminar producto
export const removeProduct = async (req, res) => {
    try {

        await ProductModels.deleteProduct(req.id);
    
        res.status(200).json({
            message: `Producto con id ${req.id} eliminado exitosamente`
        });

    } catch (error) {
        console.log("Error obteniendo productos: ", error);

        res.status(500).json({
            message: "Error interno al obtener productos"
        });
    }
}