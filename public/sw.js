const CACHE = "brandenburg-helfer-v2";
const CITY_CACHE = "bb-helfer-city-v1";
const CITY_URL = "/offline/stadt.json";
const APP_SHELL = ["/", "/de/", "/en/", "/ru/", "/uk/", "/ar/", "/robots.txt", "/sitemap.xml", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE && key !== CITY_CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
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
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (url.pathname === CITY_URL) {
    event.respondWith(
      caches.open(CITY_CACHE).then((cache) => cache.match(CITY_URL)).then((hit) => hit || Response.json({})),
    );
    return;
  }
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match("/de/"))),
    );
    return;
  }
  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      const copy = response.clone();
      caches.open(CACHE).then((cache) => cache.put(request, copy));
      return response;
    })),
  );
});
