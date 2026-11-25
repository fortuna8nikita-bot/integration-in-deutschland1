import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  BookOpen,
  ChevronLeft,
  FolderOpen,
  Home,
  Languages,
  LifeBuoy,
  ListChecks,
  Mail,
  MapPin,
  Search,
  Sun,
  Moon,
  Contrast,
  Volume2,
} from "lucide-react";
import {
  ADVICE_SITES,
  CITIES,
  FEDERAL_SITES,
  PORTAL_SEARCH_ACTION,
  directSite,
  directTermin,
  portalQuery,
  type City,
} from "@/data/cities";
import { cityMatches } from "@/data/city-search";
import {
  GLOSSARY,
  LANGS,
  PHRASES,
  COUNTER,
  SERVICES,
  UI,
  type Lang,
  type ServiceId,
} from "@/data/content";
import { KINDERGELD, POTSDAM_WOHN_PDF } from "@/data/forms";
import { LETTERS, fillLetter, type LetterFields } from "@/data/letters";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { explainLetter } from "@/lib/explain-letter";
import { deleteNote, listNotes, saveNote, type StoredNote } from "@/lib/notes-api";
import { downloadDeadlineIcs } from "@/lib/reminder";
import { CookieNotice, LegalLinks } from "@/components/legal-chrome";
import { SignedIn, SignedOut, UserButton } from "@/lib/auth/gates";

export const Route = createFileRoute("/")({ component: HomePage });

const KEY = "bb-helfer-v1";

type Tab = "home" | "letter" | "notes" | "help";
type Size = "sm" | "md" | "lg";
type Theme = "light" | "dark" | "contrast";

type Note = { id: string; title: string; body: string; image?: string };

type Saved = {
  lang: Lang;
  size: Size;
  theme: Theme;
  cityName: string;
  service: ServiceId | null;
  checked: Record<string, boolean>;
  moveIn: string;
  notes: Note[];
  seen: boolean;
  tipDocs: boolean;
};

const empty: Saved = {
  lang: "de",
  size: "md",
  theme: "light",
  cityName: "Potsdam",
  service: null,
  checked: {},
  moveIn: "",
  notes: [],
  seen: false,
  tipDocs: false,
};

function guessLang(): Lang {
  const code = navigator.language?.toLowerCase().slice(0, 2);
  if (code === "ru" || code === "uk" || code === "ar" || code === "de" || code === "en") return code;
  return "de";
}

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...empty, lang: guessLang() };
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return { ...empty, lang: guessLang() };
  }
}

