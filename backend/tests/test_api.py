"""
Automated tests for CyberShield FastAPI endpoints and rule-based detectors.
"""

import os
import tempfile
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.database import init_db
from app.main import app


@pytest.fixture()
def client():
    """Create a TestClient backed by a temporary SQLite database."""
    with tempfile.TemporaryDirectory() as tmp_dir:
        db_file = str(Path(tmp_dir) / "test_cybershield.db")
        os.environ["CYBERSHIELD_DB_PATH"] = db_file
        init_db()
        with TestClient(app) as test_client:
            yield test_client
        os.environ.pop("CYBERSHIELD_DB_PATH", None)


def test_health_endpoint(client):
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"


def test_check_url_dangerous(client):
    response = client.post(
        "/check-url",
        json={"url": "http://192.168.1.50/sbi-kyc-update/login/verify"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] == "Dangerous"
    assert len(data["reasons"]) >= 2
    assert "cannot guarantee" in data["disclaimer"].lower()


def test_check_url_suspicious(client):
    response = client.post(
        "/check-url",
        json={"url": "http://example.com/account-info"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] in {"Suspicious", "Dangerous"}


def test_check_url_safe_still_has_disclaimer(client):
    response = client.post(
        "/check-url",
        json={"url": "https://cybercrime.gov.in"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] == "Safe"
    assert "cannot guarantee" in data["disclaimer"].lower()


def test_check_url_validation_error(client):
    response = client.post("/check-url", json={"url": "   "})
    assert response.status_code == 422


def test_check_message_digital_arrest_dangerous(client):
    response = client.post(
        "/check-message",
        json={
            "message": (
                "This is CBI Cyber Cell. You are under digital arrest. "
                "Stay on the video call, do not tell anyone, and transfer Rs 25,000 to RBI safe account."
            )
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] == "Dangerous"
    assert len(data["detected_patterns"]) >= 3
    assert len(data["safety_instructions"]) >= 3


def test_check_message_benign(client):
    response = client.post(
        "/check-message",
        json={"message": "Hey, are we still meeting for coffee at 5 PM?"},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["risk_level"] == "Safe"
    assert "cannot guarantee" in data["disclaimer"].lower()


def test_report_create_and_list(client):
    create_resp = client.post(
        "/report",
        json={
            "scam_type": "Digital Arrest Scam",
            "contact_or_url": "+91-9999988888",
            "description": "Caller pretended to be CBI officer and asked to stay on Skype video call.",
            "incident_date": "2026-12-02",
        },
    )
    assert create_resp.status_code == 201
    created = create_resp.json()
    assert created["scam_type"] == "Digital Arrest Scam"
    assert created["contact_or_url"] == "+91-9999988888"

    list_resp = client.get("/reports")
    assert list_resp.status_code == 200
    reports = list_resp.json()
    assert len(reports) == 1
    assert reports[0]["id"] == created["id"]
