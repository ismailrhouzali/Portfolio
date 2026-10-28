import pytest
from httpx import AsyncClient, ASGITransport
import io
import json
from app.main import app
from app.database import get_db, init_db
from app.seed import seed_database_if_needed


@pytest.fixture(autouse=True)
def setup_test_db():
    init_db()
    seed_database_if_needed()


@pytest.mark.anyio
async def test_unauthorized_access_protection():
    """Verify that all admin endpoints reject unauthenticated requests with 401 Unauthorized."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Without header
        assert (await client.get("/api/admin/dashboard/stats")).status_code == 401
        assert (await client.get("/api/admin/profile")).status_code == 401
        assert (await client.get("/api/admin/projects")).status_code == 401
        assert (await client.get("/api/admin/skills")).status_code == 401
        assert (await client.get("/api/admin/experiences")).status_code == 401
        assert (await client.get("/api/admin/education")).status_code == 401
        assert (await client.get("/api/admin/certifications")).status_code == 401
        assert (await client.get("/api/admin/cv")).status_code == 401
        assert (await client.get("/api/admin/social")).status_code == 401
        assert (await client.get("/api/admin/sections")).status_code == 401
        assert (await client.get("/api/admin/theme")).status_code == 401
        assert (await client.get("/api/admin/backup/download")).status_code == 401

        # With forged/tampered token
        fake_headers = {"Authorization": "Bearer forged.invalid.token"}
        assert (await client.get("/api/admin/dashboard/stats", headers=fake_headers)).status_code == 401


@pytest.mark.anyio
async def test_profile_update_and_hydration():
    """Verify updating personal profile persists and updates public portfolio hydration."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Login
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # Fetch current profile
        prof_res = await client.get("/api/admin/profile", headers=headers)
        assert prof_res.status_code == 200
        prof_data = prof_res.json()

        # Update headline and philosophy
        prof_data["title"] = "Lead AI Systems Architect"
        prof_data["about_text"] = "Deterministic verification and low-latency streaming above all."
        save_res = await client.put("/api/admin/profile", json=prof_data, headers=headers)
        assert save_res.status_code == 200

        # Verify public hydration reflects the update
        pub_res = await client.get("/api/portfolio")
        assert pub_res.status_code == 200
        pub_prof = pub_res.json()["profile"]
        assert pub_prof["headline"] == "Lead AI Systems Architect"
        assert pub_prof["philosophy"] == "Deterministic verification and low-latency streaming above all."


