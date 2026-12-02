# CyberShield – Simple Scam Detection Platform

**CyberShield** is a beginner-friendly, full-stack web application that helps users identify phishing links, detect Digital Arrest scam patterns, report scams to a community database, and access emergency cybercrime help.

---

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS + Lucide React icons
- **Backend:** Python FastAPI
- **Database:** SQLite (`backend/cybershield.db`, created automatically on first run)

---

## Project Structure

```text
web/
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI app and API endpoints
│   │   ├── database.py              # SQLite connection and queries
│   │   ├── models.py                # Pydantic request/response schemas
│   │   └── detectors/
│   │       ├── url_detector.py      # Rule-based phishing URL detector
│   │       └── message_detector.py  # Rule-based Digital Arrest detector
│   ├── tests/
│   │   └── test_api.py              # Automated backend tests
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/              # Navbar, HomeDashboard, CheckScam, ReportScam, Awareness, EmergencyBanner
│   │   ├── services/api.js          # Backend API client
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

---

## Core Features

1. **Phishing Link Checker (`POST /check-url`)**
   - Checks for suspicious keywords, raw IP addresses, unencrypted `http://`, very long URLs, URL shorteners, `@` tricks, and suspicious domain patterns.
   - Displays **Safe** (Green), **Suspicious** (Orange), or **Dangerous** (Red) with clear explanations.

2. **Digital Arrest Scam Detector (`POST /check-message`)**
   - Scans SMS, WhatsApp messages, and call transcripts for CBI/police impersonation, "digital arrest" threats, forced video calls, secrecy demands, and money transfer requests.
   - Shows risk level, detected patterns, and safety instructions.

3. **Scam Reporting & Community Feed (`POST /report`, `GET /reports`)**
   - Lets users submit scam reports (type, phone number or URL, description, date) stored in SQLite and displays them in the Community Reports section.

4. **Awareness Section & Emergency Helpline**
   - Educational cards on phishing, digital arrest scams, fake apps, and online safety.
   - Prominent **Cybercrime Helpline: 1930** and **https://cybercrime.gov.in** links.

---

## Installation & Running Locally

### 1. Start the Backend (FastAPI)

Open a terminal in the `backend` folder:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://127.0.0.1:8000` (interactive docs at `http://127.0.0.1:8000/docs`).

### 2. Start the Frontend (React + Vite)

Open a second terminal in the `frontend` folder:

```powershell
cd frontend
npm install
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## Running Backend Tests

From the `backend` folder (with the virtual environment activated):

```powershell
pytest -v
```

---

## Important Note

CyberShield uses local rule-based detection only. A **Safe** result means no basic phishing or scam rules were triggered—it does **not** guarantee that a URL or message is 100% safe. Always verify with official sources, and report cybercrime immediately at **1930** or **https://cybercrime.gov.in**.
