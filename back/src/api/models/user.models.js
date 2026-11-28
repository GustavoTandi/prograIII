import connection from "../database/db.js";

export const insertNewUser = (name, email, password) => {
    const sql = "INSERT INTO usuarios (nombre, mail, contrasena) VALUES (?, ?, ?)";

    return connection.query(sql, [name, email, password]);
}