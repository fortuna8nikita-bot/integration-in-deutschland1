import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { t, useLangStore } from "@/lib/i18n";
import { embedSrc, useWebViewStore } from "@/lib/webview";

// eslint-disable-next-line react-refresh/only-export-components
export { openUrl } from "@/lib/webview";

export function WebView() {
  const page = useWebViewStore((state) => state.page);
  const setPage = useWebViewStore((state) => state.setPage);
  const lang = useLangStore((state) => state.lang);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!page) return;
    setLoading(true);
    const previousTitle = document.title;
    document.title = `${page.title} · ${t("ui.app", lang)}`;
    return () => {
      document.title = previousTitle;
    };
  }, [page, lang]);

  if (!page) return null;

  function historyGo(delta: number) {
    try {
      frameRef.current?.contentWindow?.history.go(delta);
    } catch {
      return;
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex flex-col bg-bg pt-safe" role="dialog" aria-modal="true" aria-label={t("webview.browser", lang)}>
      <header className="flex min-h-14 items-center gap-2 border-b border-line px-2 py-2">
        <button type="button" className="inline-flex min-h-11 shrink-0 items-center gap-1 px-2 font-bold text-primary" onClick={() => setPage(null)} aria-label={t("ui.back", lang)}>
          <X className="size-5" aria-hidden />
          {t("ui.back", lang)}
        </button>
        <button type="button" className="inline-flex size-11 items-center justify-center text-primary" onClick={() => historyGo(-1)} aria-label={t("webview.back", lang)}>
          <ChevronLeft className="size-5" aria-hidden />
        </button>
        <button type="button" className="inline-flex size-11 items-center justify-center text-primary" onClick={() => historyGo(1)} aria-label={t("webview.forward", lang)}>
          <ChevronRight className="size-5" aria-hidden />
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-bold">{page.title}</p>
      </header>
      <p className="truncate border-b border-line bg-soft px-3 py-1 text-xs text-muted" title={page.url}>{page.url}</p>
      <p className="border-b border-line px-3 py-2 text-xs text-muted">{t("webview.legalnote", lang)}</p>
      <div className="h-1 bg-line" aria-hidden>
        {loading && <div className="h-1 w-1/3 animate-load bg-primary" />}
      </div>
      <iframe
        ref={frameRef}
        className="min-h-0 w-full flex-1 border-0 bg-surface"
        title={page.title}
        src={embedSrc(page.url)}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-forms allow-same-origin allow-popups allow-downloads"
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
    </div>
  );
}
