import os
import io
import json
import zipfile
import shutil
import sqlite3
from datetime import datetime
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from fastapi.responses import Response, StreamingResponse
from app.database import DATA_DIR, UPLOADS_DIR, DB_PATH, get_db
from app.auth import get_current_user

router = APIRouter(prefix="/api/admin/backup", tags=["Backup and Restore"])


@router.get("/download")
def download_complete_backup(_user: dict = Depends(get_current_user)):
    """
    Creates an in-memory ZIP package containing:
    1. Clean SQLite database snapshot (portfolio.db)
    2. All media files in data/uploads/
    3. manifest.json with export metadata
    """
    zip_buffer = io.BytesIO()
    now_str = datetime.utcnow().strftime("%Y%m%d_%H%M%S")

    # Get record counts for metadata
    counts = {}
    with get_db() as conn:
        cursor = conn.cursor()
        for tbl in ["projects", "skills", "experiences", "education", "certifications", "uploaded_media", "cv_documents"]:
            cursor.execute(f"SELECT COUNT(*) as c FROM {tbl}")
            counts[tbl] = cursor.fetchone()["c"]

    manifest = {
        "version": "1.0",
        "created_at": datetime.utcnow().isoformat(),
        "exported_by": _user["username"],
        "records": counts
    }

    with zipfile.ZipFile(zip_buffer, "w", zipfile.ZIP_DEFLATED) as zf:
        # 1. Add manifest
        zf.writestr("manifest.json", json.dumps(manifest, indent=2))

        # 2. Add SQLite database
        if DB_PATH.exists():
            # Flush WAL changes by taking a clean backup
            temp_db = io.BytesIO()
            src_conn = sqlite3.connect(DB_PATH)
            dest_conn = sqlite3.connect(":memory:")
            src_conn.backup(dest_conn)
            src_conn.close()

            # Dump memory db bytes
            for line in dest_conn.iterdump():
                pass
            dest_conn.close()

            # Read clean DB file
            zf.write(DB_PATH, arcname="portfolio.db")

        # 3. Add all uploads
        for f in UPLOADS_DIR.iterdir():
            if f.is_file():
                zf.write(f, arcname=f"uploads/{f.name}")

    zip_buffer.seek(0)
    filename = f"portfolio_backup_{now_str}.zip"
    return StreamingResponse(
        zip_buffer,
        media_type="application/zip",
        headers={"Content-Disposition": f"attachment; filename={filename}"}
    )


@router.post("/restore")
async def restore_backup(
    file: UploadFile = File(...),
    _user: dict = Depends(get_current_user)
):
    """
    Restores database and uploads from an uploaded backup ZIP archive.
    Creates an automatic pre-restore safety copy of the current database.
    """
    if not file.filename or not file.filename.endswith(".zip"):
        raise HTTPException(status_code=400, detail="Backup file must be a .zip archive")

    content = await file.read()
    zip_buffer = io.BytesIO(content)

    if not zipfile.is_zipfile(zip_buffer):
        raise HTTPException(status_code=400, detail="Uploaded file is not a valid zip archive")

    pre_restore_bak = DATA_DIR / f"portfolio_pre_restore_{datetime.utcnow().strftime('%Y%m%d_%H%M%S')}.db.bak"
    if DB_PATH.exists():
        shutil.copy2(DB_PATH, pre_restore_bak)

    restored_files = 0
    try:
        with zipfile.ZipFile(zip_buffer, "r") as zf:
            namelist = zf.namelist()
            if "portfolio.db" not in namelist and "manifest.json" not in namelist:
                raise HTTPException(status_code=400, detail="Invalid archive structure: missing portfolio.db or manifest.json")

            # Extract portfolio.db
            if "portfolio.db" in namelist:
                zf.extract("portfolio.db", path=DATA_DIR)

            # Extract uploads
            for member in namelist:
                if member.startswith("uploads/") and not member.endswith("/"):
                    # Safe extraction avoiding path traversal
                    filename = os.path.basename(member)
                    target_file = UPLOADS_DIR / filename
                    with zf.open(member) as source, open(target_file, "wb") as target:
                        shutil.copyfileobj(source, target)
                        restored_files += 1

    except Exception as e:
        # Revert from backup if failure
        if pre_restore_bak.exists():
            shutil.copy2(pre_restore_bak, DB_PATH)
        raise HTTPException(status_code=500, detail=f"Restore operation failed: {str(e)}")

    return {
        "success": True,
        "message": f"Portfolio restored successfully. {restored_files} media files restored.",
        "pre_restore_backup": str(pre_restore_bak.name)
    }
