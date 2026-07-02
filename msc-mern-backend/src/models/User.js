// src/models/User.js
// Drives login.html roles. Passwords stored ONLY as bcrypt hashes.
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema(
  {
    username:  { type: String, required: true, unique: true, trim: true },
    email:     { type: String, unique: true, sparse: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false }, // never returned by default
    fullName:  { type: String, required: true, trim: true },
    role:      { type: String, enum: ['admin', 'operator', 'teacher', 'staff', 'student'], default: 'operator', index: true },
    isActive:  { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

// Convenience: set virtual `password` -> auto-hash into passwordHash.
userSchema.virtual('password').set(function (plain) {
  this._plainPassword = plain;
});
userSchema.pre('save', async function (next) {
  if (this._plainPassword) {
    this.passwordHash = await bcrypt.hash(this._plainPassword, 12);
    this._plainPassword = undefined;
  }
  next();
});
userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
