import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import EmergencyBanner from "./components/EmergencyBanner";
import HomeDashboard from "./components/HomeDashboard";
import CheckScam from "./components/CheckScam";
import ReportScam from "./components/ReportScam";
import Awareness from "./components/Awareness";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("cybershield_dark") === "true";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("cybershield_dark", String(darkMode));
  }, [darkMode]);

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        <EmergencyBanner />

        {activePage === "home" && <HomeDashboard onNavigate={handleNavigate} />}
        {activePage === "check" && <CheckScam />}
        {activePage === "report" && <ReportScam />}
        {activePage === "awareness" && <Awareness />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-semibold text-navy-900 dark:text-white">
            CyberShield – Beginner-Friendly Scam Detection Platform
          </p>
          <p className="mt-1">
            Emergency Cybercrime Helpline:{" "}
            <a href="tel:1930" className="font-bold text-red-600 hover:underline dark:text-red-400">
              1930
            </a>{" "}
            | Official Portal:{" "}
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy-700 hover:underline dark:text-navy-100"
            >
              https://cybercrime.gov.in
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
