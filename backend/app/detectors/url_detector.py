"""
Rule-based Phishing URL Detector for CyberShield.
Uses simple, transparent heuristics to flag common phishing indicators.
"""

import ipaddress
import re
from typing import Dict, List
from urllib.parse import urlparse

# Keywords frequently used in phishing links to create urgency or impersonate services
SUSPICIOUS_KEYWORDS = [
    "login",
    "signin",
    "verify",
    "verification",
    "update",
    "secure",
    "security",
    "account",
    "bank",
    "banking",
    "upi",
    "kyc",
    "reward",
    "prize",
    "gift",
    "free",
    "urgent",
    "suspended",
    "unlock",
    "wallet",
    "refund",
    "aadhaar",
    "pan-card",
    "pancard",
    "claim",
    "bonus",
    "password",
    "confirm",
]

# URL shorteners hide the real destination domain
URL_SHORTENERS = {
    "bit.ly",
    "tinyurl.com",
    "t.co",
    "goo.gl",
    "rb.gy",
    "is.gd",
    "cutt.ly",
    "ow.ly",
    "shorturl.at",
    "tiny.cc",
}

# Top-level domains frequently abused in temporary phishing campaigns
SUSPICIOUS_TLDS = (
    ".xyz",
    ".top",
    ".click",
    ".tk",
    ".ml",
    ".ga",
    ".cf",
    ".gq",
    ".buzz",
    ".work",
    ".support",
)

DISCLAIMER_TEXT = (
    "Note: This result is based on basic rule-based checks only and cannot guarantee "
    "that a URL is completely safe. Always verify the sender and official website before "
    "entering passwords, OTPs, or payment details."
)


def _is_ip_address(hostname: str) -> bool:
    """Return True if the hostname is an IPv4 or IPv6 address."""
    if not hostname:
        return False
    # Strip brackets from IPv6 addresses if present
    cleaned = hostname.strip("[]")
    try:
        ipaddress.ip_address(cleaned)
        return True
    except ValueError:
        return False


def analyze_url(raw_url: str) -> Dict[str, object]:
    """
    Analyze a URL using rule-based checks and return a risk assessment.

    Returns a dictionary with:
      - url: normalized input URL
      - risk_level: "Safe" | "Suspicious" | "Dangerous"
      - score: integer risk score
      - reasons: list of human-readable explanations
      - disclaimer: safety disclaimer
    """
    url = raw_url.strip()

    # If the user pasted a domain without http/https, prepend http:// for parsing,
    # while noting whether a scheme was originally provided.
    has_scheme = "://" in url
    parse_target = url if has_scheme else f"http://{url}"
    parsed = urlparse(parse_target)

    hostname = (parsed.hostname or "").lower()
    lower_url = url.lower()

    score = 0
    reasons: List[str] = []

    # 1. Check for insecure HTTP protocol
    if has_scheme and parsed.scheme.lower() == "http":
        score += 2
        reasons.append("Uses unencrypted HTTP instead of HTTPS. Sensitive data can be intercepted.")
    elif not has_scheme:
        score += 1
        reasons.append("No HTTPS protocol specified in the link.")

    # 2. Check for IP address instead of a domain name
    if _is_ip_address(hostname):
        score += 4
        reasons.append(
            f"Uses a raw IP address ({hostname}) instead of a recognizable domain name."
        )

    # 3. Check for very long URLs
    if len(url) > 120:
        score += 2
        reasons.append(f"Very long URL ({len(url)} characters), often used to hide the real domain.")
    elif len(url) > 75:
        score += 1
        reasons.append(f"Unusually long URL ({len(url)} characters).")

    # 4. Check for '@' symbol in URL (browsers ignore text before '@' in authority)
    if "@" in url:
        score += 4
        reasons.append("Contains '@' symbol, a classic trick to disguise the real website destination.")

    # 5. Check for URL shorteners
    if hostname in URL_SHORTENERS:
        score += 2
        reasons.append(
            f"Uses a URL shortener ({hostname}), which hides the actual destination website."
        )

    # 6. Check for suspicious TLDs
    if any(hostname.endswith(tld) for tld in SUSPICIOUS_TLDS):
        score += 2
        reasons.append("Uses a domain extension commonly associated with temporary or scam websites.")

    # 7. Check for excessive subdomains or hyphens in hostname
    if hostname and not _is_ip_address(hostname):
        dot_count = hostname.count(".")
        hyphen_count = hostname.count("-")
        if dot_count >= 4:
            score += 2
            reasons.append(
                "Contains many subdomains, which scammers use to mimic trusted brands."
            )
        if hyphen_count >= 2:
            score += 1
            reasons.append(
                "Domain name contains multiple hyphens, a common pattern in lookalike phishing sites."
            )

    # 8. Check for suspicious keywords in URL path/query/hostname
    matched_keywords = [
        kw for kw in SUSPICIOUS_KEYWORDS if re.search(rf"(?<![a-z0-9]){re.escape(kw)}(?![a-z0-9])", lower_url)
    ]
    # Also check substring match for compound words like 'securelogin' or 'kycupdate'
    if not matched_keywords:
        matched_keywords = [kw for kw in SUSPICIOUS_KEYWORDS if kw in lower_url]

    if len(matched_keywords) >= 2:
        score += 3
        reasons.append(
            f"Contains multiple high-risk phishing keywords: {', '.join(matched_keywords[:5])}."
        )
    elif len(matched_keywords) == 1:
        score += 1
        reasons.append(f"Contains a sensitive keyword ('{matched_keywords[0]}') often seen in phishing links.")

    # 9. Check for double slashes in the path (possible open redirect)
    if parsed.path and "//" in parsed.path:
        score += 2
        reasons.append("Contains extra '//' in the URL path, which may indicate a redirect trick.")

    # Determine final risk level from score
    if score >= 5:
        risk_level = "Dangerous"
    elif score >= 2:
        risk_level = "Suspicious"
    else:
        risk_level = "Safe"
        if not reasons:
            reasons.append(
                "No obvious phishing patterns were detected by our basic rules, "
                "but you should still double-check the domain spelling and sender."
            )

    return {
        "url": url,
        "risk_level": risk_level,
        "score": score,
        "reasons": reasons,
        "disclaimer": DISCLAIMER_TEXT,
    }
