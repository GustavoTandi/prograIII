const formBienvenida = document.getElementById("formBienvenida");
const mensaje = document.getElementById("mensaje");

formBienvenida.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = event.target.nombre.value.trim();

    if (nombre.length < 2) {
        mensaje.textContent = "Ingresa un nombre de al menos 2 letras";
        mensaje.className = "mensaje error";
        return;
    }

    sessionStorage.setItem("nombreCliente", nombre);

    window.location.href = "productos.html";
});