"use client";

import React from "react";
import { Globe } from "lucide-react";
import { LOCALES } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function LanguageSelector() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="inline-flex items-center gap-1"
      role="group"
      aria-label="Language switcher"
    >
      <Globe className="mr-1 h-3.5 w-3.5 text-indigo-200" aria-hidden="true" />
      {LOCALES.map((item, idx) => {
        const active = item.code === locale;
        return (
          <React.Fragment key={item.code}>
            {idx > 0 && (
              <span className="text-slate-500" aria-hidden="true">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => setLocale(item.code)}
              aria-pressed={active}
              className={cn(
                "rounded px-2 py-0.5 text-xs font-semibold transition-colors",
                active
                  ? "bg-white text-[#17203A]"
                  : "text-slate-200 hover:bg-white/10 hover:text-white"
              )}
            >
              {item.nativeLabel}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}
