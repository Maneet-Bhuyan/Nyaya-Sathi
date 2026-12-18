"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileText,
  Phone,
  Scale,
} from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { LEGAL_TOPICS, type TopicId } from "@/lib/legal-kb";
import { cn } from "@/lib/utils";

interface LegalGuidesSectionProps {
  onSelectComplaintTopic: (topicId: TopicId) => void;
}

export function LegalGuidesSection({ onSelectComplaintTopic }: LegalGuidesSectionProps) {
  const { locale, t } = useLocale();
  const [selectedId, setSelectedId] = useState<TopicId>("fir");

  const activeTopic =
    LEGAL_TOPICS.find((topic) => topic.id === selectedId) ?? LEGAL_TOPICS[0];

  return (
    <section
      id="guides-section"
      className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          {t.guides.title}
        </h2>
        <p className="mt-1 text-sm text-stone-600">{t.guides.subtitle}</p>
      </div>

      {/* Category pills */}
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label={t.guides.title}>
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
                "rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-stone-300 bg-stone-50 text-slate-800 hover:bg-stone-100"
              )}
            >
              {topic.title[locale]}
            </button>
          );
        })}
      </div>

      {/* Active guide details */}
      <div className="rounded-xl border border-stone-200 bg-[#FAF8F5] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold text-slate-900">
              {activeTopic.title[locale]}
            </h3>
            <p className="mt-1 text-sm text-stone-700">{activeTopic.summary[locale]}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`tel:${activeTopic.helplineNumber}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/30 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100"
            >
              <Phone className="h-3.5 w-3.5" />
              {activeTopic.helplineNumber}
            </a>
            <button
              type="button"
              onClick={() => onSelectComplaintTopic(activeTopic.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-slate-800"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.guides.draftButton}
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {/* Rights */}
          <div className="rounded-lg border border-stone-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-slate-900">
              <Scale className="h-4 w-4 text-amber-800" />
              <h4 className="text-sm font-semibold">{t.qa.rightsHeading}</h4>
            </div>
            <ul className="space-y-2.5 text-sm leading-relaxed text-stone-700">
              {activeTopic.rights[locale].map((right, index) => (
                <li key={index} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-700" />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Step-by-step checklist */}
          <div className="rounded-lg border border-stone-200 bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-slate-900">
              <CheckCircle2 className="h-4 w-4 text-slate-800" />
              <h4 className="text-sm font-semibold">{t.guides.stepsLabel}</h4>
            </div>
            <ol className="space-y-2.5 text-sm leading-relaxed text-stone-700">
              {activeTopic.steps[locale].map((step, index) => (
                <li key={index} className="flex gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Documents & Portal */}
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-stone-200 bg-white p-4">
            <div>
              <div className="mb-3 flex items-center gap-2 text-slate-900">
                <FileCheck2 className="h-4 w-4 text-emerald-800" />
                <h4 className="text-sm font-semibold">{t.guides.documentsLabel}</h4>
              </div>
              <ul className="space-y-2 text-sm text-stone-700">
                {activeTopic.documents[locale].map((doc, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="text-emerald-700">•</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-stone-200 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                {t.guides.lawLabel}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-stone-700">
                {activeTopic.lawReference[locale]}
              </p>
              <a
                href={activeTopic.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber-900 underline underline-offset-2 hover:text-amber-700"
              >
                {activeTopic.portalName}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
