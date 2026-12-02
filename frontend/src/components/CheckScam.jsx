import React, { useState } from "react";
import {
  Link2,
  MessageSquareWarning,
  ShieldCheck,
  AlertTriangle,
  ShieldAlert,
  Loader2,
  Info,
} from "lucide-react";
import { checkUrl, checkMessage } from "../services/api";

const RISK_STYLES = {
  Safe: {
    container:
      "border-green-300 bg-green-50 text-green-900 dark:border-green-800 dark:bg-green-950/40 dark:text-green-200",
    badge: "bg-green-600 text-white",
    icon: ShieldCheck,
    label: "Safe (No Basic Rules Triggered)",
  },
  Suspicious: {
    container:
      "border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-800 dark:bg-orange-950/40 dark:text-orange-200",
    badge: "bg-orange-500 text-white",
    icon: AlertTriangle,
    label: "Suspicious",
  },
  Dangerous: {
    container:
      "border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200",
    badge: "bg-red-600 text-white",
    icon: ShieldAlert,
    label: "Dangerous",
  },
};

function RiskResultCard({ result, type }) {
  if (!result) return null;
  const style = RISK_STYLES[result.risk_level] || RISK_STYLES.Suspicious;
  const Icon = style.icon;

  return (
    <div className={`mt-6 rounded-2xl border p-5 animate-fade-slide-up ${style.container}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Icon className="h-7 w-7 shrink-0" />
          <div>
            <span className={`inline-block rounded-full px-3 py-1 text-sm font-bold ${style.badge}`}>
              {result.risk_level}
            </span>
            <p className="mt-1 text-sm font-medium opacity-90">{style.label}</p>
          </div>
        </div>
        <div className="text-sm font-semibold">Rule Score: {result.score}</div>
      </div>

      {type === "message" && result.detected_patterns?.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-bold uppercase tracking-wide opacity-80">
            Detected Scam Patterns
          </h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {result.detected_patterns.map((pattern) => (
              <span
                key={pattern}
                className="rounded-lg bg-white/70 px-3 py-1 text-sm font-semibold text-slate-900 dark:bg-slate-900/70 dark:text-slate-100"
              >
                {pattern}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4">
        <h4 className="text-sm font-bold uppercase tracking-wide opacity-80">
          Why it was flagged
        </h4>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base">
          {result.reasons.map((reason, idx) => (
            <li key={idx}>{reason}</li>
          ))}
        </ul>
      </div>

      {type === "message" && result.safety_instructions?.length > 0 && (
        <div className="mt-5 rounded-xl bg-white/80 p-4 text-slate-900 dark:bg-slate-900/80 dark:text-slate-100">
          <h4 className="text-base font-bold">Safety Instructions</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm sm:text-base">
            {result.safety_instructions.map((tip, idx) => (
              <li key={idx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 flex items-start gap-2 border-t border-current/15 pt-3 text-sm opacity-90">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{result.disclaimer}</p>
      </div>
    </div>
  );
}

export default function CheckScam() {
  const [activeTab, setActiveTab] = useState("url");

  // URL checker state
  const [urlInput, setUrlInput] = useState("");
  const [urlLoading, setUrlLoading] = useState(false);
  const [urlError, setUrlError] = useState("");
  const [urlResult, setUrlResult] = useState(null);

  // Message checker state
  const [msgInput, setMsgInput] = useState("");
  const [msgLoading, setMsgLoading] = useState(false);
  const [msgError, setMsgError] = useState("");
  const [msgResult, setMsgResult] = useState(null);

  const handleUrlSubmit = async (e) => {
    e.preventDefault();
    setUrlError("");
    setUrlResult(null);

    if (!urlInput.trim()) {
      setUrlError("Please paste a URL to check.");
      return;
    }

    setUrlLoading(true);
    try {
      const data = await checkUrl(urlInput.trim());
      setUrlResult(data);
    } catch (err) {
      setUrlError(err.message || "Could not connect to the CyberShield backend.");
    } finally {
      setUrlLoading(false);
    }
  };

  const handleMessageSubmit = async (e) => {
    e.preventDefault();
    setMsgError("");
    setMsgResult(null);

    if (msgInput.trim().length < 5) {
      setMsgError("Please paste a message or transcript (at least 5 characters).");
      return;
    }

    setMsgLoading(true);
    try {
      const data = await checkMessage(msgInput.trim());
      setMsgResult(data);
    } catch (err) {
      setMsgError(err.message || "Could not connect to the CyberShield backend.");
    } finally {
      setMsgLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      {/* Header & Mode Switcher */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-navy-900 dark:text-white">
          Check for Scams
        </h1>
        <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
          Use our rule-based tools to inspect suspicious links or Digital Arrest messages.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("url")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
              activeTab === "url"
                ? "bg-navy-900 text-white dark:bg-navy-600"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <Link2 className="h-5 w-5" />
            <span>Phishing Link Checker</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("message")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
              activeTab === "message"
                ? "bg-navy-900 text-white dark:bg-navy-600"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            <MessageSquareWarning className="h-5 w-5" />
            <span>Digital Arrest Scam Detector</span>
          </button>
        </div>
      </div>

      {/* Phishing Link Checker Panel */}
      {activeTab === "url" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            Phishing Link Checker
          </h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            Checks for suspicious keywords, raw IP addresses, unencrypted HTTP, overly long links, and deceptive patterns.
          </p>

          <form onSubmit={handleUrlSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="url-input"
                className="mb-2 block text-base font-semibold text-slate-800 dark:text-slate-200"
              >
                Suspicious URL
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  id="url-input"
                  type="text"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="e.g. http://192.168.1.10/bank-kyc-verify"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
                <button
                  type="submit"
                  disabled={urlLoading}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60 dark:bg-navy-600 dark:hover:bg-navy-700"
                >
                  {urlLoading && <Loader2 className="h-5 w-5 animate-spin" />}
                  <span>Check URL</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <span>Try an example:</span>
              <button
                type="button"
                onClick={() =>
                  setUrlInput("http://sbi-kyc-update.xyz/login/verify-account-urgent")
                }
                className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-navy-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-navy-100"
              >
                Phishing example
              </button>
              <button
                type="button"
                onClick={() => setUrlInput("https://cybercrime.gov.in")}
                className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-navy-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-navy-100"
              >
                Official site example
              </button>
            </div>
          </form>

          {urlError && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-base text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {urlError}
            </p>
          )}

          <RiskResultCard result={urlResult} type="url" />
        </section>
      )}

      {/* Digital Arrest Scam Detector Panel */}
      {activeTab === "message" && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            Digital Arrest Scam Detector
          </h2>
          <p className="mt-1 text-base text-slate-600 dark:text-slate-300">
            Paste a suspicious SMS, WhatsApp message, or call transcript to detect CBI/police impersonation, arrest threats, secrecy, or money demands.
          </p>

          <form onSubmit={handleMessageSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="message-input"
                className="mb-2 block text-base font-semibold text-slate-800 dark:text-slate-200"
              >
                Message or Call Transcript
              </label>
              <textarea
                id="message-input"
                rows={5}
                value={msgInput}
                onChange={(e) => setMsgInput(e.target.value)}
                placeholder="Paste the suspicious SMS, WhatsApp text, or what the caller said..."
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span>Try an example:</span>
                <button
                  type="button"
                  onClick={() =>
                    setMsgInput(
                      "This is CBI Cyber Cell. You are under digital arrest for money laundering. Stay on the Skype video call, do not tell anyone, and transfer Rs 50,000 to the RBI safe account for verification."
                    )
                  }
                  className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium text-navy-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-navy-100"
                >
                  Digital Arrest example
                </button>
              </div>

              <button
                type="submit"
                disabled={msgLoading}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60 dark:bg-navy-600 dark:hover:bg-navy-700"
              >
                {msgLoading && <Loader2 className="h-5 w-5 animate-spin" />}
                <span>Analyze Message</span>
              </button>
            </div>
          </form>

          {msgError && (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-base text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {msgError}
            </p>
          )}

          <RiskResultCard result={msgResult} type="message" />
        </section>
      )}
    </div>
  );
}
