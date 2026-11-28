import { create } from "zustand";
import { useEffect, useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { t, useLangStore } from "@/lib/i18n";

type OpenPage = { url: string; title: string } | null;
type WebViewState = { page: OpenPage; setPage: (page: OpenPage) => void };

const useWebViewStore = create<WebViewState>((set) => ({
  page: null,
  setPage: (page) => set({ page }),
}));

export function openUrl(url: string, options?: { title?: string }) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return;
    useWebViewStore.getState().setPage({
      url: parsed.toString(),
      title: options?.title?.trim() || parsed.hostname,
    });
  } catch {
    return;
  }
}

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
    <div className="fixed inset-0 z-40 flex flex-col bg-bg pt-safe" role="dialog" aria-modal="true" aria-label={page.title}>
      <header className="flex min-h-14 items-center gap-3 border-b border-line px-3 py-2">
        <button className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-primary" onClick={() => setPage(null)}>
          <X className="size-5" aria-hidden />
          {t("ui.back", lang)}
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-bold">{page.title}</p>
        <a className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-bold text-primary" href={page.url} target="_blank" rel="noreferrer">
          <ExternalLink className="size-4" aria-hidden />
          <span className="sr-only">{t("webview.external", lang)}</span>
        </a>
      </header>
      <div className="h-1 bg-line" aria-hidden>
        {loading && <div className="h-1 w-1/3 animate-load bg-primary" />}
      </div>
      <p className="px-3 py-1 text-sm text-muted">{t("webview.note", lang)}</p>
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
  );
}