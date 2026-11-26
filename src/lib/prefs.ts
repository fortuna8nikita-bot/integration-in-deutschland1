import type { Lang } from "@/data/content";

export const PREFS_KEY = "bb-helfer-v1";

export function isLang(value: unknown): value is Lang {
  return value === "de" || value === "en" || value === "ru" || value === "uk" || value === "ar";
}

export function readLang(): Lang {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    const code = raw ? (JSON.parse(raw) as { lang?: unknown }).lang : undefined;
    if (isLang(code)) return code;
  } catch {
    /* keep German */
  }
  return "de";
}

export function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}
