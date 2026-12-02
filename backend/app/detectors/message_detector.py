"""
Rule-based Digital Arrest & Scam Message Detector for CyberShield.
Detects impersonation, intimidation, secrecy, video-call confinement, and money demands.
"""

import re
from typing import Dict, List, Tuple

# Each category has: (category_label, weight, list of regex patterns, explanation)
SCAM_PATTERN_RULES: List[Tuple[str, int, List[str], str]] = [
    (
        "Authority / Law Enforcement Impersonation",
        3,
        [
            r"\bcbi\b",
            r"\bpolice\b",
            r"\bcyber\s*cell\b",
            r"\bcyber\s*crime\b",
            r"\bncb\b",
            r"\bnarcotics\b",
            r"\benforcement\s*directorate\b",
            r"\bed\s*officer\b",
            r"\btrai\b",
            r"\brbi\b",
            r"\bcustoms\b",
            r"\bincome\s*tax\b",
            r"\bsupreme\s*court\b",
            r"\binvestigating\s*officer\b",
            r"\bips\s*officer\b",
        ],
        "Claims to be from police, CBI, RBI, TRAI, Customs, or another government agency.",
    ),
    (
        "Digital Arrest / Warrant Threat",
        4,
        [
            r"digital\s*arrest",
            r"virtual\s*arrest",
            r"under\s*arrest",
            r"arrest\s*warrant",
            r"non[-\s]?bailable\s*warrant",
            r"immediate\s*arrest",
            r"warrant\s*issued",
            r"fir\s*(has\s*been\s*)?(registered|filed)",
            r"money\s*laundering",
            r"illegal\s*parcel",
            r"drugs\s*in\s*(your\s*)?parcel",
            r"aadhaar\s*(card\s*)?(linked|misused|blocked)",
            r"sim\s*(card\s*)?(will\s*be\s*)?(blocked|disconnected)",
        ],
        "Uses 'digital arrest' or threatens an immediate arrest warrant, FIR, or illegal parcel.",
    ),
    (
        "Money Transfer / Verification Payment Demand",
        4,
        [
            r"transfer\s*(the\s*)?(money|amount|funds)",
            r"send\s*(the\s*)?(money|amount|rs|inr|rupees)",
            r"verification\s*(fee|amount|deposit|transfer)",
            r"rbi\s*(safe|secret|escrow)\s*account",
            r"bail\s*(amount|money|fee)",
            r"fine\s*of\s*(rs|inr|₹)",
            r"upi\s*(id|transfer|payment)",
            r"bank\s*account\s*details",
            r"pay\s*immediately",
            r"clear\s*your\s*name",
        ],
        "Demands money transfers, 'verification deposits', or payments to clear your name.",
    ),
    (
        "Forced Video Call / Isolation",
        3,
        [
            r"stay\s*on\s*(the\s*)?(video\s*)?call",
            r"remain\s*on\s*(the\s*)?(video\s*)?call",
            r"do\s*not\s*(disconnect|hang\s*up|cut\s*the\s*call|leave\s*the\s*camera)",
            r"keep\s*(your\s*)?(camera|video)\s*on",
            r"skype\s*(call|id)",
            r"whatsapp\s*video\s*call",
            r"zoom\s*call",
            r"lock\s*(the\s*)?(door|room)",
        ],
        "Pressures you to stay continuously on a video call or isolate yourself.",
    ),
    (
        "Secrecy & Urgency Manipulation",
        3,
        [
            r"do\s*not\s*(tell|inform|share\s*with)\s*(anyone|family|friends|police)",
            r"keep\s*(this\s*)?(secret|confidential)",
            r"confidential\s*investigation",
            r"national\s*security",
            r"within\s*\d+\s*(minutes|hours)",
            r"act\s*immediately",
            r"last\s*warning",
            r"final\s*notice",
        ],
        "Demands strict secrecy or extreme urgency so you cannot verify with family or real authorities.",
    ),
]

SAFETY_INSTRUCTIONS = [
    "Real police, CBI, ED, RBI, or courts NEVER conduct a 'digital arrest' or interrogation over WhatsApp/Skype video calls.",
    "Never transfer money to any 'safe account' or pay a 'verification fee' to prove your innocence.",
    "Do not share Aadhaar, PAN, bank details, OTPs, or screen-share your phone.",
    "Hang up immediately, talk to a trusted family member, and verify independently.",
    "Report the incident right away at 1930 (National Cybercrime Helpline) or https://cybercrime.gov.in.",
]

DISCLAIMER_TEXT = (
    "Note: This analysis uses local rule-based keyword and pattern matching only. "
    "It cannot guarantee that a message is completely safe—always stay cautious with unsolicited calls or messages."
)


def analyze_message(raw_message: str) -> Dict[str, object]:
    """
    Analyze an SMS, WhatsApp message, or call transcript for Digital Arrest and scam patterns.
    """
    text = raw_message.strip()
    lower_text = text.lower()

    score = 0
    detected_patterns: List[str] = []
    reasons: List[str] = []

    for category, weight, patterns, explanation in SCAM_PATTERN_RULES:
        matched = False
        for pattern in patterns:
            if re.search(pattern, lower_text):
                matched = True
                break
        if matched:
            score += weight
            detected_patterns.append(category)
            reasons.append(explanation)

    if score >= 6:
        risk_level = "Dangerous"
    elif score >= 3:
        risk_level = "Suspicious"
    else:
        risk_level = "Safe"
        if not reasons:
            reasons.append(
                "No common Digital Arrest or impersonation phrases were matched by our basic rules. "
                "However, scammers constantly change their wording—never share OTPs, money, or personal IDs with strangers."
            )

    return {
        "risk_level": risk_level,
        "score": score,
        "detected_patterns": detected_patterns,
        "reasons": reasons,
        "safety_instructions": SAFETY_INSTRUCTIONS,
        "disclaimer": DISCLAIMER_TEXT,
    }
