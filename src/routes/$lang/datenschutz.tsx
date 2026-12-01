import { createFileRoute } from "@tanstack/react-router";
import { Datenschutz } from "@/pages/Datenschutz";
import { isLang, useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/datenschutz")({
  component: DatenschutzRoute,
});

function DatenschutzRoute() {
  const { lang: param } = Route.useParams();
  const stored = useLangStore((state) => state.lang);
  const lang = isLang(param) ? param : stored;
  return <Datenschutz lang={lang} />;
}
