import { useEffect } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { LanguageProvider } from "@/components/LanguageProvider";
import { useRouterState } from "@tanstack/react-router";
import { useLangStore } from "@/lib/i18n";
import { LANG_BOOTSTRAP_SCRIPT } from "@/lib/lang-bootstrap";
import { langFromPathname } from "@/lib/locale-path";
import appCss from "../styles.css?url";

const APP_NAME = "Brandenburg Helfer";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "description", content: "Einfache Hilfe für Anmeldung, Ummeldung und Behörden in Brandenburg." },
      { name: "theme-color", content: "#0c6b52" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: APP_NAME },
      { property: "og:description", content: "Schritt für Schritt durch Anmeldung, Ummeldung und Behörden in Brandenburg." },
      { property: "og:image", content: "/__grok/icon-180.png" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "alternate", hrefLang: "de", href: "/de/" },
      { rel: "alternate", hrefLang: "en", href: "/en/" },
      { rel: "alternate", hrefLang: "ru", href: "/ru/" },
      { rel: "alternate", hrefLang: "uk", href: "/uk/" },
      { rel: "alternate", hrefLang: "ar", href: "/ar/" },
      { rel: "alternate", hrefLang: "x-default", href: "/de/" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/atkinson-regular-latin-400.woff2",
        crossOrigin: "anonymous",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const stored = useLangStore((state) => state.lang);
  const lang = langFromPathname(pathname) ?? stored;
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").catch((error) => {
        console.error("Could not register the offline service worker.", error);
      });
    }
  }, []);
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOTSTRAP_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <LanguageProvider>
          <Outlet />
        </LanguageProvider>
        <Scripts />
      </body>
    </html>
  );
}
