# MSC MERN Backend — Mirpur Science College Management Software

Node.js + Express + MongoDB (Mongoose) backend built to plug into the existing
(unchanged) frontend.

## Requirements
- Node.js 18+
- MongoDB 6+ (local `mongod`, or a MongoDB Atlas cluster)

## Setup

```bash
# 1. install
npm install

# 2. configure
cp .env.example .env
#   set MONGO_URI and a long JWT_SECRET
#   generate a secret:  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

# 3. seed first users + settings + sections (Mongo creates collections on demand)
npm run seed

# 4. run
npm run dev      # development (auto-reload)
# or
npm start
```

Server: `http://localhost:5000`  ·  health check: `GET /api/health`

Default seeded logins (from `.env`, change after first login):
- admin / Admin@12345
- operator / Operator@12345

## Structure
```
msc-mern-backend/
├─ server.js                 # app entry: security, static uploads, routes
├─ uploads/                  # served at /uploads  (notices/ , photos/)
├─ FRONTEND_INTEGRATION.md   # exact Vanilla JS snippets to paste into your frontend
└─ src/
   ├─ config/db.js           # mongoose connection
   ├─ models/                # User, Setting, Class, Section, Application, Student,
   │                         #   Attendance, Notice, Staff, SmsLog, ActivityLog
   ├─ middleware/            # auth (JWT+roles), upload (multer), errorHandler
   ├─ controllers/           # auth, dashboard, notice, application, sms
   ├─ routes/                # one router per resource
   ├─ validators/            # express-validator chains
   └─ utils/seedAdmin.js     # first users + settings + academic seed
```

## Security notes
- Passwords: bcrypt cost 12, stored only as `passwordHash` (schema `select: false`).
- JWT in `Authorization: Bearer <token>`; role guard via `authorize('admin','operator')`.
- Validation on every write route (express-validator) + Mongoose schema validation.
- helmet, CORS whitelist, rate limiting on `/api/auth`.
- Uploads restricted by MIME type + size (PDF ≤10MB, images ≤2MB).
- Duplicate-key (11000) and Mongoose ValidationError are handled centrally.

## Notes vs the SQL build
- No migration file: Mongo creates collections lazily; `npm run seed` inserts the
  starter documents (admin/operator users, settings, HSC classes, the five sections
  Graviton/Nephron/Nuron/Photon/Syenaps).
- Responses map `_id` → `id`, so the frontend notice board needs no shape changes.

## Before production
- Set `NODE_ENV=production`, a real `JWT_SECRET`, and a strict `CORS_ORIGIN`.
- Put the app behind HTTPS; consider serving `/uploads` via nginx or object storage.
- Wire a real SMS provider in `src/controllers/smsController.js` (`dispatchToProvider`).
```
