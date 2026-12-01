Gaming Zone

Trabajo integrador de Programación III, UTN Avellaneda. Gustavo Tandi y Daniel Martinez.

Es un autoservicio de consolas y videojuegos. El cliente compra desde una pantalla de tienda (el tótem) y el administrador gestiona los productos desde un panel con login.

Cómo está armado

El proyecto tiene dos carpetas. En front está el tótem, hecho con HTML, CSS y JavaScript. En back está el servidor con Node y Express, que ofrece la API, el panel del administrador y la conexión con la base de datos MySQL. Usamos también EJS para las vistas del panel, bcryptjs para cifrar las contraseñas, express-session para el login, cors, dotenv y jsPDF para el ticket en PDF.

Dentro de back/src/api están la configuración, la conexión a la base, las rutas, los controladores, los modelos y los middlewares. Las vistas del panel están en back/src/views y sus estilos y scripts en back/src/public.

Qué hace

En el tótem el cliente escribe su nombre, ve los productos separados en consolas y videojuegos, elige cantidades, arma el carrito y confirma la compra. La venta se guarda en la base y se muestra el ticket, que se puede descargar en PDF. Hay un tema claro y uno oscuro, y un botón para salir que deja todo listo para el siguiente cliente.

En el panel el administrador inicia sesión y puede consultar un producto por su id, crear productos, modificarlos, eliminarlos y crear nuevos usuarios. Las contraseñas se guardan cifradas con bcrypt y las pantallas están protegidas por sesión.

Rutas de la API

GET /api/products devuelve todos los productos.
GET /api/products/active devuelve solo los activos.
GET /api/products/:id devuelve un producto.
POST /api/products crea un producto.
PUT /api/products modifica un producto.
DELETE /api/products/:id elimina un producto.
POST /api/sales registra una venta. El total lo calcula el servidor con los precios de la base.
POST /api/users