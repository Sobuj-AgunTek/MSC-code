// src/models/Section.js  (Graviton, Nephron, Nuron, Photon, Syenaps)
const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  classId:  { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
  name:     { type: String, required: true },
  capacity: { type: Number },
});

module.exports = mongoose.model('Section', sectionSchema);
