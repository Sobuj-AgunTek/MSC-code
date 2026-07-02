// src/utils/seedAdmin.js
// Run once:  npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB } = require('../config/db');
const User = require('../models/User');
const Setting = require('../models/Setting');
const Class = require('../models/Class');
const Section = require('../models/Section');

async function upsertUser({ username, password, fullName, email, role }) {
  let user = await User.findOne({ username });
  if (user) {
    user.password = password; // virtual -> re-hashes on save
    user.fullName = fullName;
    user.role = role;
    user.isActive = true;
    await user.save();
    console.log(`Updated user: ${username} (${role})`);
  } else {
    user = new User({ username, email, fullName, role, password });
    await user.save();
    console.log(`Created user: ${username} (${role})`);
  }
}

async function seedSettings() {
  const defaults = [
    { key: 'sms_balance', value: 20592 },
    { key: 'active_session', value: '2026-2027' },
    { key: 'marquee_text', value: '২০২৬-২০২৭ শিক্ষাবর্ষে একাদশ শ্রেণিতে ভর্তি চলছে... বিস্তারিত জানতে নোটিশ বোর্ড দেখুন... মিরপুর সাইন্স কলেজে আপনাকে স্বাগতম।' },
  ];
  for (const d of defaults) {
    await Setting.updateOne({ key: d.key }, { $setOnInsert: d }, { upsert: true });
  }
  console.log('Settings seeded.');
}

async function seedAcademics() {
  let cls = await Class.findOne({ name: 'HSC 1st Year' });
  if (!cls) cls = await Class.create({ name: 'HSC 1st Year', group: 'Science' });
  await Class.updateOne({ name: 'HSC 2nd Year' }, { $setOnInsert: { name: 'HSC 2nd Year', group: 'Science' } }, { upsert: true });

  const sections = ['Graviton', 'Nephron', 'Nuron', 'Photon', 'Syenaps'];
  for (const name of sections) {
    await Section.updateOne({ classId: cls._id, name }, { $setOnInsert: { classId: cls._id, name, capacity: 60 } }, { upsert: true });
  }
  console.log('Classes + sections seeded (Graviton/Nephron/Nuron/Photon/Syenaps).');
}

(async () => {
  try {
    await connectDB();
    await upsertUser({
      username: process.env.SEED_ADMIN_USERNAME || 'admin',
      password: process.env.SEED_ADMIN_PASSWORD || 'Admin@12345',
      fullName: process.env.SEED_ADMIN_NAME || 'System Administrator',
      email: process.env.SEED_ADMIN_EMAIL || 'admin@msc.edu.bd',
      role: 'admin',
    });
    await upsertUser({
      username: process.env.SEED_OPERATOR_USERNAME || 'operator',
      password: process.env.SEED_OPERATOR_PASSWORD || 'Operator@12345',
      fullName: process.env.SEED_OPERATOR_NAME || 'Computer Operator',
      role: 'operator',
    });
    await seedSettings();
    await seedAcademics();
    console.log('\nSeeding complete. Change these passwords after first login.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  }
})();
