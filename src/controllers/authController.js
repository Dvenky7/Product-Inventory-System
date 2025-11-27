const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/jwt');
const { findUserByEmail, findUserById } = require('../models/userModel');
const pool = require('../config/db');
const { createAuditLog } = require('../models/auditLogModel');

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    if (user.is_blocked) {
      return res.status(403).json({ message: 'User is blocked' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(user);

    await pool.query(
      'INSERT INTO login_history (user_id, ip_address, user_agent) VALUES (?, ?, ?)',
      [user.id, req.ip, req.headers['user-agent']]
    );

    await createAuditLog({
      userId: user.id,
      actionType: 'LOGIN',
      entityType: 'USER',
      entityId: user.id,
      details: `User logged in`,
    });

    res
      .cookie('token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
      })
      .json({
        message: 'Logged in successfully',
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const logout = async (req, res) => {
  if (req.user?.id) {
    await createAuditLog({
      userId: req.user.id,
      actionType: 'LOGOUT',
      entityType: 'USER',
      entityId: req.user.id,
      details: 'User logged out',
    });
  }
  res.clearCookie('token').json({ message: 'Logged out successfully' });
};

const getProfile = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { login, logout, getProfile };
