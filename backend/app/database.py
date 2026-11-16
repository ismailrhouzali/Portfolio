import sqlite3
import os
from pathlib import Path
from contextlib import contextmanager

# Base directories
BASE_DIR = Path(__file__).resolve().parent.parent.parent
DATA_DIR = BASE_DIR / "data"
UPLOADS_DIR = DATA_DIR / "uploads"
DB_PATH = DATA_DIR / "portfolio.db"

# Ensure directories exist
DATA_DIR.mkdir(parents=True, exist_ok=True)
UPLOADS_DIR.mkdir(parents=True, exist_ok=True)


def init_db():
    """Initializes SQLite database and tables."""
    conn = sqlite3.connect(DB_PATH)
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    cursor = conn.cursor()

    # 1. Admin Users
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        salt TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    );
    """)

    # 2. Profile & Bio Settings
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS profile_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        name TEXT NOT NULL,
        title TEXT NOT NULL,
        short_bio TEXT NOT NULL,
        about_text TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        location TEXT NOT NULL,
        availability_status TEXT NOT NULL,
        portrait_url TEXT,
        resume_url TEXT,
        github_url TEXT,
        linkedin_url TEXT,
        kaggle_url TEXT,
        updated_at TEXT NOT NULL
    );
    """)

    # 3. Projects
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS projects (
        id TEXT PRIMARY KEY,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        tagline TEXT NOT NULL,
        category TEXT NOT NULL,
        project_type TEXT NOT NULL,
        status TEXT NOT NULL,
        featured INTEGER NOT NULL DEFAULT 0,
        start_date TEXT NOT NULL,
        completion_date TEXT NOT NULL,
        organization TEXT,
        span TEXT NOT NULL DEFAULT 'col-span-12 lg:col-span-6',
        summary TEXT NOT NULL,
        description TEXT NOT NULL,
        problem_statement TEXT NOT NULL,
        proposed_solution TEXT NOT NULL,
        objectives_json TEXT NOT NULL DEFAULT '[]',
        key_features_json TEXT NOT NULL DEFAULT '[]',
        technologies_json TEXT NOT NULL DEFAULT '[]',
        architecture_json TEXT NOT NULL DEFAULT '{}',
        methodology_json TEXT NOT NULL DEFAULT '[]',
        evaluation_metrics_json TEXT NOT NULL DEFAULT '[]',
        challenges_json TEXT NOT NULL DEFAULT '[]',
        limitations_json TEXT NOT NULL DEFAULT '[]',
        lessons_learned_json TEXT NOT NULL DEFAULT '[]',
        evidence_json TEXT NOT NULL DEFAULT '{}',
        metrics_json TEXT NOT NULL DEFAULT '[]',
        architecture_highlights_json TEXT NOT NULL DEFAULT '[]',
        cover_image TEXT,
        cover_placeholder_color TEXT,
        github_url TEXT,
        live_url TEXT,
        documentation_url TEXT,
        video_url TEXT,
        case_study_json TEXT NOT NULL DEFAULT '{}',
        interview_prep_json TEXT NOT NULL DEFAULT '{}',
        revision_notes TEXT NOT NULL DEFAULT '',
        sort_order INTEGER NOT NULL DEFAULT 0,
        is_published INTEGER NOT NULL DEFAULT 1,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    );
    """)

    # Automatic schema migration for existing SQLite databases
    cursor.execute("PRAGMA table_info(projects);")
    existing_cols = [row[1] for row in cursor.fetchall()]
    if "case_study_json" not in existing_cols:
        cursor.execute("ALTER TABLE projects ADD COLUMN case_study_json TEXT NOT NULL DEFAULT '{}';")
    if "interview_prep_json" not in existing_cols:
        cursor.execute("ALTER TABLE projects ADD COLUMN interview_prep_json TEXT NOT NULL DEFAULT '{}';")
    if "revision_notes" not in existing_cols:
        cursor.execute("ALTER TABLE projects ADD COLUMN revision_notes TEXT NOT NULL DEFAULT '';")

    # 3b. Project Revision Progress (local candidate self-assessment & tracking)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS project_revision_progress (
        project_slug TEXT NOT NULL,
        question_id TEXT NOT NULL,
        reviewed INTEGER NOT NULL DEFAULT 0,
        self_assessment TEXT NOT NULL DEFAULT 'not_understood',
        notes TEXT,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (project_slug, question_id)
    );
    """)

    # 4. Skill Groups & Skills
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS skill_groups (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        sort_order INTEGER NOT NULL DEFAULT 0
    );
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS skills (
        id TEXT PRIMARY KEY,
        group_id TEXT NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        level TEXT,
        featured INTEGER NOT NULL DEFAULT 0,
        icon_name TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL,
        FOREIGN KEY (group_id) REFERENCES skill_groups(id) ON DELETE CASCADE
    );
    """)

    # 5. Professional Experiences
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS experiences (
        id TEXT PRIMARY KEY,
        role TEXT NOT NULL,
        company TEXT NOT NULL,
        organization_type TEXT NOT NULL,
        location TEXT NOT NULL,
        period TEXT NOT NULL,
        is_current INTEGER NOT NULL DEFAULT 0,
        summary TEXT NOT NULL,
        key_contributions_json TEXT NOT NULL DEFAULT '[]',
        technologies_json TEXT NOT NULL DEFAULT '[]',
        logo_url TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
    );
    """)

    # 6. Education
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS education (
        id TEXT PRIMARY KEY,
        degree TEXT NOT NULL,
        institution TEXT NOT NULL,
        location TEXT NOT NULL,
        period TEXT NOT NULL,
        honors TEXT,
        description TEXT NOT NULL,
        coursework_json TEXT NOT NULL DEFAULT '[]',
        logo_url TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
    );
    """)

    # 7. Certifications
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS certifications (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        issuer TEXT NOT NULL,
        date TEXT NOT NULL,
        category TEXT NOT NULL,
        featured INTEGER NOT NULL DEFAULT 0,
        verification_url TEXT,
        credential_id TEXT,
        skills_json TEXT NOT NULL DEFAULT '[]',
        logo_url TEXT,
        sort_order INTEGER NOT NULL DEFAULT 0,
        updated_at TEXT NOT NULL
    );
    """)

    # 8. CV Documents
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS cv_documents (
        id TEXT PRIMARY KEY,
        filename TEXT NOT NULL,
        original_filename TEXT NOT NULL,
        file_path TEXT NOT NULL,
        file_size INTEGER NOT NULL,
        mime_type TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 0,
        uploaded_at TEXT NOT NULL
    );
    """)

    # 9. Social Links
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS social_links (
        id TEXT PRIMARY KEY,
        platform TEXT NOT NULL,
        url TEXT NOT NULL,
        username TEXT NOT NULL,
        is_active INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
    );
    """)

    # 10. Contact Inquiries
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS contact_inquiries (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL,
        is_read INTEGER NOT NULL DEFAULT 0
    );
    """)

    # 11. Section Settings (ordering and visibility)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS section_settings (
        section_id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        is_visible INTEGER NOT NULL DEFAULT 1,
        sort_order INTEGER NOT NULL DEFAULT 0
    );
    """)

    # 12. Theme & Appearance Settings
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS theme_settings (
        id INTEGER PRIMARY KEY CHECK (id = 1),
        default_theme TEXT NOT NULL DEFAULT 'dark',
        accent_color TEXT NOT NULL DEFAULT 'blue',
        font_family TEXT NOT NULL DEFAULT 'sans',
        show_grid_blueprint INTEGER NOT NULL DEFAULT 1,
        updated_at TEXT NOT NULL
    );
    """)

    # 13. Uploaded Media Registry (for tracking references and safe cleanup)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS uploaded_media (
        id TEXT PRIMARY KEY,
        filename TEXT NOT NULL UNIQUE,
        original_filename TEXT NOT NULL,
        file_path TEXT NOT NULL,
        file_size INTEGER NOT NULL,
        mime_type TEXT NOT NULL,
        uploaded_at TEXT NOT NULL,
        reference_count INTEGER NOT NULL DEFAULT 0
    );
    """)

    # Migrations for logo_url columns
    for alter_sql in [
        "ALTER TABLE experiences ADD COLUMN logo_url TEXT",
        "ALTER TABLE education ADD COLUMN logo_url TEXT",
        "ALTER TABLE certifications ADD COLUMN logo_url TEXT",
    ]:
        try:
            cursor.execute(alter_sql)
        except Exception:
            pass

    conn.commit()
    conn.close()


@contextmanager
def get_db():
    """Provides a SQLite connection with dict-like row access."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys=ON;")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()
