// src/models/Attendance.js  ("Today's Attendance" % stat)
const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    studentId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    attendDate: { type: String, required: true },  // "YYYY-MM-DD" for easy per-day queries
    status:     { type: String, enum: ['present', 'absent', 'late'], default: 'present' },
    markedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);
attendanceSchema.index({ studentId: 1, attendDate: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
