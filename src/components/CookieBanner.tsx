import { useEffect, useRef } from "react";
import { t, type Lang } from "@/lib/i18n";
import type { CookieConsent } from "@/lib/cookie-consent";

export function CookieBanner({ consent, lang, onAccept, onReject, onSettings }: {
  consent: CookieConsent | null;
  lang: Lang;
  onAccept: () => void;
  onReject: () => void;
  onSettings: () => void;
}) {
  const ref = useRef<HTMLElement>(null);

  // Keep keyboard focus clear of the fixed banner: reserve its height in scroll-padding.
  useEffect(() => {
    const banner = ref.current;
    if (!banner) return;
    const root = document.documentElement;
    const update = () => {
      const covered = window.innerHeight - banner.getBoundingClientRect().top;
      root.style.setProperty("--fixed-bottom", `${Math.ceil(covered) + 16}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(banner);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty("--fixed-bottom");
    };
  }, [consent]);

  if (consent) return null;
  return (
    <aside ref={ref} className="fixed inset-x-3 bottom-20 z-20 mx-auto max-w-xl rounded-card border border-line bg-surface p-4 shadow-lg" aria-live="polite">
      <h2 className="mb-1 font-bold">{t("cookie.banner.title", lang)}</h2>
      <p className="mb-3 text-sm text-muted">{t("cookie.banner.desc", lang)}</p>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        <button className="min-h-11 rounded-lg bg-primary px-3 font-bold text-primary-fg" onClick={onAccept}>{t("cookie.accept", lang)}</button>
        <button className="min-h-11 rounded-lg border border-line px-3 font-bold" onClick={onReject}>{t("cookie.reject", lang)}</button>
        <button className="col-span-2 min-h-11 px-3 font-bold text-primary sm:col-span-1" onClick={onSettings}>{t("cookie.settings.button", lang)}</button>
      </div>
    </aside>
  );
}