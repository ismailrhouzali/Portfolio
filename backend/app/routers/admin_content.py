import json
import uuid
import os
from datetime import datetime
from typing import List, Dict, Any
from fastapi import APIRouter, HTTPException, Depends, status
from app.database import get_db, UPLOADS_DIR
from app.auth import get_current_user
from app.models import (
    ProfileUpdateRequest,
    ProjectCreateRequest,
    ProjectUpdateRequest,
    SkillGroupModel,
    SkillItemModel,
    ExperienceModel,
    EducationModel,
    CertificationModel,
    SocialLinkModel,
    SectionSettingModel,
    ThemeSettingModel
)

router = APIRouter(prefix="/api/admin", tags=["Admin Content Management"])


# =========================================================================
# 1. DASHBOARD OVERVIEW STATS
# =========================================================================
@router.get("/dashboard/stats")
def get_dashboard_stats(_user: dict = Depends(get_current_user)):
    """Summary metrics for the admin dashboard module."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT COUNT(*) as count FROM projects")
        total_projects = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM projects WHERE is_published = 1")
        published_projects = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM skills")
        total_skills = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM experiences")
        total_exp = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM certifications")
        total_certs = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM contact_inquiries")
        total_inquiries = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM contact_inquiries WHERE is_read = 0")
        unread_inquiries = cursor.fetchone()["count"]

        cursor.execute("SELECT COUNT(*) as count FROM uploaded_media")
        total_media = cursor.fetchone()["count"]

        cursor.execute("SELECT SUM(file_size) as total_bytes FROM uploaded_media")
        row = cursor.fetchone()
        media_bytes = row["total_bytes"] if row and row["total_bytes"] else 0

        # Recent 3 projects
        cursor.execute("SELECT id, title, slug, category, status, updated_at FROM projects ORDER BY updated_at DESC LIMIT 3")
        recent_projects = [dict(r) for r in cursor.fetchall()]

        # Recent 3 inquiries
        cursor.execute("SELECT id, name, email, subject, created_at, is_read FROM contact_inquiries ORDER BY created_at DESC LIMIT 3")
        recent_inquiries = [dict(r) for r in cursor.fetchall()]

    return {
        "stats": {
            "total_projects": total_projects,
            "published_projects": published_projects,
            "total_skills": total_skills,
            "total_experiences": total_exp,
            "total_certifications": total_certs,
            "total_inquiries": total_inquiries,
            "unread_inquiries": unread_inquiries,
            "total_media_files": total_media,
            "media_disk_usage_mb": round(media_bytes / (1024 * 1024), 2)
        },
        "recent_projects": recent_projects,
        "recent_inquiries": recent_inquiries
    }


# =========================================================================
# 2. PROFILE SETTINGS
# =========================================================================
@router.get("/profile")
def get_admin_profile(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM profile_settings WHERE id = 1")
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Profile settings not found")
        return dict(row)


@router.put("/profile")
def update_admin_profile(payload: ProfileUpdateRequest, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE profile_settings SET
            name = ?, title = ?, short_bio = ?, about_text = ?, email = ?,
            phone = ?, location = ?, availability_status = ?, portrait_url = ?,
            resume_url = ?, github_url = ?, linkedin_url = ?, kaggle_url = ?, updated_at = ?
        WHERE id = 1
        """, (
            payload.name, payload.title, payload.short_bio, payload.about_text,
            payload.email, payload.phone, payload.location, payload.availability_status,
            payload.portrait_url, payload.resume_url, payload.github_url,
            payload.linkedin_url, payload.kaggle_url, now
        ))
    return {"message": "Profile settings updated successfully"}


