import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader } from "@tanstack/react-start/server";
import { LANGS, pickLang, savedLanguage, type Lang } from "@/lib/i18n";

const CONFIGURED_ORIGIN = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "");

export const siteOrigin = createIsomorphicFn()
  .server(() => CONFIGURED_ORIGIN || new URL(getRequest().url).origin)
  .client(() => CONFIGURED_ORIGIN || window.location.origin);

export const preferredLang = createIsomorphicFn()
  .server((): Lang => pickLang(getRequestHeader("accept-language") ?? ""))
  .client((): Lang => savedLanguage() ?? pickLang(navigator.languages.join(",")));

/** canonical + hreflang links for a page that exists in every language. */
export function localeLinks(lang: Lang, subPath = "") {
  const origin = siteOrigin();
  return [
    { rel: "canonical", href: `${origin}/${lang}${subPath}` },
    ...LANGS.map((l) => ({ rel: "alternate", hrefLang: l.code, href: `${origin}/${l.code}${subPath}` })),
    { rel: "alternate", hrefLang: "x-default", href: `${origin}/de${subPath}` },
  ];
}
