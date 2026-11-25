import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { UI, type Lang } from "@/data/content";
import { LEGAL_UI } from "@/data/legal";

const CONSENT_KEY = "bb-helfer-consent";

function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY) === "necessary";
  } catch {
    return false;
  }
}

export function CookieNotice({ lang }: { lang: Lang }) {
  const [done, setDone] = useState(true);

  useEffect(() => {
    setDone(readConsent());
  }, []);

  function save() {
    try {
      localStorage.setItem(CONSENT_KEY, "necessary");
    } catch {
      /* the choice still closes the notice */
    }
    setDone(true);
  }

  if (done) return null;

  return (
    <section className="mb-4 rounded-card border border-line bg-surface p-4" aria-label={LEGAL_UI.cookieTitle[lang]}>
      <h2 className="mb-2 font-bold">{LEGAL_UI.cookieTitle[lang]}</h2>
      <p className="mb-3 text-sm">{LEGAL_UI.cookieBody[lang]}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-card bg-primary px-4 font-bold text-primary-fg" onClick={save}>
          {LEGAL_UI.necessary[lang]}
        </button>
        <button type="button" className="min-h-11 rounded-card border border-line px-4 font-bold" onClick={save}>
          {LEGAL_UI.understood[lang]}
        </button>
      </div>
    </section>
  );
}

export function LegalLinks({ lang }: { lang: Lang }) {
  const item = "font-bold text-primary underline";
  return (
    <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm" aria-label={UI.imprint[lang]}>
      <Link to="/recht/$slug" params={{ slug: "datenschutz" }} className={item}>
        {UI.privacy[lang]}
      </Link>
      <Link to="/recht/$slug" params={{ slug: "nutzung" }} className={item}>
        {UI.terms[lang]}
      </Link>
      <Link to="/recht/$slug" params={{ slug: "impressum" }} className={item}>
        {UI.imprint[lang]}
      </Link>
      <Link to="/login" className={item}>
        {UI.account[lang]}
      </Link>
    </nav>
  );
}
