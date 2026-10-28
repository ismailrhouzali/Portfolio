import pytest
from httpx import AsyncClient, ASGITransport
import os
import json
import io
import zipfile
import uuid
from app.main import app
from app.database import get_db, init_db
from app.seed import seed_database_if_needed


@pytest.fixture(autouse=True)
def setup_test_db():
    init_db()
    seed_database_if_needed()


@pytest.mark.anyio
async def test_health():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/health")
        assert res.status_code == 200
        assert res.json()["status"] == "healthy"


@pytest.mark.anyio
async def test_auth_flow():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # 1. Invalid login
        bad_res = await client.post("/api/auth/login", json={"username": "admin", "password": "wrongpassword"})
        assert bad_res.status_code == 401

        # 2. Valid login
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        assert login_res.status_code == 200
        token = login_res.json()["access_token"]
        assert token

        # 3. /me check
        headers = {"Authorization": f"Bearer {token}"}
        me_res = await client.get("/api/auth/me", headers=headers)
        assert me_res.status_code == 200
        assert me_res.json()["username"] == "admin"


@pytest.mark.anyio
async def test_public_portfolio_and_contact():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Portfolio hydration
        res = await client.get("/api/portfolio")
        assert res.status_code == 200
        data = res.json()
        assert "profile" in data
        assert "projects" in data
        assert len(data["projects"]) >= 7
        assert "smagcjm-multi-agent" in [p["slug"] for p in data["projects"]]

        # Contact form submission
        contact_res = await client.post("/api/contact", json={
            "name": "Jane Doe",
            "email": "jane@example.com",
            "subject": "AI Project Inquiry",
            "message": "Interested in discussing your multi-agent architecture."
        })
        assert contact_res.status_code == 200
        assert contact_res.json()["success"] is True


@pytest.mark.anyio
async def test_project_crud():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Login
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        test_slug = f"test-edge-ai-vision-{uuid.uuid4().hex[:6]}"
        new_proj = {
            "slug": test_slug,
            "title": "Test Edge AI Vision Pipeline",
            "tagline": "Ultralight YOLOv8 inference on embedded Jetson Orin",
            "category": "Big Data & ML",
            "project_type": "personal",
            "status": "Completed",
            "featured": True,
            "start_date": "Jan 2026",
            "completion_date": "Mar 2026",
            "organization": "Personal Lab",
            "span": "col-span-12 lg:col-span-6",
            "summary": "Real-time object detection optimized for edge devices.",
            "description": "Full description of embedded vision stack.",
            "problem_statement": "High latency and thermal throttling on edge GPUs.",
            "proposed_solution": "TensorRT FP16 quantization and memory pinning.",
            "objectives": ["Target 60 FPS", "Under 15W power"],
            "key_features": [{"title": "TensorRT", "description": "Engine optimization"}],
            "technologies": ["PyTorch", "TensorRT", "YOLOv8"],
            "architecture": {"title": "Edge Architecture", "diagramKey": "test", "layers": []},
            "methodology": [{"step": "Phase 1", "phase": "Model Conversion", "description": "Export ONNX", "deliverables": ["onnx weights"]}],
            "evaluation_metrics": [{"label": "Inference Latency", "value": "12ms", "status": "measured"}],
            "challenges": [{"challenge": "Thermal Limits", "mitigation": "Dynamic clock scaling"}],
            "limitations": ["Requires CUDA device"],
            "lessons_learned": ["FP16 offers identical mAP with 2x speedup"],
            "evidence": {"mainImageAlt": "Edge test", "mainImageCaption": "Edge test", "gallery": []},
            "metrics": [{"label": "Latency", "value": "12ms"}],
            "architecture_highlights": ["Sub-15ms loop"],
            "is_published": True
        }
        create_res = await client.post("/api/admin/projects", json=new_proj, headers=headers)
        assert create_res.status_code == 200
        proj_id = create_res.json()["id"]

        # 2. Verify in public listing
        pub_res = await client.get("/api/portfolio")
        slugs = [p["slug"] for p in pub_res.json()["projects"]]
        assert test_slug in slugs

        # 3. Update project
        new_proj["title"] = "Updated Edge AI Vision Pipeline"
        update_res = await client.put(f"/api/admin/projects/{proj_id}", json=new_proj, headers=headers)
        assert update_res.status_code == 200

        # 4. Unpublish project
        unpub_res = await client.put(f"/api/admin/projects/{proj_id}/publish", headers=headers)
        assert unpub_res.status_code == 200
        assert unpub_res.json()["is_published"] is False

        # Verify it no longer appears in public endpoint
        pub_after = await client.get("/api/portfolio")
        assert test_slug not in [p["slug"] for p in pub_after.json()["projects"]]

        # 5. Delete project
        del_res = await client.delete(f"/api/admin/projects/{proj_id}", headers=headers)
        assert del_res.status_code == 200


@pytest.mark.anyio
async def test_media_upload_and_path_traversal_defense():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 1. Reject malicious extension (.exe)
        exe_file = ("malware.exe", b"MZDummyContent", "application/octet-stream")
        res_bad = await client.post(
            "/api/admin/media/upload",
            files={"file": exe_file},
            headers=headers
        )
        assert res_bad.status_code == 400

        # 2. Accept valid PNG
        png_bytes = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01\x08\x06\x00\x00\x00\x1f\x15c4\x00\x00\x00\nIDATx\x9cc\x00\x01\x00\x00\x05\x00\x01\r\n-\xb4\x00\x00\x00\x00IEND\xaeB`\x82"
        valid_file = ("test_diagram.png", png_bytes, "image/png")
        upload_res = await client.post(
            "/api/admin/media/upload",
            files={"file": valid_file},
            headers=headers
        )
        assert upload_res.status_code == 200
        filename = upload_res.json()["filename"]

        # 3. Stream file safely
        stream_res = await client.get(f"/api/uploads/{filename}")
        assert stream_res.status_code == 200
        assert stream_res.content == png_bytes

        # 4. Path traversal attempt must be blocked
        traversal_res = await client.get("/api/uploads/../../secret.txt")
        assert traversal_res.status_code in [400, 403, 404]


@pytest.mark.anyio
async def test_backup_and_restore():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        login_res = await client.post("/api/auth/login", json={"username": "admin", "password": "adminLocalSecure2026!"})
        token = login_res.json()["access_token"]
        headers = {"Authorization": f"Bearer {token}"}

        # 1. Download backup
        backup_res = await client.get("/api/admin/backup/download", headers=headers)
        assert backup_res.status_code == 200
        assert backup_res.headers["content-type"] == "application/zip"

        # Verify ZIP contents
        zip_buf = io.BytesIO(backup_res.content)
        assert zipfile.is_zipfile(zip_buf)
        with zipfile.ZipFile(zip_buf, "r") as zf:
            namelist = zf.namelist()
            assert "manifest.json" in namelist
            assert "portfolio.db" in namelist

        # 2. Restore backup
        restore_file = ("restore_package.zip", backup_res.content, "application/zip")
        restore_res = await client.post(
            "/api/admin/backup/restore",
            files={"file": restore_file},
            headers=headers
        )
        assert restore_res.status_code == 200
        assert restore_res.json()["success"] is True
