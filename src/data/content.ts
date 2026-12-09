import type { Lang } from "@/lib/i18n";

export type { Lang };

export type ServiceId =
  | "ummeldung"
  | "anmeldung"
  | "kindergeld"
  | "krankenkasse"
  | "jobcenter"
  | "sprachkurs"
  | "fuehrerschein"
  | "digital";

/** A translatable text block, keys into the i18n dictionary. */
export type I18n = { id: string; name: string; note: string; hint: string };

export interface Service {
  id: ServiceId;
  title: string;   // DICT key
  sub: string;     // DICT key
  deadline: string;// DICT key
  docs: string[];  // doc ids
  steps: string[]; // DICT keys
}

export interface Phrase {
  id: string;
  audio: string;
  de: string;      // German source, always shown
  pron: string;    // DICT key for pronunciation / plain cue without sound
  tr: string;      // DICT key for the translation
}

export interface GlossaryItem {
  id: string;
  de: string;      // German term, always shown
  tr: string;      // DICT key for the translation
  why: string;     // DICT key for the explanation
}

/** Shared document definitions. Keys reference @/lib/i18n DICT. */
export const DOCS: Record<string, I18n> = {
  passport: { id: "passport", name: "doc.passport.name", note: "doc.passport.note", hint: "doc.passport.hint" },
  wohn: { id: "wohn", name: "doc.wohn.name", note: "doc.wohn.note", hint: "doc.wohn.hint" },
  photo: { id: "photo", name: "doc.photo.name", note: "doc.photo.note", hint: "doc.photo.hint" },
  trans: { id: "trans", name: "doc.trans.name", note: "doc.trans.note", hint: "doc.trans.hint" },
  birth: { id: "birth", name: "doc.birth.name", note: "doc.birth.note", hint: "doc.birth.hint" },
  steuer: { id: "steuer", name: "doc.steuer.name", note: "doc.steuer.note", hint: "doc.steuer.hint" },
  bank: { id: "bank", name: "doc.bank.name", note: "doc.bank.note", hint: "doc.bank.hint" },
  melde: { id: "melde", name: "doc.melde.name", note: "doc.melde.note", hint: "doc.melde.hint" },
  job: { id: "job", name: "doc.job.name", note: "doc.job.note", hint: "doc.job.hint" },
  miete: { id: "miete", name: "doc.miete.name", note: "doc.miete.note", hint: "doc.miete.hint" },
  konto: { id: "konto", name: "doc.konto.name", note: "doc.konto.note", hint: "doc.konto.hint" },
  bamf: { id: "bamf", name: "doc.bamf.name", note: "doc.bamf.note", hint: "doc.bamf.hint" },
  license: { id: "license", name: "doc.license.name", note: "doc.license.note", hint: "doc.license.hint" },
  card: { id: "card", name: "doc.card.name", note: "doc.card.note", hint: "doc.card.hint" },
  pin: { id: "pin", name: "doc.pin.name", note: "doc.pin.note", hint: "doc.pin.hint" },
  app: { id: "app", name: "doc.app.name", note: "doc.app.note", hint: "doc.app.hint" },
};

