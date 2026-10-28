import json
import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException, status
from app.database import get_db
from app.models import ContactInquiryCreate

router = APIRouter(prefix="/api", tags=["Public Portfolio"])


@router.get("/portfolio")
def get_public_portfolio():
    """Returns the complete active portfolio dataset for live frontend hydration."""
    with get_db() as conn:
        cursor = conn.cursor()

        # 1. Profile
        cursor.execute("SELECT * FROM profile_settings WHERE id = 1")
        prof_row = cursor.fetchone()
        profile = dict(prof_row) if prof_row else {}
        if profile:
            profile["headline"] = profile.get("title", "")
            profile["shortBio"] = profile.get("short_bio", "")
            profile["philosophy"] = profile.get("about_text", "")
            profile["githubUrl"] = profile.get("github_url", "")
            profile["linkedinUrl"] = profile.get("linkedin_url", "")
            profile["availability"] = {
                "status": "available",
                "badgeText": profile.get("availability_status", "Available for AI & Data Roles"),
                "description": "Actively exploring roles"
            }

        # 2. Projects (only published ones, ordered by sort_order)
        cursor.execute("""
        SELECT * FROM projects WHERE is_published = 1 ORDER BY sort_order ASC
        """)
        project_rows = cursor.fetchall()
        projects = []
        for p in project_rows:
            p_dict = dict(p)
            # Parse JSON fields
            p_dict["objectives"] = json.loads(p_dict.pop("objectives_json", "[]"))
            p_dict["keyFeatures"] = json.loads(p_dict.pop("key_features_json", "[]"))
            p_dict["technologies"] = json.loads(p_dict.pop("technologies_json", "[]"))
            p_dict["architecture"] = json.loads(p_dict.pop("architecture_json", "{}"))
            p_dict["methodology"] = json.loads(p_dict.pop("methodology_json", "[]"))
            p_dict["evaluationMetrics"] = json.loads(p_dict.pop("evaluation_metrics_json", "[]"))
            p_dict["challenges"] = json.loads(p_dict.pop("challenges_json", "[]"))
            p_dict["limitations"] = json.loads(p_dict.pop("limitations_json", "[]"))
            p_dict["lessonsLearned"] = json.loads(p_dict.pop("lessons_learned_json", "[]"))
            p_dict["evidence"] = json.loads(p_dict.pop("evidence_json", "{}"))
            p_dict["metrics"] = json.loads(p_dict.pop("metrics_json", "[]"))
            p_dict["architectureHighlights"] = json.loads(p_dict.pop("architecture_highlights_json", "[]"))
            # Rename snake_case to camelCase for frontend compatibility
            p_dict["projectType"] = p_dict.pop("project_type")
            p_dict["startDate"] = p_dict.pop("start_date")
            p_dict["completionDate"] = p_dict.pop("completion_date")
            p_dict["coverImage"] = p_dict.pop("cover_image")
            p_dict["coverPlaceholderColor"] = p_dict.pop("cover_placeholder_color")
            p_dict["githubUrl"] = p_dict.pop("github_url")
            p_dict["liveUrl"] = p_dict.pop("live_url")
            p_dict["documentationUrl"] = p_dict.pop("documentation_url")
            p_dict["videoUrl"] = p_dict.pop("video_url")
            p_dict["featured"] = bool(p_dict.get("featured", 0))
            projects.append(p_dict)

        # 3. Skill Groups & Skills
        cursor.execute("SELECT * FROM skill_groups ORDER BY sort_order ASC")
        group_rows = cursor.fetchall()
        skill_groups = []
        for g in group_rows:
            g_dict = dict(g)
            cursor.execute("SELECT * FROM skills WHERE group_id = ? ORDER BY sort_order ASC", (g_dict["id"],))
            skill_rows = cursor.fetchall()
            g_dict["skills"] = [
                {
                    "name": s["name"],
                    "category": s["category"],
                    "level": s["level"],
                    "featured": bool(s["featured"]),
                    "iconName": s["icon_name"]
                }
                for s in skill_rows
            ]
            skill_groups.append(g_dict)

        # 4. Experiences
        cursor.execute("SELECT * FROM experiences ORDER BY sort_order ASC")
        exp_rows = cursor.fetchall()
        experiences = []
        for e in exp_rows:
            e_dict = dict(e)
            e_dict["organizationType"] = e_dict.pop("organization_type")
            e_dict["isCurrent"] = bool(e_dict.pop("is_current"))
            e_dict["keyContributions"] = json.loads(e_dict.pop("key_contributions_json", "[]"))
            e_dict["technologies"] = json.loads(e_dict.pop("technologies_json", "[]"))
            e_dict["logoUrl"] = e_dict.pop("logo_url", "")
            experiences.append(e_dict)

        # 5. Education
        cursor.execute("SELECT * FROM education ORDER BY sort_order ASC")
        edu_rows = cursor.fetchall()
        education = []
        for ed in edu_rows:
            ed_dict = dict(ed)
            ed_dict["coursework"] = json.loads(ed_dict.pop("coursework_json", "[]"))
            ed_dict["logoUrl"] = ed_dict.pop("logo_url", "")
            education.append(ed_dict)

        # 6. Certifications
        cursor.execute("SELECT * FROM certifications ORDER BY sort_order ASC")
        cert_rows = cursor.fetchall()
        certifications = []
        for c in cert_rows:
            c_dict = dict(c)
            c_dict["issueDate"] = c_dict.pop("date")
            c_dict["skillsCovered"] = json.loads(c_dict.pop("skills_json", "[]"))
            c_dict["verificationUrl"] = c_dict.pop("verification_url")
            c_dict["credentialId"] = c_dict.pop("credential_id")
            c_dict["featured"] = bool(c_dict.get("featured", 0))
            c_dict["logoUrl"] = c_dict.pop("logo_url", "")
            certifications.append(c_dict)

        # 7. Social Links
        cursor.execute("SELECT * FROM social_links WHERE is_active = 1 ORDER BY sort_order ASC")
        social_rows = cursor.fetchall()
        social_links = [
            {
                "platform": s["platform"],
                "url": s["url"],
                "value": s["username"],
                "label": s["platform"].capitalize()
            }
            for s in social_rows
        ]

        # 8. Section Settings
        cursor.execute("SELECT * FROM section_settings ORDER BY sort_order ASC")
        sec_rows = cursor.fetchall()
        sections = [
            {
                "section_id": s["section_id"],
                "title": s["title"],
                "is_visible": bool(s["is_visible"]),
                "sort_order": s["sort_order"]
            }
            for s in sec_rows
        ]

        # 9. Theme Settings
        cursor.execute("SELECT * FROM theme_settings WHERE id = 1")
        theme_row = cursor.fetchone()
        theme = dict(theme_row) if theme_row else {
            "default_theme": "dark",
            "accent_color": "blue",
            "font_family": "sans",
            "show_grid_blueprint": True
        }
        if "show_grid_blueprint" in theme:
            theme["show_grid_blueprint"] = bool(theme["show_grid_blueprint"])

        # 10. Active CV Document URL
        cursor.execute("SELECT id, filename, original_filename FROM cv_documents WHERE is_active = 1 LIMIT 1")
        active_cv = cursor.fetchone()
        active_cv_dict = {
            "id": active_cv["id"],
            "filename": active_cv["filename"],
            "original_name": active_cv["original_filename"],
            "file_url": f"/api/uploads/{active_cv['filename']}"
        } if active_cv else None
        active_cv_url = active_cv_dict["file_url"] if active_cv_dict else None

        return {
            "profile": profile,
            "projects": projects,
            "skillGroups": skill_groups,
            "experiences": experiences,
            "education": education,
            "certifications": certifications,
            "socialLinks": social_links,
            "sections": sections,
            "theme": theme,
            "themeSettings": theme,
            "activeCv": active_cv_dict,
            "activeCvUrl": active_cv_url
        }


@router.post("/contact")
def submit_contact_inquiry(payload: ContactInquiryCreate):
    """Allows visitors to submit a message directly into SQLite database."""
    inquiry_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO contact_inquiries (id, name, email, subject, message, created_at, is_read)
        VALUES (?, ?, ?, ?, ?, ?, 0)
        """, (inquiry_id, payload.name, payload.email, payload.subject, payload.message, now))

    return {
        "success": True,
        "message": "Thank you! Your message has been received by Ismail Rhouzali.",
        "inquiry_id": inquiry_id
    }
