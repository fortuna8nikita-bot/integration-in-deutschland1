import { LegalPageLayout } from "@/pages/LegalPageLayout";
import { OPERATOR, operatorImpressumBlock } from "@/data/operator";
import type { Lang } from "@/lib/i18n";

export function Barrierefreiheit({ lang, onClose }: { lang: Lang; onClose?: () => void }) {
  return (
    <LegalPageLayout
      title="legal.a11y.title"
      lang={lang}
      onClose={onClose}
      sections={[
        {
          heading: "Anbieter",
          raw: true,
          body: `Brandenburg Helfer (Pilot, nicht produktiv).\n${operatorImpressumBlock()}`,
        },
        { heading: "legal.a11y.scope.heading", body: "legal.a11y.scope" },
        { heading: "legal.a11y.status.heading", body: "legal.a11y.status" },
        { heading: "legal.a11y.gaps.heading", body: "legal.a11y.gaps" },
        { heading: "legal.a11y.date.heading", body: "legal.a11y.date" },
        {
          heading: "Kontakt für Meldungen zu Barrieren",
          raw: true,
          body: `Meldungen zu digitalen Barrieren: ${OPERATOR.email}\nAntwortziel: 3 Wochen.`,
        },
        { heading: "legal.a11y.enforcement.heading", body: "legal.a11y.enforcement" },
      ]}
    />
  );
}
