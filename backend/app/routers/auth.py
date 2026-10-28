from fastapi import APIRouter, HTTPException, Depends, status
from datetime import datetime
from app.database import get_db
from app.auth import (
    verify_password,
    hash_password,
    create_access_token,
    get_current_user
)
from app.models import LoginRequest, LoginResponse, ChangePasswordRequest, UserResponse

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/login", response_model=LoginResponse)
def login(payload: LoginRequest):
    """Authenticate admin and issue signed session token."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, password_hash, salt FROM admin_users WHERE username = ?", (payload.username,))
        user = cursor.fetchone()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid username or password"
            )

        if not verify_password(payload.password, user["password_hash"], user["salt"]):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid username or password"
            )

        token = create_access_token({"sub": user["username"], "user_id": user["id"]})
        return LoginResponse(
            access_token=token,
            token_type="bearer",
            username=user["username"]
        )


@router.get("/me", response_model=UserResponse)
def get_me(current_user: dict = Depends(get_current_user)):
    """Validate current admin session and return user info."""
    return UserResponse(id=current_user["id"], username=current_user["username"])


@router.post("/change-password")
def change_password(payload: ChangePasswordRequest, current_user: dict = Depends(get_current_user)):
    """Change admin password securely."""
    if len(payload.new_password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be at least 8 characters long"
        )

    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT password_hash, salt FROM admin_users WHERE id = ?", (current_user["id"],))
        user = cursor.fetchone()
        if not user or not verify_password(payload.current_password, user["password_hash"], user["salt"]):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Current password verification failed"
            )

        new_hash, new_salt = hash_password(payload.new_password)
        now = datetime.utcnow().isoformat()
        cursor.execute("""
        UPDATE admin_users SET password_hash = ?, salt = ?, updated_at = ? WHERE id = ?
        """, (new_hash, new_salt, now, current_user["id"]))

    return {"message": "Password successfully updated"}
