import { LegalPageLayout } from "@/pages/LegalPageLayout";
import type { Lang } from "@/lib/i18n";

export function AGB({ lang }: { lang: Lang }) {
  return (
    <LegalPageLayout
      title="legal.terms.title"
      lang={lang}
      sections={[
        { heading: "legal.service.heading", body: "legal.terms.service" },
        { heading: "legal.liability.heading", body: "legal.terms.liability" },
        { heading: "legal.ip.heading", body: "legal.terms.ip" },
        { heading: "legal.misuse.heading", body: "legal.terms.misuse" },
        { heading: "legal.termination.heading", body: "legal.terms.termination" },
        { heading: "legal.law.heading", body: "legal.terms.law" },
      ]}
    />
  );
}