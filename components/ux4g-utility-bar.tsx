"use client";

import { PhoneCall } from "lucide-react";
import { LanguageSelector } from "@/components/language-selector";
import { useLocale, type TextScale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

const TEXT_SCALES: { id: TextScale; label: string; aria: string }[] = [
  { id: "sm", label: "A-", aria: "Decrease text size" },
  { id: "md", label: "A", aria: "Default text size" },
  { id: "lg", label: "A+", aria: "Increase text size" },
];

export function Ux4gUtilityBar() {
  const { textScale, setTextScale, t } = useLocale();

  return (
    <div className="no-print border-b border-slate-800 bg-[#17203A] text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6">
        {/* Left: Skip link + Language Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#main-workspace"
            className="sr-only rounded bg-white px-2 py-1 font-semibold text-[#17203A] focus:not-sr-only"
          >
            {t.utility.skipToMain}
          </a>
          <LanguageSelector />
        </div>

        {/* Right: GIGW Text-Size Toggle + Direct Emergency Pill */}
        <div className="flex flex-wrap items-center gap-3">
          <div
            className="inline-flex items-center gap-1 border-r border-slate-700 pr-3"
            role="group"
            aria-label={t.utility.textSizeLabel}
          >
            <span className="mr-1 hidden text-[11px] text-slate-300 sm:inline">
              {t.utility.textSizeLabel}:
            </span>
            {TEXT_SCALES.map((scale) => {
              const active = textScale === scale.id;
              return (
                <button
                  key={scale.id}
                  type="button"
                  onClick={() => setTextScale(scale.id)}
                  aria-label={scale.aria}
                  aria-pressed={active}
                  className={cn(
                    "min-w-[26px] rounded px-1.5 py-0.5 text-xs font-semibold transition-colors",
                    active
                      ? "bg-indigo-500 text-white"
                      : "text-slate-200 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {scale.label}
                </button>
              );
            })}
          </div>

          {/* Emergency Pill — Red/Amber reserved strictly for emergency helplines */}
          <div className="inline-flex items-center gap-2 rounded-full border border-red-400/50 bg-red-950/70 px-3 py-1 text-xs font-semibold text-red-50">
            <PhoneCall className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            <a href="tel:112" className="hover:text-amber-200 hover:underline">
              {t.utility.emergency112}
            </a>
            <span className="text-red-300" aria-hidden="true">
              ·
            </span>
            <a href="tel:1930" className="hover:text-amber-200 hover:underline">
              {t.utility.cyber1930}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
