const pool = require('../config/db');

const getAllCategories = async () => {
  const [rows] = await pool.query('SELECT * FROM categories ORDER BY name');
  return rows;
};

const createCategory = async (name) => {
  const [result] = await pool.query('INSERT INTO categories (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
};

const updateCategory = async (id, name) => {
  await pool.query('UPDATE categories SET name = ? WHERE id = ?', [name, id]);
};

const deleteCategory = async (id) => {
  await pool.query('DELETE FROM categories WHERE id = ?', [id]);
};

module.exports = {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
