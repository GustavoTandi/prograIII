verificarNombre();

const grilla = document.getElementById("grilla");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");

let productos = [];
let categoriaActual = "consola";

document.getElementById("saludo").textContent = "Hola, " + sessionStorage.getItem("nombreCliente");

function actualizarContador() {
    const carrito = obtenerCarrito();
    let total = 0;

    carrito.forEach((item) => {
        total += item.cantidad;
    });

    contador.textContent = total;
}

// Trae los productos activos desde la API
async function obtenerProductos() {
    try {
        const response = await fetch(URL_API + "/products/active");

        // La API responde 404 cuando no hay productos activos
        if (response.status === 404) {
            productos = [];
        } else {
            const data = await response.json();
            productos = data.payload;
        }

        mostrarProductos();

    } catch (error) {
        console.error("Error al obtener productos: ", error);
        mensaje.textContent = "No se pudieron cargar los productos. Verifica que el servidor este encendido.";
    }
}

function mostrarProductos() {
    // Solo los productos de la categoria elegida
    const filtrados = productos.filter((producto) => producto.categoria === categoriaActual);
    const carrito = obtenerCarrito();

    let html = "";

    filtrados.forEach((producto) => {
        // Unidades de este producto que ya estan en el carrito
        const item = carrito.find((item) => item.id === producto.id);
        const enCarrito = item ? item.cantidad : 0;

        html += `
            <article class="card-producto">
                <img class="card-img" src="${producto.imagen}" alt="${producto.nombre}">
                <h4>${producto.nombre}</h4>
                <p class="precio">${formatearPrecio(producto.precio)}</p>

                <div class="selector-cantidad">
                    <button onclick="restarCantidad(${producto.id})">-</button>
                    <span id="cantidad-${producto.id}">1</span>
                    <button onclick="sumarCantidad(${producto.id})">+</button>
                </div>

                <button class="btn-principal" onclick="agregarAlCarrito(${producto.id})">Agregar</button>

                <p>En el carrito: ${enCarrito}</p>
                ${enCarrito > 0 ? `<button onclick="quitarDelCarrito(${producto.id})">Quitar</button>` : ""}
            </article>
        `;
    });

    grilla.innerHTML = html;

    if (filtrados.length === 0) {
        mensaje.textContent = "No hay productos disponibles en esta categoria.";
    } else {
        mensaje.textContent = "";
    }
}

// Cantidad a agregar (entre 1 y 99)
function sumarCantidad(id) {
    const span = document.getElementById("cantidad-" + id);
    const cantidad = Number(span.textContent);

    if (cantidad < 99) {
        span.textContent = cantidad + 1;
    }
}

function restarCantidad(id) {
    const span = document.getElementById("cantidad-" + id);
    const cantidad = Number(span.textContent);

    if (cantidad > 1) {
        span.textContent = cantidad - 1;
    }
}

// Carrito
function agregarAlCarrito(id) {
    const producto = productos.find((producto) => producto.id === id);
    const cantidad = Number(document.getElementById("cantidad-" + id).textContent);

    const carrito = obtenerCarrito();
    const item = carrito.find((item) => item.id === id);

    if (item) {
        item.cantidad += cantidad;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            imagen: producto.imagen,
            precio: Number(producto.precio),
            cantidad: cantidad
        });
    }

    guardarCarrito(carrito);
    actualizarContador();
    mostrarProductos();
}

function quitarDelCarrito(id) {
    const carrito = obtenerCarrito().filter((item) => item.id !== id);

    guardarCarrito(carrito);
    actualizarContador();
    mostrarProductos();
}

// Categorias
function cambiarCategoria(categoria) {
    categoriaActual = categoria;

    document.getElementById("tab-consola").classList.remove("activo");
    document.getElementById("tab-videojuego").classList.remove("activo");
    document.getElementById("tab-" + categoria).classList.add("activo");

    mostrarProductos();
}

actualizarContador();
obtenerProductos();