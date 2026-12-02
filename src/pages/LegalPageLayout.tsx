import { ArrowLeft } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { t, type Lang } from "@/lib/i18n";

export type LegalSection = { heading?: string; body: string; raw?: boolean };

export function LegalPageLayout({ title, sections, lang, onClose }: {
  title: string;
  sections: LegalSection[];
  lang: Lang;
  onClose?: () => void;
}) {
  const heading = t(title, lang);
  return (
    <div
      className={onClose ? "fixed inset-0 z-50 overflow-y-auto bg-bg pt-safe" : "min-h-screen bg-bg pt-safe"}
      role={onClose ? "dialog" : undefined}
      aria-modal={onClose ? true : undefined}
      aria-label={heading}
    >
      <div className="mx-auto min-h-full max-w-xl px-4 pb-10 pt-4">
        {onClose ? (
          <button type="button" className="mb-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={onClose}>
            <ArrowLeft className="size-5" aria-hidden />
            {t("ui.back", lang)}
          </button>
        ) : (
          <Link to="/" className="mb-4 inline-flex min-h-11 items-center gap-2 font-bold text-primary">
            <ArrowLeft className="size-5" aria-hidden />
            {t("ui.back", lang)}
          </Link>
        )}
        <h1 className="mb-5 text-2xl font-bold">{heading}</h1>
        <p className="mb-5 rounded-card border border-warn/40 bg-soft p-3 text-sm font-bold" role="note">{t("legal.draft", lang)}</p>
        <div className="grid gap-5">
          {sections.map((section) => (
            <section key={`${section.heading ?? "intro"}-${section.body.slice(0, 48)}`}>
              {section.heading && <h2 className="mb-1 font-bold">{section.raw ? section.heading : t(section.heading, lang)}</h2>}
              <p className="whitespace-pre-line break-words text-sm leading-relaxed">{section.raw ? section.body : t(section.body, lang)}</p>
            </section>
          ))}
          <p className="border-t border-line pt-4 text-sm font-bold text-muted">{t("legal.disclaimer", lang)}</p>
        </div>
      </div>
    </div>
  );
}
