const pool = require("../config/db");

const findUserByEmail = async (email) => {

    const query = `
        SELECT *
        FROM users
        WHERE email = $1
    `;

    const result = await pool.query(query, [email]);

    return result.rows[0];
};

const createUser = async (user) => {

    const query = `
        INSERT INTO users(name, email, password)
        VALUES($1, $2, $3)
        RETURNING id, name, email, created_at;
    `;

    const values = [
        user.name,
        user.email,
        user.password
    ];

    const result = await pool.query(query, values);

    return result.rows[0];
};

module.exports = {
    findUserByEmail,
    createUser
};