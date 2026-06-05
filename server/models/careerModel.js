const db = require('../config/db');

const CareerApplication = {
  create: async (fullName, email, phone, position, resumeUrl, status = 'pending') => {
    const [result] = await db.query(
      'INSERT INTO career_applications (full_name, email, phone, position, resume_url, status) VALUES (?, ?, ?, ?, ?, ?)',
      [fullName, email, phone, position, resumeUrl, status]
    );
    return result.insertId;
  },

  findAll: async () => {
    const [rows] = await db.query('SELECT * FROM career_applications ORDER BY created_at DESC');
    return rows;
  }
};

module.exports = CareerApplication;
