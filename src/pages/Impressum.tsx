import { LegalPageLayout } from "@/pages/LegalPageLayout";
import { t, type Lang } from "@/lib/i18n";
import { OPERATOR, operatorComplete } from "@/data/operator";

export function Impressum({ lang }: { lang: Lang }) {
  const complete = operatorComplete();
  return (
    <LegalPageLayout
      title="legal.impressum.title"
      lang={lang}
      sections={[
        ...(complete ? [] : [{ heading: "legal.operator.heading", body: "legal.operator" }]),
        { heading: "legal.contact", body: "legal.product" },
      ]}
    >
      {complete && (
        <section>
          <h2 className="mb-1 font-bold">{t("legal.operator.heading", lang)}</h2>
          <address className="text-sm not-italic leading-relaxed" lang="de">
            {OPERATOR.name}<br />
            {OPERATOR.street}<br />
            {OPERATOR.postalCode} {OPERATOR.locality}<br />
            {t("legal.email", lang)}: <a className="font-bold text-primary underline" href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
          </address>
        </section>
      )}
    </LegalPageLayout>
  );
}
