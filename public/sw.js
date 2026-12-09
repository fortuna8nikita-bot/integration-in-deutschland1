const SHELL = "/de";
const APP_CACHE = "bb-helfer-shell-v1";
const CITY_CACHE = "bb-helfer-city-v1";
const CITY_URL = "/offline/stadt.json";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll([SHELL, "/manifest.webmanifest", "/favicon.svg"])).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.type !== "cache-city") return;
  event.waitUntil(
    caches.open(CITY_CACHE).then((cache) =>
      cache.put(CITY_URL, new Response(JSON.stringify(data.payload), { headers: { "content-type": "application/json" } })),
    ),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/")) return;
  if (url.pathname === CITY_URL) {
    event.respondWith(caches.open(CITY_CACHE).then((cache) => cache.match(CITY_URL)).then((hit) => hit || Response.json({})));
    return;
  }
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok && (request.mode === "navigate" || url.pathname.startsWith("/assets/") || url.pathname.endsWith(".svg"))) {
          const copy = response.clone();
          caches.open(APP_CACHE).then((cache) => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const shell = await caches.match(SHELL);
          if (shell) return shell;
        }
        return new Response("", { status: 504 });
      }),
  );
});
