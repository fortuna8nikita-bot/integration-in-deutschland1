import { t, type Lang } from "@/lib/i18n";
import type { CityOffice, OfficeContact } from "@/data/city-offices";
import { EMERGENCY_NUMBERS } from "@/data/city-offices";
import { openUrl } from "@/lib/webview";

function ContactBlock({ title, contact, lang }: { title: string; contact: OfficeContact; lang: Lang }) {
  return (
    <div className="rounded-card border border-line bg-surface px-4 py-3">
      <h3 className="font-bold">{title}</h3>
      <p className="mt-1 font-bold">{contact.name}</p>
      <p className="text-sm">{t("office.street", lang)}: {contact.street}</p>
      <p className="text-sm">{contact.zip} {contact.place}</p>
      <p className="mt-2 text-sm">{t("office.hours", lang)}: {contact.hours[lang]}</p>
      <a className="mt-2 inline-flex min-h-11 items-center font-bold text-primary underline" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
        {t("office.phone", lang)}: {contact.phone}
      </a>
      <button
        type="button"
        className="mt-1 block min-h-11 font-bold text-primary underline"
        onClick={() => openUrl(contact.url, { title: contact.name })}
      >
        {t("office.link", lang)}
      </button>
    </div>
  );
}

export function CityOfficeCard({ office, lang }: { office: CityOffice; lang: Lang }) {
  return (
    <section className="mb-4 grid gap-2" aria-label={t("office.title", lang)}>
      <h2 className="text-lg font-bold">{t("office.title", lang)}</h2>
      <p className="text-xs text-muted">{t("office.source", lang)} {office.sourceDate}</p>
      <ContactBlock title={t("office.buergeramt", lang)} contact={office.buergeramt} lang={lang} />
      <ContactBlock title={t("office.mbe", lang)} contact={office.migrationsberatung} lang={lang} />
      <div className="rounded-card bg-soft px-4 py-3">
        <h3 className="font-bold">{t("office.emergency", lang)}</h3>
        <ul className="mt-2 grid gap-1">
          {EMERGENCY_NUMBERS.map((item) => (
            <li key={item.id}>
              <a className="inline-flex min-h-11 items-center font-bold text-primary" href={`tel:${item.phone}`}>
                {item.phone} · {lang === "en" ? item.labelEn : item.labelDe}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
