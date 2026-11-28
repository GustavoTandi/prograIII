/* Middlewares */

// Middleware logger para analizar por consola todas las solicitudes
const loggerUrl = (req, res, next) => {
    const fecha = new Date();
    console.log(`[${fecha.toLocaleDateString()} ${fecha.toLocaleTimeString()}] ${req.method} ${req.url}`);
    next(); // Damos paso al siguiente middleware o a procesar la response
};

// Middleware de ruta para filtrar ids no validos
const validateId = (req, res, next) => {
    const id = Number(req.params.id); // Convierto a numero el valor pasado en el parametro

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "El id debe ser un numero entero positivo"
        });
    }

    req.id = id;
    next(); // Damos paso al siguiente middleware o a la respuesta
}

// Middleware de ruta para validar los campos de un formulario
const validateProduct = (req, res, next) => {
    const categoriasValidas = ["consola", "videojuego"];
    const errores = []; // Array vacio de errores

    // Recogemos los datos del body
    const { name, image, price, category } = req.body;

    // Verificamos los datos de entrada
    if (!name || !image || !price || !category) {
        errores.push("Faltan campos requeridos");
    }

    // Verificamos el campo name
    if (typeof name !== "string" || name.trim().length < 2) {
        errores.push("El nombre debe tener al menos dos caracteres");
    }

    // Verificamos el campo precio
    if (typeof price !== "number" || price <= 0) {
        errores.push("El precio debe ser un numero mayor a 0");
    }

    // Verificamos el campo category
    if (!categoriasValidas.includes(category)) {
        errores.push("Categoria invalida")
    }

    if (errores.length > 0) {
        return res.status(400).json({
            message: "Datos invalidos",
            listaErrores: errores
        });
    }

    next(); 
}

// Middleware de ruta para validar los datos de una venta
const validateSale = (req, res, next) => {
    const errores = [];

    const { user_name, products } = req.body;

    // Verificamos el nombre
    if (typeof user_name !== "string" || user_name.trim().length < 2) {
        errores.push("El nombre del cliente debe tener al menos dos caracteres");
    }

    // Verificamos que haya productos
    if (!Array.isArray(products) || products.length === 0) {
        errores.push("La venta debe tener al menos un producto");
    } else {
        const idsVistos = [];

        products.forEach((item) => {
            if (!Number.isInteger(item.id) || item.id <= 0) {
                errores.push("Hay un producto con id invalido");
            }

            if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
                errores.push("La cantidad de cada producto debe estar entre 1 y 99");
            }

            if (idsVistos.includes(item.id)) {
                errores.push("Hay un producto repetido");
            }

            idsVistos.push(item.id);
        });
    }

    if (errores.length > 0) {
        return res.status(400).json({
            message: "Datos invalidos",
            listaErrores: errores
        });
    }

    next();
}

// Middleware de ruta para proteger las rutas (las vistas del dashboard)
const requireLogin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }

    next();
}

export {
    loggerUrl,
    validateId,
    validateProduct,
    validateSale,
    requireLogin
}