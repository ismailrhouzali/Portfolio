# Ismail Rhouzali - AI & Data Engineering Portfolio & Local CMS

A high-performance, evidence-driven engineering portfolio and local content management system. Engineered with a React 19 + TypeScript + Tailwind CSS frontend and a local FastAPI + SQLite backend.

---

## 1. System Architecture Overview

- **Public Portfolio Frontend**: `http://localhost:5173` (React 19, Vite, TypeScript, Tailwind CSS, Lucide React).
- **Administration Panel**: `http://localhost:5173/#/admin` (or `/admin`).
- **Local API Backend**: `http://127.0.0.1:8000` (FastAPI, Python 3.10+, Uvicorn).
- **Structured Database**: `data/portfolio.db` (SQLite in WAL mode).
- **Media & Document Storage**: `data/uploads/` (Safe UUID naming, outside frontend root, streamed via `/api/uploads/{filename}`).
- **Interactive API Documentation**: `http://127.0.0.1:8000/docs` (OpenAPI Swagger UI).

---

## 2. Windows Quick Start

### Option 1: Automated Script (Recommended)

Double-click or run the batch script in the root directory:
```cmd
start-local.bat
```

This will automatically:
1. Verify Python and Node.js environments.
2. Create `backend\.venv` and install backend dependencies if missing.
3. Install frontend npm packages if missing.
4. Initialize and seed SQLite database `data/portfolio.db` with default admin credentials and verified portfolio data.
5. Launch FastAPI backend on `http://127.0.0.1:8000`.
6. Launch Vite frontend on `http://localhost:5173`.

### Option 2: Manual Terminal Commands

#### Terminal 1 — Backend
```cmd
cd backend
python -m venv .venv
.venv\Scripts\pip install -r requirements.txt
.venv\Scripts\python app\seed.py
.venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

#### Terminal 2 — Frontend
```cmd
npm install
npm run dev
```

---

## 3. Stopping Local Services

You can stop the local services at any time by:
1. Running the provided shutdown script:
   ```cmd
   stop-local.bat
   ```
2. Or pressing `Ctrl + C` in both backend and frontend terminal windows.

---

## 4. Admin Panel & Credentials

- **URL**: `http://localhost:5173/#/admin` (also accessible via the **Admin** link in the footer or by pressing `Ctrl + K` and choosing **Admin Control Panel**).
- **Default Username**: `admin`
- **Default Password**: `adminLocalSecure2026!`

> **Security Note**: Password changes are supported directly inside the Admin Panel header via the **Change Password** modal. Passwords are encrypted with PBKDF2-HMAC-SHA256 (100,000 iterations).

---

## 5. Required Management Modules (13 Total)

1. **Dashboard**: High-level telemetry, total counts, disk storage usage for media, recent modifications log, and quick action shortcuts.
2. **Profile & Headline**: Manage full name, headlines, short and full bio, availability status badge, contact coordinates, and philosophy quote.
3. **Projects**: Full CRUD for technical case studies (titles, slugs, problem statements, solutions, methodology, results, challenges, status, ordering, and publish/unpublish toggle).
4. **Project Image Galleries & Evidence**: Local filesystem media manager supporting PNG, JPG, WEBP, GIF, SVG, and PDF uploads with MIME validation, safe UUID renaming, and anti-traversal protection.
5. **Skills & Categories**: Manage technical domains (Multi-Agent, Big Data, Backend, ML), skill groups, proficiency ratings, and featured badges.
6. **Professional Experience**: Manage career trajectory, roles, institutions, dates, responsibilities, and stack badges.
7. **Education**: Manage academic qualifications, institutions, degrees, honors (*Mention Très Bien*), and coursework.
8. **Certifications**: Manage accredited industry certifications, credential IDs, issuers, and verification hyperlinks.
9. **CV Upload & Replacement**: Upload and activate curriculum vitae PDFs with automatic filename sanitation and direct download links on the public hero section.
10. **Social Links & Contact Inquiries**: Manage public social profiles (LinkedIn, GitHub, Email, Phone) and view incoming visitor messages submitted via the contact form.
11. **Section Visibility & Ordering**: Reorder homepage sections (Hero, About, Projects, Skills, Experience, Certifications, Contact) with up/down arrows and toggle section visibility.
12. **Theme & Appearance Settings**: Configure default appearance (Dark / Light), cyber accent palette (Blue, Emerald, Violet, Cyan), font typography, and blueprint background grid.
13. **Backup & Restore**: Single-click full `.zip` archive backup containing SQLite `portfolio.db` and all uploaded media files. Seamless archive restore with automatic pre-restore `.bak` safety snapshots.

