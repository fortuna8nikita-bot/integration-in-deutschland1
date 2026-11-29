import { createRootRoute, HeadContent, Link, Outlet, Scripts, useLocation, useParams } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { isLang, langDir, LANGS, type Lang } from "@/lib/i18n";
import appCss from "../styles.css?url";

const APP_NAME = "Brandenburg Helfer";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: APP_NAME },
      { name: "theme-color", content: "#0c6b52" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Noto+Naskh+Arabic:wght@500;700&display=swap" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  const params = useParams({ strict: false }) as { lang?: string };
  const lang: Lang = isLang(params.lang) ? params.lang : "de";
  const isRoot = useLocation({ select: (l) => l.pathname === "/" });
  return (
    <html lang={lang} dir={langDir(lang)} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        {isRoot && (
          // `/` redirects on the client; without JavaScript offer the language homes instead.
          <noscript>
            <nav aria-label="Sprache / Language" style={{ padding: "1rem" }}>
              <ul>
                {LANGS.map((l) => (
                  <li key={l.code} lang={l.code} dir={langDir(l.code)}>
                    <Link to="/$lang" params={{ lang: l.code }}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </noscript>
        )}
        <AuthProvider>
                      <Outlet />
                  </AuthProvider>
        <Scripts />
      </body>
    </html>
  );
}
