const db = require('../config/db');

const ContactMessage = {
  create: async (name, email, phone, subject, message) => {
    const [result] = await db.query(
      'INSERT INTO contact_messages (name, email, phone, subject, message) VALUES (?, ?, ?, ?, ?)',
      [name, email, phone || null, subject, message]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
    return rows;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM contact_messages WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = ContactMessage;
