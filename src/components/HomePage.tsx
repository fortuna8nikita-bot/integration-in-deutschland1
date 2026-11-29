import { useNavigate } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  Mail,
  Search,
  Sun,
  Moon,
  Contrast,
  Volume2,
  X,
} from "lucide-react";
import { BottomNav, type AppTab } from "@/components/BottomNav";
import { CITIES, adviceSearch, cityDisplayName, cityFormsSearch, cityWebsite, searchCities, terminSearch, type City } from "@/data/cities";
import { DOCS, GLOSSARY, PHRASES, SERVICES, type ServiceId } from "@/data/content";
import { type Lang, LANGS, t, useLangStore } from "@/lib/i18n";
import { WebView } from "@/components/WebView";
import { openUrl } from "@/lib/webview";
import { CookieBanner } from "@/components/CookieBanner";
import { CookieSettings } from "@/components/CookieSettings";
import { createConsent, loadConsent, type CookieConsent } from "@/lib/cookie-consent";
import { Footer } from "@/components/Footer";
import { Modal } from "@/components/Modal";
import { officeFor, telHref } from "@/data/offices";
import { calculateMoveInDeadline, formatDateOnly } from "@/lib/move-in-deadline";

// OCR/PDF libraries are heavy; load them only when the letter tab is opened.
const DRAFTS_KEY = "bb-helfer-drafts";
// localStorage usually allows about 5 MB; leave room for the rest of the app state.
const MAX_PHOTO_STORAGE = 2_000_000;
const PhotoUploader = lazy(() => import("@/components/PhotoUploader").then((m) => ({ default: m.PhotoUploader })));

const KEY = "bb-helfer-v1";
const CITY_KEY = "brandenburg_helfer_city";
const GUIDE_KEY = "brandenburg_helfer_guide_dismissed";
const LEGACY_GUIDE_KEY = "bb-helfer-guide-v1";

type Tab = AppTab;
type Size = "sm" | "md" | "lg";
type Theme = "light" | "dark" | "contrast";

type Note = { id: string; title: string; body: string; image?: string };

type Saved = {
  size: Size;
  theme: Theme;
  cityName: string;
  service: ServiceId | null;
  checked: Record<string, boolean>;
  moveIn: string;
  notes: Note[];
};

const empty: Saved = {
  size: "md",
  theme: "light",
  cityName: "Potsdam",
  service: null,
  checked: {},
  moveIn: "",
  notes: [],
};

function load(): Saved {
  try {
    const raw = localStorage.getItem(KEY);
    const saved = raw ? JSON.parse(raw) as Partial<Saved> : {};
    const cityName = localStorage.getItem(CITY_KEY) ?? saved.cityName ?? empty.cityName;
    return { ...empty, ...saved, cityName };
  } catch {
    return empty;
  }
}

