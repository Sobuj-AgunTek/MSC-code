// src/routes/applicationRoutes.js
const router = require('express').Router();
const { submit, list, updateStatus } = require('../controllers/applicationController');
const { authenticate, authorize } = require('../middleware/auth');
const { uploadPhoto } = require('../middleware/upload');
const { runValidation } = require('../middleware/errorHandler');
const { applicationRules } = require('../validators');

router.post('/', uploadPhoto, applicationRules, runValidation, submit);
router.get('/', authenticate, authorize('admin', 'operator'), list);
router.patch('/:id/status', authenticate, authorize('admin', 'operator'), updateStatus);
module.exports = router;
