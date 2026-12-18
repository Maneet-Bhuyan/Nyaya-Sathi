"use client";

import { useState } from "react";
import { AlertTriangle, BookOpen, FileText, MessageSquare, PhoneCall, Scale } from "lucide-react";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { LanguageSelector } from "@/components/language-selector";
import { VoiceChatBox } from "@/components/voice-chat-box";
import { LegalGuidesSection } from "@/components/legal-guides-section";
import { PdfComplaintForm } from "@/components/pdf-complaint-form";
import { EmergencyHelplinePanel } from "@/components/emergency-helpline-panel";
import type { TopicId } from "@/lib/legal-kb";

function NyayaSathiShell() {
  const { t } = useLocale();
  const [complaintTopicId, setComplaintTopicId] = useState<TopicId>("fir");

  const jumpToComplaint = (topicId: TopicId) => {
    setComplaintTopicId(topicId);
    const el = document.getElementById("complaint-section");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-stone-200 bg-[#FAF8F5]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-amber-400">
              <Scale className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight tracking-tight text-slate-900">
                {t.brand.name}
              </p>
              <p className="text-xs text-stone-600">{t.brand.subtitle}</p>
            </div>
          </div>

          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-5 text-sm font-medium text-stone-700 md:flex"
          >
            <a href="#qa-section" className="hover:text-slate-900">
              {t.nav.qa}
            </a>
            <a href="#guides-section" className="hover:text-slate-900">
              {t.nav.guides}
            </a>
            <a href="#complaint-section" className="hover:text-slate-900">
              {t.nav.complaint}
            </a>
            <a href="#helplines-section" className="hover:text-slate-900">
              {t.nav.helplines}
            </a>
          </nav>

          <LanguageSelector />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
        {/* Hero */}
        <section className="no-print rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-amber-700/25 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-900">
              {t.hero.badge}
            </span>
            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {t.hero.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
              {t.hero.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#qa-section"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
              >
                <MessageSquare className="h-4 w-4" />
                {t.hero.ctaQa}
              </a>
              <a
                href="#complaint-section"
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 hover:bg-stone-100"
              >
                <FileText className="h-4 w-4" />
                {t.hero.ctaPdf}
              </a>
              <a
                href="#guides-section"
                className="inline-flex items-center gap-2 rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium text-stone-700 hover:text-slate-900"
              >
                <BookOpen className="h-4 w-4" />
                {t.nav.guides}
              </a>
              <a
                href="#helplines-section"
                className="inline-flex items-center gap-2 rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium text-amber-900 hover:text-amber-700"
              >
                <PhoneCall className="h-4 w-4" />
                112 / 1930 / 181 / 15100
              </a>
            </div>
            <p className="mt-4 text-xs text-stone-500">{t.hero.privacyNote}</p>
          </div>
        </section>

        {/* Disclaimer */}
        <aside className="no-print flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" />
          <p>
            <strong>{t.disclaimer.title}</strong> {t.disclaimer.body}
          </p>
        </aside>

        {/* Core Modules */}
        <div className="no-print">
          <VoiceChatBox onSelectComplaintTopic={jumpToComplaint} />
        </div>

        <div className="no-print">
          <LegalGuidesSection onSelectComplaintTopic={jumpToComplaint} />
        </div>

        <PdfComplaintForm
          selectedTopicId={complaintTopicId}
          onTopicChange={setComplaintTopicId}
        />

        <div className="no-print">
          <EmergencyHelplinePanel />
        </div>
      </main>

      <footer className="no-print mt-12 border-t border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-6 text-xs text-stone-600 sm:px-6">
          <p>{t.footer.note}</p>
          <p>
            {t.brand.name} · {t.footer.license}
          </p>
        </div>
      </footer>
    </div>
  );
}

export function NyayaSathiApp() {
  return (
    <LocaleProvider>
      <NyayaSathiShell />
    </LocaleProvider>
  );
}
