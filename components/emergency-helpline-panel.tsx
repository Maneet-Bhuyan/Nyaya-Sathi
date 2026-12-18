"use client";

import { ExternalLink, PhoneCall } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { INDIAN_HELPLINES } from "@/lib/helplines";
import { cn } from "@/lib/utils";

export function EmergencyHelplinePanel() {
  const { locale, t } = useLocale();

  return (
    <section
      id="helplines-section"
      className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-slate-900">
          {t.helplines.title}
        </h2>
        <p className="mt-1 text-sm text-stone-600">{t.helplines.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDIAN_HELPLINES.map((entry) => (
          <div
            key={entry.id}
            className={cn(
              "flex flex-col justify-between rounded-xl border p-4 transition-colors",
              entry.urgent
                ? "border-amber-200 bg-amber-50/40"
                : "border-stone-200 bg-[#FAF8F5]"
            )}
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {entry.name[locale]}
                </h3>
                <span className="shrink-0 rounded-md bg-slate-900 px-2.5 py-1 font-mono text-sm font-bold text-white">
                  {entry.number}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-stone-700">
                {entry.description[locale]}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-3 text-xs">
              <span className="text-stone-500">{entry.hours[locale]}</span>
              <div className="flex items-center gap-2">
                {entry.portalUrl && (
                  <a
                    href={entry.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900"
                  >
                    {entry.portalLabel ?? t.helplines.portal}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <a
                  href={`tel:${entry.number}`}
                  className="inline-flex items-center gap-1 rounded-md bg-amber-800 px-2.5 py-1 font-semibold text-white hover:bg-amber-900"
                >
                  <PhoneCall className="h-3 w-3" />
                  {t.helplines.callNow}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
