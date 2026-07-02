// src/controllers/authController.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler } = require('../middleware/errorHandler');

/**
 * POST /api/auth/login   Body: { username, password }
 * The Student/Teacher toggle on login.html is cosmetic — role comes from the DB.
 */
const login = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  // passwordHash is select:false, so ask for it explicitly.
  const user = await User.findOne({
    $or: [{ username }, { email: String(username).toLowerCase() }],
  }).select('+passwordHash');

  if (!user || !user.isActive) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }
  const ok = await user.comparePassword(password);
  if (!ok) {
    return res.status(401).json({ success: false, message: 'Invalid credentials.' });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );

  user.lastLoginAt = new Date();
  await user.save();

  res.json({
    success: true,
    token,
    user: { id: user._id, username: user.username, fullName: user.fullName, role: user.role },
  });
});

/** GET /api/auth/me */
const me = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('username fullName role');
  if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
  res.json({ success: true, user: { id: user._id, username: user.username, fullName: user.fullName, role: user.role } });
});

module.exports = { login, me };
