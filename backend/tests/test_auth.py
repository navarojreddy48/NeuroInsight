"""Unit and integration tests for NeuroInsight user registration, authentication, and session handling."""
import pytest
from fastapi.testclient import TestClient
from neuroinsight.api import create_app
from neuroinsight.settings import Settings
from neuroinsight.auth import hash_password, verify_password, validate_email

TEST_TOKEN = "NeuroInsight-Local-Operator-Session-Token-2026-Ready"

@pytest.fixture
def api_client():
    settings = Settings.load()
    settings.token = TEST_TOKEN
    app = create_app(settings=settings, model_factory=lambda: None)
    with TestClient(app) as client:
        yield client

def test_password_hashing_and_verification():
    """Verify PBKDF2 salt generation and verification timing safety."""
    pwd = "SecureResearchPassword2026!"
    hashed = hash_password(pwd)
    assert ":" in hashed
    salt_hex, key_hex = hashed.split(":", 1)
    assert len(salt_hex) == 32
    assert len(key_hex) == 64

    # Verify matching password
    assert verify_password(pwd, hashed) is True
    # Verify non-matching password
    assert verify_password("WrongPassword123!", hashed) is False
    # Verify corrupted hash
    assert verify_password(pwd, "corrupted:hash") is False
    assert verify_password("", hashed) is False


def test_email_validation():
    """Verify standard email validation checks."""
    assert validate_email("doctor@research.org") is True
    assert validate_email("user.name+tag@sub.domain.co") is True
    assert validate_email("not-an-email") is False
    assert validate_email("@no-local.com") is False
    assert validate_email("no-domain@") is False
    assert validate_email("") is False


def test_auth_registration_and_login_flow(api_client):
    """Test full registration, login, profile check, and logout cycle."""
    client = api_client
    if True:
        # 1. Register a new user
        reg_payload = {
            "email": "clinical.scientist@hospital.edu",
            "password": "ClinicalResearch2026!",
            "full_name": "Dr. Sarah Connor",
        }
        res_reg = client.post("/api/auth/register", json=reg_payload)
        assert res_reg.status_code == 201
        data_reg = res_reg.json()
        assert "token" in data_reg
        assert data_reg["token"].startswith("nis_")
        assert data_reg["user"]["email"] == "clinical.scientist@hospital.edu"
        assert data_reg["user"]["full_name"] == "Dr. Sarah Connor"
        assert data_reg["user"]["role"] == "researcher"

        user_token = data_reg["token"]

        # 2. Prevent duplicate email registration
        res_dup = client.post("/api/auth/register", json=reg_payload)
        assert res_dup.status_code == 409
        assert "already exists" in res_dup.json()["detail"]

        # 3. Test short password rejection
        res_short = client.post("/api/auth/register", json={
            "email": "another@hospital.edu",
            "password": "short",
            "full_name": "Test User",
        })
        assert res_short.status_code == 422

        # 4. Test invalid email rejection
        res_bad_email = client.post("/api/auth/register", json={
            "email": "invalid-email",
            "password": "ValidPassword123!",
            "full_name": "Test User",
        })
        assert res_bad_email.status_code == 422

        # 5. Login with valid credentials
        res_login = client.post("/api/auth/login", json={
            "email": "clinical.scientist@hospital.edu",
            "password": "ClinicalResearch2026!",
        })
        assert res_login.status_code == 200
        data_login = res_login.json()
        assert data_login["token"].startswith("nis_")
        assert data_login["user"]["email"] == "clinical.scientist@hospital.edu"

        new_session_token = data_login["token"]

        # 6. Login with invalid password
        res_fail_pwd = client.post("/api/auth/login", json={
            "email": "clinical.scientist@hospital.edu",
            "password": "WrongPassword!",
        })
        assert res_fail_pwd.status_code == 401

        # 7. Login with non-existent user
        res_non_user = client.post("/api/auth/login", json={
            "email": "ghost@hospital.edu",
            "password": "ClinicalResearch2026!",
        })
        assert res_non_user.status_code == 401

        # 8. Check `/api/auth/me` with session token
        res_me = client.get("/api/auth/me", headers={"Authorization": f"Bearer {new_session_token}"})
        assert res_me.status_code == 200
        assert res_me.json()["email"] == "clinical.scientist@hospital.edu"

        # 9. Access protected dataset overview using user session token
        res_dataset = client.get("/api/dataset/overview", headers={"Authorization": f"Bearer {new_session_token}"})
        assert res_dataset.status_code == 200

        # 10. Access protected endpoint with invalid token -> 401
        res_unauth = client.get("/api/dataset/overview", headers={"Authorization": "Bearer nis_invalidtoken123"})
        assert res_unauth.status_code == 401

        # 11. Access without authorization header -> 401
        res_no_auth = client.get("/api/dataset/overview")
        assert res_no_auth.status_code == 401

        # 12. Logout
        res_logout = client.post("/api/auth/logout", headers={"Authorization": f"Bearer {new_session_token}"})
        assert res_logout.status_code == 200

        # 13. Verify revoked session can no longer access protected endpoints
        res_post_logout = client.get("/api/dataset/overview", headers={"Authorization": f"Bearer {new_session_token}"})
        assert res_post_logout.status_code == 401
