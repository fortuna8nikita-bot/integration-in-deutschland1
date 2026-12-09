import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  Mail,
  Search,
  Sun,
  Moon,
  Contrast,
  Printer,
  Volume2,
  X,
} from "lucide-react";
import { BottomNav, type AppTab } from "@/components/BottomNav";
import { CITIES, adviceSearch, cityDisplayName, cityFormsSearch, cityWebsite, searchCities, terminSearch, type City } from "@/data/cities";
import { DOCS, GLOSSARY, PHRASES, SERVICES, type ServiceId } from "@/data/content";
import { isLang, Lang, LANGS, t, useLangStore } from "@/lib/i18n";
import { langFromPathname, withLocale } from "@/lib/locale-path";
import { WebView } from "@/components/WebView";
import { openUrl } from "@/lib/webview";
import { CookieBanner } from "@/components/CookieBanner";
import { CookieSettings } from "@/components/CookieSettings";
import { createConsent, loadConsent, type CookieConsent } from "@/lib/cookie-consent";
import { Footer } from "@/components/Footer";
import { Impressum } from "@/pages/Impressum";
import { Datenschutz } from "@/pages/Datenschutz";
import { AGB } from "@/pages/AGB";
import { CookieRichtlinie } from "@/pages/CookieRichtlinie";
import { Barrierefreiheit } from "@/pages/Barrierefreiheit";
import type { LegalPageId } from "@/pages/types";
import { calculateMoveInDeadline, formatDateOnly } from "@/lib/move-in-deadline";
import { EMERGENCY_NUMBERS, officeByCityName } from "@/data/city-offices";
import { CityOfficeCard } from "@/components/CityOfficeCard";
import { postNative } from "@/lib/native-bridge";
import { LetterComposer } from "@/components/LetterComposer";
import { checklistCount } from "@/lib/checklist";
import { deadlineIcs, downloadIcs, notificationsAllowed, notifyDeadlineOnce, requestDeadlineNotifications } from "@/lib/calendar-ics";
import { cacheSelectedCity, registerOfflineWorker } from "@/lib/offline";
import { LETTER_TEMPLATES } from "@/lib/letter-templates";

const PhotoUploader = lazy(async () => {
  const module = await import("@/components/PhotoUploader");
  return { default: module.PhotoUploader };
});

export const Route = createFileRoute("/")({
  head: () => ({ links: [{ rel: "canonical", href: "/de" }] }),
  component: HomeRoute,
});

function HomeRoute() {
  return <HomePage />;
}

const KEY = "bb-helfer-v1";
const OFFLINE_CACHE_KEY = "bb-helfer-offline-v1";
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
    const offlineRaw = localStorage.getItem(OFFLINE_CACHE_KEY);
    const offline = offlineRaw
      ? JSON.parse(offlineRaw) as { city?: { cityName?: string }; checklist?: Partial<Saved> }
      : null;
    const cached = offline?.checklist;
    const cityName = localStorage.getItem(CITY_KEY) ?? saved.cityName ?? offline?.city?.cityName ?? empty.cityName;
    return {
      ...empty,
      service: saved.service ?? cached?.service ?? empty.service,
      checked: saved.checked ?? cached?.checked ?? empty.checked,
      moveIn: saved.moveIn ?? cached?.moveIn ?? empty.moveIn,
      ...saved,
      cityName,
    };
  } catch {
    return empty;
  }
}

