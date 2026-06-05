const db = require('../config/db');

const User = {
  create: async (fullName, email, phone, passwordHash, role = 'user') => {
    const [result] = await db.query(
      'INSERT INTO users (full_name, email, phone, password_hash, role) VALUES (?, ?, ?, ?, ?)',
      [fullName, email, phone || null, passwordHash, role]
    );
    return result.insertId;
  },

  findByEmail: async (email) => {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  findById: async (id) => {
    const [rows] = await db.query('SELECT id, full_name, email, phone, role, created_at, updatedAt FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  findAll: async () => {
    const [rows] = await db.query('SELECT id, full_name, email, phone, role, created_at, updatedAt FROM users');
    return rows;
  }
};

module.exports = User;
