import { createFileRoute } from "@tanstack/react-router";
import { proxyTranslate } from "@/lib/translate-proxy";

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      GET: ({ request }) => proxyTranslate(request),
    },
  },
});
