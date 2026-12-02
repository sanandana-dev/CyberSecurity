"""
SQLite database setup and helper functions for CyberShield.
Keeps database logic simple and beginner-friendly using Python's built-in sqlite3.
"""

import os
import sqlite3
from pathlib import Path
from typing import Any, Dict, List

# Store the SQLite database file in the backend directory by default,
# or allow overriding via environment variable for testing.
DEFAULT_DB_PATH = Path(__file__).resolve().parent.parent / "cybershield.db"


def get_db_path() -> str:
    """Return the active SQLite database file path."""
    return os.environ.get("CYBERSHIELD_DB_PATH", str(DEFAULT_DB_PATH))


def get_connection() -> sqlite3.Connection:
    """Create a SQLite connection with row_factory set to sqlite3.Row."""
    conn = sqlite3.connect(get_db_path())
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create the scam_reports table if it does not already exist."""
    conn = get_connection()
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS scam_reports (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                scam_type TEXT NOT NULL,
                contact_or_url TEXT NOT NULL,
                description TEXT NOT NULL,
                incident_date TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT (datetime('now'))
            )
            """
        )
        conn.commit()
    finally:
        conn.close()


def insert_report(
    scam_type: str,
    contact_or_url: str,
    description: str,
    incident_date: str,
) -> Dict[str, Any]:
    """Insert a new scam report into SQLite and return the saved record."""
    conn = get_connection()
    try:
        cursor = conn.execute(
            """
            INSERT INTO scam_reports (scam_type, contact_or_url, description, incident_date)
            VALUES (?, ?, ?, ?)
            """,
            (scam_type, contact_or_url, description, incident_date),
        )
        conn.commit()
        report_id = cursor.lastrowid
        row = conn.execute(
            "SELECT id, scam_type, contact_or_url, description, incident_date, created_at FROM scam_reports WHERE id = ?",
            (report_id,),
        ).fetchone()
        return dict(row)
    finally:
        conn.close()


def fetch_reports(limit: int = 50) -> List[Dict[str, Any]]:
    """Fetch recent scam reports ordered from newest to oldest."""
    conn = get_connection()
    try:
        rows = conn.execute(
            """
            SELECT id, scam_type, contact_or_url, description, incident_date, created_at
            FROM scam_reports
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
        return [dict(row) for row in rows]
    finally:
        conn.close()
