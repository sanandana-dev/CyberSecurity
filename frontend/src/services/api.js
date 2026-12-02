/**
 * API client for communicating with the CyberShield FastAPI backend.
 * Uses VITE_API_BASE_URL if provided, otherwise defaults to http://127.0.0.1:8000.
 */

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMessage =
      data?.detail?.[0]?.msg ||
      data?.detail ||
      `Request failed with status ${response.status}`;
    throw new Error(typeof errorMessage === "string" ? errorMessage : "Server error");
  }

  return data;
}

export function checkHealth() {
  return request("/health");
}

export function checkUrl(url) {
  return request("/check-url", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
}

export function checkMessage(message) {
  return request("/check-message", {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}

export function submitReport(report) {
  return request("/report", {
    method: "POST",
    body: JSON.stringify(report),
  });
}

export function getReports() {
  return request("/reports");
}
