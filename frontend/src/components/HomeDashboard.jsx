import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  Link2,
  MessageSquareWarning,
  Flag,
  BookOpen,
  ArrowRight,
  Activity,
  Users,
} from "lucide-react";
import { checkHealth, getReports } from "../services/api";

export default function HomeDashboard({ onNavigate }) {
  const [apiOnline, setApiOnline] = useState(null);
  const [reportCount, setReportCount] = useState(null);

  useEffect(() => {
    let active = true;
    checkHealth()
      .then(() => {
        if (active) setApiOnline(true);
      })
      .catch(() => {
        if (active) setApiOnline(false);
      });

    getReports()
      .then((data) => {
        if (active && Array.isArray(data)) setReportCount(data.length);
      })
      .catch(() => {
        if (active) setReportCount(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const quickTools = [
    {
      title: "Phishing Link Checker",
      description:
        "Paste any suspicious SMS, email, or WhatsApp link to inspect it for phishing patterns before clicking.",
      icon: Link2,
      actionLabel: "Check a URL",
      targetPage: "check",
      badge: "Rule-Based",
    },
    {
      title: "Digital Arrest Scam Detector",
      description:
        "Analyze suspicious WhatsApp messages, SMS alerts, or call transcripts for fake police/CBI intimidation.",
      icon: MessageSquareWarning,
      actionLabel: "Analyze Message",
      targetPage: "check",
      badge: "Pattern Match",
    },
    {
      title: "Community Scam Reporting",
      description:
        "Report scam phone numbers or phishing links to warn others and view recently submitted community reports.",
      icon: Flag,
      actionLabel: "Report a Scam",
      targetPage: "report",
      badge: "SQLite Powered",
    },
    {
      title: "Scam Awareness Guide",
      description:
        "Read simple, practical guides on phishing, digital arrest scams, fake apps, and everyday online safety.",
      icon: BookOpen,
      actionLabel: "Read Guides",
      targetPage: "awareness",
      badge: "Safety Tips",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-slide-up">
      {/* Hero Dashboard Card */}
      <section className="rounded-2xl bg-navy-900 p-7 text-white shadow-md sm:p-9 dark:border dark:border-slate-800 dark:bg-navy-950">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-sm font-medium text-navy-100">
              <ShieldCheck className="h-4 w-4 text-green-400" />
              <span>Beginner-Friendly Online Safety Platform</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Stay One Step Ahead of Online Scams
            </h1>
            <p className="text-base leading-relaxed text-navy-100 sm:text-lg">
              CyberShield helps you check suspicious links, spot Digital Arrest intimidation tactics,
              and report scam numbers to protect your community.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("check")}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-base font-semibold text-navy-900 shadow-sm transition-colors hover:bg-navy-50"
              >
                <span>Check a Scam Now</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("report")}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10"
              >
                <span>Report a Scam</span>
              </button>
            </div>
          </div>

          {/* Live Status Summary */}
          <div className="grid grid-cols-2 gap-3 sm:min-w-[280px]">
            <div className="rounded-xl bg-white/10 p-4">
              <div className="flex items-center gap-2 text-sm text-navy-100">
                <Activity className="h-4 w-4" />
                <span>Detector API</span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-lg font-bold">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    apiOnline === true
                      ? "bg-green-400"
                      : apiOnline === false
                        ? "bg-red-400"
                        : "bg-amber-300"
                  }`}
                />
                <span>
                  {apiOnline === true ? "Online" : apiOnline === false ? "Offline" : "Checking..."}
                </span>
              </p>
            </div>

            <div className="rounded-xl bg-white/10 p-4">
              <div className="flex items-center gap-2 text-sm text-navy-100">
                <Users className="h-4 w-4" />
                <span>Reports Logged</span>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {reportCount !== null ? reportCount : "—"}
              </p>
            </div>

            <div className="col-span-2 rounded-xl bg-white/10 p-4">
              <p className="text-xs font-medium uppercase tracking-wider text-navy-100/80">
                Risk Indicator Key
              </p>
              <div className="mt-2 flex items-center justify-between text-sm font-semibold">
                <span className="flex items-center gap-1.5 text-green-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" /> Safe
                </span>
                <span className="flex items-center gap-1.5 text-orange-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-400" /> Suspicious
                </span>
                <span className="flex items-center gap-1.5 text-red-300">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" /> Dangerous
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dashboard Feature Cards */}
      <section aria-label="Platform Tools">
        <h2 className="mb-4 text-xl font-bold text-navy-900 dark:text-white">
          Protection Tools
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {quickTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-800 dark:bg-navy-900 dark:text-navy-100">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {tool.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-navy-900 dark:text-white">
                    {tool.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {tool.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(tool.targetPage)}
                  className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-navy-700 transition-colors hover:text-navy-900 dark:text-navy-100 dark:hover:text-white"
                >
                  <span>{tool.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
