import { createFileRoute, notFound } from "@tanstack/react-router";
import { isLang } from "@/lib/i18n";
import { SERVICES } from "@/data/content";
import { officeBySlug } from "@/data/city-offices";
import { HomePage } from "@/routes/index";

export const Route = createFileRoute("/$lang/$topic/$city")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  component: TopicCityRoute,
});

function TopicCityRoute() {
  const { topic, city } = Route.useParams();
  const service = SERVICES.find((item) => item.id === topic);
  const cityRecord = officeBySlug(city);

  if (!service || !cityRecord) throw notFound();
  return <HomePage initialCityName={cityRecord.cityName} initialService={service.id} />;
}