function HomePage() {
  const [ready, setReady] = useState(false);
  const [s, setS] = useState<Saved>(empty);
  const [tab, setTab] = useState<Tab>("home");
  const [cityQuery, setCityQuery] = useState("");
  const [kreis, setKreis] = useState("all");
  const [picking, setPicking] = useState(false);
  const [letter, setLetter] = useState("");
  const [letterPhoto, setLetterPhoto] = useState<string | null>(null);
  const [explanation, setExplanation] = useState("");
  const [explainState, setExplainState] = useState<"idle" | "reading" | "busy" | "off" | "fail">("idle");
  const [letterMode, setLetterMode] = useState<"read" | "write">("read");
  const [templateId, setTemplateId] = useState<string | null>(null);
  const [fields, setFields] = useState<LetterFields>({ name: "", street: "", plz: "", place: "", file: "", date: "", extra: "" });
  const [copied, setCopied] = useState(false);
  const [showPhrases, setShowPhrases] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [homeLane, setHomeLane] = useState<"ask" | "move" | "more">("ask");
  const { user, isPending } = useCurrentUserState();
  const accountId = user && !user.isDevFallback ? user.id : null;
  const syncedFor = useRef<string | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [showTour, setShowTour] = useState(false);

  useEffect(() => {
    const loaded = load();
    setS(loaded);
    setShowTour(!loaded.seen);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(s));
    document.documentElement.lang = s.lang;
    document.documentElement.dir = s.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dataset.size = s.size;
    document.documentElement.classList.toggle("dark", s.theme === "dark");
    document.documentElement.classList.toggle("contrast", s.theme === "contrast");
  }, [s, ready]);

  const L = s.lang;
  const city = CITIES.find((c) => c.name === s.cityName) ?? CITIES[0];
  const service = SERVICES.find((x) => x.id === s.service) ?? null;

  const kreise = useMemo(() => {
    const set = new Set(CITIES.map((c) => c.kreis));
    return [...set].sort((a, b) => a.localeCompare(b, "de"));
  }, []);

  const filtered = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return CITIES.filter((c) => {
      if (kreis !== "all" && c.kreis !== kreis) return false;
      if (!q) return true;
      return cityMatches(c, q);
    }).slice(0, 40);
  }, [cityQuery, kreis]);

  function patch(p: Partial<Saved>) {
    setS((prev) => ({ ...prev, ...p }));
  }

  const due = useMemo(() => {
    if (!s.moveIn) return null;
    const start = new Date(s.moveIn + "T12:00:00");
    if (Number.isNaN(start.getTime())) return null;
    const end = new Date(start);
    end.setDate(end.getDate() + 14);
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    const days = Math.round((end.getTime() - today.getTime()) / 86400000);
    return { end, days };
  }, [s.moveIn]);

  const hits = useMemo(() => {
    const text = letter.toLowerCase();
    return GLOSSARY.filter((g) => text.includes(g.de.toLowerCase()));
  }, [letter]);

  function speak(src: string, text: string) {
    const audio = new Audio(src);
    let usedVoice = false;
    const voice = () => {
      if (usedVoice) return;
      usedVoice = true;
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "de-DE";
      utter.rate = 0.92;
      synth.speak(utter);
    };
    audio.addEventListener("error", voice);
    audio.play().catch(voice);
  }

  function closeTour(openCity: boolean) {
    setShowTour(false);
    patch({ seen: true });
    if (openCity) setPicking(true);
  }

  function addNote(image?: string) {
    const title = draftTitle.trim();
    const body = draftBody.trim();
    if (!title && !body && !image) return;
    const note: Note = {
      id: crypto.randomUUID(),
      title: title || UI.notes[L],
      body,
      image,
    };
    patch({ notes: [note, ...s.notes].slice(0, 30) });
    setDraftTitle("");
    setDraftBody("");
    setPhotoError("");
    if (accountId) {
      const stored: StoredNote = { id: note.id, title: note.title, body: note.body, image: note.image ?? null };
      void saveNote({ data: stored }).catch(() => undefined);
    }
  }

  function removeNote(id: string) {
    patch({ notes: s.notes.filter((item) => item.id !== id) });
    if (accountId) void deleteNote({ data: id }).catch(() => undefined);
  }

  useEffect(() => {
    if (!ready || isPending || !accountId || syncedFor.current === accountId) return;
    syncedFor.current = accountId;
    const local = load().notes;
    void (async () => {
      try {
        const remote = await listNotes();
        const have = new Set(remote.map((item) => item.id));
        for (const item of local) {
          if (have.has(item.id)) continue;
          await saveNote({
            data: { id: item.id, title: item.title, body: item.body, image: item.image ?? null },
          });
        }
        const all = await listNotes();
        setS((prev) => ({
          ...prev,
          notes: all.map((item) => ({
            id: item.id,
            title: item.title,
            body: item.body,
            image: item.image ?? undefined,
          })),
        }));
      } catch {
        syncedFor.current = null;
      }
    })();
  }, [ready, isPending, accountId]);

  async function explainPhoto(file: File | undefined) {
    if (!file) return;
    setExplainState("reading");
    setExplanation("");
    try {
      const { scan, preview } = await letterPictures(file);
      setLetterPhoto(preview);
      const { readLetterPhoto } = await import("@/lib/read-letter");
      const text = await readLetterPhoto(scan);
      if (text.replace(/\s/g, "").length < 12) {
        setExplainState("fail");
        return;
      }
      setLetter(text);
      setExplainState("busy");
      const result = await explainLetter({ data: { image: preview, lang: L } });
      if (!result.ok) {
        setExplainState("off");
        return;
      }
      setExplanation(result.text);
      setExplainState("idle");
    } catch {
      setExplainState("fail");
    }
  }

  async function onPhoto(file: File | undefined) {
    if (!file) return;
    setPhotoError("");
    try {
      const data = await shrinkPhoto(file);
      addNote(data);
    } catch {
      setPhotoError(UI.photoBig[L]);
    }
  }

  const checkedKey = (id: string) => (service ? `${service.id}:${id}` : id);
  const missing = service ? service.docs.filter((d) => !s.checked[checkedKey(d.id)]) : [];

  return (
    <div className="mx-auto min-h-screen max-w-xl overflow-x-hidden px-4 pb-28 pt-6">
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">{UI.app[L]}</p>
          <h1 className="text-2xl font-bold leading-tight">
            {tab === "home" && service
              ? service.sub[L]
              : tab === "home"
                ? UI.concern[L]
                : tab === "letter" && letterMode === "write"
                  ? UI.writeLetter[L]
                  : labelFor(tab, L)}
          </h1>
        </div>
        <label className="shrink-0">
          <span className="sr-only">{UI.app[L]}</span>
          <select
            className="min-h-11 rounded-card border border-line bg-surface px-3 text-base font-bold"
            value={L}
            onChange={(e) => patch({ lang: e.target.value as Lang })}
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>
      </header>
      <CookieNotice lang={L} />

      {tab === "home" && !service && (
        <section>
          <p className="mb-4 text-muted">{UI.homeStart[L]}</p>
          <CityBar city={city} L={L} onChange={() => setPicking(true)} />
          {due && (
            <p className={`mb-4 rounded-card px-4 py-3 text-sm font-bold ${due.days < 0 ? "bg-warn-bg text-warn" : "bg-soft text-primary"}`}>
              {UI.remind[L]}: {due.end.toLocaleDateString(L === "ar" ? "ar" : L === "de" ? "de-DE" : L)} ·{" "}
              {due.days < 0 ? UI.late[L] : due.days === 0 ? UI.today[L] : `${due.days} ${UI.daysLeft[L]}`}
            </p>
          )}
          {homeLane === "ask" && (
            <div className="grid gap-3">
              <p className="font-bold">{UI.concern[L]}</p>
              <Choice
                title={UI.justMoved[L]}
                onClick={() => setHomeLane("move")}
              />
              <Choice
                title={UI.gotLetter[L]}
                onClick={() => {
                  setLetterMode("read");
                  setTab("letter");
                }}
              />
              <Choice title={UI.otherTask[L]} onClick={() => setHomeLane("more")} />
            </div>
          )}
          {homeLane !== "ask" && (
            <section>
              <button className="mb-3 inline-flex min-h-11 items-center gap-1 font-bold text-primary" onClick={() => setHomeLane("ask")}>
                <ChevronLeft className="size-5" aria-hidden />
                {UI.back[L]}
              </button>
              <p className="mb-3 font-bold">{homeLane === "move" ? UI.whichMove[L] : UI.otherTask[L]}</p>
              <ul className="grid gap-3">
                {SERVICES.filter((sv) =>
                  homeLane === "move" ? sv.id === "anmeldung" || sv.id === "ummeldung" : sv.id !== "anmeldung" && sv.id !== "ummeldung",
                ).map((sv) => (
                  <li key={sv.id}>
                    <button
                      className="w-full rounded-card border border-line bg-surface px-4 py-4 text-start"
                      onClick={() => patch({ service: sv.id })}
                    >
                      <span className="block text-lg font-bold">{sv.sub[L]}</span>
                      <span className="mt-1 block text-sm text-muted">{sv.title[L]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <button className="mt-4 min-h-11 font-bold text-primary underline" onClick={() => setShowTour(true)}>
            {UI.tourAgain[L]}
          </button>
        </section>
      )}

      {tab === "home" && service && (
        <section>
          <button className="mb-4 inline-flex min-h-11 items-center gap-1 font-bold text-primary" onClick={() => patch({ service: null })}>
            <ChevronLeft className="size-5" aria-hidden />
            {UI.back[L]}
          </button>
          <p className="mb-3 text-muted">{service.sub[L]}</p>
          {!s.tipDocs && (
            <div className="mb-4 rounded-card border border-line bg-soft px-4 py-3">
              <p className="text-sm">{UI.serviceTip[L]}</p>
              <button className="mt-2 min-h-11 font-bold text-primary" onClick={() => patch({ tipDocs: true })}>
                {UI.tipOk[L]}
              </button>
            </div>
          )}
          <p className="mb-4 rounded-card bg-warn-bg px-4 py-3 font-bold text-warn">{service.deadline[L]}</p>
          <CityBar city={city} L={L} onChange={() => setPicking(true)} />
          {(service.id === "ummeldung" || service.id === "anmeldung") && (
            <label className="mb-4 block min-w-0 max-w-full overflow-hidden rounded-card border border-line bg-surface p-4">
              <span className="mb-2 block font-bold">{UI.move[L]}</span>
              <input
                type="date"
                className="box-border block min-h-11 w-full min-w-0 max-w-full rounded-lg border border-line bg-bg px-3"
                value={s.moveIn}
                onChange={(e) => patch({ moveIn: e.target.value })}
              />
              {due && (
                <span className="mt-2 block text-sm">
                  {UI.remind[L]}: {due.end.toLocaleDateString("de-DE")}
                  {due.days < 0 ? ` — ${UI.late[L]}` : due.days === 0 ? ` — ${UI.today[L]}` : ` — ${due.days} ${UI.daysLeft[L]}`}
                </span>
              )}
              {s.moveIn && (
                <button
                  type="button"
                  className="mt-3 min-h-11 font-bold text-primary"
                  onClick={() => downloadDeadlineIcs(s.moveIn)}
                >
                  {UI.remindPhone[L]}
                </button>
              )}
            </label>
          )}

          <h2 className="mb-2 text-lg font-bold">{missing.length === 0 ? UI.ready[L] : UI.missing[L]}</h2>
          {missing.length === 0 && <p className="mb-3 text-ok">{UI.readyText[L]}</p>}
          <ul className="mb-4 grid gap-2">
            {service.docs.map((d) => {
              const on = !!s.checked[checkedKey(d.id)];
              return (
                <li key={d.id}>
                  <button
                    className={`w-full rounded-card border px-4 py-3 text-start ${on ? "border-primary bg-ok-bg" : "border-line bg-surface"}`}
                    onClick={() => patch({ checked: { ...s.checked, [checkedKey(d.id)]: !on } })}
                    aria-pressed={on}
                  >
                    <span className="font-bold">
                      {on ? UI.have[L] : UI.need[L]}: {d.name[L]}
                    </span>
                    <span className="mt-1 block text-sm text-muted">{d.note[L]}</span>
                    {!on && (
                      <span className="mt-2 block text-sm">
                        {UI.where[L]}: {d.hint[L]}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <button className="mb-4 text-sm font-bold text-muted underline" onClick={() => {
            const next = { ...s.checked };
            service.docs.forEach((d) => delete next[checkedKey(d.id)]);
            patch({ checked: next });
          }}>
            {UI.clear[L]}
          </button>

          <h2 className="mb-2 text-lg font-bold">{service.title[L]}</h2>
          <ol className="mb-4 grid gap-2">
            {service.steps.map((step, i) => (
              <li key={i} className="rounded-card bg-surface px-4 py-3">
                <span className="font-bold text-primary">{i + 1}. </span>
                {step[L]}
              </li>
            ))}
          </ol>

          {(service.id === "anmeldung" || service.id === "ummeldung") && (
            <section className="mb-4">
              <h2 className="mb-2 text-lg font-bold">{UI.counterTitle[L]}</h2>
              <ol className="grid gap-2">
                {COUNTER.map((step, index) => (
                  <li key={step.de} className="rounded-card bg-surface px-4 py-3">
                    <span className="font-bold text-primary">{index + 1}. </span>
                    {step[L]}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <div className="mb-4 grid gap-2">
            {(service.id === "anmeldung" || service.id === "ummeldung") &&
              (city.name === "Potsdam" ? (
                <BrowserLink href={POTSDAM_WOHN_PDF} title={UI.formWohn[L]} className="border border-line bg-surface" />
              ) : (
                <PortalButton phrase={`Wohnungsgeberbestätigung Formular ${city.name}`} title={UI.formWohnFind[L]} className="border border-line bg-surface" />
              ))}
            {service.id === "kindergeld" && (
              <>
                <BrowserLink href={KINDERGELD.online} title={UI.formKgOnline[L]} className="bg-primary text-primary-fg" />
                <BrowserLink href={KINDERGELD.application} title={UI.formKg[L]} className="border border-line bg-surface" />
                <BrowserLink href={KINDERGELD.child} title={UI.formKgChild[L]} className="border border-line bg-surface" />
              </>
            )}
            {service.id === "digital" ? (
              FEDERAL_SITES.map((site, index) => (
                <BrowserLink
                  key={site.id}
                  href={site.href}
                  title={site.name}
                  className={index === 0 ? "bg-primary text-primary-fg" : "border border-line bg-surface"}
                />
              ))
            ) : directTermin(city) ? (
              <BrowserLink href={directTermin(city)!} title={UI.book[L]} className="bg-primary text-primary-fg" />
            ) : (
              <PortalButton phrase={portalQuery(city, "termin")} title={UI.book[L]} className="bg-primary text-primary-fg" />
            )}
            {directSite(city) ? (
              <BrowserLink href={directSite(city)!} title={UI.site[L]} className="border border-line bg-surface" />
            ) : (
              <PortalButton phrase={portalQuery(city, "site")} title={UI.site[L]} className="border border-line bg-surface" />
            )}
          </div>
          <p className="mb-4 text-sm text-muted">{UI.frameNote[L]} {UI.unverified[L]}</p>

          <button className="min-h-11 font-bold text-primary underline" onClick={() => setShowPhrases((v) => !v)}>
            {showPhrases ? UI.hidePhrases[L] : UI.showPhrases[L]}
          </button>
          {showPhrases && (
            <ul className="mt-2 grid gap-2">
              {PHRASES.map((p) => (
                <li key={p.id} className="rounded-card border border-line bg-surface px-4 py-3">
                  <p className="font-bold">{p.de}</p>
                  <p className="text-sm text-muted">{p[L]}</p>
                  <button className="mt-2 inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={() => speak(p.audio, p.de)}>
                    <Volume2 className="size-5" aria-hidden />
                    {UI.listen[L]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {tab === "letter" && (
        <section>
          <div className="mb-4 grid grid-cols-2 gap-2">
            <button
              className={`min-h-12 rounded-card px-3 font-bold ${letterMode === "read" ? "bg-primary text-primary-fg" : "border border-line bg-surface"}`}
              onClick={() => setLetterMode("read")}
            >
              {UI.readLetter[L]}
            </button>
            <button
              className={`min-h-12 rounded-card px-3 font-bold ${letterMode === "write" ? "bg-primary text-primary-fg" : "border border-line bg-surface"}`}
              onClick={() => setLetterMode("write")}
            >
              {UI.writeLetter[L]}
            </button>
          </div>
          {letterMode === "read" ? (
            <>
              <p className="mb-3 text-muted">{UI.letterHelp[L]}</p>
              <div className="mb-3 grid gap-2">
                <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-card bg-primary px-4 text-center font-bold text-primary-fg">
                  {UI.photoLetter[L]}
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = "";
                      void explainPhoto(file);
                    }}
                  />
                </label>
                <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-card border border-line bg-surface px-4 text-center font-bold">
                  {UI.photoPick[L]}
                  <input
                    type="file"
                    accept="image/*,.jpg,.jpeg,.png,.webp,.heic,.heif,.gif"
                    className="sr-only"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      event.target.value = "";
                      void explainPhoto(file);
                    }}
                  />
                </label>
              </div>
              {letterPhoto && <img src={letterPhoto} alt="" className="mb-3 max-h-48 w-full rounded-card object-contain bg-surface" />}
              {explainState === "reading" && <p className="mb-3 font-bold">{UI.reading[L]}</p>}
              {explainState === "busy" && <p className="mb-3 font-bold">{UI.explaining[L]}</p>}
              {explanation && <p className="mb-3 whitespace-pre-wrap rounded-card bg-soft px-4 py-3">{explanation}</p>}
              {explainState === "off" && <p className="mb-3 rounded-card bg-soft px-4 py-3">{UI.explainOff[L]}</p>}
              {explainState === "fail" && <p className="mb-3 rounded-card bg-warn-bg px-4 py-3 text-warn">{UI.explainFail[L]}</p>}
              <p className="mb-4 text-sm text-muted">{UI.photoOnce[L]}</p>
              {!letter && (
                <button className="mb-3 min-h-11 font-bold text-primary underline" onClick={() => setLetter(UI.exampleLetter[L])}>
                  {UI.tryLetter[L]}
                </button>
              )}
              <textarea
                className="mb-3 min-h-40 w-full rounded-card border border-line bg-surface p-3"
                placeholder={UI.placeholder[L]}
                value={letter}
                onChange={(e) => setLetter(e.target.value)}
              />
              <h2 className="mb-2 font-bold">{UI.found[L]}</h2>
              {hits.length === 0 ? (
                <p className="mb-4 text-sm text-muted">{UI.none[L]}</p>
              ) : (
                <ul className="mb-4 grid gap-2">
                  {hits.map((g) => (
                    <li key={g.de} className="rounded-card bg-warn-bg px-4 py-3">
                      <p className="font-bold text-warn">{g.de} — {g[L]}</p>
                      <p className="text-sm">{g.why[L]}</p>
                    </li>
                  ))}
                </ul>
              )}
              <button className="mb-3 min-h-11 font-bold text-primary underline" onClick={() => setShowWords((v) => !v)}>
                {UI.showWords[L]}
              </button>
              {showWords && (
                <ul className="mb-4 grid gap-2">
                  {GLOSSARY.map((g) => (
                    <li key={g.de} className="rounded-card border border-line bg-surface px-4 py-3">
                      <p className="font-bold">{g.de}</p>
                      <p>{g[L]}</p>
                      <p className="text-sm text-muted">{g.why[L]}</p>
                    </li>
                  ))}
                </ul>
              )}
              <p className="text-sm font-bold text-warn">{UI.warn[L]}</p>
            </>
          ) : (
            <LetterWriter
              L={L}
              city={city}
              templateId={templateId}
              fields={fields}
              copied={copied}
              onPick={(id) => {
                setTemplateId(id);
                setCopied(false);
                setFields((prev) => ({
                  ...prev,
                  plz: prev.plz || city.plz,
                  place: prev.place || city.name,
                  date: prev.date || new Date().toISOString().slice(0, 10),
                }));
              }}
              onBack={() => setTemplateId(null)}
              onField={(key, value) => {
                setCopied(false);
                setFields((prev) => ({ ...prev, [key]: value }));
              }}
              onCopied={() => setCopied(true)}
            />
          )}
        </section>
      )}

      {tab === "notes" && (
        <section>
          <p className="mb-3 text-muted">{UI.notesHelp[L]}</p>
          <p className="mb-3 text-sm">
            {accountId ? (
              UI.notesSynced[L]
            ) : (
              <Link to="/login" className="font-bold text-primary underline">
                {UI.notesAccount[L]}
              </Link>
            )}
          </p>
          <form
            className="mb-4 grid gap-2 rounded-card border border-line bg-surface p-4"
            onSubmit={(e) => {
              e.preventDefault();
              addNote();
            }}
          >
            <input
              className="min-h-11 rounded-lg border border-line bg-bg px-3"
              placeholder={UI.noteTitle[L]}
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
            />
            <textarea
              className="min-h-24 rounded-lg border border-line bg-bg p-3"
              placeholder={UI.noteBody[L]}
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
            />
            <button className="min-h-12 rounded-card bg-primary font-bold text-primary-fg" type="submit">
              {UI.add[L]}
            </button>
            <div className="grid grid-cols-2 gap-2">
              <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-card border border-line px-3 text-center font-bold">
                {UI.photoAdd[L]}
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    void onPhoto(file);
                  }}
                />
              </label>
              <label className="flex min-h-12 cursor-pointer items-center justify-center rounded-card border border-line px-3 text-center font-bold">
                {UI.photoPick[L]}
                <input
                  type="file"
                  accept="image/*,.jpg,.jpeg,.png,.webp,.heic,.heif,.gif"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    event.target.value = "";
                    void onPhoto(file);
                  }}
                />
              </label>
            </div>
            {photoError && <p className="text-sm font-bold text-warn">{photoError}</p>}
          </form>
          {s.notes.length === 0 && <p className="text-muted">{UI.noNotes[L]}</p>}
          <ul className="grid gap-3">
            {s.notes.map((n) => (
              <li key={n.id} className="rounded-card border border-line bg-surface p-4">
                <p className="font-bold">{n.title}</p>
                {n.body && <p className="mt-1 whitespace-pre-wrap">{n.body}</p>}
                {n.image && <img src={n.image} alt="" className="mt-2 max-h-48 rounded-lg" />}
                <button
                  className="mt-2 font-bold text-warn"
                  onClick={() => removeNote(n.id)}
                >
                  {UI.del[L]}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "help" && (
        <section>
          <CityBar city={city} L={L} onChange={() => { setTab("home"); setPicking(true); }} />
          <p className="mb-4">{UI.helpText[L]}</p>
          <div className="mb-3 grid gap-2">
            {ADVICE_SITES.map((site, index) => (
              <BrowserLink
                key={site.id}
                href={site.href}
                title={site.name}
                className={index === 0 ? "bg-primary text-primary-fg" : "border border-line bg-surface"}
              />
            ))}
            <PortalButton phrase={portalQuery(city, "advice")} title={`${UI.advice[L]} · ${city.name}`} className="border border-line bg-surface" />
          </div>
          <div className="mb-4 rounded-card border border-line bg-surface p-4">
            <SignedOut>
              <Link to="/login" className="font-bold text-primary underline">
                {UI.account[L]}
              </Link>
            </SignedOut>
            <SignedIn>
              <UserButton />
            </SignedIn>
          </div>
          <Settings s={s} patch={patch} L={L} />
          <button className="mt-4 min-h-11 font-bold text-primary underline" onClick={() => setShowTour(true)}>
            {UI.tourAgain[L]}
          </button>
          <p className="mt-4 text-sm text-muted">{UI.disclaimer[L]} {UI.warn[L]}</p>
        </section>
      )}

      {showTour && ready && (
        <div
          className="scrim fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal
          aria-labelledby="tour-title"
          onClick={() => closeTour(false)}
        >
          <div className="flex max-h-screen w-full max-w-xl flex-col rounded-card bg-surface" onClick={(e) => e.stopPropagation()}>
            <div className="min-h-0 flex-1 overflow-auto px-4 pt-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-primary">{UI.tourKicker[L]}</p>
                <h2 id="tour-title" className="text-2xl font-bold leading-tight">{UI.tourTitle[L]}</h2>
              </div>
              <label className="shrink-0">
                <span className="sr-only">{UI.tour1t[L]}</span>
                <select
                  className="min-h-11 rounded-card border border-line bg-bg px-3 text-base font-bold"
                  value={L}
                  onChange={(e) => patch({ lang: e.target.value as Lang })}
                >
                  {LANGS.map((l) => (
                    <option key={l.code} value={l.code}>
                      {l.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <ol className="mb-5 grid gap-3">
              <TourStep n="1" icon={<Languages className="size-5" />} title={UI.tour1t[L]} body={UI.tour1[L]} />
              <TourStep n="2" icon={<MapPin className="size-5" />} title={UI.tour2t[L]} body={UI.tour2[L]} />
              <TourStep n="3" icon={<ListChecks className="size-5" />} title={UI.tour3t[L]} body={UI.tour3[L]} />
              <TourStep n="4" icon={<BookOpen className="size-5" />} title={UI.tour4t[L]} body={UI.tour4[L]} />
            </ol>
            </div>
            <div className="shrink-0 px-4 pt-3 pb-6">
            <button className="mb-2 min-h-12 w-full rounded-card bg-primary font-bold text-primary-fg" onClick={() => closeTour(true)}>
              {UI.tourCity[L]}
            </button>
            <button className="min-h-12 w-full rounded-card border border-line font-bold" onClick={() => closeTour(false)}>
              {UI.tourSkip[L]}
            </button>
            </div>
          </div>
        </div>
      )}

      {picking && (
        <div className="fixed inset-0 z-30 flex justify-center bg-bg" role="dialog" aria-modal>
          <div className="flex h-full w-full max-w-xl flex-col">
            <div className="sticky top-0 z-10 border-b border-line bg-bg px-4 pb-3 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold">{UI.city[L]}</h2>
                <button className="min-h-11 font-bold text-primary" onClick={() => setPicking(false)}>
                  {UI.back[L]}
                </button>
              </div>
              <div className="relative mb-2">
                <Search className="pointer-events-none absolute start-3 top-3 size-5 text-muted" aria-hidden />
                <input
                  autoFocus
                  className="min-h-12 w-full rounded-card border border-line bg-surface ps-10 pe-3"
                  placeholder={UI.pickCity[L]}
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                />
              </div>
              <label className="block text-sm">
                {UI.kreis[L]}
                <select className="mt-1 min-h-11 w-full rounded-card border border-line bg-surface px-3" value={kreis} onChange={(e) => setKreis(e.target.value)}>
                  <option value="all">{UI.all[L]}</option>
                  {kreise.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex-1 overflow-auto px-4 py-3">
              {filtered.length === 0 && <p>{UI.empty[L]}</p>}
              <ul className="grid gap-2">
                {filtered.map((c) => (
                  <li key={c.name + c.plz}>
                    <button
                      className="w-full rounded-card border border-line bg-surface px-4 py-3 text-start"
                      onClick={() => {
                        patch({ cityName: c.name });
                        setPicking(false);
                        setCityQuery("");
                      }}
                    >
                      <span className="font-bold">{c.name}</span>
                      <span className="block text-sm text-muted">PLZ {c.plz} · {c.kreis}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <LegalLinks lang={L} />

      <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-surface pb-safe">
        <ul className="mx-auto grid max-w-xl grid-cols-4">
          <NavBtn active={tab === "home"} onClick={() => setTab("home")} label={UI.home[L]} icon={<Home className="size-5" />} />
          <NavBtn active={tab === "letter"} onClick={() => setTab("letter")} label={UI.letter[L]} icon={<BookOpen className="size-5" />} />
          <NavBtn active={tab === "notes"} onClick={() => setTab("notes")} label={UI.notes[L]} icon={<FolderOpen className="size-5" />} />
          <NavBtn active={tab === "help"} onClick={() => setTab("help")} label={UI.help[L]} icon={<LifeBuoy className="size-5" />} />
        </ul>
      </nav>
    </div>
  );
}

function TourStep({ n, icon, title, body }: { n: string; icon: ReactNode; title: string; body: string }) {
  return (
    <li className="flex gap-3 rounded-card border border-line bg-bg px-3 py-3">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-soft text-primary" aria-hidden>
        {icon}
      </span>
      <span>
        <span className="block font-bold">
          {n}. {title}
        </span>
        <span className="mt-1 block text-sm text-muted">{body}</span>
      </span>
    </li>
  );
}

async function letterPictures(file: File): Promise<{ scan: string; preview: string }> {
  const drawn = await drawPhoto(file, 1800);
  const scan = drawn.canvas.toDataURL("image/jpeg", 0.82);
  let quality = 0.72;
  let preview = drawn.canvas.toDataURL("image/jpeg", quality);
  while (preview.length > 280_000 && quality > 0.4) {
    quality -= 0.08;
    preview = drawn.canvas.toDataURL("image/jpeg", quality);
  }
  if (preview.length > 450_000) throw new Error("big");
  return { scan, preview };
}

async function shrinkPhoto(file: File): Promise<string> {
  const drawn = await drawPhoto(file, 1280);
  let quality = 0.72;
  let out = drawn.canvas.toDataURL("image/jpeg", quality);
  while (out.length > 280_000 && quality > 0.45) {
    quality -= 0.08;
    out = drawn.canvas.toDataURL("image/jpeg", quality);
  }
  if (out.length > 450_000) throw new Error("big");
  return out;
}

async function drawPhoto(file: File, max: number): Promise<{ canvas: HTMLCanvasElement }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("image"));
      el.src = url;
    });
    const scale = Math.min(1, max / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("canvas");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return { canvas };
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Choice({ title, onClick }: { title: string; onClick: () => void }) {
  return (
    <button type="button" className="min-h-14 w-full rounded-card border border-line bg-surface px-4 py-4 text-start text-lg font-bold" onClick={onClick}>
      {title}
    </button>
  );
}

function LetterWriter({
  L,
  city,
  templateId,
  fields,
  copied,
  onPick,
  onBack,
  onField,
  onCopied,
}: {
  L: Lang;
  city: City;
  templateId: string | null;
  fields: LetterFields;
  copied: boolean;
  onPick: (id: string) => void;
  onBack: () => void;
  onField: (key: keyof LetterFields, value: string) => void;
  onCopied: () => void;
}) {
  const template = LETTERS.find((item) => item.id === templateId);
  if (!template) {
    return (
      <ul className="grid gap-3">
        {LETTERS.map((item) => (
          <li key={item.id}>
            <button type="button" className="w-full rounded-card border border-line bg-surface px-4 py-4 text-start" onClick={() => onPick(item.id)}>
              <span className="block font-bold">{item.title[L]}</span>
              <span className="mt-1 block text-sm text-muted">{item.when[L]}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }
  const shown: LetterFields = {
    ...fields,
    plz: fields.plz || city.plz,
    place: fields.place || city.name,
    date: fields.date ? new Date(`${fields.date}T12:00:00`).toLocaleDateString("de-DE") : "",
  };
  const body = fillLetter(template.body, shown);
  const subject = fillLetter(template.subject, shown);
  return (
    <div>
      <button type="button" className="mb-3 inline-flex min-h-11 items-center gap-1 font-bold text-primary" onClick={onBack}>
        <ChevronLeft className="size-5" aria-hidden />
        {UI.back[L]}
      </button>
      <h2 className="mb-1 text-lg font-bold">{template.title[L]}</h2>
      <p className="mb-3 text-sm text-muted">{template.when[L]}</p>
      <div className="mb-3 grid gap-2">
        <input className="min-h-11 rounded-lg border border-line bg-surface px-3" placeholder={UI.yourName[L]} value={fields.name} onChange={(e) => onField("name", e.target.value)} />
        <input className="min-h-11 rounded-lg border border-line bg-surface px-3" placeholder={UI.yourStreet[L]} value={fields.street} onChange={(e) => onField("street", e.target.value)} />
        <input className="min-h-11 rounded-lg border border-line bg-surface px-3" placeholder={UI.fileNo[L]} value={fields.file} onChange={(e) => onField("file", e.target.value)} />
        <input className="box-border block min-h-11 w-full min-w-0 max-w-full rounded-lg border border-line bg-surface px-3" type="date" value={fields.date} onChange={(e) => onField("date", e.target.value)} />
        {template.askExtra && (
          <input className="min-h-11 rounded-lg border border-line bg-surface px-3" placeholder={UI.extraLine[L]} value={fields.extra} onChange={(e) => onField("extra", e.target.value)} />
        )}
      </div>
      <pre className="mb-3 whitespace-pre-wrap rounded-card border border-line bg-surface p-4 font-sans">{body}</pre>
      <p className="mb-3 text-sm text-warn">{UI.letterDraft[L]}</p>
      <div className="grid gap-2">
        <button
          type="button"
          className="min-h-12 rounded-card bg-primary font-bold text-primary-fg"
          onClick={() => {
            void navigator.clipboard.writeText(`${subject}\n\n${body}`).then(onCopied);
          }}
        >
          {copied ? UI.copied[L] : UI.copy[L]}
        </button>
        <a
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-card border border-line bg-surface font-bold"
          href={`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
        >
          <Mail className="size-5" aria-hidden />
          {UI.mail[L]}
        </a>
      </div>
    </div>
  );
}

function BrowserLink({ href, title, className }: { href: string; title: string; className: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 w-full items-center justify-center rounded-card px-4 text-center font-bold ${className}`}
    >
      {title}
    </a>
  );
}

function PortalButton({ phrase, title, className }: { phrase: string; title: string; className: string }) {
  return (
    <form method="post" action={PORTAL_SEARCH_ACTION} target="_blank">
      <input type="hidden" name="phrase" value={phrase} />
      <input type="hidden" name="start" value="0" />
      <input type="hidden" name="row" value="20" />
      <input type="hidden" name="index" value="service.brandenburg.de" />
      <button type="submit" className={`inline-flex min-h-12 w-full items-center justify-center rounded-card px-4 text-center font-bold ${className}`}>
        {title}
      </button>
    </form>
  );
}

function labelFor(tab: Tab, L: Lang) {
  if (tab === "letter") return UI.letterTitle[L];
  if (tab === "notes") return UI.notes[L];
  if (tab === "help") return UI.help[L];
  return UI.app[L];
}

function CityBar({ city, L, onChange }: { city: City; L: Lang; onChange: () => void }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-card bg-soft px-4 py-3">
      <div>
        <p className="text-sm text-muted">{UI.city[L]}</p>
        <p className="font-bold">{city.name}</p>
        <p className="text-sm">PLZ {city.plz}</p>
      </div>
      <button className="min-h-11 font-bold text-primary" onClick={onChange}>
        {UI.change[L]}
      </button>
    </div>
  );
}

function Settings({ s, patch, L }: { s: Saved; patch: (p: Partial<Saved>) => void; L: Lang }) {
  return (
    <div className="mt-6 rounded-card border border-line bg-surface p-4">
      <p className="mb-2 font-bold">{UI.size[L]}</p>
      <div className="mb-4 flex gap-2">
        {(["sm", "md", "lg"] as Size[]).map((size) => (
          <button
            key={size}
            className={`min-h-11 flex-1 rounded-lg border font-bold ${s.size === size ? "border-primary bg-primary text-primary-fg" : "border-line"}`}
            onClick={() => patch({ size })}
          >
            {size === "sm" ? "A" : size === "md" ? "A+" : "A++"}
          </button>
        ))}
      </div>
      <p className="mb-2 font-bold">{UI.theme[L]}</p>
      <div className="flex gap-2">
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "light" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "light" })}>
          <Sun className="size-4" aria-hidden /> {UI.light[L]}
        </button>
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "dark" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "dark" })}>
          <Moon className="size-4" aria-hidden /> {UI.dark[L]}
        </button>
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "contrast" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "contrast" })}>
          <Contrast className="size-4" aria-hidden /> {UI.contrast[L]}
        </button>
      </div>
    </div>
  );
}

function NavBtn({ active, onClick, label, icon }: { active: boolean; onClick: () => void; label: string; icon: ReactNode }) {
  return (
    <li>
      <button
        className={`flex min-h-16 w-full flex-col items-center justify-center gap-1 text-xs font-bold ${active ? "text-primary" : "text-muted"}`}
        onClick={onClick}
      >
        {icon}
        {label}
      </button>
    </li>
  );
}
