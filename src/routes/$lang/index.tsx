import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/HomePage";
import { isLang } from "@/lib/i18n";
import { localeLinks } from "@/lib/site";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => ({ links: localeLinks(isLang(params.lang) ? params.lang : "de") }),
  component: LangHome,
});

function LangHome() {
  const { lang } = Route.useParams();
  return <HomePage lang={isLang(lang) ? lang : "de"} />;
}
