import { create } from "zustand";

export type OpenPage = { url: string; title: string } | null;
type WebViewState = { page: OpenPage; setPage: (page: OpenPage) => void };

export const useWebViewStore = create<WebViewState>((set) => ({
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