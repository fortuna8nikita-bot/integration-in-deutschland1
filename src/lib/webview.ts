import { create } from "zustand";

declare global {
  interface Window {
    ReactNativeWebView?: { postMessage: (message: string) => void };
  }
}

export type OpenPage = { url: string; title: string } | null;
type WebViewState = { page: OpenPage; setPage: (page: OpenPage) => void };

export const useWebViewStore = create<WebViewState>((set) => ({
  page: null,
  setPage: (page) => set({ page }),
}));

/** Web: Drittseite über /api/embed (siehe embed-proxy.ts). Native: direkter WebView. */
export function embedSrc(url: string) {
  return `/api/embed?u=${encodeURIComponent(url)}`;
}

export function openUrl(url: string, options?: { title?: string }) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:") return;
    const page = {
      url: parsed.toString(),
      title: options?.title?.trim() || parsed.hostname,
    };
    if (typeof window !== "undefined" && window.ReactNativeWebView?.postMessage) {
      window.ReactNativeWebView.postMessage(JSON.stringify({ type: "openInAppBrowser", ...page }));
      return;
    }
    useWebViewStore.getState().setPage(page);
  } catch {
    return;
  }
}