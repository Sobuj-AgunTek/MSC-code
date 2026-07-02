// src/models/Student.js  (nav: "Student Management" + "Total Students" stat)
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    studentId:     { type: String, required: true, unique: true },  // "MSC-202601"
    applicationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Application' },
    userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    nameEn:        { type: String, required: true, trim: true },
    nameBn:        { type: String, required: true, trim: true },
    dateOfBirth:   { type: Date, required: true },
    gender:        { type: String, enum: ['male', 'female'], required: true },
    bloodGroup:    { type: String },
    mobile:        { type: String, required: true },
    fatherName:    { type: String },
    motherName:    { type: String },
    presentAddress:{ type: String },
    permanentAddress: { type: String },
    classId:       { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
    sectionId:     { type: mongoose.Schema.Types.ObjectId, ref: 'Section' },
    session:       { type: String },   // "2026-2027"
    photoPath:     { type: String },
    status:        { type: String, enum: ['active', 'inactive', 'passed_out'], default: 'active', index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
