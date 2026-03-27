const db = require('../config/database');

class AttendanceRecord {
    static async create({ admissionNumber, date, status, remarks }) {
        const sql = `INSERT INTO Attendance_Record (AdmissionNumber, Date, Status, Remarks) 
                     VALUES (?, ?, ?, ?)`;
        const [result] = await db.execute(sql, [admissionNumber, date, status, remarks || '']);
        return result;
    }

    static async findAll() {
        const sql = `SELECT ar.*, s.Name, s.ClassLevel 
                     FROM Attendance_Record ar 
                     JOIN Student s ON ar.AdmissionNumber = s.AdmissionNumber 
                     ORDER BY ar.Date DESC`;
        const [rows] = await db.execute(sql);
        return rows;
    }

    static async findById(recordId) {
        const sql = `SELECT ar.*, s.Name, s.ClassLevel 
                     FROM Attendance_Record ar 
                     JOIN Student s ON ar.AdmissionNumber = s.AdmissionNumber 
                     WHERE ar.RecordID = ?`;
        const [rows] = await db.execute(sql, [recordId]);
        return rows[0];
    }

    static async update(recordId, { date, status, remarks }) {
        const sql = `UPDATE Attendance_Record 
                     SET Date = ?, Status = ?, Remarks = ? 
                     WHERE RecordID = ?`;
        const [result] = await db.execute(sql, [date, status, remarks, recordId]);
        return result;
    }

    static async delete(recordId) {
        const [result] = await db.execute('DELETE FROM Attendance_Record WHERE RecordID = ?', [recordId]);
        return result;
    }

    static async getDailyReport(date) {
        const sql = `SELECT s.Name, s.ClassLevel, ar.Status, ar.Remarks 
                     FROM Attendance_Record ar 
                     JOIN Student s ON ar.AdmissionNumber = s.AdmissionNumber 
                     WHERE ar.Date = ? 
                     ORDER BY s.ClassLevel, s.Name`;
        const [rows] = await db.execute(sql, [date]);
        return rows;
    }

    static async getMonthlyReport(year, month) {
        const sql = `SELECT s.Name, s.ClassLevel,
                     SUM(CASE WHEN ar.Status = 'Present' THEN 1 ELSE 0 END) as TotalPresent,
                     SUM(CASE WHEN ar.Status = 'Absent' THEN 1 ELSE 0 END) as TotalAbsent
                     FROM Attendance_Record ar 
                     JOIN Student s ON ar.AdmissionNumber = s.AdmissionNumber 
                     WHERE YEAR(ar.Date) = ? AND MONTH(ar.Date) = ?
                     GROUP BY s.AdmissionNumber, s.Name, s.ClassLevel
                     ORDER BY s.ClassLevel, s.Name`;
        const [rows] = await db.execute(sql, [year, month]);
        return rows;
    }
}

module.exports = AttendanceRecord;