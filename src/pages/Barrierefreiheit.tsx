import { LegalPageLayout } from "@/pages/LegalPageLayout";
import { t, type Lang } from "@/lib/i18n";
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
      ]}
      after={<>
      <section>
        <h2 className="mb-1 font-bold">{t("legal.a11y.feedback.heading", lang)}</h2>
        <p className="text-sm leading-relaxed">{t("legal.a11y.feedback", lang)}</p>
        <a className="inline-flex min-h-11 items-center font-bold text-primary underline" href={ISSUES_URL} target="_blank" rel="noreferrer">GitHub Issues</a>
      </section>
      <section>
        <h2 className="mb-1 font-bold">{t("legal.a11y.enforcement.heading", lang)}</h2>
        <p className="text-sm leading-relaxed">{t("legal.a11y.enforcement", lang)}</p>
      </section>
      </>}
    />
  );
}
