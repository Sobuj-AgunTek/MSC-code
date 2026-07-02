// src/controllers/applicationController.js
const Application = require('../models/Application');
const ActivityLog = require('../models/ActivityLog');
const { asyncHandler } = require('../middleware/errorHandler');

async function nextAppNo() {
  const year = new Date().getFullYear();
  const count = await Application.countDocuments();
  return `APP-${year}${String(count + 1).padStart(4, '0')}`;
}

/**
 * POST /api/applications  (PUBLIC, multipart/form-data)
 * Body field names must match the name="" attributes on the application form
 * (see FRONTEND_INTEGRATION.md). File field: "photo".
 */
const submit = asyncHandler(async (req, res) => {
  const b = req.body;
  const appNo = await nextAppNo();
  const photoPath = req.file ? `/uploads/photos/${req.file.filename}` : null;

  await Application.create({
    appNo,
    nameEn: b.name_en,
    nameBn: b.name_bn,
    dateOfBirth: b.date_of_birth,
    mobile: b.mobile,
    gender: b.gender,
    bloodGroup: b.blood_group || null,
    prevSchool: b.prev_school,
    board: b.board,
    passingYear: b.passing_year,
    gpa: b.gpa,
    sscRoll: b.ssc_roll,
    sscRegistration: b.ssc_registration,
    fatherName: b.father_name,
    fatherOccupation: b.father_occupation,
    motherName: b.mother_name,
    motherOccupation: b.mother_occupation,
    presentAddress: b.present_address,
    permanentAddress: b.permanent_address,
    photoPath,
  });

  await ActivityLog.create({ actionType: 'Admission', description: `New application received: ${appNo} (${b.name_en})` });

  res.status(201).json({ success: true, message: 'আপনার আবেদন সফলভাবে জমা হয়েছে।', application: { app_no: appNo } });
});

/** GET /api/applications?status=pending  (ADMIN/OPERATOR) */
const list = asyncHandler(async (req, res) => {
  const filter = {};
  if (['pending', 'approved', 'rejected'].includes(req.query.status)) filter.status = req.query.status;

  const docs = await Application.find(filter)
    .select('appNo nameEn nameBn mobile gpa board status createdAt')
    .sort({ createdAt: -1 })
    .lean();

  res.json({ success: true, applications: docs.map((d) => ({ id: d._id, ...d })) });
});

/** PATCH /api/applications/:id/status  Body: { status } */
const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['approved', 'rejected'].includes(status)) {
    return res.status(400).json({ success: false, message: 'status must be approved or rejected.' });
  }
  const app = await Application.findByIdAndUpdate(
    req.params.id,
    { status, reviewedBy: req.user.id },
    { new: true }
  );
  if (!app) return res.status(404).json({ success: false, message: 'Application not found.' });

  await ActivityLog.create({ actionType: 'Admission', description: `Application ${app.appNo} ${status}`, userId: req.user.id });
  res.json({ success: true, message: `Application ${status}.` });
});

module.exports = { submit, list, updateStatus };
