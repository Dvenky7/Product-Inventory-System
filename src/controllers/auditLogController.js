const { getAuditLogs } = require('../models/auditLogModel');

const listAuditLogs = async (req, res) => {
  try {
    const logs = await getAuditLogs(100);
    res.json(logs);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { listAuditLogs };
