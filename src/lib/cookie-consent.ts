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