export const LEGAL_PAGES = ["impressum", "datenschutz", "agb", "cookies", "barrierefreiheit"] as const;

export type LegalPageId = (typeof LEGAL_PAGES)[number];

export const LEGAL_TITLES: Record<LegalPageId, string> = {
  impressum: "legal.impressum.title",
  datenschutz: "legal.privacy.title",
  agb: "legal.terms.title",
  cookies: "legal.cookies.title",
  barrierefreiheit: "legal.a11y.title",
};

export function isLegalPage(value: string): value is LegalPageId {
  return (LEGAL_PAGES as readonly string[]).includes(value);
}
