import { useEffect } from "react";
import { restoreSavedLanguage, useLangStore } from "@/lib/i18n";

/**
 * Keeps <html lang> and <html dir> in sync with the selected language.
 * Restore after hydration so server and browser render the same initial markup.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useLangStore((s) => s.lang);
  useEffect(() => {
    useLangStore.getState().setLang(restoreSavedLanguage());
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return <>{children}</>;
}