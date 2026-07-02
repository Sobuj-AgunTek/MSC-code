// src/models/SmsLog.js  (nav: "Communication" + "SMS Balance" stat)
const mongoose = require('mongoose');

const smsLogSchema = new mongoose.Schema(
  {
    message:        { type: String, required: true },
    recipients:     { type: [String], required: true },
    recipientCount: { type: Number, default: 0 },
    status:         { type: String, enum: ['queued', 'sent', 'failed'], default: 'queued' },
    providerRef:    { type: String },
    sentBy:         { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SmsLog', smsLogSchema);