export function HomePage({ lang }: { lang: Lang }) {
  const [ready, setReady] = useState(false);
  const [s, setS] = useState<Saved>(empty);
  const [tab, setTab] = useState<Tab>("home");
  const [cityQuery, setCityQuery] = useState("");
  const [kreis, setKreis] = useState("all");
  const [picking, setPicking] = useState(false);
  const [letter, setLetter] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [draftsLoaded, setDraftsLoaded] = useState(false);

  // Keep unfinished text when the user visits a legal page and comes back.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(DRAFTS_KEY) ?? "null") as { letter?: string; title?: string; body?: string } | null;
      if (saved) {
        setLetter(saved.letter ?? "");
        setDraftTitle(saved.title ?? "");
        setDraftBody(saved.body ?? "");
      }
    } catch {
      // storage unavailable or corrupt: start empty
    }
    setDraftsLoaded(true);
  }, []);

  useEffect(() => {
    if (!draftsLoaded) return;
    try {
      sessionStorage.setItem(DRAFTS_KEY, JSON.stringify({ letter, title: draftTitle, body: draftBody }));
    } catch {
      // storage unavailable: drafts stay in memory only
    }
  }, [draftsLoaded, letter, draftTitle, draftBody]);
  const [photoError, setPhotoError] = useState("");
  const [guideOpen, setGuideOpen] = useState(true);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(null);
  const [consentLoaded, setConsentLoaded] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);

  const L = lang;
  const navigate = useNavigate();
  function setLang(next: Lang) {
    useLangStore.getState().setLang(next);
    void navigate({ to: "/$lang", params: { lang: next } });
  }

  function closeGuide() {
    setGuideOpen(false);
    try {
      localStorage.setItem(GUIDE_KEY, "true");
    } catch {
      return;
    }
  }

  useEffect(() => {
    setS(load());
    setReady(true);
    try {
      if (localStorage.getItem(GUIDE_KEY) === "true" || localStorage.getItem(LEGACY_GUIDE_KEY) === "1") setGuideOpen(false);
    } catch {
      return;
    }
  }, []);

  useEffect(() => {
    setCookieConsent(loadConsent());
    setConsentLoaded(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
      localStorage.setItem(CITY_KEY, s.cityName);
      setStorageFull(false);
    } catch {
      // Quota exceeded (usually photos): keep working in memory and tell the user.
      setStorageFull(true);
    }
  }, [s, ready]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.size = s.size;
    document.documentElement.classList.toggle("dark", s.theme === "dark");
    document.documentElement.classList.toggle("contrast", s.theme === "contrast");
  }, [s.size, s.theme, ready]);

  const sv = SERVICES.find((x) => x.id === s.service) ?? null;
  const city = CITIES.find((c) => c.name === s.cityName) ?? CITIES[0];

  const kreise = useMemo(() => {
    const set = new Set(CITIES.map((c) => c.kreis));
    return [...set].sort((a, b) => a.localeCompare(b, "de"));
  }, []);

  const filtered = useMemo(() => {
    return searchCities(cityQuery, L)
      .filter((c) => kreis === "all" || c.kreis === kreis)
      .slice(0, 40);
  }, [cityQuery, kreis, L]);

  function patch(p: Partial<Saved>) {
    setS((prev) => ({ ...prev, ...p }));
  }

  const due = calculateMoveInDeadline(s.moveIn);

  const [storageFull, setStorageFull] = useState(false);
  const [speechFailed, setSpeechFailed] = useState<string | null>(null);
  const hits = useMemo(() => {
    const text = letter.toLowerCase();
    return GLOSSARY.filter((g) => text.includes(g.de.toLowerCase()));
  }, [letter]);

  function speak(id: string, text: string) {
    setSpeechFailed(null);
    if (typeof speechSynthesis === "undefined") {
      setSpeechFailed(id);
      return;
    }
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.onerror = (event) => {
      if (event.error !== "canceled" && event.error !== "interrupted") setSpeechFailed(id);
    };
    speechSynthesis.speak(utterance);
  }

  function addNote(image?: string) {
    const title = draftTitle.trim();
    const body = draftBody.trim();
    if (!title && !body && !image) return;
    if (image) {
      const stored = s.notes.reduce((sum, n) => sum + (n.image?.length ?? 0), 0);
      if (stored + image.length > MAX_PHOTO_STORAGE) {
        setPhotoError(t("ui.photoStorageFull", L));
        return;
      }
    }
    const note: Note = {
      id: crypto.randomUUID(),
      title: title || t("ui.notes", L),
      body,
      image,
    };
    patch({ notes: [note, ...s.notes].slice(0, 30) });
    setDraftTitle("");
    setDraftBody("");
    setPhotoError("");
  }

  function onPhoto(file: File | undefined) {
    if (!file) return;
    if (file.size > 400_000) {
      setPhotoError(t("ui.photoBig", L));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const data = typeof reader.result === "string" ? reader.result : "";
      addNote(data);
    };
    reader.readAsDataURL(file);
  }

  const checkedKey = (id: string) => (sv ? `${sv.id}:${id}` : id);
  const missing = sv ? sv.docs.filter((d) => !s.checked[checkedKey(d)]) : [];

  function labelFor(tab: Tab, L: Lang) {
    if (tab === "letter") return t("ui.letterTitle", L);
    if (tab === "notes") return t("ui.notes", L);
    if (tab === "help") return t("ui.help", L);
    return t("ui.app", L);
  }

  function saveConsent(consent: CookieConsent) {
    setCookieConsent(consent);
    setCookieSettingsOpen(false);
    try {
      localStorage.setItem("cookie_consent", JSON.stringify(consent));
    } catch {
      return;
    }
  }

  function acceptAllCookies() {
    saveConsent(createConsent({ analytics: true, marketing: true, functional: true }));
  }

  function rejectOptionalCookies() {
    saveConsent(createConsent({ analytics: false, marketing: false, functional: false }));
  }

  function openFrame(next: { url: string; title: string }) {
    openUrl(next.url, { title: next.title });
  }

  return (
    <div className="mx-auto min-h-screen max-w-xl px-4 pb-[max(7rem,var(--fixed-bottom,0px))] pt-6">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded-card focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-fg">{t("ui.skip", L)}</a>
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">{t("ui.app", L)}</p>
          <h1 className="text-2xl font-bold leading-tight">
            {tab === "home" && sv ? t(sv.title, L) : tab === "home" ? t("ui.services", L) : labelFor(tab, L)}
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {guideOpen ? null : (
            <button className="min-h-11 shrink-0 font-bold text-primary" onClick={() => {
              setTab("home");
              setGuideOpen(true);
              try { localStorage.removeItem(GUIDE_KEY); } catch { return; }
            }}>
              {t("guide.reopen", L)}
            </button>
          )}
          <label className="shrink-0">
            <span className="sr-only">{t("ui.language", L)}</span>
            <select
              className="min-h-11 rounded-card border border-line bg-surface px-3 text-base font-bold"
              value={L}
              onChange={(e) => setLang(e.target.value as Lang)}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </label>
        </div>
      </header>

      <main id="main">
      {storageFull && (
        <p role="alert" className="mb-4 rounded-card border border-warn p-3 text-sm font-bold text-warn">
          {t("ui.storageFull", L)}
        </p>
      )}
      {tab === "home" && guideOpen && (
        <section className="mb-6 rounded-card border border-line bg-surface p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold">{t("guide.title", L)}</h2>
            <button className="min-h-11 font-bold text-primary" onClick={closeGuide}>
              <X className="size-5 mr-2" aria-hidden />
              {t("guide.close", L)}
            </button>
          </div>
          <p className="mb-3 font-bold">{t("guide.intro", L)}</p>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li>{t("guide.pickService", L)}</li>
            <li>{t("guide.checklist", L)}</li>
            <li>{t("guide.appointment", L)}</li>
            <li>{t("guide.letter", L)}</li>
            <li>{t("guide.notes", L)}</li>
          </ul>
          <p className="mt-3 text-sm text-muted">{t("ui.disclaimer", L)}</p>
        </section>
      )}

      {tab === "home" && !sv && (
        <section>
          <p className="mb-4 text-muted">{t("ui.intro", L)}</p>
          {due && (
            <p className={`mb-4 rounded-card px-4 py-3 text-sm font-bold ${due.days < 0 ? "bg-warn-bg text-warn" : "bg-soft text-primary"}`}>
              {t("ui.remind", L)}: {formatDateOnly(due.date, L)} ·{" "}
              {due.days < 0 ? t("ui.late", L) : due.days === 0 ? t("ui.today", L) : `${due.days} ${t("ui.daysLeft", L)}`}
            </p>
          )}
          <CityBar city={city} L={L} onChange={() => setPicking(true)} />
          <ul className="grid gap-3">
            {SERVICES.map((sv) => (
              <li key={sv.id}>
                <button
                  className="w-full rounded-card border border-line bg-surface px-4 py-4 text-start shadow-none"
                  onClick={() => {
                    patch({ service: sv.id });
                    setTab("home");
                  }}
                >
                  <span className="block text-lg font-bold">{t(sv.title, L)}</span>
                  <span className="mt-1 block text-sm text-muted">{t(sv.sub, L)}</span>
                </button>
              </li>
            ))}
          </ul>
          <Settings s={s} patch={patch} L={L} />
          <p className="mt-6 text-sm text-muted">
            {CITIES.length} {t("ui.count", L)}. {t("ui.disclaimer", L)}
          </p>
        </section>
      )}

      {tab === "home" && sv && (
        <section>
          <button className="mb-4 inline-flex min-h-11 items-center gap-1 font-bold text-primary" onClick={() => patch({ service: null })}>
            <ChevronLeft className="size-5" aria-hidden />
            {t("ui.back", L)}
          </button>
          <p className="mb-3 text-muted">{t(sv.sub, L)}</p>
          <p className="mb-4 rounded-card bg-warn-bg px-4 py-3 font-bold text-warn">{t(sv.deadline, L)}</p>
          <CityBar city={city} L={L} onChange={() => setPicking(true)} />
          {(sv.id === "ummeldung" || sv.id === "anmeldung") && (
            <label className="mb-4 block rounded-card border border-line bg-surface p-4">
              <span className="mb-2 block font-bold">{t("ui.move", L)}</span>
              <input
                type="date"
                className="min-h-11 w-full rounded-lg border border-line bg-bg px-3"
                value={s.moveIn}
                onChange={(e) => patch({ moveIn: e.target.value })}
              />
              {due && (
                <span className="mt-2 block text-sm">
                  {t("ui.remind", L)}: {formatDateOnly(due.date, L)}
                  {due.days < 0 ? ` — ${t("ui.late", L)}` : due.days === 0 ? ` — ${t("ui.today", L)}` : ` — ${due.days} ${t("ui.daysLeft", L)}`}
                </span>
              )}
            </label>
          )}

          <h2 className="mb-2 text-lg font-bold">{missing.length === 0 ? t("ui.ready", L) : t("ui.missing", L)}</h2>
          {missing.length === 0 && <p className="mb-3 text-ok">{t("ui.readyText", L)}</p>}
          <ul className="mb-4 grid gap-2">
            {sv.docs.map((d) => {
              const on = !!s.checked[checkedKey(d)];
              const doc = DOCS[d];
              return (
                <li key={d}>
                  <button
                    className={`w-full rounded-card border px-4 py-3 text-start ${on ? "border-primary bg-ok-bg" : "border-line bg-surface"}`}
                    onClick={() => patch({ checked: { ...s.checked, [checkedKey(d)]: !on } })}
                    aria-pressed={on}
                  >
                    <span className="font-bold">
                      {on ? t("ui.have", L) : t("ui.need", L)}: {t(doc.name, L)}
                    </span>
                    <span className="mt-1 block text-sm text-muted">{t(doc.note, L)}</span>
                    {!on && (
                      <span className="mt-2 block text-sm">
                        {t("ui.where", L)}: {t(doc.hint, L)}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
          <button className="mb-4 text-sm font-bold text-muted underline" onClick={() => {
            const next = { ...s.checked };
            sv.docs.forEach((d) => delete next[checkedKey(d)]);
            patch({ checked: next });
          }}>
            {t("ui.clear", L)}
          </button>

          <h2 className="mb-2 text-lg font-bold">{t(sv.title, L)}</h2>
          <ol className="mb-4 grid gap-2">
            {sv.steps.map((step, i) => (
              <li key={i} className="rounded-card bg-surface px-4 py-3">
                <span className="font-bold text-primary">{i + 1}. </span>
                {t(step, L)}
              </li>
            ))}
          </ol>

          <div className="mb-4 grid gap-2">
            {sv.id === "digital" ? (
              <>
                <FrameButton className="bg-primary text-primary-fg" title="AusweisApp" url="https://www.ausweisapp.bund.de/" onOpen={openFrame} />
                <FrameButton className="border border-line bg-surface" title="BundID" url="https://id.bund.de/" onOpen={openFrame} />
                <FrameButton className="border border-line bg-surface" title="Personalausweisportal" url="https://www.personalausweisportal.de/" onOpen={openFrame} />
              </>
            ) : (
              <FrameButton className="bg-primary text-primary-fg" title={t("ui.book", L)} url={terminSearch(city)} onOpen={openFrame} />
            )}
            <FrameButton className="border border-line bg-surface" title={t("ui.forms", L)} url={cityFormsSearch(city)} onOpen={openFrame} />
            <FrameButton className="border border-line bg-surface" title={t("ui.site", L)} url={cityWebsite(city)} onOpen={openFrame} />
          </div>
          <p className="mb-4 text-sm text-muted">{t("ui.unverified", L)}</p>

          <h2 className="mb-2 text-lg font-bold">{t("ui.phrases", L)}</h2>
          <ul className="grid gap-2">
            {PHRASES.map((p) => (
              <li key={p.id} className="rounded-card border border-line bg-surface px-4 py-3">
                <p className="font-bold">{p.de}</p>
                <p className="text-sm text-muted">{t(p.tr, L)}</p>
                <button className="mt-2 inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={() => speak(p.id, p.de)}>
                  <Volume2 className="size-5" aria-hidden />
                  {t("ui.listen", L)}
                </button>
                <p role="status" className="text-sm text-muted empty:hidden">
                  {speechFailed === p.id ? t("ui.speechUnavailable", L) : null}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "letter" && (
        <section>
          <p className="mb-3 text-muted">{t("ui.letterHelp", L)}</p>
          <Suspense fallback={<p role="status" className="text-muted">{t("ui.loading", L)}</p>}>
            <PhotoUploader lang={L} />
          </Suspense>
          <textarea
            className="mb-3 min-h-40 w-full rounded-card border border-line bg-surface p-3"
            placeholder={t("ui.placeholder", L)}
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
          />
          <h2 className="mb-2 font-bold">{t("ui.found", L)}</h2>
          {hits.length === 0 ? (
            <p className="mb-4 text-sm text-muted">{t("ui.none", L)}</p>
          ) : (
            <ul className="mb-4 grid gap-2">
              {hits.map((g) => (
                <li key={g.de} className="rounded-card bg-warn-bg px-4 py-3">
                  <p className="font-bold text-warn">{g.de} — {t(g.tr, L)}</p>
                  <p className="text-sm">{t(g.why, L)}</p>
                </li>
              ))}
            </ul>
          )}
          <a
            className="mb-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card bg-primary font-bold text-primary-fg"
            href={`mailto:?subject=${encodeURIComponent("Rückfrage zu meinem Schreiben")}&body=${encodeURIComponent(letter)}`}
          >
            <Mail className="size-5" aria-hidden />
            {t("ui.mail", L)}
          </a>
          <h2 className="mb-2 text-lg font-bold">{t("ui.words", L)}</h2>
          <ul className="grid gap-2">
            {GLOSSARY.map((g) => (
              <li key={g.de} className="rounded-card border border-line bg-surface px-4 py-3">
                <p className="font-bold">{g.de}</p>
                <p>{t(g.tr, L)}</p>
                <p className="text-sm text-muted">{t(g.why, L)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-bold text-warn">{t("ui.warn", L)}</p>
        </section>
      )}

      {tab === "notes" && (
        <section>
          <p className="mb-3 text-muted">{t("ui.notesHelp", L)}</p>
          <form
            className="mb-4 grid gap-2 rounded-card border border-line bg-surface p-4"
            onSubmit={(e) => {
              e.preventDefault();
              addNote();
            }}
          >
            <input
              className="min-h-11 rounded-lg border border-line bg-bg px-3"
              placeholder={t("ui.noteTitle", L)}
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
            />
            <textarea
              className="min-h-24 rounded-lg border border-line bg-bg p-3"
              placeholder={t("ui.noteBody", L)}
              value={draftBody}
              onChange={(e) => setDraftBody(e.target.value)}
            />
            <button className="min-h-12 rounded-card bg-primary font-bold text-primary-fg" type="submit">
              {t("ui.add", L)}
            </button>
            <label className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-card border border-line font-bold">
              {t("ui.photoAdd", L)}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={(e) => {
                  onPhoto(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {photoError && <p className="text-sm font-bold text-warn">{photoError}</p>}
          </form>
          {s.notes.length === 0 && <p className="text-muted">{t("ui.noNotes", L)}</p>}
          <ul className="grid gap-3">
            {s.notes.map((n) => (
              <li key={n.id} className="rounded-card border border-line bg-surface p-4">
                <p className="font-bold">{n.title}</p>
                {n.body && <p className="mt-1 whitespace-pre-wrap">{n.body}</p>}
                {n.image && <img src={n.image} alt="" className="mt-2 max-h-48 rounded-lg" />}
                <button
                  className="mt-2 font-bold text-warn"
                  onClick={() => patch({ notes: s.notes.filter((x) => x.id !== n.id) })}
                >
                  {t("ui.del", L)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "help" && (
        <section>
          <CityBar city={city} L={L} onChange={() => { setTab("home"); setPicking(true); }} />
          <p className="mb-4">{t("ui.helpText", L)}</p>
          <div className="mb-4 grid gap-2">
            <FrameButton className="border border-line bg-surface" title={t("help.caritas", L)} url="https://www.caritas.de/" onOpen={openFrame} />
            <FrameButton className="border border-line bg-surface" title={t("help.diakonie", L)} url="https://www.diakonie.de/" onOpen={openFrame} />
            <FrameButton className="border border-line bg-surface" title={t("help.awo", L)} url="https://awo.org/" onOpen={openFrame} />
          </div>
          <FrameButton className="mb-3 bg-primary text-primary-fg" title={`${t("ui.advice", L)} · ${cityDisplayName(city, L)}`} url={adviceSearch(city)} onOpen={openFrame} />
          <FrameButton className="mb-3 border border-line bg-surface" title={t("ui.book", L)} url={terminSearch(city)} onOpen={openFrame} />
          <FrameButton className="mb-3 border border-line bg-surface" title={t("ui.forms", L)} url={cityFormsSearch(city)} onOpen={openFrame} />
          <FrameButton className="border border-line bg-surface" title={t("ui.site", L)} url={cityWebsite(city)} onOpen={openFrame} />
          <Settings s={s} patch={patch} L={L} />
          <p className="mt-4 text-sm text-muted">{t("ui.disclaimer", L)} {t("ui.warn", L)}</p>
        </section>
      )}

      {picking && (
        <Modal onClose={() => setPicking(false)} labelledBy="city-picker-title" className="m-0 h-full max-h-none w-full max-w-none p-0">
          <div className="mx-auto flex h-full w-full max-w-xl flex-col">
            <div className="sticky top-0 z-10 border-b border-line bg-bg px-4 pb-3 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="city-picker-title" className="text-lg font-bold">{t("ui.city", L)}</h2>
                <button className="min-h-11 font-bold text-primary" onClick={() => setPicking(false)}>
                  {t("ui.back", L)}
                </button>
              </div>
              <div className="relative mb-2">
                <Search className="pointer-events-none absolute start-3 top-3 size-5 text-muted" aria-hidden />
                <input
                  data-autofocus
                  aria-label={t("ui.pickCity", L)}
                  className="min-h-12 w-full rounded-card border border-line bg-surface ps-10 pe-3"
                  placeholder={t("ui.pickCity", L)}
                  value={cityQuery}
                  onChange={(e) => setCityQuery(e.target.value)}
                />
              </div>
              <label className="block text-sm">
                {t("ui.kreis", L)}
                <select className="mt-1 min-h-11 w-full rounded-card border border-line bg-surface px-3" value={kreis} onChange={(e) => setKreis(e.target.value)}>
                  <option value="all">{t("ui.all", L)}</option>
                  {kreise.map((k) => (
                    <option key={k} value={k}>{k}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex-1 overflow-auto px-4 py-3">
              {filtered.length === 0 && <p>{t("ui.empty", L)}</p>}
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
                      <span className="font-bold">{cityDisplayName(c, L)}</span>
                      <span className="block text-sm text-muted">PLZ {c.plz} · {c.kreis}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Modal>
      )}
      </main>

      <Footer lang={L} onCookieSettings={() => setCookieSettingsOpen(true)} />
      {consentLoaded && (
        <CookieBanner
          consent={cookieConsent}
          lang={L}
          onAccept={acceptAllCookies}
          onReject={rejectOptionalCookies}
          onSettings={() => setCookieSettingsOpen(true)}
        />
      )}
      <CookieSettings
        open={cookieSettingsOpen}
        consent={cookieConsent}
        lang={L}
        onSave={saveConsent}
        onClose={() => setCookieSettingsOpen(false)}
      />
      <WebView />

      <BottomNav active={tab} onSelect={setTab} lang={L} />
    </div>
  );
}

function FrameButton({ title, url, onOpen, className }: { title: string; url: string; onOpen: (v: { url: string; title: string }) => void; className: string }) {
  return (
    <button type="button" className={`inline-flex min-h-12 w-full items-center justify-center rounded-card px-4 font-bold ${className}`} onClick={() => onOpen({ url, title })}>
      {title}
    </button>
  );
}

function CityBar({ city, L, onChange }: { city: City; L: Lang; onChange: () => void }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3 rounded-card bg-soft px-4 py-3">
      <div>
        <p className="text-sm text-muted">{t("ui.city", L)}</p>
        <p className="font-bold">{cityDisplayName(city, L)}</p>
        <p className="text-sm">PLZ {city.plz}</p>
        <OfficeContact city={city} L={L} />
      </div>
      <button className="min-h-11 font-bold text-primary" onClick={onChange}>
        {t("ui.change", L)}
      </button>
    </div>
  );
}

function OfficeContact({ city, L }: { city: City; L: Lang }) {
  const office = officeFor(city.name);
  if (!office) return null;
  return (
    <div className="mt-2 text-sm">
      <p className="font-bold">{t("ui.office", L)}</p>
      <address className="not-italic" lang="de">
        {office.name}<br />
        {office.street}, {office.postalCode} {office.locality}
      </address>
      <a className="inline-flex min-h-11 items-center font-bold text-primary underline" href={telHref(office.phone)} dir="ltr">
        {t("ui.call", L)}: {office.phone}
      </a>
      {office.kind === "cityHall" && <p className="text-muted">{t("ui.officeCityHall", L)}</p>}
      <p className="text-xs text-muted">
        {t("ui.officeSource", L)} {office.checked}: <a className="underline" href={office.source} target="_blank" rel="noreferrer">{new URL(office.source).hostname}</a>
      </p>
    </div>
  );
}

function Settings({ s, patch, L }: { s: Saved; patch: (p: Partial<Saved>) => void; L: Lang }) {
  return (
    <div className="mt-6 rounded-card border border-line bg-surface p-4">
      <p className="mb-2 font-bold">{t("ui.size", L)}</p>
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
      <p className="mb-2 font-bold">{t("ui.theme", L)}</p>
      <div className="flex gap-2">
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "light" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "light" })}>
          <Sun className="size-4" aria-hidden /> {t("ui.light", L)}
        </button>
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "dark" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "dark" })}>
          <Moon className="size-4" aria-hidden /> {t("ui.dark", L)}
        </button>
        <button className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "contrast" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "contrast" })}>
          <Contrast className="size-4" aria-hidden /> {t("ui.contrast", L)}
        </button>
      </div>
    </div>
  );
}

