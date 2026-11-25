import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LegalLinks } from "@/components/legal-chrome";
import { type Lang } from "@/data/content";
import { LEGAL_PAGES, LEGAL_UI, type LegalSlug } from "@/data/legal";

export const Route = createFileRoute("/recht/$slug")({ component: LegalPage });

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

function isSlug(value: string): value is LegalSlug {
  return value === "datenschutz" || value === "nutzung" || value === "impressum";
}

function LegalPage() {
  const { slug } = Route.useParams();
  const [lang, setLang] = useState<Lang>("de");

  useEffect(() => {
    const next = readLang();
    setLang(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  }, []);

  if (!isSlug(slug)) {
    return (
      <main className="mx-auto min-h-screen max-w-xl px-4 py-6">
        <Link to="/" className="font-bold text-primary underline">
          {LEGAL_UI.backHome[lang]}
        </Link>
      </main>
    );
  }

  const page = LEGAL_PAGES[slug];

  return (
    <main className="mx-auto min-h-screen max-w-xl overflow-x-hidden px-4 py-6">
      <Link to="/" className="font-bold text-primary underline">
        {LEGAL_UI.backHome[lang]}
      </Link>
      <h1 className="mb-4 mt-3 text-2xl font-bold">{page.title[lang]}</h1>
      <div className="grid gap-4">
        {page.sections[lang].map((section) => (
          <section key={section.h} className="rounded-card border border-line bg-surface p-4">
            <h2 className="mb-2 font-bold">{section.h}</h2>
            {section.body.split("\n\n").map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="mb-2 last:mb-0">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
      <LegalLinks lang={lang} />
    </main>
  );
}
