import { Link } from "@tanstack/react-router";
import { t, type Lang } from "@/lib/i18n";
import type { LegalPageId } from "@/pages/types";

export function Footer({ lang, onLegal, onCookieSettings }: {
  lang: Lang;
  onLegal: (page: LegalPageId) => void;
  onCookieSettings: () => void;
}) {
  return (
    <footer className="mt-8 border-t border-line pb-4 pt-4">
      <p className="mb-2 text-xs font-bold uppercase text-muted">{t("footer.legal", lang)}</p>
      <nav aria-label={t("footer.legal", lang)} className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        <Link to="/$lang/impressum" params={{ lang }} className="inline-flex min-h-9 items-center font-bold text-primary underline">{t("legal.impressum.title", lang)}</Link>
        <Link to="/$lang/datenschutz" params={{ lang }} className="inline-flex min-h-9 items-center font-bold text-primary underline">{t("legal.privacy.title", lang)}</Link>
        <button type="button" className="min-h-9 font-bold text-primary underline" onClick={() => onLegal("terms")}>{t("legal.terms.title", lang)}</button>
        <button type="button" className="min-h-9 font-bold text-primary underline" onClick={() => onLegal("cookies")}>{t("legal.cookies.title", lang)}</button>
        <Link to="/$lang/barrierefreiheit" params={{ lang }} className="inline-flex min-h-9 items-center font-bold text-primary underline">{t("legal.a11y.title", lang)}</Link>
        <button type="button" className="min-h-9 font-bold text-primary underline" onClick={onCookieSettings}>{t("cookie.footer.settings", lang)}</button>
      </nav>
      <p className="mt-3 text-xs text-muted">{t("legal.disclaimer", lang)}</p>
    </footer>
  );
}
