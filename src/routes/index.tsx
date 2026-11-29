import { createFileRoute, redirect } from "@tanstack/react-router";
import { preferredLang } from "@/lib/site";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$lang", params: { lang: preferredLang() } });
  },
});
