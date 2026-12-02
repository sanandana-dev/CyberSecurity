"""
CyberShield FastAPI Backend
Provides endpoints for URL checking, Digital Arrest message checking, and scam reporting.
"""

from contextlib import asynccontextmanager
from typing import List

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from .database import fetch_reports, init_db, insert_report
from .detectors.message_detector import analyze_message
from .detectors.url_detector import analyze_url
from .models import (
    MessageCheckRequest,
    MessageCheckResponse,
    ScamReportRequest,
    ScamReportResponse,
    UrlCheckRequest,
    UrlCheckResponse,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize SQLite database tables when the server starts."""
    init_db()
    yield


app = FastAPI(
    title="CyberShield API",
    description="Beginner-friendly rule-based scam detection and reporting API.",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow local React dev servers and deployed Vercel frontend to communicate with the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://cybersecurity-frontend-gfe8.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    """Simple health check endpoint."""
    return {"status": "ok", "service": "CyberShield API"}


@app.post("/check-url", response_model=UrlCheckResponse)
def check_url(payload: UrlCheckRequest):
    """Analyze a URL for common phishing indicators using rule-based logic."""
    try:
        result = analyze_url(payload.url)
        return UrlCheckResponse(**result)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to analyze URL: {exc}",
        ) from exc


@app.post("/check-message", response_model=MessageCheckResponse)
def check_message(payload: MessageCheckRequest):
    """Analyze an SMS, WhatsApp message, or call transcript for Digital Arrest scam patterns."""
    try:
        result = analyze_message(payload.message)
        return MessageCheckResponse(**result)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to analyze message: {exc}",
        ) from exc


@app.post("/report", response_model=ScamReportResponse, status_code=status.HTTP_201_CREATED)
def create_report(payload: ScamReportRequest):
    """Save a user-submitted scam report to SQLite."""
    try:
        saved = insert_report(
            scam_type=payload.scam_type,
            contact_or_url=payload.contact_or_url,
            description=payload.description,
            incident_date=payload.incident_date,
        )
        return ScamReportResponse(**saved)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save scam report: {exc}",
        ) from exc


@app.get("/reports", response_model=List[ScamReportResponse])
def get_reports():
    """Retrieve submitted community scam reports from SQLite."""
    try:
        rows = fetch_reports(limit=50)
        return [ScamReportResponse(**row) for row in rows]
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch scam reports: {exc}",
        ) from exc
