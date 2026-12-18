import en from "@/locales/en.json";
import hi from "@/locales/hi.json";
import kn from "@/locales/kn.json";

export type Locale = "en" | "hi" | "kn";
export type Messages = typeof en;

export const LOCALES: { code: Locale; label: string; nativeLabel: string; speechLang: string }[] = [
  { code: "en", label: "English", nativeLabel: "English", speechLang: "en-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", speechLang: "hi-IN" },
  { code: "kn", label: "Kannada", nativeLabel: "ಕನ್ನಡ", speechLang: "kn-IN" },
];

export const MESSAGES: Record<Locale, Messages> = {
  en,
  hi,
  kn,
};

export function getSpeechLang(locale: Locale): string {
  return LOCALES.find((item) => item.code === locale)?.speechLang ?? "en-IN";
}
