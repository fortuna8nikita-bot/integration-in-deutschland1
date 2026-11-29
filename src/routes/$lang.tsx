import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { useEffect } from "react";
import { isLang, t, useLangStore } from "@/lib/i18n";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLang(params.lang)) throw notFound();
  },
  head: ({ params }) => {
    const lang = isLang(params.lang) ? params.lang : "de";
    return {
      meta: [{ title: t("ui.app", lang) }, { name: "description", content: t("meta.description", lang) }],
    };
  },
  component: LangLayout,
});

function LangLayout() {
  const { lang } = Route.useParams();
  useEffect(() => {
    if (isLang(lang) && useLangStore.getState().lang !== lang) useLangStore.getState().setLang(lang);
  }, [lang]);
  return <Outlet />;
}
