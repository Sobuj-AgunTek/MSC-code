// src/models/ActivityLog.js  ("Recent System Logs" dashboard table)
const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
  {
    actionType:  { type: String, enum: ['Document', 'Admission', 'SMS', 'System'], required: true },
    description: { type: String, required: true },
    userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActivityLog', activityLogSchema);
