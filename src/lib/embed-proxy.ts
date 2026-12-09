/**
 * Same-origin HTML-Proxy nur für den Web-Prototyp (iframe, X-Frame-Options).
 * Kein Tracking, keine Cookie-Weitergabe, keine Speicherung der Ziel-URL in App-Code.
 * Die Ziel-URL steht in der Query (`u`) und kann in Server-Access-Logs landen —
 * vor produktivem Betrieb Query-Strings in Logs unterdrücken.
 * Native App: Drittseiten direkt im WebView laden, diesen Proxy nicht nutzen.
 * DSGVO: Transparenz in Datenschutzerklärung / README; Art. 6 Abs. 1 lit. b/f nur für
 * die vom Nutzer ausdrücklich geöffnete https-Seite. Nur https, keine Tracker einfügen.
 */
const MAX_BYTES = 8_000_000;

function ipv4Blocked(host: string): boolean {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  if (!match) return false;
  const parts = match.slice(1).map(Number);
  if (parts.some((part) => part > 255)) return true;
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

export function isSafeHttpsUrl(raw: string) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".localhost")) return false;
    if (host.includes(":") && (host === "::1" || host.startsWith("fc") || host.startsWith("fd") || host.startsWith("fe80"))) return false;
    if (ipv4Blocked(host)) return false;
    return true;
  } catch {
    return false;
  }
}

/** Access logs must not keep the target address from `?u=`. */
export function redactRequestUrl(raw: string): string {
  const parsed = new URL(raw, "https://app.local");
  for (const key of [...parsed.searchParams.keys()]) {
    parsed.searchParams.set(key, "[redacted]");
  }
  const query = parsed.searchParams.size ? `?${parsed.searchParams.toString()}` : "";
  return `${parsed.pathname}${query}`;
}

export function embedSrc(url: string) {
  return `/api/embed?u=${encodeURIComponent(url)}`;
}

function proxyPath(origin: string, absoluteUrl: string) {
  const next = new URL("/api/embed", origin);
  next.searchParams.set("u", absoluteUrl);
  return next.pathname + next.search;
}

function bootstrap(targetUrl: string, appOrigin: string) {
  return `<script data-app-embed="1">(function(){
    var TARGET=${JSON.stringify(targetUrl)};
    var ORIGIN=${JSON.stringify(appOrigin)};
    function abs(url){
      try { return new URL(url, TARGET).href; } catch(e){ return String(url||""); }
    }
    function proxied(url){
      var href = abs(url);
      if (href.indexOf("/api/embed") !== -1) return href;
      if (href.slice(0, 8) !== "https://") return url;
      return ORIGIN + "/api/embed?u=" + encodeURIComponent(href);
    }
    var fetchOrig = window.fetch;
    window.fetch = function(input, init){
      if (typeof input === "string") input = proxied(input);
      else if (input && typeof input === "object" && "url" in input) input = new Request(proxied(input.url), input);
      return fetchOrig.call(this, input, init);
    };
    var openOrig = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url){
      arguments[1] = proxied(url);
      return openOrig.apply(this, arguments);
    };
    document.addEventListener("click", function(event){
      var node = event.target;
      while (node && node.tagName !== "A") node = node.parentElement;
      if (!node || !node.href) return;
      if (node.target === "_blank") {
        event.preventDefault();
        location.href = proxied(node.href);
      }
    }, true);
  })();</script>`;
}

function rewriteHtml(html: string, targetUrl: string, appOrigin: string) {
  const targetDir = new URL(".", targetUrl).href;
  const inject = `<base href="${targetDir}">${bootstrap(targetUrl, appOrigin)}`;
  if (/<head[^>]*>/i.test(html)) {
    return html.replace(/<head[^>]*>/i, (match) => `${match}${inject}`);
  }
  return inject + html;
}

export async function proxyEmbed(request: Request): Promise<Response> {
  const incoming = new URL(request.url);
  const target = incoming.searchParams.get("u") ?? "";
  if (!isSafeHttpsUrl(target)) {
    return new Response("unsupported url", { status: 400 });
  }

  const headers = new Headers();
  const accept = request.headers.get("accept");
  const contentType = request.headers.get("content-type");
  if (accept) headers.set("accept", accept);
  if (contentType) headers.set("content-type", contentType);
  headers.set("user-agent", request.headers.get("user-agent") ?? "BrandenburgHelfer/0.2");

  const method = request.method.toUpperCase();
  let upstream: Response;
  try {
    upstream = await fetch(target, {
      method,
      headers,
      redirect: "manual",
      body: method === "GET" || method === "HEAD" ? undefined : await request.arrayBuffer(),
    });
  } catch (error) {
    console.error("[embed] upstream failed", redactRequestUrl(request.url), error instanceof Error ? error.name : "error");
    return new Response("upstream failed", { status: 502 });
  }

  if (upstream.status >= 300 && upstream.status < 400) {
    const location = upstream.headers.get("location");
    if (location) {
      const next = new URL(location, target).href;
      if (!isSafeHttpsUrl(next)) return new Response("unsupported redirect", { status: 400 });
      return Response.redirect(`${incoming.origin}${proxyPath(incoming.origin, next)}`, upstream.status);
    }
  }

  const out = new Headers();
  const type = upstream.headers.get("content-type") ?? "application/octet-stream";
  out.set("content-type", type);
  out.set("cache-control", "no-store");
  out.set("x-frame-options", "SAMEORIGIN");

  if (type.includes("text/html")) {
    const html = rewriteHtml(await upstream.text(), target, incoming.origin);
    return new Response(html, { status: upstream.status, headers: out });
  }

  const body = await upstream.arrayBuffer();
  if (body.byteLength > MAX_BYTES) return new Response("too large", { status: 413 });
  return new Response(body, { status: upstream.status, headers: out });
}
