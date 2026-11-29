import { createFileRoute, redirect } from "@tanstack/react-router";
import { preferredLang } from "@/lib/site";

// Client-only: the saved language lives in localStorage, and path-based
// previews only re-add their URL prefix to client-side navigations.
export const Route = createFileRoute("/")({
  ssr: false,
  beforeLoad: () => {
    throw redirect({ to: "/$lang", params: { lang: preferredLang() } });
  },
});
