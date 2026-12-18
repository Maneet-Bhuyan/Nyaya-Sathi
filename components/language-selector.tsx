"use client";

import { Globe } from "lucide-react";
import { LOCALES } from "@/lib/i18n";
import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

export function LanguageSelector() {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white p-1"
      role="group"
      aria-label="Language selector"
    >
      <Globe className="ml-1.5 mr-1 h-4 w-4 text-stone-500" aria-hidden="true" />
      {LOCALES.map((item) => {
        const active = item.code === locale;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            className={cn(
              "rounded-md px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700",
              active
                ? "bg-slate-900 text-white"
                : "text-stone-700 hover:bg-stone-100 hover:text-slate-900"
            )}
          >
            {item.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
