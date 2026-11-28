-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 28-11-2026 a las 02:25:50
-- Versión del servidor: 10.11.16-MariaDB
-- Versión de PHP: 8.3.36

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `gaming_zone`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `categoria` varchar(100) NOT NULL,
  `precio` decimal(12,2) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `imagen`, `categoria`, `precio`, `activo`, `created_at`, `updated_at`) VALUES
(1, 'PlayStation 5 Slim', '/front/img/consolas/ps5_slim.jpg', 'consola', 1099999.00, 0, '2026-11-23 00:43:00', '2026-11-24 22:24:00'),
(2, 'PlayStation 5 Slim Digital', '/front/img/consolas/ps5_slim_digital.jpg', 'consola', 849999.00, 1, '2026-11-23 00:43:00', '2026-11-24 22:26:29'),
(3, 'PlayStation 5 Pro', '/front/img/consolas/ps5_pro.jpg', 'consola', 1699999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(4, 'Xbox Series X', '/front/img/consolas/xbox_series_x.jpg', 'consola', 1249999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(5, 'Xbox Series S', '/front/img/consolas/xbox_series_s.png', 'consola', 699999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(6, 'Nintendo Switch OLED', '/front/img/consolas/nintendo_oled.jpg', 'consola', 649999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(7, 'Nintendo Switch Lite', '/front/img/consolas/nintendo_lite.jpg', 'consola', 399999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(8, 'Nintendo Switch 2', '/front/img/consolas/nintendo_2.jpg', 'consola', 999999.00, 1, '2026-11-23 00:43:00', '2026-11-23 01:50:12'),
(9, 'Steam Deck OLED', '/front/img/consolas/steam_deck_oled.jpg', 'consola', 1199999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(10, 'ROG Ally X', '/front/img/consolas/rog_ally_x.jpg', 'consola', 1499999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(11, 'PlayStation 4 Slim', '/front/img/consolas/ps4_slim.jpg', 'consola', 549999.00, 1, '2026-11-23 00:43:00', '2026-11-24 20:33:45'),
(12, 'EA Sports FC 26', '/front/img/juegos/fc_26.jpg', 'videojuego', 89999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(13, 'God of War Ragnarök', '/front/img/juegos/god_of_war.jpg', 'videojuego', 69999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(14, 'Marvel\'s Spider-Man 2', '/front/img/juegos/marvel.jpg', 'videojuego', 79999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(15, 'Elden Ring', '/front/img/juegos/elden_ring.jpg', 'videojuego', 59999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(16, 'Forza Horizon 5', '/front/img/juegos/forza_horizon.jpg', 'videojuego', 54999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(17, 'Halo Infinite', '/front/img/juegos/halo_infinite.jpg', 'videojuego', 44999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(18, 'Starfield', '/front/img/juegos/starfield.jpg', 'videojuego', 74999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(19, 'The Legend of Zelda: Tears of the Kingdom', '/front/img/juegos/zelda.jpg', 'videojuego', 84999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(20, 'Mario Kart 8 Deluxe', '/front/img/juegos/mario_kart.jpg', 'videojuego', 74999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(21, 'Minecraft', '/front/img/juegos/minecraft.jpg', 'videojuego', 39999.00, 1, '2026-11-23 00:43:00', '2026-11-23 00:43:00'),
(22, 'FIFA 23', '/front/img/juegos/fifa_23.jpg', 'videojuego', 29999.00, 0, '2026-11-23 00:43:00', '2026-11-23 00:43:00');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `mail` varchar(120) NOT NULL,
  `contrasena` varchar(255) NOT NULL,
  `es_admin` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` datetime DEFAULT NULL,
  `updated_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `mail`, `contrasena`, `es_admin`, `created_at`, `updated_at`) VALUES
(1, 'Gustavo', 'admin@gamingzone.com', '$2b$12$dlkRMj3hWJxFB79sBa/GIuOVl1n5i498RQpFrwps7c6Pv1netjzFe', 1, '2026-11-23 00:43:35', '2026-11-23 00:43:35');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ventas`
--

CREATE TABLE `ventas` (
  `id` int(11) NOT NULL,
  `nombre_usuario` varchar(100) NOT NULL,
  `fecha` datetime NOT NULL DEFAULT current_timestamp(),
  `precio_total` decimal(14,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ventas`
--

INSERT INTO `ventas` (`id`, `nombre_usuario`, `fecha`, `precio_total`) VALUES
(1, 'gusty', '2026-11-23 00:47:21', 2649998.00),
(2, 'luciana', '2026-11-23 00:47:54', 1789998.00),
(3, 'gusty', '2026-11-24 22:25:16', 3564996.00);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ventas_productos`
--

CREATE TABLE `ventas_productos` (
  `id` int(11) NOT NULL,
  `id_venta` int(11) NOT NULL,
  `id_producto` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 1,
  `precio_unitario` decimal(12,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ventas_productos`
--

INSERT INTO `ventas_productos` (`id`, `id_venta`, `id_producto`, `cantidad`, `precio_unitario`) VALUES
(1, 1, 2, 1, 949999.00),
(2, 1, 3, 1, 1699999.00),
(3, 2, 3, 1, 1699999.00),
(4, 2, 12, 1, 89999.00),
(5, 3, 3, 2, 1699999.00),
(6, 3, 14, 1, 79999.00),
(7, 3, 19, 1, 84999.00);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `mail` (`mail`);

--
-- Indices de la tabla `ventas`
--
ALTER TABLE `ventas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `ventas_productos`
--
ALTER TABLE `ventas_productos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ventas_productos_venta_producto_unique` (`id_venta`,`id_producto`),
  ADD KEY `ventas_productos_producto_fk` (`id_producto`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `ventas`
--
ALTER TABLE `ventas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `ventas_productos`
--
ALTER TABLE `ventas_productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `ventas_productos`
--
ALTER TABLE `ventas_productos`
  ADD CONSTRAINT `ventas_productos_producto_fk` FOREIGN KEY (`id_producto`) REFERENCES `productos` (`id`),
  ADD CONSTRAINT `ventas_productos_venta_fk` FOREIGN KEY (`id_venta`) REFERENCES `ventas` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
