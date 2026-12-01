const urlBase = "http://localhost:3000";
const contenedorProductos = document.getElementById("contenedor-productos");
const createProductForm = document.getElementById("createProductForm");

// Optimizacion: Validacion previa de los datos en el cliente
function validarFormulario(data) {
    const errores = [];

    if (!data.name || !data.price || !data.image || !data.category) {
        errores.push("Faltan campos requeridos");
    }

    if (data.name.length < 2) {
        errores.push("El nombre debe tener al menos 2 caracteres");
    }

    if (data.price <= 0) {
        errores.push("El precio debe ser un numero mayor a 0");
    }

    return errores;
}

function mostrarMensaje(tipo, mensaje) {
    const aviso = document.createElement("p");
    aviso.className = "mensaje " + tipo;
    aviso.textContent = mensaje;
    contenedorProductos.replaceChildren(aviso);
}

function mostrarListaErrores(array) {
    contenedorProductos.replaceChildren();
    array.forEach(error => {
        const aviso = document.createElement("p");
        aviso.className = "mensaje error";
        aviso.textContent = error;
        contenedorProductos.appendChild(aviso);
    });
}

createProductForm.addEventListener("submit", async event => {

    event.preventDefault();

    // Obtenemos todo el contenido del form en un objeto FormData
    const formData = new FormData(event.target);
    console.log(formData);

    // Creamos un objeto literal de JavaScript para poder parsearlo en JSON y meterlo en el cuerpo de la peticion HTTP
    const formObj = Object.fromEntries(formData.entries());
    console.log(formObj);

    // Optimizacion, parseamos algunos valores del formObj
    formObj.price = Number(formObj.price);
    formObj.name = formObj.name.trim();

    // Con estos datos mas limpios, los paso a la funcion validadora del cliente
    const errores = validarFormulario(formObj);

    // Verificamos que no haya datos erroneos antes de mandar nada al servidor
    if (errores.length > 0) {
        console.error(errores);
        return mostrarListaErrores(errores)
    };

    // Este es el contenido que ira en el body de la request
    console.log(JSON.stringify(formObj));

    try {
        const response = await fetch(`${urlBase}/api/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formObj)
        });

        console.log(response);

        const data = await response.json(); // Ahora podre acceder al contenido de la respuesta

        if (!response.ok) {
            if (data.listaErrores) {
                return mostrarListaErrores(data.listaErrores);
            }

            return mostrarMensaje("error", data.message);
        }

        let mensaje = `${data.message} con id ${data.productId}`;
        console.log(mensaje);
        mostrarMensaje("exito", mensaje);

    } catch (error) {
        // Estos errores son errores REALES de red, no capturan 404, 500, etc
        console.error("Error al obtener productos: ", error);
        return mostrarMensaje("error", "Error de conexion con el servidor");
    }
});