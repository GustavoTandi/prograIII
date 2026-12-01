const urlBase = "http://localhost:3000";
const contenedorProductos = document.getElementById("contenedor-productos");
const contenedorForm = document.getElementById("contenedor-form");
const getProductForm = document.getElementById("getProductForm");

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


// Al hacer click en Consultar, hacemos un callback asincrono para pegarle a http://localhost:3000/api/products/x
getProductForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Evitamos el envio por defecto del formulario

    contenedorForm.replaceChildren();

    // Extraemos el valor del campo con id idProd
    const idProd = event.target.idProd.value.trim();
    console.log(idProd); // Vemos por consola el valor de id extraido del <form> para parsarselo a la url en el fetch

    if (!idProd) {
        return mostrarMensaje("error", "Ingresa un id valido");
    }


    try {
        const response = await fetch(`${urlBase}/api/products/${idProd}`);
        console.log(response);

        // Accemos al JSON dentro del cuerpo de la respuesta y lo convertimos a objeto JS
        const data = await response.json();

        // Procesamos respuestas 400 o 500
        if (!response.ok) {
            console.error(data.message);
            return mostrarMensaje("error", data.message);
        }

        const producto = data.payload[0]; // Traigo el primer objeto de mi array (de 1 solo objeto)

        renderizarProducto(producto);

    } catch (error) {
        // Estos errores son errores REALES de red, no capturan 404, 500, etc
        console.error("Error al obtener productos: ", error);
        return mostrarMensaje("error", "Error de conexion con el servidor");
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
                    <li><button type="button" class="btn btn--secundario" id="btn-modificar">Modificar</button></li>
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

    const btnModificar = document.getElementById("btn-modificar");
    btnModificar.addEventListener("click", () => {

        const confirmacion = confirm("Querés modificar este producto?");

        if (!confirmacion) {
            alert("Modificacion cancelada");
        } else {
            renderizarFormularioPut(producto);
        }
    });
}


function renderizarFormularioPut(producto) {
    console.table(producto);

    const plantilla = document.getElementById("formulario-edicion");
    contenedorForm.replaceChildren(plantilla.content.cloneNode(true));

    const modifyProductForm = document.getElementById("modifyProductForm");
    const campos = modifyProductForm.elements;
    campos.id.value = producto.id;
    campos.category.value = producto.categoria;
    campos.image.value = producto.imagen ?? "";
    campos.name.value = producto.nombre;
    campos.price.value = producto.precio;
    campos.active.value = Number(producto.activo) ? "1" : "0";
    campos.category.focus();

    modifyProductForm.addEventListener("submit", async event => {

        event.preventDefault(); // Evitamos el envio por defecto del <form>

        // Obtenemos la info del formulario en un objeto FormData
        const formData = new FormData(event.target);

        // Transformamos el objeto FormData en un objeto literal JS
        const formObj = Object.fromEntries(formData.entries());

        // Optimizacion, parseamos algunos valores del formObj
        formObj.price = Number(formObj.price); // mandamos price como numero
        formObj.name = formObj.name.trim(); // Limpiamos de espacios el campo nombre

        // Con estos datos mas limpios, los paso a la funcion validadora del cliente
        const errores = validarFormulario(formObj);

        // Verificamos que no haya datos erroneos antes de mandar nada al servidor
        if (errores.length > 0) {
            console.error(errores);
            return mostrarListaErrores(errores)
        };

        try {
            const response = await fetch(`${urlBase}/api/products`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formObj)
            });

            const data = await response.json(); // El parseo es una operacion asincrona


            // Procesamos respuestas 400 o 500
            if (!response.ok) {
                console.error(data.message);
                if (data.listaErrores) {
                    return mostrarListaErrores(data.listaErrores);
                }
                return mostrarMensaje("error", data.message);
            }

            contenedorForm.innerHTML = "";
            console.log(data.message);
            mostrarMensaje("exito", data.message);



        } catch (error) {
            console.error("Ocurrio un error al modificar un producto: ", error);
            mostrarMensaje("error", "Error de conexion con el servidor");
        }
    })
}

