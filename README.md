# Gaming Zone

Autoservicio web de consolas y videojuegos. Trabajo Práctico Integrador de **Programación III**, Tecnicatura Universitaria en Programación (UTN).

**Integrantes** · Gustavo Tandi y Daniel Martinez

## Qué es

- **Tienda**. El cliente ingresa su nombre, navega el catálogo de consolas y videojuegos, arma el carrito, confirma la compra y descarga el ticket en PDF.
- **Administración**. El panel permite consultar, crear, modificar, desactivar y eliminar productos, además de crear usuarios para acceder al panel.
- **Backend**. La API REST consulta el catálogo, administra los productos y registra las ventas y su detalle en la base de datos.

## Tecnologías

| Parte | Tecnologías |
| --- | --- |
| Frontend | HTML, CSS, JavaScript, Fetch API, `sessionStorage`, `localStorage`, Water.css y jsPDF |
| Backend | Node.js, Express 5, EJS, `mysql2`, `express-session`, `bcryptjs`, `dotenv` y `cors` |
| Base de datos | MySQL o MariaDB. Se puede usar XAMPP con phpMyAdmin para la instalación local. |

## Estructura del proyecto

```text
├── back/
│   ├── index.js                  # Servidor Express
│   ├── BBDD/gaming_zone.sql      # Esquema y datos de prueba
│   └── src/
│       ├── api/                  # Configuración, rutas, controladores y modelos
│       ├── views/                # Vistas EJS del panel
│       └── public/               # CSS, JavaScript e imágenes del panel
└── front/
    ├── index.html                # Bienvenida
    ├── productos.html            # Catálogo
    ├── carrito.html              # Carrito y confirmación de compra
    ├── ticket.html               # Comprobante y descarga en PDF
    ├── css/
    ├── img/
    └── js/                       # Configuración de la API y lógica de la tienda
```

El backend sigue el patrón MVC. Las rutas reciben las peticiones, los controladores coordinan las operaciones y los modelos ejecutan las consultas a la base de datos.

## Instalación local

### 1. Base de datos

1. Iniciá MySQL o MariaDB. Si usás XAMPP con phpMyAdmin, iniciá los servicios **MySQL** y **Apache**.
2. Creá una base llamada `gaming_zone`.
3. Dentro de esa base, importá [back/BBDD/gaming_zone.sql](back/BBDD/gaming_zone.sql). El archivo incluye productos, un usuario y ventas de prueba.

### 2. Backend

Con Node.js y npm instalados, ejecutá desde la raíz del repositorio:

```bash
cd back
npm ci
```

Creá `back/.env` con estas variables y ajustá el usuario y la contraseña de MySQL a tu instalación:

```dotenv
PORT=3000
DB_HOST=localhost
DB_NAME=gaming_zone
DB_USER=root
DB_PASSWORD=
SESSION_KEY=reemplazar_por_una_clave_privada
```

Desde `back/`, iniciá el servidor con `npm run dev`. La API y el panel quedan disponibles en `http://localhost:3000`.

### 3. Frontend

Con el backend en ejecución, abrí **la raíz del repositorio** en VS Code y usá **Open with Live Server** sobre `front/index.html`. Si preferís usar Python 3, ejecutá desde la raíz en otra terminal:

```bash
python -m http.server 5500 --bind 127.0.0.1
```

Entrá a [http://127.0.0.1:5500/front/index.html](http://127.0.0.1:5500/front/index.html). Servir la raíz permite que carguen las imágenes con rutas `/front/img/...` y que funcione el enlace **Volver a la tienda** del panel.

### 4. Acceso al panel

Abrí [http://localhost:3000/login](http://localhost:3000/login) e iniciá sesión con un usuario de la base. Si necesitás crear un usuario local con tu propia contraseña, podés hacerlo desde PowerShell 7 con el backend levantado:

```powershell
$claveAdmin = Read-Host 'Contraseña para el usuario local' -MaskInput
Invoke-WebRequest -Uri 'http://localhost:3000/api/users' -Method Post -Body @{
    name = 'Administrador local'
    email = 'admin.local@example.com'
    password = $claveAdmin
} | Select-Object StatusCode
```

## Uso

### Cliente

1. Ingresá tu nombre en la pantalla de bienvenida.
2. Elegí **Consolas** o **Videojuegos**, seleccioná las cantidades y agregá los productos al carrito.
3. Revisá el carrito y confirmá la compra. El servidor verifica la disponibilidad y calcula el total con los precios de la base.
4. Descargá el ticket en PDF o elegí **Salir** para volver a la bienvenida.

El nombre, el carrito y el ticket se guardan en la sesión de la pestaña mediante `sessionStorage`. El botón **Tema** alterna entre claro y oscuro y guarda la preferencia en `localStorage`.

### Administrador

| Ruta | Pantalla |
| --- | --- |
| `/login` | Inicio de sesión |
| `/dashboard/principal` | Listado de productos |
| `/dashboard/consultar` | Consulta de un producto por ID |
| `/dashboard/crear` | Alta de producto |
| `/dashboard/modificar` | Edición de producto y cambio de estado |
| `/dashboard/eliminar` | Baja física de un producto |
| `/dashboard/crearUser` | Alta de usuario del panel |

Las vistas de `/dashboard` requieren una sesión iniciada. Para sacar un producto del catálogo y conservar su historial, cambialo a **Inactivo** desde **Modificar**. Podés reactivarlo más adelante. La base impide eliminar físicamente un producto asociado a una venta.

## API REST

| Método | Endpoint | Descripción |
| --- | --- | --- |
| GET | `/api/products` | Listar todos los productos |
| GET | `/api/products/active` | Listar los productos activos de la tienda |
| GET | `/api/products/:id` | Consultar un producto por ID |
| POST | `/api/products` | Crear un producto |
| PUT | `/api/products` | Modificar un producto con su `id` en el cuerpo |
| DELETE | `/api/products/:id` | Eliminar un producto por ID |
| POST | `/api/users` | Crear un usuario con `name`, `email` y `password` |
| POST | `/api/sales` | Registrar una venta y su detalle |

### Crear un producto

```json
{
  "name": "PlayStation 5 Slim",
  "image": "/front/img/consolas/ps5_slim.jpg",
  "category": "consola",
  "price": 1099999
}
```

`category` admite `consola` y `videojuego`. Para modificar un producto, enviá también `id` y `active` en el `PUT`. Usá `1` para activo y `0` para inactivo.

### Registrar una venta

```json
{
  "user_name": "Daniel",
  "products": [
    { "id": 2, "quantity": 1 },
    { "id": 15, "quantity": 2 }
  ]
}
```

Cada producto se envía una sola vez con su ID y una cantidad entre 1 y 99. La API guarda la venta y sus renglones en una transacción y devuelve `saleId` y `total`.
