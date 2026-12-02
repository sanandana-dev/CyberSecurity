import React from "react";
import {
  Link2,
  ShieldAlert,
  Smartphone,
  Lock,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

const EDUCATIONAL_CARDS = [
  {
    title: "What is Phishing?",
    icon: Link2,
    summary:
      "Phishing is a scam where attackers send fake links via SMS, WhatsApp, or email pretending to be your bank, courier, or government office to steal passwords, OTPs, or card details.",
    tips: [
      "Check the exact domain spelling before clicking (e.g., sbi-kyc-update.xyz is fake).",
      "Be cautious of shortened links (bit.ly, tinyurl) sent by unknown numbers.",
      "Banks never ask for your PIN, CVV, or OTP through a web link.",
    ],
  },
  {
    title: "What is a Digital Arrest Scam?",
    icon: ShieldAlert,
    summary:
      "Scammers impersonate CBI, Police, Customs, or RBI officers on a video call, claim your Aadhaar or parcel is linked to a crime, and force you to stay on camera while demanding money.",
    tips: [
      "There is NO such thing as a 'digital arrest' under Indian law.",
      "Real police never interrogate or issue warrants over WhatsApp or Skype video calls.",
      "Scammers demand secrecy ('do not tell anyone')—hang up and talk to family immediately.",
    ],
  },
  {
    title: "How to Identify Fake Apps?",
    icon: Smartphone,
    summary:
      "Fraudsters distribute malicious APK files on WhatsApp or clone popular banking, loan, and investment apps to spy on your screen and read OTPs.",
    tips: [
      "Only install apps from the official Google Play Store or Apple App Store.",
      "Never install '.apk' files sent directly in WhatsApp or Telegram chats.",
      "Check developer name, download count, and permissions (avoid apps asking for SMS/Accessibility access unnecessarily).",
    ],
  },
  {
    title: "How to Stay Safe Online?",
    icon: Lock,
    summary:
      "Simple daily habits protect you from 90% of online scams. Slow down whenever a message creates panic, fear, or a 'limited-time reward'.",
    tips: [
      "Enable two-factor authentication (2FA) on email, banking, and messaging accounts.",
      "Never share screen-sharing codes (AnyDesk, TeamViewer) with strangers.",
      "Verify urgent requests by calling the organization's official helpline number.",
    ],
  },
];

export default function Awareness() {
  return (
    <div className="space-y-8 animate-fade-slide-up">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white dark:bg-navy-700">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">
              Scam Awareness &amp; Safety Guide
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300">
              Learn how common online scams work and how to protect yourself and your family.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {EDUCATIONAL_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <article
              key={card.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-800 dark:bg-navy-900 dark:text-navy-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                    {card.title}
                  </h2>
                </div>

                <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">
                  {card.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                  {card.tips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-base text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600 dark:text-green-400" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
