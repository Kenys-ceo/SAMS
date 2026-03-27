const db = require('../config/database');

class Student {
    static async create({ admissionNumber, name, classLevel, gender }) {
        const sql = `INSERT INTO Student (AdmissionNumber, Name, ClassLevel, Gender) 
                     VALUES (?, ?, ?, ?)`;
        const [result] = await db.execute(sql, [admissionNumber, name, classLevel, gender]);
        return result;
    }

    static async findAll() {
        const [rows] = await db.execute('SELECT * FROM Student ORDER BY Name');
        return rows;
    }

    static async findByAdmissionNumber(admissionNumber) {
        const [rows] = await db.execute('SELECT * FROM Student WHERE AdmissionNumber = ?', [admissionNumber]);
        return rows[0];
    }
}

module.exports = Student;