import React, { useState } from "react";
import { Shield, Sun, Moon, Menu, X, PhoneCall } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "check", label: "Check Scam" },
  { id: "report", label: "Report Scam" },
  { id: "awareness", label: "Awareness" },
];

export default function Navbar({ activePage, onNavigate, darkMode, onToggleDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-navy-800/20 bg-navy-900 text-white shadow-sm dark:border-slate-800 dark:bg-navy-950">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <span className="block text-xl font-bold tracking-tight">CyberShield</span>
            <span className="block text-xs text-navy-100/80">Scam Detection &amp; Safety</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 md:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-lg px-4 py-2 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-white text-navy-900 shadow-sm"
                    : "text-navy-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <a
            href="tel:1930"
            className="hidden items-center gap-1.5 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 sm:inline-flex"
            title="Call National Cybercrime Helpline 1930"
          >
            <PhoneCall className="h-4 w-4" />
            <span>1930</span>
          </a>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className="rounded-lg border border-white/20 p-2 text-white transition-colors hover:bg-white/10"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="rounded-lg border border-white/20 p-2 text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-white/10 bg-navy-900 px-4 py-3 md:hidden dark:bg-navy-950"
          aria-label="Mobile Navigation"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full rounded-lg px-4 py-2.5 text-left text-base font-medium transition-colors ${
                    isActive
                      ? "bg-white text-navy-900"
                      : "text-navy-100 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
