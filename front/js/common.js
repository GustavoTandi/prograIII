// Tema claro / oscuro. Se guarda en localStorage para mantenerlo al recargar
document.documentElement.dataset.tema = localStorage.getItem("tema") === "oscuro" ? "oscuro" : "claro";

function cambiarTema() {
    const tema = document.documentElement.dataset.tema === "claro" ? "oscuro" : "claro";
    document.documentElement.dataset.tema = tema;
    localStorage.setItem("tema", tema);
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

function contarUnidades(carrito) {
    return carrito.reduce((total, item) => total + item.cantidad, 0);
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
