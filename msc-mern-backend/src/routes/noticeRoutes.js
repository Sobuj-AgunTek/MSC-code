// src/routes/noticeRoutes.js
const router = require('express').Router();
const { listPublic, getMarquee, create, remove } = require('../controllers/noticeController');
const { authenticate, authorize } = require('../middleware/auth');
const { uploadNoticePdf } = require('../middleware/upload');
const { runValidation } = require('../middleware/errorHandler');
const { noticeRules } = require('../validators');

router.get('/', listPublic);
router.get('/marquee', getMarquee);
router.post('/', authenticate, authorize('admin', 'operator'), uploadNoticePdf, noticeRules, runValidation, create);
router.delete('/:id', authenticate, authorize('admin', 'operator'), remove);
module.exports = router;
