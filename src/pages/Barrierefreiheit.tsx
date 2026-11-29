import { LegalPageLayout } from "@/pages/LegalPageLayout";
import type { Lang } from "@/lib/i18n";
import { ISSUES_URL } from "@/data/operator";

export function Barrierefreiheit({ lang }: { lang: Lang }) {
  return (
    <LegalPageLayout
      title="legal.a11y.title"
      lang={lang}
      sections={[
        { body: "legal.a11y.intro" },
        { heading: "legal.a11y.status.heading", body: "legal.a11y.status" },
        {
          heading: "legal.a11y.gaps.heading",
          body: "",
          list: [
            "legal.a11y.gap.external",
            "legal.a11y.gap.ocr",
            "legal.a11y.gap.translit",
            "legal.a11y.gap.speech",
            "legal.a11y.gap.language",
            "legal.a11y.gap.testing",
          ],
        },
        { heading: "legal.a11y.method.heading", body: "legal.a11y.method" },
        { heading: "legal.a11y.feedback.heading", body: "legal.a11y.feedback" },
        { heading: "legal.a11y.enforcement.heading", body: "legal.a11y.enforcement" },
      ]}
    >
      <a className="sr-only" href={ISSUES_URL}>GitHub Issues</a>
    </LegalPageLayout>
  );
}
