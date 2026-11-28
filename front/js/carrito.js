verificarNombre();

const lista = document.getElementById("lista");
const contenidoCarrito = document.getElementById("carrito");
const carritoVacio = document.getElementById("carrito-vacio");
const contador = document.getElementById("contador");
const mensaje = document.getElementById("mensaje");

const nombreCliente = sessionStorage.getItem("nombreCliente");

document.getElementById("resumen-cliente").textContent = nombreCliente;

function mostrarCarrito() {
    const carrito = obtenerCarrito();
    const unidades = contarUnidades(carrito);
    const vacio = carrito.length === 0;

    carritoVacio.hidden = !vacio;
    contenidoCarrito.hidden = vacio;
    contador.textContent = unidades;

    let html = "";

    carrito.forEach((item) => {
        html += `
            <li class="carrito__item">
                <img src="${item.imagen}" alt="">

                <div>
                    <h3>${item.nombre}</h3>
                    <small>${formatearPrecio(item.precio)} c/u</small>
                </div>

                <div class="carrito__lado">
                    <strong class="carrito__subtotal">${formatearPrecio(item.precio * item.cantidad)}</strong>
                    <div class="controles">
                        <div class="cantidad" role="group" aria-label="Cantidad">
                            <button type="button" onclick="cambiarCantidad(${item.id}, -1)" aria-label="Restar una unidad">−</button>
                            <span>${item.cantidad}</span>
                            <button type="button" onclick="cambiarCantidad(${item.id}, 1)" aria-label="Sumar una unidad">+</button>
                        </div>
                        <button type="button" class="btn btn--peligro btn--chico" onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
                    </div>
                </div>
            </li>
        `;
    });

    lista.innerHTML = html;
    document.getElementById("resumen-unidades").textContent = unidades;
    document.getElementById("resumen-total").textContent = formatearPrecio(calcularTotal(carrito));
}

// Suma o resta una unidad; si queda en 0 se saca del carrito
function cambiarCantidad(id, cambio) {
    let carrito = obtenerCarrito();
    const item = carrito.find((item) => item.id === id);

    item.cantidad += cambio;

    if (item.cantidad > 99) {
        item.cantidad = 99;
    }

    if (item.cantidad <= 0) {
        carrito = carrito.filter((item) => item.id !== id);
    }

    guardarCarrito(carrito);
    mostrarCarrito();
}

function eliminarDelCarrito(id) {
    const carrito = obtenerCarrito().filter((item) => item.id !== id);

    guardarCarrito(carrito);
    mostrarCarrito();
}

async function confirmarCompra() {
    const carrito = obtenerCarrito();

    const confirmado = confirm("Confirmas la compra por " + formatearPrecio(calcularTotal(carrito)) + "?");

    if (!confirmado) {
        return;
    }

    mensaje.hidden = true;

    // Mandamos solo el id y la cantidad de cada producto
    const products = [];

    carrito.forEach((item) => {
        products.push({ id: item.id, quantity: item.cantidad });
    });

    try {
        const response = await fetch(URL_API + "/sales", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_name: nombreCliente,
                products: products
            })
        });

        const data = await response.json();

        if (!response.ok) {
            mensaje.textContent = data.message;
            mensaje.hidden = false;
            return;
        }

        // Con lo que confirmo el servidor armamos el ticket
        const ticket = {
            numero: data.saleId,
            cliente: nombreCliente,
            fecha: new Date().toLocaleString("es-AR"),
            items: carrito,
            total: data.total
        };

        sessionStorage.setItem("ticket", JSON.stringify(ticket));
        sessionStorage.removeItem("carrito");
        window.location.href = "ticket.html";

    } catch (error) {
        console.error("Error registrando la venta: ", error);
        mensaje.textContent = "No se pudo registrar la venta. Verificá que el servidor esté encendido.";
        mensaje.hidden = false;
    }
}
mostrarCarrito();