---

## 6. Media & Document Security Policies

- **Approved File Extensions**: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`, `.svg`, `.pdf`.
- **Maximum File Size**: 15 MB per upload.
- **MIME Type Validation**: Enforced server-side against standard IANA media types.
- **Filename Sanitization**: Uploaded files are assigned UUID v4 prefixes and sanitized against directory traversal attacks (`..`, `/`, `\`).
- **Storage Location**: `data/uploads/` (completely isolated from the public frontend build tree). Files are served through controlled FastAPI streaming endpoint `/api/uploads/{filename}`.
- **Orphan Prevention**: Attempting to delete a media file actively referenced by a project cover image raises a 409 conflict error unless force deletion is confirmed.

---

## 7. Local Security Notice

- The backend binds strictly to `127.0.0.1` by default to avoid accidental external network exposure.
- Authentication tokens are signed with HMAC-SHA256 using an auto-generated secret saved in `data/.auth_secret`.
- Passwords are never stored in plaintext.
- The admin interface is intended for single-user local workstation operation and is not designed to defend against other users possessing unrestricted administrative access to the same local operating-system account.

---

## 8. Troubleshooting Guide

### Issue 1: Port 8000 or 5173 is already in use
**Symptom**: `[Errno 10048] error while attempting to bind on address ('127.0.0.1', 8000)` or Vite port collision.
**Resolution**: Run `stop-local.bat` to terminate any orphaned background processes, or run:
```cmd
netstat -aon | findstr :8000
taskkill /F /PID <PID_FOUND>
```

### Issue 2: ModuleNotFoundError in Python
**Symptom**: `ModuleNotFoundError: No module named 'app'` or missing packages.
**Resolution**: Run Python with `PYTHONPATH=backend` or from within the `backend` directory:
```cmd
cd backend
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python -m uvicorn app.main:app --reload
```

### Issue 3: SQLite Database Locked
**Symptom**: `sqlite3.OperationalError: database is locked`.
**Resolution**: Ensure no external SQLite inspection tools (e.g., DB Browser) hold exclusive write locks. The application uses WAL mode (`PRAGMA journal_mode=WAL;`) for high concurrency.

---

## 9. Verification & Testing

To run the automated backend test suites (12 suites covering health, auth, CRUD, uploads, path traversal defense, backup/restore, input validation):
```cmd
cd backend
.venv\Scripts\python -m pytest tests -v
```

To run frontend TypeScript and ESLint checks:
```cmd
npm run lint
npm run build
```

---

## 10. Acceptance Criteria Checklist

### Verified Criteria
- [x] **Local Execution Only**: Runs entirely on `127.0.0.1:8000` and `localhost:5173` without internet or external cloud dependencies.
- [x] **No Deployment / No Push**: No git repository creation, publishing, or deployment to GitHub was performed.
- [x] **Database Persistence**: SQLite database stored at `data/portfolio.db` in WAL mode persists all mutations across restarts.
- [x] **Filesystem Storage**: Evidence and media stored in `data/uploads/` outside frontend public root with UUID prefixes and directory traversal protection.
- [x] **13 Admin Modules**: All 13 management modules fully functional with zero programming knowledge required.
- [x] **Full CRUD Capabilities**: Create, read, update, delete, search, filter, and ordering for all content types.
- [x] **Security & Auth**: PBKDF2 password hashing, session tokens, local binding, and unauthorized route rejection.
- [x] **Backup & Restore**: Full `.zip` archive creation and safe restore with timestamped `.bak` snapshot.
- [x] **Automated Windows Operation**: `start-local.bat` and `stop-local.bat` provided.
- [x] **Responsive Layouts**: Asymmetric Bento grid adapts cleanly across 360px, 390px, 768px, 1024px, and 1440px viewports without horizontal overflow (`overflow-x: hidden`).
- [x] **Gitignore Policy**: `.gitignore` covers `data/*.db`, `data/uploads/*`, `data/backups/*`, `.env`, and credentials.

### Unverified Criteria / Operational Notes
- *Multi-user OS account isolation*: By design, any local user with direct access to the Windows user folder can read local SQLite files.
