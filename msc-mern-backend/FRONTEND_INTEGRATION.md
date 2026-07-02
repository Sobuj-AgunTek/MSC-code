# Frontend Integration Guide — MSC (MERN)

**Golden rule honored:** these snippets never change your HTML structure or any
CSS/Tailwind class. They (a) add one tiny shared config file, and (b) replace hardcoded
JS *data* with `fetch()` calls that fill your existing elements/IDs using Vanilla JS.

The backend maps Mongo `_id` → `id` in its responses, so your existing `renderNotices()`
receives the exact `{ id, title, date, pdf }` shape it already expects — no change needed.

Backend base URL below: `http://localhost:5000` (set once in Step 0).

---

## Step 0 — Add a shared API config (new tiny file)

Create **`js/api-config.js`**:

```js
// js/api-config.js
window.MSC_API = 'http://localhost:5000';
function mscToken() { return localStorage.getItem('msc_token'); }
function mscAuthHeaders() {
  const t = mscToken();
  return t ? { Authorization: 'Bearer ' + t } : {};
}
```

Include it **before** the existing `<script>` tags on the pages that talk to the backend
(`index.html`, `admin.html`, `html/login.html`):

```html
<script src="js/api-config.js"></script>   <!-- in html/login.html use ../js/api-config.js -->
```

---

## Step 1 — Login (html/login.html) → zero HTML change

Your form is the only one inside `.login-container`, with `#usernameInput` / `#passwordInput`.
Add at the **end** of the existing `<script>` block (before `</script>`):

```js
// ===== DYNAMIC LOGIN =====
const mscLoginForm = document.querySelector('.login-container form');
mscLoginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('usernameInput').value.trim();
  const password = document.getElementById('passwordInput').value;
  try {
    const res = await fetch(`${window.MSC_API}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Login failed');
    localStorage.setItem('msc_token', data.token);
    localStorage.setItem('msc_user', JSON.stringify(data.user));
    window.location.href = '../admin.html';
  } catch (err) {
    alert(err.message);
  }
});
```

---

## Step 2 — Notice board + marquee (index.html / js/script.js) → zero HTML change

Two edits inside the `// 2. Notice Board Data & Logic` section of `js/script.js`.

**Edit A —** replace the hardcoded array:

```js
// FIND: the whole `const notices = [ ...12 objects... ];`
// REPLACE WITH:
let notices = [];
```

**Edit B —** replace the initial render block:

```js
// FIND:
if(noticeListEl) {
    renderNotices();
    loadMoreBtn.addEventListener('click', () => {
        visibleNotices += 10;
        renderNotices();
    });
}

// REPLACE WITH:
if (noticeListEl) {
    loadMoreBtn.addEventListener('click', () => {
        visibleNotices += 10;
        renderNotices();
    });
    fetch(`${window.MSC_API}/api/notices`)
        .then((r) => r.json())
        .then((data) => { if (data.success) { notices = data.notices; renderNotices(); } })
        .catch(() => {});
}
```

`renderNotices()` and `openPdfModal()` stay exactly as-is: the API returns `date` already
formatted as `"15 May, 2026"` and `pdf` as a full URL.

**Marquee (optional):**

```js
fetch(`${window.MSC_API}/api/notices/marquee`)
  .then((r) => r.json())
  .then((d) => {
    const m = document.querySelector('.marquee-box marquee');
    if (d.success && m) m.textContent = d.text;
  })
  .catch(() => {});
```

---

## Step 3 — Admin dashboard stats + logs (admin.html) → zero HTML change

Cards: `.stats-grid .stat-card .stat-info h2` (order: Total Students, Today's Attendance,
SMS Balance, Pending Applications). Logs body: `#dashboard .premium-table tbody`.
Add to the **end** of `js/admin-script.js`:

```js
// ===== DYNAMIC DASHBOARD =====
(async function loadDashboard() {
  if (!localStorage.getItem('msc_token')) { window.location.href = 'html/login.html'; return; }
  try {
    const res = await fetch(`${window.MSC_API}/api/dashboard/stats`, { headers: mscAuthHeaders() });
    if (res.status === 401) { window.location.href = 'html/login.html'; return; }
    const data = await res.json();
    if (!data.success) return;

    const cards = document.querySelectorAll('.stats-grid .stat-card .stat-info h2');
    if (cards[0]) cards[0].textContent = data.stats.totalStudents.toLocaleString('en-US');
    if (cards[1]) cards[1].textContent = data.stats.attendancePercent + '%';
    if (cards[2]) cards[2].textContent = data.stats.smsBalance.toLocaleString('en-US');
    if (cards[3]) cards[3].textContent = data.stats.pendingApplications;

    const tbody = document.querySelector('#dashboard .premium-table tbody');
    if (tbody && data.logs) {
      const badge = { Document: 'badge-info', Admission: 'badge-success', SMS: 'badge-warning', System: 'badge-info' };
      tbody.innerHTML = data.logs.map((log, i) => `
        <tr>
          <td>${i + 1}</td>
          <td><span class="badge ${badge[log.actionType] || 'badge-info'}">${log.actionType}</span></td>
          <td>${log.description}</td>
          <td>${new Date(log.createdAt).toLocaleString()}</td>
        </tr>`).join('');
    }
  } catch (e) {}
})();
```

