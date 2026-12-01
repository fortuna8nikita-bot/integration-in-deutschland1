import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { CITY_OFFICES, officeBySlug } from "@/data/city-offices";
import { isLang, t, useLangStore } from "@/lib/i18n";
import { HomePage } from "@/routes/index";

const CITY_KEY = "brandenburg_helfer_city";

export const Route = createFileRoute("/$lang/city/$slug")({
  component: CityDeepLink,
});

function CityDeepLink() {
  const { slug, lang: param } = Route.useParams();
  const stored = useLangStore((state) => state.lang);
  const lang = isLang(param) ? param : stored;
  const office = officeBySlug(slug);

  useEffect(() => {
    if (!office) return;
    try {
      localStorage.setItem(CITY_KEY, office.cityName);
    } catch {
      return;
    }
  }, [office]);

  if (!office) {
    return (
      <main className="mx-auto min-h-screen max-w-xl px-4 py-8">
        <h1 className="mb-3 text-2xl font-bold">{t("office.unknown", lang)}</h1>
        <p className="mb-4 text-sm text-muted">{t("office.unknownHelp", lang)}</p>
        <ul className="grid gap-2">
          {CITY_OFFICES.map((item) => (
            <li key={item.slug}>
              <Link className="block min-h-11 font-bold text-primary underline" to="/$lang/city/$slug" params={{ lang, slug: item.slug }}>
                {item.cityName}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    );
  }

  return <HomePage initialCityName={office.cityName} />;
}
