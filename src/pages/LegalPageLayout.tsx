import { ArrowLeft } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

export type LegalSection = { heading?: string; body: string };

export function LegalPageLayout({ title, sections, lang, onClose }: {
  title: string;
  sections: LegalSection[];
  lang: Lang;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-bg pt-safe" role="dialog" aria-modal="true" aria-label={t(title, lang)}>
      <div className="mx-auto min-h-full max-w-xl px-4 pb-10 pt-4">
        <button className="mb-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={onClose}>
          <ArrowLeft className="size-5" aria-hidden />
          {t("ui.back", lang)}
        </button>
        <h1 className="mb-5 text-2xl font-bold">{t(title, lang)}</h1>
        <div className="grid gap-5">
          {sections.map((section) => (
            <section key={`${section.heading ?? "intro"}-${section.body}`}>
              {section.heading && <h2 className="mb-1 font-bold">{t(section.heading, lang)}</h2>}
              <p className="whitespace-pre-line text-sm leading-relaxed">{t(section.body, lang)}</p>
            </section>
          ))}
          <p className="border-t border-line pt-4 text-sm font-bold text-muted">{t("legal.disclaimer", lang)}</p>
        </div>
      </div>
    </div>
  );
}