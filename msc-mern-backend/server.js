// server.js
require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const { connectDB } = require('./src/config/db');
const { notFound, errorHandler } = require('./src/middleware/errorHandler');

const app = express();

// ---- Security & parsing ----
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })); // let <iframe> load PDFs cross-origin
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = (process.env.CORS_ORIGIN || '').split(',').map((s) => s.trim()).filter(Boolean);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Not allowed by CORS'));
  },
}));

if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30, standardHeaders: true, legacyHeaders: false });

// ---- Static serving for uploaded PDFs & photos ----
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ---- API routes ----
app.use('/api/auth', authLimiter, require('./src/routes/authRoutes'));
app.use('/api/dashboard', require('./src/routes/dashboardRoutes'));
app.use('/api/notices', require('./src/routes/noticeRoutes'));
app.use('/api/applications', require('./src/routes/applicationRoutes'));
app.use('/api/sms', require('./src/routes/smsRoutes'));

app.get('/api/health', (req, res) => res.json({ success: true, status: 'ok' }));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(`MSC MERN backend running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Startup failed — is MongoDB reachable and MONGO_URI correct?\n', err.message);
    process.exit(1);
  }
})();
