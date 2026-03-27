const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    static async create({ username, password, role = 'teacher' }) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const sql = `INSERT INTO Users (Username, Password, Role) VALUES (?, ?, ?)`;
        const [result] = await db.execute(sql, [username, hashedPassword, role]);
        return result;
    }

    static async findByUsername(username) {
        const [rows] = await db.execute('SELECT * FROM Users WHERE Username = ?', [username]);
        return rows[0];
    }

    static async validatePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

module.exports = User;