// src/controllers/dashboardController.js
const Student = require('../models/Student');
const Attendance = require('../models/Attendance');
const Application = require('../models/Application');
const Setting = require('../models/Setting');
const ActivityLog = require('../models/ActivityLog');
const { asyncHandler } = require('../middleware/errorHandler');

// Local "YYYY-MM-DD" (matches how Attendance.attendDate is stored)
function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/**
 * GET /api/dashboard/stats
 * Flat shape so the frontend drops values straight into the existing <h2> cards.
 */
const getStats = asyncHandler(async (req, res) => {
  const today = todayStr();

  const [totalStudents, pendingApplications, smsSetting, todayAgg, logs] = await Promise.all([
    Student.countDocuments({ status: 'active' }),
    Application.countDocuments({ status: 'pending' }),
    Setting.findOne({ key: 'sms_balance' }),
    Attendance.aggregate([
      { $match: { attendDate: today } },
      { $group: {
          _id: null,
          present: { $sum: { $cond: [{ $eq: ['$status', 'present'] }, 1, 0] } },
          total: { $sum: 1 },
      } },
    ]),
    ActivityLog.find().sort({ createdAt: -1 }).limit(10).lean(),
  ]);

  const agg = todayAgg[0] || { present: 0, total: 0 };
  const attendancePercent = agg.total > 0 ? Math.round((agg.present / agg.total) * 100) : 0;
  const smsBalance = smsSetting ? Number(smsSetting.value) : 0;

  res.json({
    success: true,
    stats: { totalStudents, attendancePercent, smsBalance, pendingApplications },
    logs: logs.map((l) => ({
      id: l._id,
      actionType: l.actionType,
      description: l.description,
      createdAt: l.createdAt,
    })),
  });
});

module.exports = { getStats };
