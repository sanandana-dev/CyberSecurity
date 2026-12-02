import React from "react";
import { PhoneCall, ExternalLink, AlertCircle } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <section
      aria-label="Emergency Cybercrime Helpline"
      className="rounded-2xl border border-red-200 bg-red-50 p-5 shadow-sm dark:border-red-900/60 dark:bg-red-950/30"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
            <AlertCircle className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-red-900 dark:text-red-200">
              Victim of an Online Scam or Financial Fraud?
            </h2>
            <p className="mt-0.5 text-base text-red-800 dark:text-red-300">
              Act immediately—reporting within the first hour improves the chance of freezing stolen funds.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-base font-bold text-white shadow-sm transition-colors hover:bg-red-700"
          >
            <PhoneCall className="h-5 w-5" />
            <span>Cybercrime Helpline: 1930</span>
          </a>

          <a
            href="https://cybercrime.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-navy-700 bg-white px-5 py-3 text-base font-semibold text-navy-900 transition-colors hover:bg-navy-50 dark:border-slate-600 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
          >
            <span>cybercrime.gov.in</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
