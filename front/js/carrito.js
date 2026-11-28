verificarNombre();

const lista = document.getElementById("lista");
const resumen = document.getElementById("resumen");
const mensaje = document.getElementById("mensaje");

const nombreCliente = sessionStorage.getItem("nombreCliente");

document.getElementById("resumen-cliente").textContent = nombreCliente;

function mostrarCarrito() {
    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        lista.innerHTML = `
            <p>Tu carrito esta vacio.</p>
            <a href="productos.html">Ver productos</a>
        `;
        resumen.style.display = "none";
        return;
    }

    let html = "";

    carrito.forEach((item) => {
        html += `
            <div class="fila-carrito">
                <img class="card-img" src="${item.imagen}" alt="${item.nombre}">

                <div>
                    <h4>${item.nombre}</h4>
                    <p>${formatearPrecio(item.precio)} c/u</p>
                </div>

                <div class="selector-cantidad">
                    <button onclick="cambiarCantidad(${item.id}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${item.id}, 1)">+</button>
                </div>

                <strong class="precio">${formatearPrecio(item.precio * item.cantidad)}</strong>

                <button onclick="eliminarDelCarrito(${item.id})">Eliminar</button>
            </div>
        `;
    });

    lista.innerHTML = html;
    resumen.style.display = "block";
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
            mensaje.className = "mensaje error";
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
        mensaje.textContent = "No se pudo registrar la venta. Verifica que el servidor este encendido.";
        mensaje.className = "mensaje error";
    }
}
mostrarCarrito();