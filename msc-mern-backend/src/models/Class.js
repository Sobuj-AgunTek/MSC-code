// src/models/Class.js  (nav: "Academic Setup")
const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name:    { type: String, required: true },   // "HSC 1st Year"
  group:   { type: String },                    // "Science"
  isActive:{ type: Boolean, default: true },
});

module.exports = mongoose.model('Class', classSchema);
