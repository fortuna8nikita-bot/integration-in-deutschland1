import { createFileRoute } from "@tanstack/react-router";
import { proxyEmbed } from "@/lib/embed-proxy";

/** Web-only. Native WebView must not call this route. */

export const Route = createFileRoute("/api/embed")({
  server: {
    handlers: {
      GET: ({ request }) => proxyEmbed(request),
      POST: ({ request }) => proxyEmbed(request),
    },
  },
});
