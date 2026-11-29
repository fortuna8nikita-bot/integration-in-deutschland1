import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { t, useLangStore } from "@/lib/i18n";
import { useWebViewStore } from "@/lib/webview";
import { Modal } from "@/components/Modal";

// eslint-disable-next-line react-refresh/only-export-components
export { openUrl } from "@/lib/webview";

export function WebView() {
  const page = useWebViewStore((state) => state.page);
  const setPage = useWebViewStore((state) => state.setPage);
  const lang = useLangStore((state) => state.lang);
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

  return (
    <Modal onClose={() => setPage(null)} label={page.title} className="m-0 h-full max-h-none w-full max-w-none p-0">
      <div className="flex h-full flex-col pt-safe">
      <header className="flex min-h-14 items-center gap-3 border-b border-line px-3 py-2">
        <button className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-primary" onClick={() => setPage(null)}>
          <X className="size-5" aria-hidden />
          {t("ui.back", lang)}
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-bold">{page.title}</p>
      </header>
      <div className="h-1 bg-line" aria-hidden>
        {loading && <div className="h-1 w-1/3 animate-load bg-primary" />}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-soft px-3 py-2">
        <p className="min-w-0 flex-1 text-sm text-muted">{t("webview.note", lang)}</p>
        <a className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-primary px-3 font-bold text-primary-fg" href={page.url} target="_blank" rel="noreferrer">
          <ExternalLink className="size-4" aria-hidden />
          {t("webview.external", lang)}
        </a>
      </div>
      <iframe
        className="min-h-0 w-full flex-1 border-0 bg-surface"
        title={page.title}
        src={page.url}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
      </div>
    </Modal>
  );
}