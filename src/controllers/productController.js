const { getProducts, createProduct, updateProduct, softDeleteProducts, getStats } =
  require('../models/productModel');
const { createAuditLog } = require('../models/auditLogModel');
const pool = require('../config/db');

const listProducts = async (req, res) => {
  const {
    search = '',
    categoryId = null,
    stockStatus = '',
    page = 1,
    limit = 10,
  } = req.query;

  try {
    const data = await getProducts({
      search,
      categoryId,
      stockStatus,
      page: Number(page),
      limit: Number(limit),
    });
    res.json(data);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const createProductHandler = async (req, res) => {
  try {
    const { name, sku, description, category_id, price, stock } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    const product = await createProduct({
      name,
      sku,
      description,
      category_id,
      price,
      stock,
      image_url,
    });

    await createAuditLog({
      userId: req.user.id,
      actionType: 'CREATE',
      entityType: 'PRODUCT',
      entityId: product.id,
      details: JSON.stringify(product),
    });

    res.status(201).json(product);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateProductHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, sku, description, category_id, price, stock, existingImage } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : existingImage || null;

    await updateProduct(id, {
      name,
      sku,
      description,
      category_id,
      price,
      stock,
      image_url,
    });

    await createAuditLog({
      userId: req.user.id,
      actionType: 'UPDATE',
      entityType: 'PRODUCT',
      entityId: id,
      details: JSON.stringify({ name, sku, price, stock }),
    });

    res.json({ message: 'Product updated' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteProductsHandler = async (req, res) => {
  try {
    const { ids } = req.body;
    await softDeleteProducts(ids);

    await createAuditLog({
      userId: req.user.id,
      actionType: 'DELETE',
      entityType: 'PRODUCT',
      entityId: null,
      details: `Soft deleted products: ${ids.join(',')}`,
    });

    res.json({ message: 'Products deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const incrementStock = async (req, res) => {
  const { productId } = req.params;
  const { amount, reason } = req.body;
  try {
    await pool.query('UPDATE products SET stock = stock + ? WHERE id = ?', [amount, productId]);
    await pool.query(
      'INSERT INTO stock_movements (product_id, user_id, change_amount, reason) VALUES (?, ?, ?, ?)',
      [productId, req.user.id, amount, reason]
    );

    await createAuditLog({
      userId: req.user.id,
      actionType: 'STOCK_INCREMENT',
      entityType: 'STOCK',
      entityId: productId,
      details: `+${amount}: ${reason}`,
    });

    res.json({ message: 'Stock incremented' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const decrementStock = async (req, res) => {
  const { productId } = req.params;
  const { amount, reason } = req.body;
  try {
    await pool.query('UPDATE products SET stock = GREATEST(stock - ?, 0) WHERE id = ?', [
      amount,
      productId,
    ]);
    await pool.query(
      'INSERT INTO stock_movements (product_id, user_id, change_amount, reason) VALUES (?, ?, ?, ?)',
      [productId, req.user.id, -amount, reason]
    );

    await createAuditLog({
      userId: req.user.id,
      actionType: 'STOCK_DECREMENT',
      entityType: 'STOCK',
      entityId: productId,
      details: `-${amount}: ${reason}`,
    });

    res.json({ message: 'Stock decremented' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const stats = await getStats();
    res.json(stats);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  listProducts,
  createProductHandler,
  updateProductHandler,
  deleteProductsHandler,
  incrementStock,
  decrementStock,
  getDashboardStats,
};