# =========================================================================
# 3. PROJECTS CRUD & ORDERING
# =========================================================================
@router.get("/projects")
def get_admin_projects(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM projects ORDER BY sort_order ASC")
        rows = cursor.fetchall()
        projects = []
        for r in rows:
            p = dict(r)
            p["objectives"] = json.loads(p.pop("objectives_json", "[]"))
            p["key_features"] = json.loads(p.pop("key_features_json", "[]"))
            p["technologies"] = json.loads(p.pop("technologies_json", "[]"))
            p["architecture"] = json.loads(p.pop("architecture_json", "{}"))
            p["methodology"] = json.loads(p.pop("methodology_json", "[]"))
            p["evaluation_metrics"] = json.loads(p.pop("evaluation_metrics_json", "[]"))
            p["challenges"] = json.loads(p.pop("challenges_json", "[]"))
            p["limitations"] = json.loads(p.pop("limitations_json", "[]"))
            p["lessons_learned"] = json.loads(p.pop("lessons_learned_json", "[]"))
            p["evidence"] = json.loads(p.pop("evidence_json", "{}"))
            p["metrics"] = json.loads(p.pop("metrics_json", "[]"))
            p["architecture_highlights"] = json.loads(p.pop("architecture_highlights_json", "[]"))
            p["featured"] = bool(p["featured"])
            p["is_published"] = bool(p["is_published"])
            projects.append(p)
        return projects


@router.post("/projects")
def create_project(payload: ProjectCreateRequest, _user: dict = Depends(get_current_user)):
    project_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        # Verify unique slug
        cursor.execute("SELECT id FROM projects WHERE slug = ?", (payload.slug,))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="A project with this slug already exists.")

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
            project_id, payload.slug, payload.title, payload.tagline, payload.category,
            payload.project_type, payload.status, 1 if payload.featured else 0,
            payload.start_date, payload.completion_date, payload.organization, payload.span,
            payload.summary, payload.description, payload.problem_statement, payload.proposed_solution,
            json.dumps(payload.objectives), json.dumps(payload.key_features), json.dumps(payload.technologies),
            json.dumps(payload.architecture), json.dumps(payload.methodology), json.dumps(payload.evaluation_metrics),
            json.dumps(payload.challenges), json.dumps(payload.limitations), json.dumps(payload.lessons_learned),
            json.dumps(payload.evidence), json.dumps(payload.metrics), json.dumps(payload.architecture_highlights),
            payload.cover_image, payload.cover_placeholder_color, payload.github_url, payload.live_url,
            payload.documentation_url, payload.video_url, payload.sort_order or 0,
            1 if payload.is_published else 0, now, now
        ))
    return {"message": "Project created successfully", "id": project_id, "slug": payload.slug}


@router.put("/projects/{project_id}")
def update_project(project_id: str, payload: ProjectUpdateRequest, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM projects WHERE id = ?", (project_id,))
        if not cursor.fetchone():
            raise HTTPException(status_code=404, detail="Project not found")

        # Slug uniqueness check
        cursor.execute("SELECT id FROM projects WHERE slug = ? AND id != ?", (payload.slug, project_id))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="Another project already uses this slug")

        cursor.execute("""
        UPDATE projects SET
            slug = ?, title = ?, tagline = ?, category = ?, project_type = ?, status = ?,
            featured = ?, start_date = ?, completion_date = ?, organization = ?, span = ?,
            summary = ?, description = ?, problem_statement = ?, proposed_solution = ?,
            objectives_json = ?, key_features_json = ?, technologies_json = ?,
            architecture_json = ?, methodology_json = ?, evaluation_metrics_json = ?,
            challenges_json = ?, limitations_json = ?, lessons_learned_json = ?,
            evidence_json = ?, metrics_json = ?, architecture_highlights_json = ?,
            cover_image = ?, cover_placeholder_color = ?, github_url = ?, live_url = ?,
            documentation_url = ?, video_url = ?, sort_order = ?, is_published = ?,
            updated_at = ?
        WHERE id = ?
        """, (
            payload.slug, payload.title, payload.tagline, payload.category, payload.project_type,
            payload.status, 1 if payload.featured else 0, payload.start_date, payload.completion_date,
            payload.organization, payload.span, payload.summary, payload.description,
            payload.problem_statement, payload.proposed_solution, json.dumps(payload.objectives),
            json.dumps(payload.key_features), json.dumps(payload.technologies), json.dumps(payload.architecture),
            json.dumps(payload.methodology), json.dumps(payload.evaluation_metrics),
            json.dumps(payload.challenges), json.dumps(payload.limitations), json.dumps(payload.lessons_learned),
            json.dumps(payload.evidence), json.dumps(payload.metrics), json.dumps(payload.architecture_highlights),
            payload.cover_image, payload.cover_placeholder_color, payload.github_url, payload.live_url,
            payload.documentation_url, payload.video_url, payload.sort_order or 0,
            1 if payload.is_published else 0, now, project_id
        ))
    return {"message": "Project updated successfully"}


