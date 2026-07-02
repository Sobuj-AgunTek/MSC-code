// src/controllers/noticeController.js
const path = require('path');
const fs = require('fs');
const Notice = require('../models/Notice');
const Setting = require('../models/Setting');
const ActivityLog = require('../models/ActivityLog');
const { asyncHandler } = require('../middleware/errorHandler');

function fileUrl(req, storedPath) {
  if (!storedPath) return null;
  return `${req.protocol}://${req.get('host')}${storedPath}`;
}

// Format a Date into the frontend's expected "15 May, 2026".
function formatNoticeDate(date) {
  const d = new Date(date);
  const day = String(d.getDate()).padStart(2, '0');
  const month = d.toLocaleString('en-US', { month: 'short' });
  return `${day} ${month}, ${d.getFullYear()}`;
}

/**
 * GET /api/notices  (PUBLIC)
 * Returns [{ id, title, date, pdf }] — identical to the shape the existing
 * frontend array uses, so renderNotices() works unchanged. (_id -> id)
 */
const listPublic = asyncHandler(async (req, res) => {
  const docs = await Notice.find({ isPublished: true })
    .sort({ noticeDate: -1, createdAt: -1 })
    .lean();

  const notices = docs.map((n) => ({
    id: n._id,
    title: n.title,
    date: formatNoticeDate(n.noticeDate),
    pdf: fileUrl(req, n.pdfPath),
  }));

  res.json({ success: true, notices });
});

/** GET /api/notices/marquee  (PUBLIC) */
const getMarquee = asyncHandler(async (req, res) => {
  const setting = await Setting.findOne({ key: 'marquee_text' });
  let text = setting ? String(setting.value) : '';
  if (!text) {
    const docs = await Notice.find({ isPublished: true, showInMarquee: true })
      .sort({ noticeDate: -1 })
      .limit(6)
      .lean();
    text = docs.map((d) => d.title).join('   ...   ');
  }
  res.json({ success: true, text });
});

/** POST /api/notices  (ADMIN/OPERATOR, multipart) */
const create = asyncHandler(async (req, res) => {
  const { title, notice_date, show_in_marquee } = req.body;
  const pdfPath = req.file ? `/uploads/notices/${req.file.filename}` : null;

  const notice = await Notice.create({
    title,
    noticeDate: notice_date,
    pdfPath,
    showInMarquee: !!show_in_marquee,
    isPublished: true,
    createdBy: req.user.id,
  });

  await ActivityLog.create({ actionType: 'Document', description: `Published notice: ${title}`, userId: req.user.id });

  res.status(201).json({
    success: true,
    notice: { id: notice._id, title, date: formatNoticeDate(notice.noticeDate), pdf: fileUrl(req, pdfPath) },
  });
});

/** DELETE /api/notices/:id  (ADMIN/OPERATOR) */
const remove = asyncHandler(async (req, res) => {
  const notice = await Notice.findByIdAndDelete(req.params.id);
  if (!notice) return res.status(404).json({ success: false, message: 'Notice not found.' });

  if (notice.pdfPath) {
    const abs = path.join(__dirname, '..', '..', notice.pdfPath.replace(/^\//, ''));
    fs.promises.unlink(abs).catch(() => {});
  }
  res.json({ success: true, message: 'Notice deleted.' });
});

module.exports = { listPublic, getMarquee, create, remove };
