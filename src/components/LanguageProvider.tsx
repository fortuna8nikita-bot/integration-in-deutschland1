import { useLayoutEffect } from "react";
import { restoreSavedLanguage, useLangStore } from "@/lib/i18n";

/**
 * Restores the saved language before paint. html lang/dir are also set by the
 * blocking head script so a stored `ar` is RTL on the first frame.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    useLangStore.getState().setLang(restoreSavedLanguage());
  }, []);
  return <>{children}</>;
}
