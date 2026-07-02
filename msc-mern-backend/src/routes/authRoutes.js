// src/routes/authRoutes.js
const router = require('express').Router();
const { login, me } = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');
const { runValidation } = require('../middleware/errorHandler');
const { loginRules } = require('../validators');

router.post('/login', loginRules, runValidation, login);
router.get('/me', authenticate, me);
module.exports = router;
