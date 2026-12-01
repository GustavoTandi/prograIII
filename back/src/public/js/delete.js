const urlBase = "http://localhost:3000";
const contenedorProductos = document.getElementById("contenedor-productos");
const getProductForm = document.getElementById("getProductForm");


function mostrarMensaje(tipo, mensaje) {
    contenedorProductos.innerHTML = `
                <p class="mensaje ${tipo}">${mensaje}</p>
            `;
}

// Al hacer click en Consultar, hacemos un callback asincrono para pegarle a http://localhost:3000/api/products/x
getProductForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    // Extraemos el valor del campo con id idProd
    const idProd = event.target.idProd.value.trim();
    console.log(idProd); // Vemos por consola el valor de id extraido del <form> para parsarselo a la url en el fetch

    if (!idProd) {
        return mostrarMensaje("error", "Ingresa un id valido");
    }

    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response);

        const data = await response.json();

        // Procesamos respuestas 400 o 500
        if (!response.ok) {
            console.error(data.message);
            return mostrarMensaje("error", data.message);
        }

        const producto = data.payload[0];

        renderizarProducto(producto);

    } catch (error) {
        console.error("Error al obtener productos: ", error);
        return mostrarMensaje("error", "Error de conexion con el servidor");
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
                    <li class="li-listados">
                        <button id="btn-eliminar">Eliminar</button>
                    </li>
                </ul>
            `;

    contenedorProductos.innerHTML = htmlProducto;

    // Seleccionamos el boton eliminar y le asignamos el evento click que haga que podamos hacer la peticion HTTP DELETE con fetch
    const btnEliminar = document.getElementById("btn-eliminar");
    btnEliminar.addEventListener("click", () => {

        const confirmacion = confirm("Queres eliminar este producto?");

        if (!confirmacion) {
            alert("Eliminacion cancelada");
        } else {
            eliminarProducto(producto.id);
        }
    });
}

async function eliminarProducto(id) {
    try {
        const response = await fetch(`${urlBase}/api/products/${id}`, {
            method: "DELETE"
        });

        console.log(response); // Respuesta cruda del servidor

        const data = await response.json(); // Ahora podemos acceder al valor de message

        if (!response.ok) {
            console.error(data.message);
            return mostrarMensaje("error", data.message);
        }

        console.log(data.message);
        return mostrarMensaje("exito", data.message);


    } catch (error) {
        console.error("Erro al eliminar un producto: ", error);
    }
}
