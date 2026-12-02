"""
Pydantic models for request validation and API responses.
"""

from typing import List, Literal
from pydantic import BaseModel, Field, field_validator


class UrlCheckRequest(BaseModel):
    """Request body for POST /check-url."""

    url: str = Field(..., min_length=3, max_length=2048, description="Suspicious URL to inspect")

    @field_validator("url")
    @classmethod
    def url_must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("URL cannot be empty.")
        return cleaned


class UrlCheckResponse(BaseModel):
    """Response body for POST /check-url."""

    url: str
    risk_level: Literal["Safe", "Suspicious", "Dangerous"]
    score: int
    reasons: List[str]
    disclaimer: str


class MessageCheckRequest(BaseModel):
    """Request body for POST /check-message."""

    message: str = Field(
        ...,
        min_length=5,
        max_length=10000,
        description="Suspicious SMS, WhatsApp message, or call transcript",
    )

    @field_validator("message")
    @classmethod
    def message_must_not_be_blank(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Message text cannot be empty.")
        return cleaned


class MessageCheckResponse(BaseModel):
    """Response body for POST /check-message."""

    risk_level: Literal["Safe", "Suspicious", "Dangerous"]
    score: int
    detected_patterns: List[str]
    reasons: List[str]
    safety_instructions: List[str]
    disclaimer: str


class ScamReportRequest(BaseModel):
    """Request body for POST /report."""

    scam_type: str = Field(..., min_length=2, max_length=100)
    contact_or_url: str = Field(..., min_length=3, max_length=500)
    description: str = Field(..., min_length=10, max_length=2000)
    incident_date: str = Field(..., min_length=4, max_length=30)

    @field_validator("scam_type", "contact_or_url", "description", "incident_date")
    @classmethod
    def strip_and_validate_non_empty(cls, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be blank.")
        return cleaned


class ScamReportResponse(BaseModel):
    """Single scam report record returned by the API."""

    id: int
    scam_type: str
    contact_or_url: str
    description: str
    incident_date: str
    created_at: str
