// src/routes/smsRoutes.js
const router = require('express').Router();
const { sendBulk } = require('../controllers/smsController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/send', authenticate, authorize('admin', 'operator'), sendBulk);
module.exports = router;
