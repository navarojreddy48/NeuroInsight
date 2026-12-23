"""Authentication, password security, and session management for NeuroInsight."""
import math
import os
import re
import secrets
import threading
import time
import hashlib
import hmac
from datetime import datetime, timezone, timedelta
from typing import Optional
from sqlalchemy import select, delete
from sqlalchemy.orm import Session
from .models import User, UserSession

EMAIL_REGEX = re.compile(r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$')
PBKDF2_ITERATIONS = 100_000


COMMON_PASSWORDS = {'password', 'qwerty', 'welcome', 'admin', 'letmein', 'iloveyou', 'neuroinsight', 'abcdefgh', 'alzheimer'}


def password_problem(password: str, email: str = '', name: str = '') -> Optional[str]:
    """A reason the password is too easy to guess, or None."""
    if len(password) < 10:
        return 'Use at least 10 characters for your password.'
    plain = re.sub(r'[^a-z]', '', password.lower().translate(str.maketrans('013457@$', 'oieastas')))
    personal = [p for p in [email.split('@')[0].lower(), *name.lower().split()] if len(p) >= 4]
    if password.isdigit() or len(set(password)) < 5 or not plain or plain in COMMON_PASSWORDS or re.sub(r'[^a-z]', '', password.lower()) in COMMON_PASSWORDS | set(personal):
        return 'That password is too easy to guess. Try a few unrelated words.'
    return None


def registration_allowed(host: str) -> bool:
    """NEURO_ALLOW_REGISTRATION: 1 = anyone, 0 = nobody, unset = only from this computer."""
    setting = os.getenv('NEURO_ALLOW_REGISTRATION', '')
    return setting == '1' or (setting != '0' and host in {'127.0.0.1', '::1', 'localhost', 'testclient'})


class LoginGuard:
    """Blocks password guessing: 5 wrong tries for one account, or 20 from one computer, pause sign-in for 15 minutes."""
    WINDOW = 15 * 60

    def __init__(self, clock=time.monotonic):
        self.clock, self.tries, self.lock = clock, {}, threading.Lock()

    def _keys(self, email, host):
        return (('account', email, host), 5), (('host', host), 20)

    def _recent(self, key):
        now = self.clock()
        kept = [t for t in self.tries.get(key, []) if now - t < self.WINDOW]
        if kept:
            self.tries[key] = kept
        else:
            self.tries.pop(key, None)
        return kept

    def blocked(self, email: str, host: str) -> int:
        """Minutes left, or 0."""
        with self.lock:
            waits = [self.WINDOW - (self.clock() - t[-limit]) for key, limit in self._keys(email, host) if len(t := self._recent(key)) >= limit]
            return max(1, math.ceil(max(waits) / 60)) if waits else 0

    def failed(self, email: str, host: str) -> None:
        with self.lock:
            for key, _ in self._keys(email, host):
                self.tries[key] = self._recent(key) + [self.clock()]

    def clear(self, email: str, host: str) -> None:
        with self.lock:
            self.tries.pop(('account', email, host), None)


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

