import { createFileRoute } from "@tanstack/react-router";
import { Impressum } from "@/pages/Impressum";
import { isLang, useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/$lang/impressum")({
  component: ImpressumRoute,
});

function ImpressumRoute() {
  const { lang: param } = Route.useParams();
  const stored = useLangStore((state) => state.lang);
  const lang = isLang(param) ? param : stored;
  return <Impressum lang={lang} />;
}
