import { useEffect, useState } from "react";
import { t, type Lang } from "@/lib/i18n";
import { createConsent, type CookieConsent } from "@/lib/cookie-consent";

type OptionalCategory = "analytics" | "marketing" | "functional";

const categories: { id: OptionalCategory; title: string; description: string }[] = [
  { id: "analytics", title: "cookie.settings.analytics", description: "cookie.settings.analytics.desc" },
  { id: "marketing", title: "cookie.settings.marketing", description: "cookie.settings.marketing.desc" },
  { id: "functional", title: "cookie.settings.functional", description: "cookie.settings.functional.desc" },
];

export function CookieSettings({ open, consent, lang, onSave, onClose }: {
  open: boolean;
  consent: CookieConsent | null;
  lang: Lang;
  onSave: (consent: CookieConsent) => void;
  onClose: () => void;
}) {
  const [values, setValues] = useState<Record<OptionalCategory, boolean>>({ analytics: false, marketing: false, functional: false });

  useEffect(() => {
    if (open) {
      setValues({
        analytics: consent?.analytics ?? false,
        marketing: consent?.marketing ?? false,
        functional: consent?.functional ?? false,
      });
    }
  }, [open, consent]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-card border border-line bg-surface p-5 shadow-xl" role="dialog" aria-modal="true" aria-labelledby="cookie-settings-title">
        <h2 id="cookie-settings-title" className="mb-2 text-xl font-bold">{t("cookie.settings.title", lang)}</h2>
        <div className="mb-4 rounded-lg border border-line p-3">
          <label className="flex items-start gap-3">
            <input className="mt-1 size-4 accent-primary" type="checkbox" checked disabled readOnly />
            <span><span className="block font-bold">{t("cookie.settings.necessary", lang)}</span><span className="text-sm text-muted">{t("cookie.settings.necessary.desc", lang)}</span></span>
          </label>
        </div>
        <div className="grid gap-3">
          {categories.map((category) => (
            <div key={category.id} className="rounded-lg border border-line p-3">
              <label className="flex items-start gap-3">
                <input
                  className="mt-1 size-4 accent-primary"
                  type="checkbox"
                  checked={values[category.id]}
                  onChange={(event) => setValues((current) => ({ ...current, [category.id]: event.target.checked }))}
                />
                <span><span className="block font-bold">{t(category.title, lang)}</span><span className="text-sm text-muted">{t(category.description, lang)}</span></span>
              </label>
            </div>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap justify-end gap-2">
          <button type="button" className="min-h-11 rounded-lg border border-line px-4 font-bold" onClick={onClose}>{t("cookie.settings.cancel", lang)}</button>
          <button type="button" className="min-h-11 rounded-lg bg-primary px-4 font-bold text-primary-fg" onClick={() => onSave(createConsent(values))}>{t("cookie.settings.save", lang)}</button>
        </div>
      </section>
    </div>
  );
}