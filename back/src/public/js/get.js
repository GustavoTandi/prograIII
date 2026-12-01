const urlBase = "http://localhost:3000";
const contenedorProductos = document.getElementById("contenedor-productos");
const getProductForm = document.getElementById("getProductForm");

function mostrarError(mensaje) {
    contenedorProductos.innerHTML = `
                <p class="mensaje error">${mensaje}</p>
            `;
}

getProductForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Evitamos el envio por defecto del formulario

    // Extraemos el valor del campo con idProd
    const idProd = event.target.idProd.value.trim();
    console.log(idProd);

    if (!idProd) {
        return mostrarError("Ingresa un id valido");
    }

    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response);

        const data = await response.json();

        // Procesamos respuestas 400 o 500
        if (!response.ok) {
            console.error(data.message);
            return mostrarError(data.message);
        }

        const producto = data.payload[0];

        renderizarProducto(producto);

    } catch (error) {
        // Estos errores son errores REALES de red, no capturan 404, 500, etc
        console.error("Error al obtener productos: ", error);
        return mostrarError("Error de conexion con el servidor");
    }
});

function renderizarProducto(producto) {
    let htmlProducto = `
                <ul class="listados-container">
                    <li class="li-listados">
                        <img src="${producto.imagen}" alt="${producto.nombre}" class="img-listados">
                    </li>
                    <li class="li-listados">
                        Id: ${producto.id} / Nombre: ${producto.nombre} / <strong>Precio: $${Number(producto.precio).toLocaleString("es-AR")}</strong>
                    </li>
                </ul>
            `;
            
    contenedorProductos.innerHTML = htmlProducto;
}
