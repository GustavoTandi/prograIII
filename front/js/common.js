// Tema claro / oscuro. Se guarda en localStorage para mantenerlo al recargar
if (localStorage.getItem("tema") === "claro") {
    document.body.classList.add("claro");
}

function cambiarTema() {
    document.body.classList.toggle("claro");

    if (document.body.classList.contains("claro")) {
        localStorage.setItem("tema", "claro");
    } else {
        localStorage.setItem("tema", "oscuro");
    }
}

// Si el cliente no ingreso su nombre, vuelve a la bienvenida
function verificarNombre() {
    if (!sessionStorage.getItem("nombreCliente")) {
        window.location.href = "index.html";
    }
}

// Carrito (se guarda en sessionStorage como texto JSON)
function obtenerCarrito() {
    return JSON.parse(sessionStorage.getItem("carrito")) || [];
}

function guardarCarrito(carrito) {
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

function calcularTotal(carrito) {
    let total = 0;

    carrito.forEach((item) => {
        total += item.precio * item.cantidad;
    });

    return total;
}

function formatearPrecio(valor) {
    return "$" + Number(valor).toLocaleString("es-AR");
}