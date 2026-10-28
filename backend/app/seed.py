import json
import sqlite3
import sys
from pathlib import Path
from datetime import datetime

# Ensure the backend directory is in sys.path
BACKEND_DIR = Path(__file__).resolve().parent.parent
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.database import get_db, init_db
from app.auth import hash_password

SEED_FILE = Path(__file__).resolve().parent / "portfolio_seed.json"


def seed_database_if_needed():
    """Initializes tables and seeds initial data if empty."""
    init_db()

    with get_db() as conn:
        cursor = conn.cursor()

        # 1. Seed Admin User if none exists
        cursor.execute("SELECT COUNT(*) as count FROM admin_users")
        user_count = cursor.fetchone()["count"]
        if user_count == 0:
            now = datetime.utcnow().isoformat()
            pwd_hash, salt = hash_password("adminLocalSecure2026!")
            cursor.execute("""
            INSERT INTO admin_users (username, password_hash, salt, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?)
            """, ("admin", pwd_hash, salt, now, now))
            print("[SEED] Default admin user initialized (username: 'admin').")

        # 2. Check if content already seeded
        cursor.execute("SELECT COUNT(*) as count FROM projects")
        project_count = cursor.fetchone()["count"]
        if project_count > 0:
            return  # Already seeded

        if not SEED_FILE.exists():
            print(f"[SEED WARNING] Seed file {SEED_FILE} not found. Skipping content seed.")
            return

        with open(SEED_FILE, "r", encoding="utf-8") as f:
            seed_data = json.load(f)

        now = datetime.utcnow().isoformat()

        # Seed Profile Settings
        prof = seed_data.get("profile", {})
        cursor.execute("""
        INSERT OR REPLACE INTO profile_settings (
            id, name, title, short_bio, about_text, email, phone, location,
            availability_status, portrait_url, resume_url, github_url, linkedin_url, kaggle_url, updated_at
        ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            prof.get("name", "Ismail Rhouzali"),
            prof.get("headline", "AI & Data Engineer"),
            prof.get("shortBio", ""),
            "\n\n".join(prof.get("fullBio", [])),
            prof.get("email", "i.rhouzali@gmail.com"),
            prof.get("phone", "(+212) 694-579386"),
            prof.get("location", "Rabat, Morocco"),
            prof.get("availability", {}).get("badgeText", "Available for AI & Data Roles"),
            prof.get("portraitUrl", ""),
            prof.get("resumeUrl", ""),
            prof.get("githubUrl", ""),
            prof.get("linkedinUrl", ""),
            prof.get("kaggleUrl", ""),
            now
        ))

        # Seed Projects
        projects = seed_data.get("projects", [])
        for idx, p in enumerate(projects):
            cursor.execute("""
            INSERT INTO projects (
                id, slug, title, tagline, category, project_type, status, featured,
                start_date, completion_date, organization, span, summary, description,
                problem_statement, proposed_solution, objectives_json, key_features_json,
                technologies_json, architecture_json, methodology_json, evaluation_metrics_json,
                challenges_json, limitations_json, lessons_learned_json, evidence_json,
                metrics_json, architecture_highlights_json, cover_image, cover_placeholder_color,
                github_url, live_url, documentation_url, video_url, sort_order, is_published,
                created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                p.get("id", f"proj-{idx}"),
                p.get("slug", ""),
                p.get("title", ""),
                p.get("tagline", ""),
                p.get("category", ""),
                p.get("projectType", "personal"),
                p.get("status", "Completed"),
                1 if p.get("featured", False) else 0,
                p.get("startDate", ""),
                p.get("completionDate", ""),
                p.get("organization", ""),
                p.get("span", "col-span-12 lg:col-span-6"),
                p.get("summary", ""),
                p.get("description", ""),
                p.get("problemStatement", ""),
                p.get("proposedSolution", ""),
                json.dumps(p.get("objectives", [])),
                json.dumps(p.get("keyFeatures", [])),
                json.dumps(p.get("technologies", [])),
                json.dumps(p.get("architecture", {})),
                json.dumps(p.get("methodology", [])),
                json.dumps(p.get("evaluationMetrics", [])),
                json.dumps(p.get("challenges", [])),
                json.dumps(p.get("limitations", [])),
                json.dumps(p.get("lessonsLearned", [])),
                json.dumps(p.get("evidence", {})),
                json.dumps(p.get("metrics", [])),
                json.dumps(p.get("architectureHighlights", [])),
                p.get("coverImage", ""),
                p.get("coverPlaceholderColor", ""),
                p.get("githubUrl", ""),
                p.get("liveUrl", ""),
                p.get("documentationUrl", ""),
                p.get("videoUrl", ""),
                idx,
                1,
                now,
                now
            ))

        # Seed Skill Groups & Skills
        skill_groups = seed_data.get("skillGroups", [])
        for g_idx, group in enumerate(skill_groups):
            g_id = group.get("id", f"group-{g_idx}")
            cursor.execute("""
            INSERT OR REPLACE INTO skill_groups (id, title, description, sort_order)
            VALUES (?, ?, ?, ?)
            """, (g_id, group.get("title", ""), group.get("description", ""), g_idx))

            for s_idx, skill in enumerate(group.get("skills", [])):
                s_id = f"{g_id}-skill-{s_idx}"
                cursor.execute("""
                INSERT OR REPLACE INTO skills (
                    id, group_id, name, category, level, featured, icon_name, sort_order, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    s_id,
                    g_id,
                    skill.get("name", ""),
                    skill.get("category", group.get("title", "")),
                    skill.get("level", "Advanced"),
                    1 if skill.get("featured", False) else 0,
                    skill.get("iconName", ""),
                    s_idx,
                    now
                ))

        # Seed Experiences
        experiences = seed_data.get("experiences", [])
        for e_idx, exp in enumerate(experiences):
            cursor.execute("""
            INSERT OR REPLACE INTO experiences (
                id, role, company, organization_type, location, period, is_current,
                summary, key_contributions_json, technologies_json, sort_order, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                exp.get("id", f"exp-{e_idx}"),
                exp.get("role", ""),
                exp.get("company", ""),
                exp.get("organizationType", ""),
                exp.get("location", ""),
                exp.get("period", ""),
                1 if exp.get("isCurrent", False) else 0,
                exp.get("summary", ""),
                json.dumps(exp.get("keyContributions", [])),
                json.dumps(exp.get("technologies", [])),
                e_idx,
                now
            ))

        # Seed Education
        educations = seed_data.get("education", [])
        for ed_idx, edu in enumerate(educations):
            cursor.execute("""
            INSERT OR REPLACE INTO education (
                id, degree, institution, location, period, honors, description,
                coursework_json, sort_order, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                edu.get("id", f"edu-{ed_idx}"),
                edu.get("degree", ""),
                edu.get("institution", ""),
                edu.get("location", ""),
                edu.get("period", ""),
                edu.get("honors", ""),
                edu.get("description", ""),
                json.dumps(edu.get("coursework", [])),
                ed_idx,
                now
            ))

        # Seed Certifications
        certs = seed_data.get("certifications", [])
        for c_idx, cert in enumerate(certs):
            cursor.execute("""
            INSERT OR REPLACE INTO certifications (
                id, name, issuer, date, category, featured, verification_url,
                credential_id, skills_json, sort_order, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """, (
                cert.get("id", f"cert-{c_idx}"),
                cert.get("title", cert.get("name", "")),
                cert.get("issuer", ""),
                cert.get("issueDate", cert.get("date", "")),
                cert.get("category", "Data Science"),
                1 if cert.get("featured", False) else 0,
                cert.get("verificationUrl", ""),
                cert.get("credentialId", ""),
                json.dumps(cert.get("skillsCovered", cert.get("skills", []))),
                c_idx,
                now
            ))

        # Seed Social Links
        socials = seed_data.get("socialLinks", [])
        for s_idx, soc in enumerate(socials):
            cursor.execute("""
            INSERT OR REPLACE INTO social_links (
                id, platform, url, username, is_active, sort_order
            ) VALUES (?, ?, ?, ?, ?, ?)
            """, (
                f"soc-{s_idx}",
                soc.get("platform", ""),
                soc.get("url", ""),
                soc.get("value", soc.get("username", "")),
                1,
                s_idx
            ))

        # Seed Section Settings
        section_settings = seed_data.get("sectionSettings", [])
        for sec in section_settings:
            cursor.execute("""
            INSERT OR REPLACE INTO section_settings (section_id, title, is_visible, sort_order)
            VALUES (?, ?, ?, ?)
            """, (
                sec.get("section_id"),
                sec.get("title"),
                sec.get("is_visible", 1),
                sec.get("sort_order", 0)
            ))

        # Seed Theme Settings
        theme = seed_data.get("themeSettings", {})
        cursor.execute("""
        INSERT OR REPLACE INTO theme_settings (
            id, default_theme, accent_color, font_family, show_grid_blueprint, updated_at
        ) VALUES (1, ?, ?, ?, ?, ?)
        """, (
            theme.get("default_theme", "dark"),
            theme.get("accent_color", "blue"),
            theme.get("font_family", "sans"),
            theme.get("show_grid_blueprint", 1),
            now
        ))

        print("[SEED] Verified portfolio data successfully populated into SQLite.")


if __name__ == "__main__":
    seed_database_if_needed()

