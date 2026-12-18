"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { MESSAGES, type Locale, type Messages } from "@/lib/i18n";

export type TextScale = "sm" | "md" | "lg";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  textScale: TextScale;
  setTextScale: (next: TextScale) => void;
  t: Messages;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const LOCALE_KEY = "nyaya-sathi-locale";
const SCALE_KEY = "nyaya-sathi-text-scale";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [textScale, setTextScaleState] = useState<TextScale>("md");

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(LOCALE_KEY);
      if (savedLocale === "en" || savedLocale === "hi" || savedLocale === "kn") {
        setLocaleState(savedLocale);
        document.documentElement.lang = savedLocale;
      }

      const savedScale = window.localStorage.getItem(SCALE_KEY);
      if (savedScale === "sm" || savedScale === "md" || savedScale === "lg") {
        setTextScaleState(savedScale);
        document.documentElement.dataset.textScale = savedScale;
      }
    } catch {
      // Ignore storage access failures in restricted environments
    }
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
  };

  const setTextScale = (next: TextScale) => {
    setTextScaleState(next);
    try {
      window.localStorage.setItem(SCALE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
    if (typeof document !== "undefined") {
      document.documentElement.dataset.textScale = next;
    }
  };

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      textScale,
      setTextScale,
      t: MESSAGES[locale],
    }),
    [locale, textScale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
