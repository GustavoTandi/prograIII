const urlBase = "http://localhost:3000";
const contenedorProductos = document.getElementById("contenedor-productos");
const getProductForm = document.getElementById("getProductForm");

function mostrarError(mensaje) {
    const aviso = document.createElement("p");
    aviso.className = "mensaje error";
    aviso.textContent = mensaje;
    contenedorProductos.replaceChildren(aviso);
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
                <ul class="listados-container tarjeta">
                    <li><img alt="" class="img-listados" width="80" height="80"></li>
                    <li class="resultado-producto__datos">
                        <div class="producto__meta">
                            <span data-id></span>
                            <span class="estado" data-estado></span>
                        </div>
                        <h2 class="producto__nombre"></h2>
                        <p class="producto__precio"></p>
                    </li>
                </ul>
            `;

    contenedorProductos.innerHTML = htmlProducto;

    const imagen = contenedorProductos.querySelector(".img-listados");
    imagen.parentElement.hidden = !producto.imagen;
    if (producto.imagen) {
        imagen.src = producto.imagen;
    }

    const activo = Boolean(Number(producto.activo));
    const estado = contenedorProductos.querySelector("[data-estado]");
    estado.textContent = activo ? "Activo" : "Inactivo";
    estado.classList.add(activo ? "estado--activo" : "estado--inactivo");

    contenedorProductos.querySelector("[data-id]").textContent = "ID " + producto.id;
    contenedorProductos.querySelector(".producto__nombre").textContent = producto.nombre;
    contenedorProductos.querySelector(".producto__precio").textContent = "$" + Number(producto.precio).toLocaleString("es-AR");
}
