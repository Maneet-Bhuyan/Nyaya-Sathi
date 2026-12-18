"use client";

import { useEffect, useState } from "react";
import {
  BookOpenCheck,
  CheckSquare,
  ExternalLink,
  FileCheck2,
  FileText,
  PhoneCall,
  RotateCcw,
  Scale,
  Square,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { LEGAL_TOPICS, type TopicId } from "@/lib/legal-kb";
import { cn } from "@/lib/utils";

interface LegalGuidesSectionProps {
  onSelectComplaintTopic: (topicId: TopicId) => void;
}

const CHECKLIST_KEY = "nyaya-sathi-guide-checks";

export function LegalGuidesSection({ onSelectComplaintTopic }: LegalGuidesSectionProps) {
  const { locale, t } = useLocale();
  const [selectedId, setSelectedId] = useState<TopicId>("fir");
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_KEY);
      if (saved) {
        setCheckedMap(JSON.parse(saved) as Record<string, boolean>);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleItem = (key: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const activeTopic =
    LEGAL_TOPICS.find((topic) => topic.id === selectedId) ?? LEGAL_TOPICS[0];

  const totalCheckable =
    activeTopic.steps[locale].length + activeTopic.documents[locale].length;
  const completedCount =
    activeTopic.steps[locale].filter((_, i) => checkedMap[`${activeTopic.id}-step-${i}`]).length +
    activeTopic.documents[locale].filter((_, i) => checkedMap[`${activeTopic.id}-doc-${i}`]).length;

  const resetCurrentChecklist = () => {
    setCheckedMap((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((k) => {
        if (k.startsWith(`${activeTopic.id}-`)) delete next[k];
      });
      try {
        window.localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold tracking-tight text-[#17203A]">
          {t.guides.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t.guides.subtitle}</p>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.guides.title}>
        {LEGAL_TOPICS.map((topic) => {
          const active = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(topic.id)}
              className={cn(
                "rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors",
                active
                  ? "border-[#3730A3] bg-[#3730A3] text-white"
                  : "border-slate-300 bg-white text-slate-800 hover:border-[#3730A3] hover:bg-indigo-50"
              )}
            >
              {topic.title[locale]}
            </button>
          );
        })}
      </div>

      {/* Guide workspace card */}
      <div className="rounded-xl border border-slate-200 bg-[#F5F7FB] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="max-w-2xl">
            <h3 className="text-lg font-bold text-[#17203A]">
              {activeTopic.title[locale]}
            </h3>
            <p className="mt-1 text-sm text-slate-700">{activeTopic.summary[locale]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#3730A3]">
              {completedCount} / {totalCheckable} {t.guides.progressLabel}
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetCurrentChecklist}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {t.guides.resetChecklist}
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectComplaintTopic(activeTopic.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2C2585]"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.guides.draftButton}
            </button>
          </div>
        </div>

        {/* Plain-Language Law Box */}
        <div className="mt-4 rounded-lg border border-indigo-200 bg-white p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#3730A3]">
                <BookOpenCheck className="h-4 w-4" />
                {t.guides.lawLabel}
              </div>
              <p className="mt-1 text-sm font-semibold text-[#17203A]">
                {activeTopic.lawReference[locale]}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
                {activeTopic.lawPlainExplanation[locale]}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {activeTopic.contextualHelplines.map((chip) => (
                <a
                  key={chip.number}
                  href={`tel:${chip.number}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-semibold",
                    chip.urgent
                      ? "border-red-300 bg-red-50 text-red-900 hover:bg-red-100"
                      : "border-indigo-200 bg-indigo-50 text-[#3730A3] hover:bg-indigo-100"
                  )}
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  {chip.label[locale]}
                </a>
              ))}
              <a
                href={activeTopic.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
              >
                {activeTopic.portalName}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* 3 Columns: Rights, Interactive Steps Checklist, Interactive Docs Checklist */}
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Rights */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[#17203A]">
              <Scale className="h-4 w-4 text-[#3730A3]" />
              <h4 className="text-sm font-bold">{t.qa.rightsHeading}</h4>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {activeTopic.rights[locale].map((right, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3730A3]" />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Action Checklist */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[#17203A]">
              <CheckSquare className="h-4 w-4 text-[#3730A3]" />
              <h4 className="text-sm font-bold">{t.guides.stepsLabel}</h4>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {activeTopic.steps[locale].map((step, index) => {
                const key = `${activeTopic.id}-step-${index}`;
                const checked = Boolean(checkedMap[key]);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => toggleItem(key)}
                      aria-pressed={checked}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-md p-1.5 text-left transition-colors hover:bg-slate-50",
                        checked && "text-slate-500 line-through"
                      )}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span>
                        <strong className="mr-1 font-semibold text-[#17203A] no-underline">
                          {index + 1}.
                        </strong>
                        {step}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Interactive Documents Checklist */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-[#17203A]">
              <FileCheck2 className="h-4 w-4 text-emerald-700" />
              <h4 className="text-sm font-bold">{t.guides.documentsLabel}</h4>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700">
              {activeTopic.documents[locale].map((doc, index) => {
                const key = `${activeTopic.id}-doc-${index}`;
                const checked = Boolean(checkedMap[key]);
                return (
                  <li key={key}>
                    <button
                      type="button"
                      onClick={() => toggleItem(key)}
                      aria-pressed={checked}
                      className={cn(
                        "flex w-full items-start gap-2.5 rounded-md p-1.5 text-left transition-colors hover:bg-slate-50",
                        checked && "text-slate-500 line-through"
                      )}
                    >
                      {checked ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span>{doc}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
