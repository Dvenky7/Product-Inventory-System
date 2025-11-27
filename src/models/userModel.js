const pool = require('../config/db');

const findUserByEmail = async (email) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
};

const findUserById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
};

const getAllManagers = async () => {
  const [rows] = await pool.query('SELECT id, name, email, role, is_blocked, created_at FROM users');
  return rows;
};

const createManager = async (name, email, hashedPassword) => {
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "MANAGER")',
    [name, email, hashedPassword]
  );
  return { id: result.insertId, name, email, role: 'MANAGER' };
};

const updateUserBlockStatus = async (id, isBlocked) => {
  await pool.query('UPDATE users SET is_blocked = ? WHERE id = ?', [isBlocked, id]);
};

module.exports = {
  findUserByEmail,
  findUserById,
  getAllManagers,
  createManager,
  updateUserBlockStatus,
};
