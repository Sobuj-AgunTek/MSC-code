// src/routes/dashboardRoutes.js
const router = require('express').Router();
const { getStats } = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/stats', authenticate, authorize('admin', 'operator'), getStats);
module.exports = router;