export function HomePage({
  initialCityName,
  initialService,
}: { initialCityName?: string; initialService?: ServiceId } = {}) {
  const [ready, setReady] = useState(false);
  const [nativeShell, setNativeShell] = useState(false);
  const [s, setS] = useState<Saved>(() => (
    {
      ...empty,
      ...(initialCityName ? { cityName: initialCityName } : {}),
      ...(initialService ? { service: initialService } : {}),
    }
  ));
  const [tab, setTab] = useState<Tab>("home");
  const [cityQuery, setCityQuery] = useState("");
  const [kreis, setKreis] = useState("all");
  const [picking, setPicking] = useState(false);
  const [letter, setLetter] = useState("");
  const [selectedLetterTemplate, setSelectedLetterTemplate] = useState("");
  const [templateSubject, setTemplateSubject] = useState("");
  const [templateBody, setTemplateBody] = useState("");
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [audioNotice, setAudioNotice] = useState("");
  const [guideOpen, setGuideOpen] = useState(true);
  const [cookieConsent, setCookieConsent] = useState<CookieConsent | null>(null);
  const [consentLoaded, setConsentLoaded] = useState(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState(false);
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);
  const [notifyOn, setNotifyOn] = useState(false);

  const storeLang = useLangStore((store) => store.lang);
  const setLang = useLangStore((store) => store.setLang);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const L = langFromPathname(pathname) ?? storeLang;

  function closeGuide() {
    setGuideOpen(false);
    try {
      localStorage.setItem(GUIDE_KEY, "true");
    } catch {
      return;
    }
  }

  useEffect(() => {
    const native = Boolean((window as Window & { ReactNativeWebView?: unknown }).ReactNativeWebView);
    setNativeShell(native);
  }, []);

  useEffect(() => {
    const loaded = load();
    setS({
      ...loaded,
      ...(initialCityName ? { cityName: initialCityName } : {}),
      ...(initialService ? { service: initialService } : {}),
    });
    setReady(true);
    try {
      if (localStorage.getItem(GUIDE_KEY) === "true" || localStorage.getItem(LEGACY_GUIDE_KEY) === "1") setGuideOpen(false);
    } catch {
      return;
    }
  }, [initialCityName, initialService]);

  useEffect(() => {
    setCookieConsent(loadConsent());
    setConsentLoaded(true);
  }, []);

  const due = calculateMoveInDeadline(s.moveIn);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(s));
    localStorage.setItem(CITY_KEY, s.cityName);
    const selected = officeByCityName(s.cityName);
    postNative({
      type: "warmup",
      cityName: s.cityName,
      slug: selected?.slug ?? "",
      offlineData: {
        checklist: {
          service: s.service,
          checked: s.checked,
          moveIn: s.moveIn,
          services: SERVICES.map((service) => ({
            id: service.id,
            title: t(service.title, L),
            sub: t(service.sub, L),
            steps: service.steps.map((step) => t(step, L)),
            docs: service.docs.map((id) => {
              const doc = DOCS[id];
              return {
                id,
                name: t(doc.name, L),
                note: t(doc.note, L),
                hint: t(doc.hint, L),
              };
            }),
          })),
        },
        glossary: GLOSSARY.map((item) => ({
          id: item.id,
          term: item.de,
          translation: t(item.tr, L),
          explanation: t(item.why, L),
        })),
      },
    });
    postNative({ type: "ready" });
    cacheSelectedCity({
      cityName: s.cityName,
      slug: selected?.slug ?? "",
      address: selected ? `${selected.buergeramt.street}, ${selected.buergeramt.zip} ${selected.buergeramt.place}` : "",
      phone: selected?.buergeramt.phone ?? "",
      hours: selected ? selected.buergeramt.hours[L] : "",
      url: selected?.buergeramt.url ?? "",
      emergency: EMERGENCY_NUMBERS.map((item) => ({ phone: item.phone, label: item.labelDe })),
    });
  }, [s, ready, L]);

  useEffect(() => {
    registerOfflineWorker();
    setNotifyOn(notificationsAllowed());
  }, []);

  useEffect(() => {
    if (!ready || !due) return;
    const taskId = s.service ? `deadline-${s.service}` : "deadline-anmeldung";
    const selectedService = s.service ? SERVICES.find((service) => service.id === s.service) : null;
    const taskLabel = selectedService ? t(selectedService.title, L) : t("ui.services", L);
    postNative({ type: "scheduleDeadline", isoDate: due.date, cityName: s.cityName, taskId, taskLabel });
    if (due.days <= 0) notifyDeadlineOnce(`${due.date}:${s.cityName}`, t("ui.late", L), `${formatDateOnly(due.date, L)} · ${s.cityName}`);
  }, [ready, due, s.cityName, s.service, L]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.size = s.size;
    document.documentElement.classList.toggle("dark", s.theme === "dark");
    document.documentElement.classList.toggle("contrast", s.theme === "contrast");
  }, [s.size, s.theme, ready]);

  const sv = SERVICES.find((x) => x.id === s.service) ?? null;
  const city = CITIES.find((c) => c.name === s.cityName) ?? CITIES[0];
  const office = officeByCityName(city.name);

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

  function chooseLetterTemplate(id: string) {
    const template = LETTER_TEMPLATES.find((item) => item.id === id);
    setSelectedLetterTemplate(template?.id ?? "");
    setTemplateSubject(template?.subject ?? "");
    setTemplateBody(template?.body ?? "");
  }

  const hits = useMemo(() => {
    const text = letter.toLowerCase();
    return GLOSSARY.filter((g) => text.includes(g.de.toLowerCase()));
  }, [letter]);

  function speak(phraseText: string) {
    setAudioNotice("");
    if (typeof window === "undefined" || typeof window.speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined") {
      setAudioNotice(t("ui.audioUnavailable", L));
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phraseText);
      utterance.lang = "de-DE";
      utterance.rate = 0.92;
      utterance.onerror = () => setAudioNotice(t("ui.audioUnavailable", L));
      window.speechSynthesis.speak(utterance);
    } catch {
      setAudioNotice(t("ui.audioUnavailable", L));
    }
  }

  function addNote(image?: string) {
    const title = draftTitle.trim();
    const body = draftBody.trim();
    if (!title && !body && !image) return;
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
    if (!file || !file.type.startsWith("image/")) return;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const maxEdge = 1280;
      const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext("2d");
      if (!context) {
        URL.revokeObjectURL(objectUrl);
        setPhotoError(t("ui.photoBig", L));
        return;
      }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      const data = canvas.toDataURL("image/jpeg", 0.72);
      if (data.length > 700_000) {
        setPhotoError(t("ui.photoBig", L));
        return;
      }
      addNote(data);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setPhotoError(t("ui.photoBig", L));
    };
    image.src = objectUrl;
  }

  const checkedKey = (id: string) => (sv ? `${sv.id}:${id}` : id);
  const missing = sv ? sv.docs.filter((d) => !s.checked[checkedKey(d)]) : [];

  function saveCalendar() {
    if (!due) return;
    downloadIcs(
      `frist-${due.date}.ics`,
      deadlineIcs({
        uid: `anmeldung-${due.date}-${city.name}@brandenburg-helfer`,
        title: t("deadline.icsTitle", L),
        date: due.date,
        description: `${city.name}. ${t("letter.disclaimer", L)}`,
      }),
    );
  }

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
    <div className={nativeShell
      ? "native-shell mx-auto min-h-screen max-w-xl px-4 pb-28 pt-6"
      : "web-shell mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-6 md:px-8"}>
      <a className="skip-link" href="#main">{t("ui.skip", L)}</a>
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">{t("ui.app", L)}</p>
          <h1 className="text-2xl font-bold leading-tight">
            {tab === "home" && sv ? t(sv.title, L) : tab === "home" ? t("ui.services", L) : labelFor(tab, L)}
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {!nativeShell && (
            <button type="button" className="inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={() => window.print()} aria-label={t("ui.print", L)}>
              <Printer className="size-5" aria-hidden />
              <span className="hidden md:inline">{t("ui.print", L)}</span>
            </button>
          )}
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
              onChange={(e) => {
                const next = e.target.value;
                if (!isLang(next)) return;
                setLang(next);
                void navigate({ href: withLocale(pathname, next) });
              }}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </label>
        </div>
      </header>

      {!nativeShell && (
        <BottomNav active={tab} onSelect={setTab} lang={L} placement="top" />
      )}

      <main id="main" tabIndex={-1}>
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
          <p className="mb-4 text-sm text-muted">{t("ui.savedLocal", L)}</p>
          {due && (
            <div className={`mb-4 rounded-card px-4 py-3 text-sm font-bold ${due.days < 0 ? "bg-warn-bg text-warn" : "bg-soft text-primary"}`} role="status">
              <p>
                {t("ui.remind", L)}: {formatDateOnly(due.date, L)} ·{" "}
                {due.days < 0 ? t("ui.late", L) : due.days === 0 ? t("ui.today", L) : `${due.days} ${t("ui.daysLeft", L)}`}
              </p>
              <div className="mt-2 grid gap-2 font-bold">
                <button className="min-h-11 rounded-card border border-line bg-surface text-fg" type="button" onClick={saveCalendar}>{t("deadline.ics", L)}</button>
                <button className="min-h-11 rounded-card border border-line bg-surface text-fg" type="button" onClick={() => { void requestDeadlineNotifications().then(setNotifyOn); }}>
                  {notifyOn ? t("deadline.notifyOn", L) : t("deadline.notify", L)}
                </button>
              </div>
              <p className="mt-2 text-sm font-normal">{t("deadline.notifyHint", L)}</p>
            </div>
          )}
          <CityBar city={city} L={L} onChange={() => setPicking(true)} />
          {office && <CityOfficeCard office={office} lang={L} />}
          <ul className="grid gap-3">
            {SERVICES.map((service) => {
              const progress = checklistCount(service.docs, s.checked, service.id);
              const overdue = (service.id === "anmeldung" || service.id === "ummeldung") && due !== null && due.days < 0;
              return (
              <li key={service.id}>
                <button
                  className="w-full rounded-card border border-line bg-surface px-4 py-4 text-start shadow-none"
                  onClick={() => {
                    patch({ service: service.id });
                    setTab("home");
                  }}
                >
                  <span className="block text-lg font-bold">{t(service.title, L)}</span>
                  <span className="mt-1 block text-sm text-muted">{t(service.sub, L)}</span>
                  <span className="mt-2 block text-sm font-bold">{progress.done} {t("ui.of", L)} {progress.total}</span>
                  {overdue && <span className="mt-1 block text-sm font-bold text-warn">{t("ui.late", L)}</span>}
                </button>
              </li>
              );
            })}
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
          {office && <CityOfficeCard office={office} lang={L} />}
          {(sv.id === "ummeldung" || sv.id === "anmeldung") && (
            <div className="mb-4 block rounded-card border border-line bg-surface p-4">
              <label>
                <span className="mb-2 block font-bold">{t("ui.move", L)}</span>
                <input
                  type="date"
                  className="min-h-11 w-full rounded-lg border border-line bg-bg px-3"
                  value={s.moveIn}
                  onChange={(e) => patch({ moveIn: e.target.value })}
                />
              </label>
              {due && (
                <span className="mt-2 block text-sm" role="status">
                  {t("ui.remind", L)}: {formatDateOnly(due.date, L)}
                  {due.days < 0 ? ` — ${t("ui.late", L)}` : due.days === 0 ? ` — ${t("ui.today", L)}` : ` — ${due.days} ${t("ui.daysLeft", L)}`}
                </span>
              )}
              <span className="mt-2 grid gap-2">
                <button className="min-h-11 rounded-card border border-line font-bold" type="button" onClick={saveCalendar} disabled={!due}>{t("deadline.ics", L)}</button>
                <button className="min-h-11 rounded-card border border-line font-bold" type="button" onClick={() => { void requestDeadlineNotifications().then(setNotifyOn); }}>
                  {notifyOn ? t("deadline.notifyOn", L) : t("deadline.notify", L)}
                </button>
                <span className="text-sm font-normal text-muted">{t("deadline.notifyHint", L)}</span>
              </span>
            </div>
          )}

          <h2 className="mb-2 text-lg font-bold">
            {checklistCount(sv.docs, s.checked, sv.id).done} {t("ui.of", L)} {sv.docs.length}
            {" · "}
            {missing.length === 0 ? t("ui.ready", L) : t("ui.missing", L)}
          </h2>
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
          {audioNotice && <p className="mb-2 text-sm font-bold text-warn" role="status">{audioNotice}</p>}
          <ul className="grid gap-2">
            {PHRASES.map((p) => (
              <li key={p.id} className="rounded-card border border-line bg-surface px-4 py-3">
                <p className="font-bold">{p.de}</p>
                <p className="text-sm text-muted">({t(p.pron, L)})</p>
                <p className="mt-1 text-sm text-muted">{t(p.tr, L)}</p>
                <button className="mt-2 inline-flex min-h-11 items-center gap-2 font-bold text-primary" onClick={() => speak(p.de)}>
                  <Volume2 className="size-5" aria-hidden />
                  {t("ui.listen", L)}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "letter" && (
        <section>
          <LetterComposer lang={L} place={city.name} />
          <p className="mb-3 text-muted">{t("ui.letterHelp", L)}</p>
          <section className="mb-6 rounded-card border border-line bg-surface p-4">
            <h2 className="mb-2 text-lg font-bold">{t("ui.emailTemplates", L)}</h2>
            <p className="mb-3 text-sm text-muted">{t("ui.emailTemplatesHelp", L)}</p>
            <label className="mb-3 block">
              <span className="mb-1 block font-bold">{t("ui.chooseTemplate", L)}</span>
              <select
                className="min-h-11 w-full rounded-lg border border-line bg-bg px-3"
                value={selectedLetterTemplate}
                onChange={(event) => chooseLetterTemplate(event.target.value)}
              >
                <option value="">{t("ui.chooseTemplate", L)}</option>
                {LETTER_TEMPLATES.map((template) => (
                  <option key={template.id} value={template.id}>{t(template.labelKey, L)}</option>
                ))}
              </select>
            </label>
            {selectedLetterTemplate && (
              <>
                <label className="mb-3 block">
                  <span className="mb-1 block font-bold">{t("ui.emailSubject", L)}</span>
                  <input
                    className="min-h-11 w-full rounded-lg border border-line bg-bg px-3"
                    value={templateSubject}
                    onChange={(event) => setTemplateSubject(event.target.value)}
                  />
                </label>
                <label className="mb-3 block">
                  <span className="mb-1 block font-bold">{t("ui.emailText", L)}</span>
                  <textarea
                    className="min-h-40 w-full rounded-card border border-line bg-bg p-3"
                    value={templateBody}
                    onChange={(event) => setTemplateBody(event.target.value)}
                  />
                </label>
                <p className="mb-3 text-sm text-muted">{t("ui.templateNotice", L)}</p>
                <a
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-card bg-primary font-bold text-primary-fg"
                  href={`mailto:?subject=${encodeURIComponent(templateSubject)}&body=${encodeURIComponent(templateBody)}`}
                >
                  <Mail className="size-5" aria-hidden />
                  {t("ui.openTemplateEmail", L)}
                </a>
              </>
            )}
          </section>
          <Suspense fallback={<p className="mb-3 text-sm text-muted">{t("upload.choose", L)}</p>}>
            <PhotoUploader lang={L} />
          </Suspense>
          <label className="mb-3 block">
            <span className="mb-1 block font-bold">{t("ui.letter", L)}</span>
            <textarea
              className="min-h-40 w-full rounded-card border border-line bg-surface p-3"
              placeholder={t("ui.placeholder", L)}
              value={letter}
              onChange={(e) => setLetter(e.target.value)}
            />
          </label>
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
            <label>
              <span className="mb-1 block text-sm font-bold">{t("ui.noteTitle", L)}</span>
              <input
                className="min-h-11 w-full rounded-lg border border-line bg-bg px-3"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
              />
            </label>
            <label>
              <span className="mb-1 block text-sm font-bold">{t("ui.noteBody", L)}</span>
              <textarea
                className="min-h-24 w-full rounded-lg border border-line bg-bg p-3"
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
              />
            </label>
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
                onChange={(e) => onPhoto(e.target.files?.[0])}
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
                {n.image && <img src={n.image} alt={n.title || t("ui.photoAdd", L)} className="mt-2 max-h-48 rounded-lg" />}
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
          {office && <CityOfficeCard office={office} lang={L} />}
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
        <div className="fixed inset-0 z-30 flex justify-center bg-bg" role="dialog" aria-modal="true" aria-labelledby="city-picker-title">
          <div className="flex h-full w-full max-w-xl flex-col">
            <div className="sticky top-0 z-10 border-b border-line bg-bg px-4 pb-3 pt-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 id="city-picker-title" className="text-lg font-bold">{t("ui.city", L)}</h2>
                <button className="min-h-11 font-bold text-primary" onClick={() => setPicking(false)}>
                  {t("ui.back", L)}
                </button>
              </div>
              <div className="relative mb-2">
                <Search className="pointer-events-none absolute start-3 top-3 size-5 text-muted" aria-hidden />
                <label className="block">
                  <span className="sr-only">{t("ui.pickCity", L)}</span>
                  <input
                    autoFocus
                    className="min-h-12 w-full rounded-card border border-line bg-surface ps-10 pe-3"
                    placeholder={t("ui.pickCity", L)}
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                  />
                </label>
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
        </div>
      )}

      <Footer lang={L} onLegal={setLegalPage} onCookieSettings={() => setCookieSettingsOpen(true)} />
      </main>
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
      {legalPage === "impressum" && <Impressum lang={L} onClose={() => setLegalPage(null)} />}
      {legalPage === "privacy" && <Datenschutz lang={L} onClose={() => setLegalPage(null)} />}
      {legalPage === "terms" && <AGB lang={L} onClose={() => setLegalPage(null)} />}
      {legalPage === "cookies" && <CookieRichtlinie lang={L} onClose={() => setLegalPage(null)} />}
      {legalPage === "a11y" && <Barrierefreiheit lang={L} onClose={() => setLegalPage(null)} />}
      <WebView />

      {nativeShell && (
        <BottomNav active={tab} onSelect={setTab} lang={L} />
      )}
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
      </div>
      <button className="min-h-11 font-bold text-primary" onClick={onChange}>
        {t("ui.change", L)}
      </button>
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
            type="button"
            key={size}
            aria-pressed={s.size === size}
            className={`min-h-11 flex-1 rounded-lg border font-bold ${s.size === size ? "border-primary bg-primary text-primary-fg" : "border-line"}`}
            onClick={() => patch({ size })}
          >
            {size === "sm" ? "A" : size === "md" ? "A+" : "A++"}
          </button>
        ))}
      </div>
      <p className="mb-2 font-bold">{t("ui.theme", L)}</p>
      <div className="flex gap-2">
        <button type="button" aria-pressed={s.theme === "light"} className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "light" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "light" })}>
          <Sun className="size-4" aria-hidden /> {t("ui.light", L)}
        </button>
        <button type="button" aria-pressed={s.theme === "dark"} className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "dark" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "dark" })}>
          <Moon className="size-4" aria-hidden /> {t("ui.dark", L)}
        </button>
        <button type="button" aria-pressed={s.theme === "contrast"} className={`inline-flex min-h-11 flex-1 items-center justify-center gap-1 rounded-lg border font-bold ${s.theme === "contrast" ? "border-primary bg-primary text-primary-fg" : "border-line"}`} onClick={() => patch({ theme: "contrast" })}>
          <Contrast className="size-4" aria-hidden /> {t("ui.contrast", L)}
        </button>
      </div>
    </div>
  );
}

