import { isLang, LANGS, type Lang } from "./i18n.ts";

const LOCALE_RE = /^\/(de|en|ru|uk|ar)(?=\/|$)/;

export function langFromPathname(pathname: string): Lang | null {
  const match = pathname.match(LOCALE_RE);
  return match && isLang(match[1]) ? match[1] : null;
}

export function stripLocale(pathname: string): string {
  const rest = pathname.replace(LOCALE_RE, "");
  if (rest === "" || rest === "/") return "/";
  return rest.startsWith("/") ? rest : `/${rest}`;
}

export function withLocale(pathname: string, lang: Lang): string {
  const rest = stripLocale(pathname);
  return `/${lang}${rest === "/" ? "" : rest}`;
}

export function localeHeadLinks(lang: Lang, pathname: string) {
  const suffix = stripLocale(pathname);
  const tail = suffix === "/" ? "" : suffix;
  const self = `/${lang}${tail}`;
  return [
    { rel: "canonical", href: self },
    ...LANGS.map((item) => ({
      rel: "alternate",
      hrefLang: item.code,
      href: `/${item.code}${tail}`,
    })),
    { rel: "alternate", hrefLang: "x-default", href: `/de${tail}` },
  ];
}
