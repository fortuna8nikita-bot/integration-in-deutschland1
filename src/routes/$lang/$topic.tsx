import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { isLang, t, useLangStore } from "@/lib/i18n";
import { SERVICES, type ServiceId } from "@/data/content";
import { CITIES } from "@/data/cities";
import { officeByCityName } from "@/data/city-offices";
import { HomePage } from "@/routes/index";

export const Route = createFileRoute("/$lang/$topic")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  component: TopicRoute,
});

function TopicRoute() {
  const { lang: param, topic } = Route.useParams();
  const stored = useLangStore((state) => state.lang);
  const lang = isLang(param) ? param : stored;
  const service = SERVICES.find((item) => item.id === topic);

  if (!service) {
    return (
      <main className="mx-auto min-h-screen max-w-xl px-4 py-8">
        <h1 className="text-2xl font-bold">{t("office.unknown", lang)}</h1>
        <div className="mt-4 grid gap-2">
          {SERVICES.map((item) => (
            <Link key={item.id} className="min-h-11 rounded-card border border-line bg-surface px-4 py-3 font-bold" to="/$lang/$topic" params={{ lang, topic: item.id }}>
              {t(item.title, lang)}
            </Link>
          ))}
        </div>
      </main>
    );
  }

  return (
    <>
      <nav className="mx-auto max-w-6xl px-4 pt-4" aria-label={t("ui.services", lang)}>
        <ul className="flex flex-wrap gap-2">
          {CITIES.map((city) => (
            <li key={city.name}>
              <Link className="inline-flex min-h-11 items-center rounded-card border border-line bg-surface px-3 font-bold" to="/$lang/$topic/$city" params={{ lang, topic: service.id, city: officeByCityName(city.name)?.slug ?? "" }}>
                {city.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <HomePage initialService={service.id as ServiceId} />
    </>
  );
}
