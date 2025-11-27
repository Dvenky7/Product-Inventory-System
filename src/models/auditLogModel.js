const pool = require('../config/db');

const createAuditLog = async ({ userId, actionType, entityType, entityId, details }) => {
  await pool.query(
    `INSERT INTO audit_logs (user_id, action_type, entity_type, entity_id, details)
     VALUES (?, ?, ?, ?, ?)`,
    [userId, actionType, entityType, entityId || null, details || null]
  );
};

const getAuditLogs = async (limit = 50) => {
  const [rows] = await pool.query(
    `SELECT a.*, u.name AS user_name 
     FROM audit_logs a
     LEFT JOIN users u ON a.user_id = u.id
     ORDER BY a.created_at DESC
     LIMIT ?`,
    [limit]
  );
  return rows;
};

module.exports = { createAuditLog, getAuditLogs };
