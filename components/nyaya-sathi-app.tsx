"use client";

import { useRef, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  FileText,
  Info,
  MessageSquare,
  PhoneCall,
  Scale,
} from "lucide-react";
import { LocaleProvider, useLocale } from "@/components/locale-provider";
import { Ux4gUtilityBar } from "@/components/ux4g-utility-bar";
import { VoiceChatBox } from "@/components/voice-chat-box";
import { LegalGuidesSection } from "@/components/legal-guides-section";
import { PdfComplaintForm } from "@/components/pdf-complaint-form";
import { EmergencyHelplinePanel } from "@/components/emergency-helpline-panel";
import type { TopicId } from "@/lib/legal-kb";
import { cn } from "@/lib/utils";

type WorkspaceTab = "qa" | "guides" | "complaint" | "helplines";

function NyayaSathiShell() {
  const { t } = useLocale();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("qa");
  const [complaintTopicId, setComplaintTopicId] = useState<TopicId>("fir");
  const qaInputRef = useRef<HTMLInputElement>(null);

  const openTabAndScroll = (tab: WorkspaceTab, focusQaInput = false) => {
    setActiveTab(tab);
    const workspace = document.getElementById("main-workspace");
    workspace?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (focusQaInput) {
      window.setTimeout(() => qaInputRef.current?.focus(), 250);
    }
  };

  const jumpToComplaint = (topicId: TopicId) => {
    setComplaintTopicId(topicId);
    openTabAndScroll("complaint");
  };

  const tabs: { id: WorkspaceTab; label: string; icon: typeof MessageSquare }[] = [
    { id: "qa", label: t.nav.qa, icon: MessageSquare },
    { id: "guides", label: t.nav.guides, icon: BookOpen },
    { id: "complaint", label: t.nav.complaint, icon: FileText },
    { id: "helplines", label: t.nav.helplines, icon: PhoneCall },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F7FB] text-slate-900">
      {/* UX4G Top Accessibility & Emergency Utility Bar */}
      <Ux4gUtilityBar />

      {/* Main Header */}
      <header className="no-print border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#3730A3] text-white shadow-sm">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#17203A]">
              {t.brand.name}
            </span>
          </div>

          <span className="hidden rounded-full border border-indigo-200 bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#3730A3] sm:inline-flex">
            {t.brand.tag}
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Focused Hero — Single Dominant Primary CTA + 2 Subordinate Links */}
        <section className="no-print rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#3730A3]">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#17203A] sm:text-4xl">
              {t.hero.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.hero.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                type="button"
                onClick={() => openTabAndScroll("qa", true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3730A3] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2C2585]"
              >
                <MessageSquare className="h-4 w-4" />
                {t.hero.primaryCta}
              </button>

              <button
                type="button"
                onClick={() => openTabAndScroll("complaint")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3730A3] underline-offset-4 hover:underline"
              >
                <FileText className="h-4 w-4" />
                {t.hero.secondaryPdf}
              </button>

              <button
                type="button"
                onClick={() => openTabAndScroll("helplines")}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-800 underline-offset-4 hover:underline"
              >
                <PhoneCall className="h-4 w-4" />
                {t.hero.secondaryHelplines}
              </button>
            </div>
          </div>
        </section>

        {/* Tabbed UX4G Workspace */}
        <section
          id="main-workspace"
          className="rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          {/* Tab Strip */}
          <div
            role="tablist"
            aria-label="Nyaya-Sathi tools"
            className="no-print flex overflow-x-auto border-b border-slate-200 bg-slate-50/80 px-2 pt-2 sm:px-4"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                    isActive
                      ? "border-[#3730A3] bg-white text-[#3730A3]"
                      : "border-transparent text-slate-600 hover:bg-white/60 hover:text-[#17203A]"
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4",
                      tab.id === "helplines" && !isActive && "text-red-700"
                    )}
                  />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="p-5 sm:p-6"
          >
            {activeTab === "qa" && (
              <VoiceChatBox
                onSelectComplaintTopic={jumpToComplaint}
                inputRef={qaInputRef}
              />
            )}
            {activeTab === "guides" && (
              <LegalGuidesSection onSelectComplaintTopic={jumpToComplaint} />
            )}
            {activeTab === "complaint" && (
              <PdfComplaintForm
                selectedTopicId={complaintTopicId}
                onTopicChange={setComplaintTopicId}
              />
            )}
            {activeTab === "helplines" && <EmergencyHelplinePanel />}
          </div>
        </section>
      </main>

      {/* Discreet Structured Footer + Disclaimer + UX4G MIT Attribution */}
      <footer className="no-print mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-6 sm:px-6">
          <div className="flex items-start gap-2.5 rounded-lg border border-slate-200 bg-[#F5F7FB] px-4 py-3 text-xs leading-relaxed text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#3730A3]" aria-hidden="true" />
            <p>
              <strong className="text-[#17203A]">{t.footer.disclaimerTitle}</strong>{" "}
              {t.footer.disclaimerBody}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
            <p className="max-w-2xl leading-relaxed">{t.footer.ux4gNote}</p>
            <div className="flex flex-wrap items-center gap-4 font-medium text-slate-700">
              <span>
                {t.footer.builtBy} <strong className="text-[#17203A]">Maneet Bhuyan</strong>
              </span>
              <a
                href="https://github.com/Maneet-Bhuyan/Nyaya-Sathi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#3730A3] hover:underline"
              >
                {t.footer.sourceCode}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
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
