import { createFileRoute, notFound } from "@tanstack/react-router";
import { isLang, t, type Lang } from "@/lib/i18n";
import { localeLinks } from "@/lib/site";
import { isLegalPage, LEGAL_TITLES, type LegalPageId } from "@/pages/types";
import { Impressum } from "@/pages/Impressum";
import { Datenschutz } from "@/pages/Datenschutz";
import { AGB } from "@/pages/AGB";
import { CookieRichtlinie } from "@/pages/CookieRichtlinie";
import { Barrierefreiheit } from "@/pages/Barrierefreiheit";

const PAGES: Record<LegalPageId, (props: { lang: Lang }) => React.ReactNode> = {
  impressum: Impressum,
  datenschutz: Datenschutz,
  agb: AGB,
  cookies: CookieRichtlinie,
  barrierefreiheit: Barrierefreiheit,
};

export const Route = createFileRoute("/$lang/$legal")({
  beforeLoad: ({ params }) => {
    if (!isLegalPage(params.legal)) throw notFound();
  },
  head: ({ params }) => {
    const lang = isLang(params.lang) ? params.lang : "de";
    const page = isLegalPage(params.legal) ? params.legal : "impressum";
    return {
      meta: [{ title: `${t(LEGAL_TITLES[page], lang)} · ${t("ui.app", lang)}` }],
      links: localeLinks(lang, `/${page}`),
    };
  },
  component: LegalRoute,
});

function LegalRoute() {
  const { lang, legal } = Route.useParams();
  if (!isLang(lang) || !isLegalPage(legal)) return null;
  const Page = PAGES[legal];
  return <Page lang={lang} />;
}
