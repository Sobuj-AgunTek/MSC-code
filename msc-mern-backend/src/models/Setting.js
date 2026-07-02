// src/models/Setting.js
// Key/value store: sms_balance, marquee_text, active_session ...
const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    key:   { type: String, required: true, unique: true },
    value: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Setting', settingSchema);