export const SERVICES: Service[] = [
  {
    id: "ummeldung",
    title: "sv.ummeldung.title",
    sub: "sv.ummeldung.sub",
    deadline: "sv.ummeldung.deadline",
    docs: ["passport", "wohn"],
    steps: ["sv.ummeldung.step.0", "sv.ummeldung.step.1", "sv.ummeldung.step.2"],
  },
  {
    id: "anmeldung",
    title: "sv.anmeldung.title",
    sub: "sv.anmeldung.sub",
    deadline: "sv.anmeldung.deadline",
    docs: ["passport", "wohn"],
    steps: ["sv.anmeldung.step.0", "sv.anmeldung.step.1", "sv.anmeldung.step.2"],
  },
  {
    id: "kindergeld",
    title: "sv.kindergeld.title",
    sub: "sv.kindergeld.sub",
    deadline: "sv.kindergeld.deadline",
    docs: ["passport", "birth", "steuer", "bank"],
    steps: ["sv.kindergeld.step.0", "sv.kindergeld.step.1", "sv.kindergeld.step.2"],
  },
  {
    id: "krankenkasse",
    title: "sv.krankenkasse.title",
    sub: "sv.krankenkasse.sub",
    deadline: "sv.krankenkasse.deadline",
    docs: ["passport", "melde", "job"],
    steps: ["sv.krankenkasse.step.0", "sv.krankenkasse.step.1", "sv.krankenkasse.step.2"],
  },
  {
    id: "jobcenter",
    title: "sv.jobcenter.title",
    sub: "sv.jobcenter.sub",
    deadline: "sv.jobcenter.deadline",
    docs: ["passport", "wohn", "miete", "konto"],
    steps: ["sv.jobcenter.step.0", "sv.jobcenter.step.1", "sv.jobcenter.step.2"],
  },
  {
    id: "sprachkurs",
    title: "sv.sprachkurs.title",
    sub: "sv.sprachkurs.sub",
    deadline: "sv.sprachkurs.deadline",
    docs: ["passport", "bamf"],
    steps: ["sv.sprachkurs.step.0", "sv.sprachkurs.step.1", "sv.sprachkurs.step.2"],
  },
  {
    id: "fuehrerschein",
    title: "sv.fuehrerschein.title",
    sub: "sv.fuehrerschein.sub",
    deadline: "sv.fuehrerschein.deadline",
    docs: ["passport", "license", "photo", "trans"],
    steps: ["sv.fuehrerschein.step.0", "sv.fuehrerschein.step.1", "sv.fuehrerschein.step.2"],
  },
  {
    id: "digital",
    title: "sv.digital.title",
    sub: "sv.digital.sub",
    deadline: "sv.digital.deadline",
    docs: ["card", "pin", "app"],
    steps: [
      "sv.digital.step.0",
      "sv.digital.step.1",
      "sv.digital.step.2",
      "sv.digital.step.3",
      "sv.digital.step.4",
    ],
  },
];

export const PHRASES: Phrase[] = [
  { id: "anmelden", audio: "/audio/phrase-1.mp3", de: "Guten Tag, ich möchte mich anmelden.", pron: "phrase.anmelden.pron", tr: "phrase.anmelden" },
  { id: "ummelden", audio: "/audio/phrase-2.mp3", de: "Guten Tag, ich möchte mich ummelden.", pron: "phrase.ummelden.pron", tr: "phrase.ummelden" },
  { id: "wohn", audio: "/audio/phrase-3.mp3", de: "Ich habe hier die Wohnungsgeberbestätigung.", pron: "phrase.wohn.pron", tr: "phrase.wohn" },
  { id: "termin", audio: "/audio/phrase-4.mp3", de: "Wann kann ich einen Termin bekommen?", pron: "phrase.termin.pron", tr: "phrase.termin" },
  { id: "wiederholen", audio: "/audio/phrase-5.mp3", de: "Können Sie das bitte wiederholen?", pron: "phrase.wiederholen.pron", tr: "phrase.wiederholen" },
  { id: "englisch", audio: "/audio/phrase-6.mp3", de: "Ich spreche wenig Deutsch. Gibt es jemanden für Englisch?", pron: "phrase.englisch.pron", tr: "phrase.englisch" },
  { id: "aufschreiben", audio: "/audio/phrase-7.mp3", de: "Bitte schreiben Sie das für mich auf.", pron: "phrase.aufschreiben.pron", tr: "phrase.aufschreiben" },
];

export const GLOSSARY: GlossaryItem[] = [
  { id: "frist", de: "Frist", tr: "glossary.frist", why: "glossary.frist.why" },
  { id: "termin", de: "Termin", tr: "glossary.termin", why: "glossary.termin.why" },
  { id: "anhörung", de: "Anhörung", tr: "glossary.anhörung", why: "glossary.anhörung.why" },
  { id: "bescheid", de: "Bescheid", tr: "glossary.bescheid", why: "glossary.bescheid.why" },
  { id: "widerspruch", de: "Widerspruch", tr: "glossary.widerspruch", why: "glossary.widerspruch.why" },
  { id: "gebühr", de: "Gebühr", tr: "glossary.gebühr", why: "glossary.gebühr.why" },
  { id: "nachweis", de: "Nachweis", tr: "glossary.nachweis", why: "glossary.nachweis.why" },
];
