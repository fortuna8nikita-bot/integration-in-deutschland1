import { createFileRoute } from "@tanstack/react-router";
import { proxyEmbed } from "@/lib/embed-proxy";

export const Route = createFileRoute("/api/embed")({
  server: {
    handlers: {
      GET: ({ request }) => proxyEmbed(request),
      POST: ({ request }) => proxyEmbed(request),
    },
  },
});
