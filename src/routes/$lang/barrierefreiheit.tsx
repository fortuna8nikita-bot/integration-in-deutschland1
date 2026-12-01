import { createFileRoute } from "@tanstack/react-router";
import { Barrierefreiheit } from "@/pages/Barrierefreiheit";
import { isLang, useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/barrierefreiheit")({
  component: BarrierefreiheitRoute,
});

function BarrierefreiheitRoute() {
  const { lang: param } = Route.useParams();
  const stored = useLangStore((state) => state.lang);
  const lang = isLang(param) ? param : stored;
  return <Barrierefreiheit lang={lang} />;
}
