import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
import { isLang, useLangStore, type Lang } from "@/lib/i18n";
import { localeHeadLinks } from "@/lib/locale-path";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params, match }) => ({
    links: localeHeadLinks(params.lang as Lang, match.pathname),
  }),
  component: LangLayout,
});

function LangLayout() {
  const { lang } = Route.useParams();
  const setLang = useLangStore((state) => state.setLang);
  useLayoutEffect(() => {
    if (isLang(lang)) setLang(lang);
  }, [lang, setLang]);
  return <Outlet />;
}
