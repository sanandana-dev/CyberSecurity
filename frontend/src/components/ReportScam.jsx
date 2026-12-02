import React, { useEffect, useState } from "react";
import { Flag, Loader2, CheckCircle2, Calendar, Globe, RefreshCw } from "lucide-react";
import { getReports, submitReport } from "../services/api";

const SCAM_TYPES = [
  "Phishing Link",
  "Digital Arrest Scam",
  "UPI / Banking Fraud",
  "Fake App / APK",
  "Lottery / Prize Scam",
  "Other",
];

export default function ReportScam() {
  const today = new Date().toISOString().split("T")[0];

  const [scamType, setScamType] = useState(SCAM_TYPES[0]);
  const [contactOrUrl, setContactOrUrl] = useState("");
  const [description, setDescription] = useState("");
  const [incidentDate, setIncidentDate] = useState(today);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  const [reports, setReports] = useState([]);
  const [loadingReports, setLoadingReports] = useState(true);
  const [reportsError, setReportsError] = useState("");

  const loadReports = async () => {
    setLoadingReports(true);
    setReportsError("");
    try {
      const data = await getReports();
      setReports(Array.isArray(data) ? data : []);
    } catch (err) {
      setReportsError(err.message || "Failed to load community reports.");
    } finally {
      setLoadingReports(false);
    }
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitSuccess("");

    if (!contactOrUrl.trim() || description.trim().length < 10) {
      setSubmitError(
        "Please enter the phone number/URL and a description (at least 10 characters)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitReport({
        scam_type: scamType,
        contact_or_url: contactOrUrl.trim(),
        description: description.trim(),
        incident_date: incidentDate,
      });
      setReports((prev) => [saved, ...prev]);
      setContactOrUrl("");
      setDescription("");
      setIncidentDate(today);
      setSubmitSuccess("Thank you! Your scam report has been saved to the community database.");
    } catch (err) {
      setSubmitError(err.message || "Could not submit report.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 animate-fade-slide-up">
      {/* Report Form */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-navy-700">
            <Flag className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">Report a Scam</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Help warn others by sharing scam details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="scam-type"
              className="mb-1.5 block text-base font-semibold text-slate-800 dark:text-slate-200"
            >
              Scam Type
            </label>
            <select
              id="scam-type"
              value={scamType}
              onChange={(e) => setScamType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            >
              {SCAM_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-url"
              className="mb-1.5 block text-base font-semibold text-slate-800 dark:text-slate-200"
            >
              Phone Number or Suspicious URL
            </label>
            <input
              id="contact-url"
              type="text"
              value={contactOrUrl}
              onChange={(e) => setContactOrUrl(e.target.value)}
              placeholder="e.g. +91-98XXXXXX10 or http://fake-bank.xyz"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="incident-date"
              className="mb-1.5 block text-base font-semibold text-slate-800 dark:text-slate-200"
            >
              Date of Incident
            </label>
            <input
              id="incident-date"
              type="date"
              value={incidentDate}
              onChange={(e) => setIncidentDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-1.5 block text-base font-semibold text-slate-800 dark:text-slate-200"
            >
              Description
            </label>
            <textarea
              id="description"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what happened (do not include your personal passwords or bank PINs)..."
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none focus:ring-2 focus:ring-navy-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
          </div>

          {submitError && (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
              {submitError}
            </p>
          )}

          {submitSuccess && (
            <div className="flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitSuccess}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60 dark:bg-navy-600 dark:hover:bg-navy-700"
          >
            {submitting && <Loader2 className="h-5 w-5 animate-spin" />}
            <span>Submit Scam Report</span>
          </button>
        </form>
      </section>

      {/* Community Reports Feed */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-navy-900 dark:text-white">
              Community Reports
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Recent scam numbers and suspicious links reported by users.
            </p>
          </div>
          <button
            type="button"
            onClick={loadReports}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw className={`h-4 w-4 ${loadingReports ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
        </div>

        {reportsError && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-base text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
            {reportsError}
          </p>
        )}

        {loadingReports ? (
          <div className="flex items-center justify-center py-12 text-slate-500">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            <span>Loading reports...</span>
          </div>
        ) : reports.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
            No scam reports yet. Be the first to submit one using the form.
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {reports.map((report) => (
              <article
                key={report.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white dark:bg-navy-700">
                    {report.scam_type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm text-slate-500 dark:text-slate-400">
                    <Calendar className="h-4 w-4" />
                    {report.incident_date}
                  </span>
                </div>

                <p className="mt-2.5 flex items-center gap-2 break-all text-base font-semibold text-navy-900 dark:text-navy-100">
                  <Globe className="h-4 w-4 shrink-0 text-slate-500" />
                  <span>{report.contact_or_url}</span>
                </p>

                <p className="mt-2 text-base text-slate-700 dark:text-slate-300">
                  {report.description}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