@pytest.mark.anyio
async def test_skills_and_experiences_crud():
    """Verify creating, reading, updating and deleting skills and experience records."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 1. Create skill group
        group_payload = {
            "title": "Quantum Computing & Simulation",
            "description": "Noisy Intermediate-Scale Quantum algorithms and Qiskit circuits",
            "sort_order": 99
        }
        grp_res = await client.post("/api/admin/skill-groups", json=group_payload, headers=headers)
        assert grp_res.status_code == 200
        group_id = grp_res.json()["id"]

        # 2. Add skill into group
        skill_payload = {
            "name": "Qiskit SDK",
            "category": "Quantum Computing & Simulation",
            "level": "Intermediate",
            "featured": True,
            "sort_order": 1
        }
        skill_res = await client.post(f"/api/admin/skills/{group_id}", json=skill_payload, headers=headers)
        assert skill_res.status_code == 200
        skill_id = skill_res.json()["id"]

        # 3. Add experience record
        exp_payload = {
            "role": "Staff Distributed Systems Engineer",
            "company": "DeepTech Autonomous Systems",
            "organization_type": "Enterprise",
            "location": "Rabat / Remote",
            "period": "2026 – Present",
            "is_current": True,
            "summary": "Architecting multi-agent execution graphs for real-time inference.",
            "key_contributions": ["Deployed 12-node Ray cluster", "Sub-50ms p99 latency"],
            "technologies": ["Python", "Ray", "Kafka", "FastAPI"],
            "sort_order": 1
        }
        exp_res = await client.post("/api/admin/experiences", json=exp_payload, headers=headers)
        assert exp_res.status_code == 200
        exp_id = exp_res.json()["id"]

        # Verify in public portfolio
        pub_res = await client.get("/api/portfolio")
        pub_data = pub_res.json()
        assert any(e["company"] == "DeepTech Autonomous Systems" for e in pub_data["experiences"])

        # Clean up created records
        assert (await client.delete(f"/api/admin/experiences/{exp_id}", headers=headers)).status_code == 200
        assert (await client.delete(f"/api/admin/skills/{skill_id}", headers=headers)).status_code == 200
        assert (await client.delete(f"/api/admin/skill-groups/{group_id}", headers=headers)).status_code == 200


@pytest.mark.anyio
async def test_oversized_upload_and_invalid_mimetype():
    """Verify rejection of oversized files (>15MB) and disallowed extensions."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 1. Disallowed file type: .bat
        bad_script = ("exploit.bat", b"@echo off\ndir\n", "text/plain")
        bad_res = await client.post("/api/admin/media/upload", files={"file": bad_script}, headers=headers)
        assert bad_res.status_code == 400
        detail_msg = bad_res.json()["detail"].lower()
        assert "unsupported" in detail_msg or "allowed" in detail_msg

        # 2. Oversized payload (> 15MB)
        # Create a 16MB buffer
        oversized_data = b"0" * (16 * 1024 * 1024)
        oversized_file = ("huge_image.png", oversized_data, "image/png")
        oversized_res = await client.post("/api/admin/media/upload", files={"file": oversized_file}, headers=headers)
        assert oversized_res.status_code in [400, 413]
        detail_over = oversized_res.json()["detail"].lower()
        assert "exceeds" in detail_over or "limit" in detail_over


@pytest.mark.anyio
async def test_cv_management_and_activation():
    """Verify PDF resume upload, active CV switching, and hero link integration."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # Upload a dummy PDF
        dummy_pdf = b"%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF"
        pdf_file = ("test_cv_ismail.pdf", dummy_pdf, "application/pdf")
        upload_res = await client.post("/api/admin/cv/upload", files={"file": pdf_file}, headers=headers)
        assert upload_res.status_code == 200
        cv_id = upload_res.json()["id"]

        # Activate this CV
        act_res = await client.put(f"/api/admin/cv/{cv_id}/activate", headers=headers)
        assert act_res.status_code == 200

        # Check public portfolio hydration has this active CV
        pub_res = await client.get("/api/portfolio")
        assert pub_res.status_code == 200
        active_cv = pub_res.json().get("activeCv")
        assert active_cv is not None
        assert active_cv["id"] == cv_id


@pytest.mark.anyio
async def test_section_ordering_and_theme_persistence():
    """Verify section order updates and theme appearance configurations persist."""
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 1. Update theme
        theme_update = {
            "default_theme": "dark",
            "accent_color": "emerald",
            "font_family": "JetBrains Mono",
            "show_grid_blueprint": False
        }
        theme_res = await client.put("/api/admin/theme", json=theme_update, headers=headers)
        assert theme_res.status_code == 200

        # 2. Update sections order
        sections_payload = [
            {"section_id": "projects", "title": "Featured Engineering Systems", "is_visible": True, "sort_order": 1},
            {"section_id": "hero", "title": "Hero & Overview", "is_visible": True, "sort_order": 2},
            {"section_id": "skills", "title": "Technical Stack", "is_visible": True, "sort_order": 3},
            {"section_id": "about", "title": "Background", "is_visible": False, "sort_order": 4},
        ]
        sec_res = await client.put("/api/admin/sections", json=sections_payload, headers=headers)
        assert sec_res.status_code == 200

        # 3. Check public hydration
        pub_res = await client.get("/api/portfolio")
        pub_data = pub_res.json()
        assert pub_data["themeSettings"]["accent_color"] == "emerald"
        assert pub_data["themeSettings"]["show_grid_blueprint"] is False
        first_section = pub_data["sections"][0]
        assert first_section["section_id"] == "projects"
