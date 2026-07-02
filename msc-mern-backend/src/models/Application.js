// src/models/Application.js
// Every field maps 1:1 to a field on online-application.html.
const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema(
  {
    appNo:        { type: String, required: true, unique: true },   // "APP-20260001"
    nameEn:       { type: String, required: true, trim: true },     // নাম (ইংরেজিতে)
    nameBn:       { type: String, required: true, trim: true },     // নাম (বাংলায়)
    dateOfBirth:  { type: Date, required: true },
    mobile:       { type: String, required: true, trim: true },
    gender:       { type: String, enum: ['male', 'female'], required: true },
    bloodGroup:   { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-', null], default: null },
    prevSchool:   { type: String, required: true, trim: true },
    board: {
      type: String,
      enum: ['Dhaka', 'Rajshahi', 'Comilla', 'Jessore', 'Chittagong', 'Barisal', 'Sylhet', 'Dinajpur', 'Mymensingh', 'Madrasah'],
      required: true,
    },
    passingYear:      { type: Number, required: true },
    gpa:              { type: Number, required: true, min: 0, max: 5 },
    sscRoll:          { type: String, required: true },
    sscRegistration:  { type: String, required: true },
    fatherName:       { type: String, required: true, trim: true },
    fatherOccupation: { type: String, trim: true },
    motherName:       { type: String, required: true, trim: true },
    motherOccupation: { type: String, trim: true },
    presentAddress:   { type: String, required: true },
    permanentAddress: { type: String, required: true },
    photoPath:        { type: String },
    status:           { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    reviewedBy:       { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
