import os
import re
import uuid
import shutil
from pathlib import Path
from datetime import datetime
from typing import List, Optional
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, Depends, status
from fastapi.responses import FileResponse
from app.database import get_db, UPLOADS_DIR
from app.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Media and CV Storage"])

ALLOWED_EXTENSIONS = {
    # Images
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    # Documents
    ".pdf": "application/pdf"
}

MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024  # 15 MB


def sanitize_filename(filename: str) -> str:
    """Strips path traversal sequences and characters."""
    base = os.path.basename(filename)
    clean = re.sub(r"[^a-zA-Z0-9_\-\.]", "_", base)
    return clean


# =========================================================================
# 1. CONTROLLED MEDIA STREAMING ENDPOINT (PUBLIC & AUTHENTICATED)
# =========================================================================
@router.get("/uploads/{filename}")
def get_uploaded_file(filename: str):
    """
    Serves stored media files with strict path traversal defense.
    All files are stored safely in `data/uploads/` outside the public web root.
    """
    clean_name = sanitize_filename(filename)
    if ".." in filename or "/" in filename or "\\" in filename:
        raise HTTPException(status_code=400, detail="Invalid file path sequence")

    target_path = (UPLOADS_DIR / clean_name).resolve()

    # Prevent escaping UPLOADS_DIR
    if not str(target_path).startswith(str(UPLOADS_DIR.resolve())):
        raise HTTPException(status_code=403, detail="Path traversal forbidden")

    if not target_path.exists() or not target_path.is_file():
        raise HTTPException(status_code=404, detail="File not found")

    ext = target_path.suffix.lower()
    media_type = ALLOWED_EXTENSIONS.get(ext, "application/octet-stream")
    return FileResponse(path=target_path, media_type=media_type, filename=clean_name)


# =========================================================================
# 2. MEDIA UPLOAD (ADMIN PROTECTED)
# =========================================================================
@router.post("/admin/media/upload")
async def upload_media_file(
    file: UploadFile = File(...),
    _user: dict = Depends(get_current_user)
):
    """
    Validates MIME type, file extension, size, generates a secure UUID filename,
    and stores the file in `data/uploads/`.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No filename provided")

    raw_ext = Path(file.filename).suffix.lower()
    if raw_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported file extension '{raw_ext}'. Allowed: {', '.join(ALLOWED_EXTENSIONS.keys())}"
        )

    # Read content and validate size
    content = await file.read()
    file_size = len(content)
    if file_size > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=400,
            detail=f"File exceeds maximum size of {MAX_FILE_SIZE_BYTES // (1024 * 1024)}MB"
        )

    # Validate declared MIME type
    expected_mime = ALLOWED_EXTENSIONS[raw_ext]
    if file.content_type and file.content_type != expected_mime and file.content_type != "application/octet-stream":
        # Allow SVG and WebP fallback variations
        if not ("image/" in file.content_type and "image/" in expected_mime):
            raise HTTPException(
                status_code=400,
                detail=f"MIME type mismatch for {raw_ext}. Detected: {file.content_type}"
            )

    safe_original = sanitize_filename(file.filename)
    safe_stored_name = f"{uuid.uuid4().hex[:12]}_{safe_original}"
    dest_path = UPLOADS_DIR / safe_stored_name

    with open(dest_path, "wb") as f:
        f.write(content)

    media_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()

    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
        INSERT INTO uploaded_media (
            id, filename, original_filename, file_path, file_size, mime_type, uploaded_at, reference_count
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 0)
        """, (
            media_id, safe_stored_name, safe_original, str(dest_path), file_size, expected_mime, now
        ))

    return {
        "success": True,
        "media_id": media_id,
        "filename": safe_stored_name,
        "original_filename": safe_original,
        "url": f"/api/uploads/{safe_stored_name}",
        "file_size": file_size,
        "mime_type": expected_mime
    }


