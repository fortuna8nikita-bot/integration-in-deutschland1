import { useMemo, useState } from "react";
import { Copy, Mail } from "lucide-react";
import { LETTER_KINDS, renderLetter, type LetterFields, type LetterKind } from "@/lib/letters";
import { t, type Lang } from "@/lib/i18n";

const EMPTY_FIELDS: LetterFields = {
  senderName: "",
  senderAddress: "",
  recipient: "",
  reference: "",
  subject: "",
  letterDate: "",
  extraDate: "",
  reason: "",
  phone: "",
  place: "",
};

export function LetterComposer({ lang, place }: { lang: Lang; place: string }) {
  const [kind, setKind] = useState<LetterKind>("termin");
  const [fields, setFields] = useState<LetterFields>({ ...EMPTY_FIELDS, place, letterDate: new Date().toISOString().slice(0, 10) });
  const [copied, setCopied] = useState(false);
  const letter = useMemo(() => renderLetter(kind, { ...fields, place: fields.place || place }, lang), [kind, fields, lang, place]);

  function setField(key: keyof LetterFields, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setCopied(false);
  }

  async function copyGerman() {
    try {
      await navigator.clipboard.writeText(letter.german);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const extraLabel = kind === "termin" ? "letter.field.wish" : kind === "nachfrage" ? "letter.field.referenceDate" : kind === "kuendigung" ? "letter.field.end" : "letter.field.deadline";

  return (
    <section className="mb-6 rounded-card border border-line bg-surface p-4">
      <h2 className="mb-2 text-lg font-bold">{t("letter.title", lang)}</h2>
      <p className="mb-3 text-sm text-muted">{t("letter.help", lang)}</p>
      <label className="mb-3 block">
        <span className="mb-1 block text-sm font-bold">{t("letter.kind", lang)}</span>
        <select className="min-h-11 w-full rounded-lg border border-line bg-bg px-3" value={kind} onChange={(event) => setKind(event.target.value as LetterKind)}>
          {LETTER_KINDS.map((item) => (
            <option key={item} value={item}>{t(`letter.kind.${item}`, lang)}</option>
          ))}
        </select>
      </label>
      <div className="mb-3 grid gap-2">
        <Field label={t("letter.field.name", lang)} value={fields.senderName} onChange={(value) => setField("senderName", value)} />
        <Field label={t("letter.field.address", lang)} value={fields.senderAddress} onChange={(value) => setField("senderAddress", value)} />
        <Field label={t("letter.field.recipient", lang)} value={fields.recipient} onChange={(value) => setField("recipient", value)} />
        <Field label={t("letter.field.reference", lang)} value={fields.reference} onChange={(value) => setField("reference", value)} />
        <Field label={t("letter.field.subject", lang)} value={fields.subject} onChange={(value) => setField("subject", value)} />
        <Field label={t("letter.field.date", lang)} value={fields.letterDate} onChange={(value) => setField("letterDate", value)} type="date" />
        <Field label={t(extraLabel, lang)} value={fields.extraDate} onChange={(value) => setField("extraDate", value)} />
        <Field label={t("letter.field.phone", lang)} value={fields.phone} onChange={(value) => setField("phone", value)} />
        <label>
          <span className="mb-1 block text-sm font-bold">{t("letter.field.reason", lang)}</span>
          <textarea className="min-h-20 w-full rounded-lg border border-line bg-bg p-3" value={fields.reason} onChange={(event) => setField("reason", event.target.value)} />
        </label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <article>
          <h3 className="mb-1 text-sm font-bold">{t("letter.german", lang)}</h3>
          <pre className="whitespace-pre-wrap rounded-card border border-line bg-bg p-3 text-sm">{letter.german}</pre>
        </article>
        <article>
          <h3 className="mb-1 text-sm font-bold">{t("letter.translation", lang)}</h3>
          <pre className="whitespace-pre-wrap rounded-card border border-line bg-bg p-3 text-sm" lang={lang}>{letter.translation}</pre>
        </article>
      </div>
      <div className="mt-3 grid gap-2">
        <button className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card border border-line font-bold" type="button" onClick={() => void copyGerman()}>
          <Copy className="size-5" aria-hidden />
          {copied ? t("letter.copied", lang) : t("letter.copy", lang)}
        </button>
        <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card bg-primary font-bold text-primary-fg" href={`mailto:?subject=${encodeURIComponent(letter.subject)}&body=${encodeURIComponent(letter.german)}`}>
          <Mail className="size-5" aria-hidden />
          {t("letter.mail", lang)}
        </a>
      </div>
      <p className="mt-3 text-sm font-bold text-warn">{t("letter.disclaimer", lang)}</p>
    </section>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) {
  return (
    <label>
      <span className="mb-1 block text-sm font-bold">{label}</span>
      <input className="min-h-11 w-full rounded-lg border border-line bg-bg px-3" type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
