const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require('../models/categoryModel');
const { createAuditLog } = require('../models/auditLogModel');

const listCategories = async (req, res) => {
  try {
    const categories = await getAllCategories();
    res.json(categories);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const createCategoryHandler = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await createCategory(name);
    await createAuditLog({
      userId: req.user.id,
      actionType: 'CREATE',
      entityType: 'CATEGORY',
      entityId: category.id,
      details: JSON.stringify(category),
    });
    res.status(201).json(category);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateCategoryHandler = async (req, res) => {
  try {
    const { name } = req.body;
    const id = req.params.id;
    await updateCategory(id, name);
    await createAuditLog({
      userId: req.user.id,
      actionType: 'UPDATE',
      entityType: 'CATEGORY',
      entityId: id,
      details: JSON.stringify({ name }),
    });
    res.json({ message: 'Category updated' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteCategoryHandler = async (req, res) => {
  try {
    const id = req.params.id;
    await deleteCategory(id);
    await createAuditLog({
      userId: req.user.id,
      actionType: 'DELETE',
      entityType: 'CATEGORY',
      entityId: id,
      details: `Deleted category ${id}`,
    });
    res.json({ message: 'Category deleted' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  listCategories,
  createCategoryHandler,
  updateCategoryHandler,
  deleteCategoryHandler,
};