# =========================================================================
# 3. LIST ALL UPLOADED MEDIA & ORPHANED FILE AUDIT
# =========================================================================
@router.get("/admin/media")
def list_uploaded_media(_user: dict = Depends(get_current_user)):
    """Lists all registered media in SQLite."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM uploaded_media ORDER BY uploaded_at DESC")
        return [dict(r) for r in cursor.fetchall()]


@router.delete("/admin/media/{filename}")
def delete_media_file(filename: str, _user: dict = Depends(get_current_user)):
    """
    Deletes media file safely, ensuring it is not referenced in active projects.
    """
    clean_name = sanitize_filename(filename)
    with get_db() as conn:
        cursor = conn.cursor()
        # Check references in projects
        cursor.execute("SELECT COUNT(*) as count FROM projects WHERE cover_image LIKE ? OR evidence_json LIKE ?", (f"%{clean_name}%", f"%{clean_name}%"))
        ref_count = cursor.fetchone()["count"]
        if ref_count > 0:
            raise HTTPException(
                status_code=400,
                detail=f"Cannot delete file '{clean_name}': It is referenced by {ref_count} portfolio project(s)."
            )

        cursor.execute("DELETE FROM uploaded_media WHERE filename = ?", (clean_name,))

    file_path = UPLOADS_DIR / clean_name
    if file_path.exists():
        try:
            os.remove(file_path)
        except Exception as e:
            pass

    return {"message": f"Media file '{clean_name}' deleted safely"}


# =========================================================================
# 4. CV UPLOAD & ACTIVE VERSION MANAGEMENT
# =========================================================================
@router.get("/admin/cv")
def get_cv_documents(_user: dict = Depends(get_current_user)):
    """Lists all uploaded CV versions."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM cv_documents ORDER BY uploaded_at DESC")
        return [dict(r) for r in cursor.fetchall()]


@router.post("/admin/cv/upload")
async def upload_cv_document(
    file: UploadFile = File(...),
    make_active: bool = Form(True),
    _user: dict = Depends(get_current_user)
):
    """
    Uploads a new CV PDF file, registers it, and optionally marks it as active.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")

    ext = Path(file.filename).suffix.lower()
    if ext != ".pdf":
        raise HTTPException(status_code=400, detail="CV must be a PDF document (.pdf)")

    content = await file.read()
    if len(content) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(status_code=400, detail="CV file exceeds 15MB limit")

    safe_original = sanitize_filename(file.filename)
    stored_name = f"cv_{uuid.uuid4().hex[:8]}_{safe_original}"
    dest_path = UPLOADS_DIR / stored_name

    with open(dest_path, "wb") as f:
        f.write(content)

    doc_id = str(uuid.uuid4())
    now = datetime.utcnow().isoformat()

    with get_db() as conn:
        cursor = conn.cursor()
        if make_active:
            cursor.execute("UPDATE cv_documents SET is_active = 0")

        cursor.execute("""
        INSERT INTO cv_documents (
            id, filename, original_filename, file_path, file_size, mime_type, is_active, uploaded_at
        ) VALUES (?, ?, ?, ?, ?, 'application/pdf', ?, ?)
        """, (
            doc_id, stored_name, safe_original, str(dest_path), len(content),
            1 if make_active else 0, now
        ))

        # Also update profile_settings.resume_url if active
        if make_active:
            cursor.execute("UPDATE profile_settings SET resume_url = ? WHERE id = 1", (f"/api/uploads/{stored_name}",))

    return {
        "message": "CV uploaded successfully",
        "id": doc_id,
        "filename": stored_name,
        "url": f"/api/uploads/{stored_name}",
        "is_active": make_active
    }


@router.put("/admin/cv/{doc_id}/activate")
def set_active_cv(doc_id: str, _user: dict = Depends(get_current_user)):
    """Switches the active CV version."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT filename FROM cv_documents WHERE id = ?", (doc_id,))
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="CV document not found")

        cursor.execute("UPDATE cv_documents SET is_active = 0")
        cursor.execute("UPDATE cv_documents SET is_active = 1 WHERE id = ?", (doc_id,))
        cursor.execute("UPDATE profile_settings SET resume_url = ? WHERE id = 1", (f"/api/uploads/{row['filename']}",))

    return {"message": "Active CV switched successfully"}


@router.delete("/admin/cv/{doc_id}")
def delete_cv_document(doc_id: str, _user: dict = Depends(get_current_user)):
    """Deletes an archived CV document (active CV cannot be deleted without replacement)."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT filename, is_active FROM cv_documents WHERE id = ?", (doc_id,))
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="CV document not found")

        if row["is_active"]:
            # Check if there are other CVs
            cursor.execute("SELECT COUNT(*) as count FROM cv_documents WHERE id != ?", (doc_id,))
            other_count = cursor.fetchone()["count"]
            if other_count > 0:
                raise HTTPException(
                    status_code=400,
                    detail="Cannot delete active CV. Please activate another CV first."
                )

        cursor.execute("DELETE FROM cv_documents WHERE id = ?", (doc_id,))

    file_path = UPLOADS_DIR / row["filename"]
    if file_path.exists():
        try:
            os.remove(file_path)
        except Exception:
            pass

    return {"message": "CV document deleted successfully"}
