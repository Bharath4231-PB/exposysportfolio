const db = require('../config/db');

const InternshipApplication = {
  create: async (fullName, email, phone, education, domain, duration, resumeUrl, status = 'pending') => {
    const [result] = await db.query(
      'INSERT INTO internship_applications (full_name, email, phone, education, domain, duration, resume_url, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [fullName, email, phone, education, domain, duration, resumeUrl, status]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await db.query('SELECT * FROM internship_applications ORDER BY created_at DESC');
    return rows;
  },

  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE internship_applications SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM internship_applications WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = InternshipApplication;
