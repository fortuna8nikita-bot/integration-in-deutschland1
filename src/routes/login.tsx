import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { CookieNotice, LegalLinks } from "@/components/legal-chrome";
import { UI, type Lang } from "@/data/content";
import { LEGAL_UI } from "@/data/legal";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";
import { SignedIn, UserButton } from "@/lib/auth/gates";

export const Route = createFileRoute("/login")({ component: LoginPage });

const PREFS_KEY = "bb-helfer-v1";

function readLang(): Lang {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    const code = raw ? (JSON.parse(raw) as { lang?: string }).lang : undefined;
    if (code === "de" || code === "en" || code === "ru" || code === "uk" || code === "ar") return code;
  } catch {
    /* keep German */
  }
  return "de";
}

function LoginPage() {
  const [lang, setLang] = useState<Lang>("de");
  const [mode, setMode] = useState<"in" | "up">("up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accept, setAccept] = useState(false);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const next = readLang();
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  }, []);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!accept) {
      setError(LEGAL_UI.needTerms[lang]);
      return;
    }
    setPending(true);
    setError("");
    const result =
      mode === "up"
        ? await authClient.signUp.email({ email, password, name, callbackURL: "/" })
        : await authClient.signIn.email({ email, password, callbackURL: "/" });
    if (result.error) {
      setError(result.error.message ?? "Error");
      setPending(false);
      return;
    }
    window.location.assign("/");
  }

  async function withProvider(providerId: string) {
    if (!accept) {
      setError(LEGAL_UI.needTerms[lang]);
      return;
    }
    setError("");
    try {
      await signIn(providerId, { callbackURL: "/" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    }
  }

  return (
    <main className="mx-auto min-h-screen max-w-xl overflow-x-hidden px-4 py-6">
      <p className="text-sm font-bold text-primary">{UI.app[lang]}</p>
      <h1 className="mb-2 text-2xl font-bold">{mode === "up" ? LEGAL_UI.signUp[lang] : LEGAL_UI.signIn[lang]}</h1>
      <p className="mb-4 text-sm text-muted">{LEGAL_UI.methods[lang]}</p>
      <CookieNotice lang={lang} />
      <SignedIn>
        <div className="mb-4 rounded-card border border-line bg-surface p-4">
          <UserButton />
        </div>
      </SignedIn>
      {authEnabled ? (
        <>
          <div className="mb-4 grid gap-2">
            {GROK_PROVIDERS.map((provider) => (
              <button
                key={provider.providerId}
                type="button"
                className="min-h-12 rounded-card border border-line bg-surface px-4 font-bold"
                onClick={() => void withProvider(provider.providerId)}
              >
                {LEGAL_UI.with[lang]} {provider.label}
              </button>
            ))}
          </div>
          <p className="mb-3 text-sm text-muted">{LEGAL_UI.orEmail[lang]}</p>
          <form className="grid gap-3" onSubmit={(event) => void onSubmit(event)}>
            {mode === "up" && (
              <label className="grid gap-1 font-bold">
                {LEGAL_UI.name[lang]}
                <input
                  className="min-h-11 rounded-lg border border-line bg-surface px-3 font-normal"
                  value={name}
                  autoComplete="name"
                  required
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
            )}
            <label className="grid gap-1 font-bold">
              {LEGAL_UI.email[lang]}
              <input
                type="email"
                className="min-h-11 rounded-lg border border-line bg-surface px-3 font-normal"
                value={email}
                autoComplete="email"
                required
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="grid gap-1 font-bold">
              {LEGAL_UI.password[lang]}
              <input
                type="password"
                minLength={8}
                className="min-h-11 rounded-lg border border-line bg-surface px-3 font-normal"
                value={password}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                required
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <p className="text-sm text-muted">{LEGAL_UI.passwordHint[lang]}</p>
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 size-5"
                checked={accept}
                onChange={(event) => setAccept(event.target.checked)}
              />
              <span className="text-sm">{LEGAL_UI.accept[lang]}</span>
            </label>
            {error && <p className="text-sm font-bold text-warn">{error}</p>}
            <button type="submit" className="min-h-12 rounded-card bg-primary font-bold text-primary-fg" disabled={pending}>
              {mode === "up" ? LEGAL_UI.signUp[lang] : LEGAL_UI.signIn[lang]}
            </button>
          </form>
          <button
            type="button"
            className="mt-4 min-h-11 font-bold text-primary underline"
            onClick={() => {
              setMode(mode === "up" ? "in" : "up");
              setError("");
            }}
          >
            {mode === "up" ? LEGAL_UI.haveAccount[lang] : LEGAL_UI.newAccount[lang]}
          </button>
        </>
      ) : (
        <p className="rounded-card bg-warn-bg p-4 text-warn">{LEGAL_UI.authOff[lang]}</p>
      )}
      <p className="mt-6">
        <Link to="/" className="font-bold text-primary underline">
          {LEGAL_UI.backHome[lang]}
        </Link>
      </p>
      <LegalLinks lang={lang} />
    </main>
  );
}
