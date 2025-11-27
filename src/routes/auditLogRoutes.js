const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { allowRoles } = require('../middleware/roleMiddleware');
const { listAuditLogs } = require('../controllers/auditLogController');

router.get('/', protect, allowRoles('ADMIN'), listAuditLogs);

module.exports = router;
