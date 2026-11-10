"""Authentication, password security, and session management for NeuroInsight."""
import re
import secrets
import hashlib
import hmac
from datetime import datetime, timezone, timedelta
from typing import Optional
from sqlalchemy import select, delete
from sqlalchemy.orm import Session
from .models import User, UserSession

EMAIL_REGEX = re.compile(r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$')
PBKDF2_ITERATIONS = 100_000


def validate_email(email: str) -> bool:
    """Validate email format."""
    if not email or len(email) > 255:
        return False
    return bool(EMAIL_REGEX.match(email.strip()))


def hash_password(password: str) -> str:
    """Hash password using PBKDF2-HMAC-SHA256 with cryptographically random salt."""
    if not password or len(password) < 8:
        raise ValueError("Password must be at least 8 characters.")
    salt = secrets.token_bytes(16)
    key = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, PBKDF2_ITERATIONS)
    return f"{salt.hex()}:{key.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Verify password against stored salt and hash using timing-safe comparison."""
    if not password or not stored_hash or ':' not in stored_hash:
        return False
    try:
        salt_hex, key_hex = stored_hash.split(':', 1)
        salt = bytes.fromhex(salt_hex)
        key = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, PBKDF2_ITERATIONS)
        return hmac.compare_digest(key.hex(), key_hex)
    except Exception:
        return False


def generate_session_token() -> str:
    """Generate cryptographically secure session token."""
    return f"nis_{secrets.token_urlsafe(32)}"


def create_session(db: Session, user_id: int, duration_days: int = 7) -> UserSession:
    """Create and persist an authenticated user session."""
    token = generate_session_token()
    expires_at = datetime.now(timezone.utc) + timedelta(days=duration_days)
    session = UserSession(
        user_id=user_id,
        token=token,
        expires_at=expires_at,
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


def verify_session(db: Session, token: str) -> Optional[User]:
    """Verify an active user session token against database."""
    if not token or not token.startswith("nis_"):
        return None
    stmt = select(UserSession).where(UserSession.token == token)
    session_obj = db.execute(stmt).scalar_one_or_none()
    if not session_obj:
        return None

    now = datetime.now(timezone.utc)
    if session_obj.expires_at <= now:
        db.delete(session_obj)
        db.commit()
        return None

    user = session_obj.user
    if not user or not user.is_active:
        return None
    return user


def revoke_session(db: Session, token: str) -> bool:
    """Revoke and delete a session token."""
    if not token:
        return False
    stmt = delete(UserSession).where(UserSession.token == token)
    result = db.execute(stmt)
    db.commit()
    return result.rowcount > 0

