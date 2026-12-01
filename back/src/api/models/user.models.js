import connection from "../database/db.js";

// Crear usuario
export const insertNewUser = (name, email, password) => {
    const sql = "INSERT INTO usuarios (nombre, mail, contrasena) VALUES (?, ?, ?)";

    return connection.query(sql, [name, email, password]);
}

// Buscar un usuario por mail (para el login)
export const selectUserByEmail = (email) => {
    const sql = "SELECT * FROM usuarios WHERE mail = ?";

    return connection.query(sql, [email]);
}