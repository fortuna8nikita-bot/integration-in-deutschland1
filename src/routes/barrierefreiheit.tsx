import { createFileRoute } from "@tanstack/react-router";
import { Barrierefreiheit } from "@/pages/Barrierefreiheit";
import { useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/barrierefreiheit")({
  component: BarrierefreiheitRoute,
});

function BarrierefreiheitRoute() {
  const lang = useLangStore((state) => state.lang);
  return <Barrierefreiheit lang={lang} />;
}
