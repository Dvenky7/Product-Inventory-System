const pool = require('../config/db');

const getProducts = async ({ search, categoryId, stockStatus, page, limit }) => {
  let query = `
    SELECT p.*, c.name AS category_name
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.is_deleted = 0
  `;
  const params = [];

  if (search) {
    query += ' AND (p.name LIKE ? OR p.sku LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (categoryId) {
    query += ' AND p.category_id = ?';
    params.push(categoryId);
  }
  if (stockStatus === 'LOW') {
    query += ' AND p.stock > 0 AND p.stock < 10';
  } else if (stockStatus === 'OUT') {
    query += ' AND p.stock = 0';
  } else if (stockStatus === 'IN') {
    query += ' AND p.stock >= 10';
  }

  query += ' ORDER BY p.created_at DESC';

  const offset = (page - 1) * limit;
  query += ' LIMIT ? OFFSET ?';
  params.push(limit, offset);

  const [rows] = await pool.query(query, params);
  const [[{ count }]] = await pool.query(
    'SELECT COUNT(*) as count FROM products WHERE is_deleted = 0'
  );

  return { products: rows, total: count };
};

const createProduct = async (product) => {
  const { name, sku, description, category_id, price, stock, image_url } = product;
  const [result] = await pool.query(
    `INSERT INTO products (name, sku, description, category_id, price, stock, image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, sku, description, category_id, price, stock, image_url]
  );
  return { id: result.insertId, ...product };
};

const updateProduct = async (id, product) => {
  const { name, sku, description, category_id, price, stock, image_url } = product;
  await pool.query(
    `UPDATE products SET name=?, sku=?, description=?, category_id=?, price=?, stock=?, image_url=?
     WHERE id=?`,
    [name, sku, description, category_id, price, stock, image_url, id]
  );
};

const softDeleteProducts = async (ids) => {
  if (!ids.length) return;
  const placeholders = ids.map(() => '?').join(',');
  await pool.query(`UPDATE products SET is_deleted = 1 WHERE id IN (${placeholders})`, ids);
};

const getStats = async () => {
  const [[{ totalProducts }]] = await pool.query(
    'SELECT COUNT(*) AS totalProducts FROM products WHERE is_deleted = 0'
  );
  const [[{ lowStock }]] = await pool.query(
    'SELECT COUNT(*) AS lowStock FROM products WHERE stock > 0 AND stock < 10 AND is_deleted = 0'
  );
  const [[{ outOfStock }]] = await pool.query(
    'SELECT COUNT(*) AS outOfStock FROM products WHERE stock = 0 AND is_deleted = 0'
  );
  const [[{ totalCategories }]] = await pool.query(
    'SELECT COUNT(*) AS totalCategories FROM categories'
  );
  return { totalProducts, lowStock, outOfStock, totalCategories };
};

module.exports = {
  getProducts,
  createProduct,
  updateProduct,
  softDeleteProducts,
  getStats,
};
