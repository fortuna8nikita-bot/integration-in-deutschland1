import { createFileRoute } from "@tanstack/react-router";
import { Datenschutz } from "@/pages/Datenschutz";
import { useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/datenschutz")({
  component: DatenschutzRoute,
});

function DatenschutzRoute() {
  const lang = useLangStore((state) => state.lang);
  return <Datenschutz lang={lang} />;
}
