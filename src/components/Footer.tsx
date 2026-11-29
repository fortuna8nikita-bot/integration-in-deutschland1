import { Link } from "@tanstack/react-router";
import { t, type Lang } from "@/lib/i18n";
import { LEGAL_PAGES, LEGAL_TITLES } from "@/pages/types";

export function Footer({ lang, onCookieSettings }: { lang: Lang; onCookieSettings: () => void }) {
  return (
    <footer className="mt-8 border-t border-line pb-4 pt-4">
      <p className="mb-2 text-xs font-bold uppercase text-muted">{t("footer.legal", lang)}</p>
      <nav aria-label={t("footer.legal", lang)} className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {LEGAL_PAGES.map((page) => (
          <Link key={page} to="/$lang/$legal" params={{ lang, legal: page }} className="inline-flex min-h-9 items-center font-bold text-primary underline">
            {t(LEGAL_TITLES[page], lang)}
          </Link>
        ))}
        <button className="min-h-9 font-bold text-primary underline" onClick={onCookieSettings}>{t("cookie.footer.settings", lang)}</button>
      </nav>
      <p className="mt-3 text-xs text-muted">{t("legal.disclaimer", lang)}</p>
    </footer>
  );
}
