// src/models/Staff.js  (nav: "Staff Directory")
const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  designation:  { type: String, required: true },
  department:   { type: String },
  type:         { type: String, enum: ['teacher', 'staff'], default: 'teacher' },
  phone:        { type: String },
  email:        { type: String },
  photoPath:    { type: String },
  displayOrder: { type: Number, default: 0 },
  isActive:     { type: Boolean, default: true },
});

module.exports = mongoose.model('Staff', staffSchema);
