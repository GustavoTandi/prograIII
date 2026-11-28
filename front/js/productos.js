verificarNombre();

const grilla = document.getElementById("grilla");
const mensaje = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const barraCarrito = document.getElementById("barra-carrito");
const barraResumen = document.getElementById("barra-resumen");

let productos = [];
let categoriaActual = "consola";

document.getElementById("saludo").textContent = "Hola, " + sessionStorage.getItem("nombreCliente") + ". Elegí qué querés llevar.";

function actualizarContador() {
    const carrito = obtenerCarrito();
    const unidades = contarUnidades(carrito);
    contador.textContent = unidades;
    barraCarrito.hidden = unidades === 0;
    barraResumen.textContent = unidades === 0 ? "" : `${unidades} ${unidades === 1 ? "producto" : "productos"} · ${formatearPrecio(calcularTotal(carrito))}`;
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
        mensaje.className = "aviso aviso--error";
        mensaje.textContent = "No se pudieron cargar los productos. Verificá que el servidor esté encendido.";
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
            <article class="producto${enCarrito > 0 ? " producto--en-carrito" : ""}">
                <div class="producto__imagen">
                    <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
                </div>
                <div class="producto__cuerpo">
                    <h2 class="producto__nombre">${producto.nombre}</h2>
                    <p class="producto__precio">${formatearPrecio(producto.precio)}</p>
                    <div class="controles">
                        <div class="cantidad" role="group" aria-label="Cantidad para agregar">
                            <button type="button" onclick="restarCantidad(${producto.id})" aria-label="Restar una unidad">−</button>
                            <span id="cantidad-${producto.id}">1</span>
                            <button type="button" onclick="sumarCantidad(${producto.id})" aria-label="Sumar una unidad">+</button>
                        </div>
                        <button type="button" class="btn btn--primario" onclick="agregarAlCarrito(${producto.id})">Agregar</button>
                    </div>
                    ${enCarrito > 0 ? `
                        <div class="controles producto__carrito">
                            <p>En el carrito: ${enCarrito}</p>
                            <button type="button" class="btn btn--peligro btn--chico" onclick="quitarDelCarrito(${producto.id})">Quitar</button>
                        </div>` : ""}
                </div>
            </article>
        `;
    });

    grilla.innerHTML = html;

    mensaje.className = filtrados.length === 0 ? "vacio" : "";
    mensaje.textContent = filtrados.length === 0 ? "No hay productos disponibles en esta categoría." : "";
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

    document.querySelectorAll(".pestania").forEach((pestania) => {
        const activa = pestania.id === "tab-" + categoria;
        pestania.classList.toggle("pestania--activa", activa);
        pestania.setAttribute("aria-pressed", String(activa));
    });

    mostrarProductos();
}

actualizarContador();
obtenerProductos();