Ensure `admin.html` loads `js/api-config.js` **before** `js/admin-script.js`.

---

## Step 4 — Application submission (html/online-application.html)

Form inputs currently have no `name` attributes. Two options:

### Option A (recommended): add invisible `name=""` attributes (no layout/CSS impact)

| Field on page                      | attribute                  |
|------------------------------------|----------------------------|
| নাম (ইংরেজিতে)                     | `name="name_en"`           |
| নাম (বাংলায়)                      | `name="name_bn"`           |
| জন্ম তারিখ                        | `name="date_of_birth"`     |
| মোবাইল নম্বর                       | `name="mobile"`            |
| লিঙ্গ (select)                      | `name="gender"`            |
| রক্তের গ্রুপ (select)               | `name="blood_group"`       |
| উত্তীর্ণ বিদ্যালয়ের নাম            | `name="prev_school"`       |
| শিক্ষা বোর্ড (select)               | `name="board"`             |
| পাসের সাল (select)                 | `name="passing_year"`      |
| প্রাপ্ত জিপিএ                      | `name="gpa"`               |
| রোল নম্বর                         | `name="ssc_roll"`          |
| রেজিস্ট্রেশন নম্বর                 | `name="ssc_registration"`  |
| পিতার নাম                         | `name="father_name"`       |
| পিতার পেশা                        | `name="father_occupation"` |
| মাতার নাম                         | `name="mother_name"`       |
| মাতার পেশা                        | `name="mother_occupation"` |
| বর্তমান ঠিকানা (textarea)          | `name="present_address"`   |
| স্থায়ী ঠিকানা (textarea)           | `name="permanent_address"` |
| ছবি (file, id=`dropzone-file`)      | `name="photo"`             |

Then add (needs `../js/api-config.js` loaded first):

```js
const mscAppForm = document.querySelector('form[enctype="multipart/form-data"]');
mscAppForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fd = new FormData(mscAppForm);
  try {
    const res = await fetch(`${window.MSC_API}/api/applications`, { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error((data.errors && data.errors[0]?.message) || data.message);
    alert(`${data.message}\nApplication No: ${data.application.app_no}`);
    mscAppForm.reset();
  } catch (err) { alert(err.message); }
});
```

### Option B: zero HTML edits (select inputs by order)

Replace the `const fd = new FormData(...)` line with:

```js
const f = mscAppForm.querySelectorAll('input:not([type=file]):not([type=checkbox]), select, textarea');
const fd = new FormData();
const keys = ['name_en','name_bn','date_of_birth','mobile','gender','blood_group','prev_school',
  'board','passing_year','gpa','ssc_roll','ssc_registration','father_name','father_occupation',
  'mother_name','mother_occupation','present_address','permanent_address'];
keys.forEach((k, i) => fd.append(k, f[i] ? f[i].value : ''));
const photo = document.getElementById('dropzone-file');
if (photo && photo.files[0]) fd.append('photo', photo.files[0]);
```

---

## Step 5 — Publish a notice (multipart)

```js
async function publishNotice(title, noticeDate, pdfFile, showInMarquee = false) {
  const fd = new FormData();
  fd.append('title', title);
  fd.append('notice_date', noticeDate);   // "YYYY-MM-DD"
  fd.append('show_in_marquee', showInMarquee ? '1' : '');
  if (pdfFile) fd.append('pdf', pdfFile);
  const res = await fetch(`${window.MSC_API}/api/notices`, { method: 'POST', headers: mscAuthHeaders(), body: fd });
  return res.json();
}
```

## Step 6 — Bulk SMS

```js
async function sendBulkSms(message, recipients) {
  const res = await fetch(`${window.MSC_API}/api/sms/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...mscAuthHeaders() },
    body: JSON.stringify({ message, recipients }),
  });
  return res.json();
}
```

---

## API quick reference

| Method | Endpoint                       | Auth           | Purpose                            |
|--------|--------------------------------|----------------|------------------------------------|
| POST   | `/api/auth/login`              | public         | login, returns JWT                 |
| GET    | `/api/auth/me`                 | any token      | current user                       |
| GET    | `/api/dashboard/stats`         | admin/operator | 4 stat cards + logs                |
| GET    | `/api/notices`                 | public         | notice board `{id,title,date,pdf}` |
| GET    | `/api/notices/marquee`         | public         | marquee string                     |
| POST   | `/api/notices`                 | admin/operator | upload notice + PDF                |
| DELETE | `/api/notices/:id`             | admin/operator | delete notice                      |
| POST   | `/api/applications`            | public         | submit application + photo         |
| GET    | `/api/applications?status=`    | admin/operator | list applications                  |
| PATCH  | `/api/applications/:id/status` | admin/operator | approve/reject                     |
| POST   | `/api/sms/send`                | admin/operator | bulk SMS                           |
