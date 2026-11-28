import { t, type Lang } from "@/lib/i18n";

export const CONSENT_KEY = "cookie_consent";
export const COOKIE_POLICY_VERSION = "1.0";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  functional: boolean;
  timestamp: string;
  policyVersion: string;
};

export function createConsent(options: Pick<CookieConsent, "analytics" | "marketing" | "functional">): CookieConsent {
  return {
    necessary: true,
    ...options,
    timestamp: new Date().toISOString(),
    policyVersion: COOKIE_POLICY_VERSION,
  };
}

export function loadConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<CookieConsent>;
    if (typeof value.timestamp !== "string" || typeof value.policyVersion !== "string") return null;
    return {
      necessary: true,
      analytics: value.analytics === true,
      marketing: value.marketing === true,
      functional: value.functional === true,
      timestamp: value.timestamp,
      policyVersion: value.policyVersion,
    };
  } catch {
    return null;
  }
}

export function CookieBanner({ consent, lang, onAccept, onReject, onSettings }: {
  consent: CookieConsent | null;
  lang: Lang;
  onAccept: () => void;
  onReject: () => void;
  onSettings: () => void;
}) {
  if (consent) return null;
  return (
    <aside className="fixed inset-x-3 bottom-20 z-20 mx-auto max-w-xl rounded-card border border-line bg-surface p-4 shadow-lg" aria-live="polite">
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