@router.delete("/projects/{project_id}")
def delete_project(project_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT title FROM projects WHERE id = ?", (project_id,))
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Project not found")
        cursor.execute("DELETE FROM projects WHERE id = ?", (project_id,))
    return {"message": f"Project '{row['title']}' deleted successfully"}


@router.put("/projects/{project_id}/publish")
def toggle_project_publish(project_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT is_published FROM projects WHERE id = ?", (project_id,))
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Project not found")
        new_status = 0 if row["is_published"] else 1
        now = datetime.utcnow().isoformat()
        cursor.execute("UPDATE projects SET is_published = ?, updated_at = ? WHERE id = ?", (new_status, now, project_id))
    return {"message": "Project status updated", "is_published": bool(new_status)}


# =========================================================================
# 4. SKILLS & SKILL GROUPS CRUD
# =========================================================================
@router.get("/skills")
def get_admin_skills(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM skill_groups ORDER BY sort_order ASC")
        group_rows = cursor.fetchall()
        groups = []
        for g in group_rows:
            g_dict = dict(g)
            cursor.execute("SELECT * FROM skills WHERE group_id = ? ORDER BY sort_order ASC", (g_dict["id"],))
            s_rows = cursor.fetchall()
            g_dict["skills"] = [dict(s) for s in s_rows]
            groups.append(g_dict)
        return groups


@router.post("/skill-groups")
def create_skill_group(payload: SkillGroupModel, _user: dict = Depends(get_current_user)):
    group_id = str(uuid.uuid4())
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO skill_groups (id, title, description, sort_order)
        VALUES (?, ?, ?, ?)
        """, (group_id, payload.title, payload.description, payload.sort_order or 0))
    return {"message": "Skill group created", "id": group_id}


@router.delete("/skill-groups/{group_id}")
def delete_skill_group(group_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM skill_groups WHERE id = ?", (group_id,))
    return {"message": "Skill group deleted successfully"}


@router.post("/skills/{group_id}")
def add_skill_to_group(group_id: str, payload: SkillItemModel, _user: dict = Depends(get_current_user)):
    skill_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO skills (id, group_id, name, category, level, featured, icon_name, sort_order, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            skill_id, group_id, payload.name, payload.category, payload.level or "Advanced",
            1 if payload.featured else 0, payload.icon_name or "", payload.sort_order or 0, now
        ))
    return {"message": "Skill added", "id": skill_id}


@router.delete("/skills/{skill_id}")
def delete_skill(skill_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM skills WHERE id = ?", (skill_id,))
    return {"message": "Skill deleted"}


# =========================================================================
# 5. EXPERIENCES CRUD
# =========================================================================
@router.get("/experiences")
def get_experiences(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM experiences ORDER BY sort_order ASC")
        rows = cursor.fetchall()
        result = []
        for r in rows:
            d = dict(r)
            d["key_contributions"] = json.loads(d.pop("key_contributions_json", "[]"))
            d["technologies"] = json.loads(d.pop("technologies_json", "[]"))
            d["is_current"] = bool(d["is_current"])
            result.append(d)
        return result


@router.post("/experiences")
def create_experience(payload: ExperienceModel, _user: dict = Depends(get_current_user)):
    exp_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO experiences (
            id, role, company, organization_type, location, period, is_current,
            summary, key_contributions_json, technologies_json, logo_url, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            exp_id, payload.role, payload.company, payload.organization_type, payload.location,
            payload.period, 1 if payload.is_current else 0, payload.summary,
            json.dumps(payload.key_contributions), json.dumps(payload.technologies),
            payload.logo_url or "", payload.sort_order or 0, now
        ))
    return {"message": "Experience created", "id": exp_id}


@router.put("/experiences/{exp_id}")
def update_experience(exp_id: str, payload: ExperienceModel, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE experiences SET
            role = ?, company = ?, organization_type = ?, location = ?, period = ?,
            is_current = ?, summary = ?, key_contributions_json = ?, technologies_json = ?,
            logo_url = ?, sort_order = ?, updated_at = ?
        WHERE id = ?
        """, (
            payload.role, payload.company, payload.organization_type, payload.location, payload.period,
            1 if payload.is_current else 0, payload.summary, json.dumps(payload.key_contributions),
            json.dumps(payload.technologies), payload.logo_url or "", payload.sort_order or 0, now, exp_id
        ))
    return {"message": "Experience updated"}


@router.delete("/experiences/{exp_id}")
def delete_experience(exp_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM experiences WHERE id = ?", (exp_id,))
    return {"message": "Experience deleted"}


# =========================================================================
# 6. EDUCATION CRUD
# =========================================================================
@router.get("/education")
def get_education(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM education ORDER BY sort_order ASC")
        rows = cursor.fetchall()
        result = []
        for r in rows:
            d = dict(r)
            d["coursework"] = json.loads(d.pop("coursework_json", "[]"))
            result.append(d)
        return result


@router.post("/education")
def create_education(payload: EducationModel, _user: dict = Depends(get_current_user)):
    edu_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO education (
            id, degree, institution, location, period, honors, description,
            coursework_json, logo_url, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            edu_id, payload.degree, payload.institution, payload.location, payload.period,
            payload.honors or "", payload.description, json.dumps(payload.coursework),
            payload.logo_url or "", payload.sort_order or 0, now
        ))
    return {"message": "Education entry added", "id": edu_id}


@router.put("/education/{edu_id}")
def update_education(edu_id: str, payload: EducationModel, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE education SET
            degree = ?, institution = ?, location = ?, period = ?, honors = ?,
            description = ?, coursework_json = ?, logo_url = ?, sort_order = ?, updated_at = ?
        WHERE id = ?
        """, (
            payload.degree, payload.institution, payload.location, payload.period,
            payload.honors or "", payload.description, json.dumps(payload.coursework),
            payload.logo_url or "", payload.sort_order or 0, now, edu_id
        ))
    return {"message": "Education updated"}


@router.delete("/education/{edu_id}")
def delete_education(edu_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM education WHERE id = ?", (edu_id,))
    return {"message": "Education entry deleted"}


# =========================================================================
# 7. CERTIFICATIONS CRUD
# =========================================================================
@router.get("/certifications")
def get_certifications(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM certifications ORDER BY sort_order ASC")
        rows = cursor.fetchall()
        result = []
        for r in rows:
            d = dict(r)
            d["skills"] = json.loads(d.pop("skills_json", "[]"))
            d["featured"] = bool(d["featured"])
            result.append(d)
        return result


@router.post("/certifications")
def create_certification(payload: CertificationModel, _user: dict = Depends(get_current_user)):
    cert_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO certifications (
            id, name, issuer, date, category, featured, verification_url,
            credential_id, skills_json, logo_url, sort_order, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            cert_id, payload.name, payload.issuer, payload.date, payload.category,
            1 if payload.featured else 0, payload.verification_url or "",
            payload.credential_id or "", json.dumps(payload.skills),
            payload.logo_url or "", payload.sort_order or 0, now
        ))
    return {"message": "Certification added", "id": cert_id}


@router.put("/certifications/{cert_id}")
def update_certification(cert_id: str, payload: CertificationModel, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE certifications SET
            name = ?, issuer = ?, date = ?, category = ?, featured = ?,
            verification_url = ?, credential_id = ?, skills_json = ?, logo_url = ?, sort_order = ?, updated_at = ?
        WHERE id = ?
        """, (
            payload.name, payload.issuer, payload.date, payload.category,
            1 if payload.featured else 0, payload.verification_url or "",
            payload.credential_id or "", json.dumps(payload.skills),
            payload.logo_url or "", payload.sort_order or 0, now, cert_id
        ))
    return {"message": "Certification updated"}


@router.delete("/certifications/{cert_id}")
def delete_certification(cert_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM certifications WHERE id = ?", (cert_id,))
    return {"message": "Certification deleted"}


# =========================================================================
# 8. SOCIAL LINKS CRUD
# =========================================================================
@router.get("/social")
def get_social_links(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM social_links ORDER BY sort_order ASC")
        return [dict(r) for r in cursor.fetchall()]


@router.post("/social")
def create_social_link(payload: SocialLinkModel, _user: dict = Depends(get_current_user)):
    soc_id = str(uuid.uuid4())
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO social_links (id, platform, url, username, is_active, sort_order)
        VALUES (?, ?, ?, ?, ?, ?)
        """, (soc_id, payload.platform, payload.url, payload.username, 1 if payload.is_active else 0, payload.sort_order or 0))
    return {"message": "Social link created", "id": soc_id}


@router.put("/social/{soc_id}")
def update_social_link(soc_id: str, payload: SocialLinkModel, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE social_links SET
            platform = ?, url = ?, username = ?, is_active = ?, sort_order = ?
        WHERE id = ?
        """, (payload.platform, payload.url, payload.username, 1 if payload.is_active else 0, payload.sort_order or 0, soc_id))
    return {"message": "Social link updated"}


@router.delete("/social/{soc_id}")
def delete_social_link(soc_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM social_links WHERE id = ?", (soc_id,))
    return {"message": "Social link deleted"}


# =========================================================================
# 9. SECTION SETTINGS (VISIBILITY & ORDERING)
# =========================================================================
@router.get("/sections")
def get_sections(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM section_settings ORDER BY sort_order ASC")
        rows = cursor.fetchall()
        return [{"section_id": r["section_id"], "title": r["title"], "is_visible": bool(r["is_visible"]), "sort_order": r["sort_order"]} for r in rows]


@router.put("/sections")
def update_sections(payload: List[SectionSettingModel], _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        for s in payload:
            cursor.execute("""
            UPDATE section_settings SET is_visible = ?, sort_order = ? WHERE section_id = ?
            """, (1 if s.is_visible else 0, s.sort_order, s.section_id))
    return {"message": "Section order and visibility updated"}


# =========================================================================
# 10. THEME SETTINGS
# =========================================================================
@router.get("/theme")
def get_theme_settings(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM theme_settings WHERE id = 1")
        row = cursor.fetchone()
        return dict(row) if row else {}


@router.put("/theme")
def update_theme_settings(payload: ThemeSettingModel, _user: dict = Depends(get_current_user)):
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        UPDATE theme_settings SET
            default_theme = ?, accent_color = ?, font_family = ?,
            show_grid_blueprint = ?, updated_at = ?
        WHERE id = 1
        """, (
            payload.default_theme, payload.accent_color, payload.font_family,
            1 if payload.show_grid_blueprint else 0, now
        ))
    return {"message": "Theme settings updated"}


# =========================================================================
# 11. CONTACT INQUIRIES
# =========================================================================
@router.get("/inquiries")
def get_contact_inquiries(_user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM contact_inquiries ORDER BY created_at DESC")
        return [dict(r) for r in cursor.fetchall()]


@router.put("/inquiries/{inquiry_id}/read")
def toggle_inquiry_read(inquiry_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT is_read FROM contact_inquiries WHERE id = ?", (inquiry_id,))
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Inquiry not found")
        new_val = 0 if row["is_read"] else 1
        cursor.execute("UPDATE contact_inquiries SET is_read = ? WHERE id = ?", (new_val, inquiry_id))
    return {"message": "Inquiry status updated", "is_read": bool(new_val)}


@router.delete("/inquiries/{inquiry_id}")
def delete_inquiry(inquiry_id: str, _user: dict = Depends(get_current_user)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("DELETE FROM contact_inquiries WHERE id = ?", (inquiry_id,))
    return {"message": "Inquiry deleted"}
