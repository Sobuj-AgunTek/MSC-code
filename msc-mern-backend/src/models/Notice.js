// src/models/Notice.js  (index.html notice board {id,title,date,pdf} + PDF modal)
const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
  {
    title:         { type: String, required: true, trim: true },
    noticeDate:    { type: Date, required: true },
    pdfPath:       { type: String },                 // served to #pdfIframe
    isPublished:   { type: Boolean, default: true, index: true },
    showInMarquee: { type: Boolean, default: false },
    createdBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notice', noticeSchema);
