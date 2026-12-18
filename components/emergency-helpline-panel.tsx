"use client";

import { ExternalLink, PhoneCall } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { INDIAN_HELPLINES } from "@/lib/helplines";
import { cn } from "@/lib/utils";

export function EmergencyHelplinePanel() {
  const { locale, t } = useLocale();

  return (
    <div className="space-y-5">
      <div className="border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold tracking-tight text-[#17203A]">
          {t.helplines.title}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t.helplines.subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {INDIAN_HELPLINES.map((entry) => (
          <div
            key={entry.id}
            className={cn(
              "flex flex-col justify-between rounded-xl border p-4 transition-colors",
              entry.urgent
                ? "border-red-200 bg-red-50/40"
                : "border-slate-200 bg-[#F5F7FB]"
            )}
          >
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide",
                    entry.urgent
                      ? "bg-amber-100 text-amber-950"
                      : "bg-indigo-100 text-[#3730A3]"
                  )}
                >
                  {entry.urgent ? t.helplines.urgentBadge : t.helplines.aidBadge}
                </span>
                <span
                  className={cn(
                    "rounded-md px-2.5 py-1 font-mono text-sm font-bold text-white",
                    entry.urgent ? "bg-red-700" : "bg-[#17203A]"
                  )}
                >
                  {entry.number}
                </span>
              </div>

              <h3 className="text-sm font-bold text-[#17203A]">
                {entry.name[locale]}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                {entry.description[locale]}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/90 pt-3 text-xs">
              <span className="text-slate-600">{entry.hours[locale]}</span>
              <div className="flex items-center gap-2">
                {entry.portalUrl && (
                  <a
                    href={entry.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#3730A3] hover:underline"
                  >
                    {entry.portalLabel ?? t.helplines.portal}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <a
                  href={`tel:${entry.number}`}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-md px-3 py-1.5 font-semibold text-white",
                    entry.urgent
                      ? "bg-red-700 hover:bg-red-800"
                      : "bg-[#3730A3] hover:bg-[#2C2585]"
                  )}
                >
                  <PhoneCall className="h-3 w-3" />
                  {t.helplines.callNow}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
