import { createFileRoute } from "@tanstack/react-router";
import { Impressum } from "@/pages/Impressum";
import { useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/impressum")({
  component: ImpressumRoute,
});

function ImpressumRoute() {
  const lang = useLangStore((state) => state.lang);
  return <Impressum lang={lang} />;
}
