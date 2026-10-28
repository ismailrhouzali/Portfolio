# Local Administration Panel User Guide

This guide describes how to operate the Ismail Rhouzali Portfolio Administration Panel without requiring programming knowledge.

---

## 1. Accessing the Panel

1. Ensure the local application is started using `start-local.bat`.
2. Open your web browser and navigate to:
   ```
   http://localhost:5173/#/admin
   ```
   *(Alternatively, click the **Admin** button in the footer of the portfolio or press `Ctrl + K` and select **Admin Control Panel**).*
3. Log in with your credentials:
   - **Username**: `admin`
   - **Password**: `adminLocalSecure2026!`

---

## 2. Navigation & Layout

The admin panel interface consists of:
- **Top Navigation Bar**:
  - Direct link to return to the public portfolio (`View Live Site`).
  - Active admin username badge.
  - `Change Password` action modal.
  - `Logout` button.
- **Sidebar Tabs**: Quick navigation between all 13 management modules.
- **Main Workspace**: Clean, non-technical forms with instant save feedback and confirmation modals for deletions.

---

## 3. Module Operations

### Module 1: Dashboard
- Displays summary metric cards: total published and draft projects, total skills, experiences, and unread contact inquiries.
- Shows total media disk storage utilized by uploads.
- Recent changes log showing recent content modifications.
- Quick action buttons to jump directly to Project creation, Profile editing, or Backup download.

### Module 2: Profile & Headline
- Modify your professional headline and secondary specializations.
- Update short summary and multi-paragraph bio.
- Configure availability status pill (e.g., `available`, `busy`, `exploring`) and availability text.
- Update contact details (email, phone, location, LinkedIn URL, GitHub URL).
- Set your engineering philosophy quote.

### Module 3: Projects
- **Create**: Click `New Project` to open the full project creation drawer.
- **Edit**: Click `Edit` on any project to modify titles, summaries, technologies, and case study sections (Problem Statement, Solution, Architecture Diagram, Methodology, Evaluation Metrics, and Retrospective).
- **Publish / Unpublish**: Toggle project visibility on the public site with one click.
- **Sort Order**: Adjust display priority in the asymmetric Bento Grid.
- **Search & Filter**: Filter projects by category or search by keywords.
- **Delete**: Confirmation dialog ensures accidental deletions are prevented.

### Module 4: Evidence & Media Storage
- Upload screenshots, diagrams, and project evidence.
- Supported file types: Images (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`) and Documents (`.pdf`).
- Copy direct file URLs with one click to paste into project markdown or cover images.
- Controlled file deletion protects files from being deleted if they are actively used as cover images.

### Module 5: Skills & Tech Categories
- Add, update, or remove skill categories (e.g., `Multi-Agent & LLM Systems`, `Big Data & Distributed Computing`).
- Add skills with proficiency levels (`Expert`, `Advanced`, `Intermediate`) and optional `Featured` star badges.

### Module 6: Professional Experience
- Add and edit work history records.
- Set job title, company name, organization type (Enterprise, Agency, Startup), and dates.
- Add bulleted key contributions and stack tags.

### Module 7: Education
- Add degrees, universities, graduation dates, and academic coursework.
- Record honors such as *Mention Très Bien*.

### Module 8: Certifications
- Record accredited certifications (issuer, date, credential ID, verification URL).

### Module 9: CV Upload & Replacement
- Upload updated PDF resumes.
- Set the active resume with one click. The active CV is automatically linked to the public **Download CV** button on the hero section.

### Module 10: Social Links & Inquiries Inbox
- **Social Profiles**: Configure URLs and platform icons for social networks.
- **Inquiries Inbox**: Review messages sent by visitors using the portfolio contact form. Mark messages as read/unread or delete processed inquiries.

### Module 11: Section Visibility & Ordering
- Reorder portfolio sections vertically using `Move Up` and `Move Down` controls.
- Toggle visibility (`Show` / `Hide`) to temporarily disable sections.

### Module 12: Theme & Appearance
- Choose default appearance (`Dark` or `Light`).
- Select cyber accent highlight (`Blue`, `Emerald`, `Violet`, `Cyan`).
- Toggle the technical blueprint grid overlay.

### Module 13: Backup & Restore
- **Create Backup**: Downloads a single complete `.zip` archive containing the SQLite database (`portfolio.db`) and all uploaded media files in `uploads/`.
- **Restore Backup**: Upload a previously downloaded `.zip` archive. The system automatically creates a timestamped safety backup copy (`.bak`) of your existing database before applying the restore.

---

## 4. Security & Best Practices

- **Change Default Password**: Immediately change the default admin password upon first login using the `Change Password` button in the top navigation.
- **Regular Backups**: Take a backup download before making substantial restructuring changes.
- **Local Workstation Access**: Remember that this local admin interface is bound to `127.0.0.1` and is designed for your private development workstation.
