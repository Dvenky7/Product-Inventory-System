const bcrypt = require('bcrypt');
const {
  getAllManagers,
  createManager,
  updateUserBlockStatus,
} = require('../models/userModel');
const { createAuditLog } = require('../models/auditLogModel');

const listUsers = async (req, res) => {
  try {
    const users = await getAllManagers();
    res.json(users);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const createManagerHandler = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const manager = await createManager(name, email, hashed);
    await createAuditLog({
      userId: req.user.id,
      actionType: 'CREATE',
      entityType: 'USER',
      entityId: manager.id,
      details: JSON.stringify(manager),
    });
    res.status(201).json(manager);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

const blockUserHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const { isBlocked } = req.body;
    await updateUserBlockStatus(id, isBlocked);
    await createAuditLog({
      userId: req.user.id,
      actionType: 'UPDATE',
      entityType: 'USER',
      entityId: id,
      details: `Block status changed to ${isBlocked}`,
    });
    res.json({ message: 'User updated' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { listUsers, createManagerHandler, blockUserHandler };
