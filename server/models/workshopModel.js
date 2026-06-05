const db = require('../config/db');

const WorkshopRegistration = {
  create: async (fullName, email, phone, education, workshop, status = 'registered') => {
    const [result] = await db.query(
      'INSERT INTO workshop_registrations (full_name, email, phone, education, workshop, status) VALUES (?, ?, ?, ?, ?, ?)',
      [fullName, email, phone, education, workshop, status]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await db.query('SELECT * FROM workshop_registrations ORDER BY created_at DESC');
    return rows;
  },

  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE workshop_registrations SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM workshop_registrations WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = WorkshopRegistration;
