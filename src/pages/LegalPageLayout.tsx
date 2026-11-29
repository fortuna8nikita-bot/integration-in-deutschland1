import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

export type LegalSection = { heading?: string; body: string; list?: string[] };

export function LegalPageLayout({ title, sections, lang, children, after }: {
  title: string;
  sections: LegalSection[];
  lang: Lang;
  children?: ReactNode;
  after?: ReactNode;
}) {
  return (
    <main id="main" className="mx-auto min-h-screen max-w-xl px-4 pb-10 pt-4">
      <Link to="/$lang" params={{ lang }} className="mb-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary">
        <ArrowLeft className="size-5 rtl:rotate-180" aria-hidden />
        {t("ui.back", lang)}
      </Link>
      <h1 className="mb-5 text-2xl font-bold">{t(title, lang)}</h1>
      <div className="grid gap-5">
        {children}
        {sections.map((section) => (
          <section key={`${section.heading ?? "intro"}-${section.body}`}>
            {section.heading && <h2 className="mb-1 font-bold">{t(section.heading, lang)}</h2>}
            {section.body && <p className="whitespace-pre-line text-sm leading-relaxed">{t(section.body, lang)}</p>}
            {section.list && (
              <ul className="mt-2 list-disc space-y-2 ps-5 text-sm leading-relaxed">
                {section.list.map((item) => <li key={item}>{t(item, lang)}</li>)}
              </ul>
            )}
          </section>
        ))}
        {after}
        <p className="border-t border-line pt-4 text-sm font-bold text-muted">{t("legal.disclaimer", lang)}</p>
      </div>
    </main>
  );
}
