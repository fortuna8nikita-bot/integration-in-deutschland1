/**
 * Same-origin HTML-Proxy nur für den Web-Prototyp (iframe, X-Frame-Options).
 * Kein Tracking, keine Cookie-Weitergabe, keine Speicherung der Ziel-URL in App-Code.
 * Die Ziel-URL steht in der Query (`u`) und kann in Server-Access-Logs landen —
 * vor produktivem Betrieb Query-Strings in Logs unterdrücken.
 * Native App: Drittseiten direkt im WebView laden, diesen Proxy nicht nutzen.
 * DSGVO: Transparenz in Datenschutzerklärung / README; Art. 6 Abs. 1 lit. b/f nur für
 * die vom Nutzer ausdrücklich geöffnete https-Seite. Nur https, keine Tracker einfügen.
 */
import { lookup } from "node:dns/promises";

const MAX_BYTES = 2 * 1024 * 1024;
const TIMEOUT_MS = 8_000;

export const EMBED_ALLOWED_HOSTS = [
  "brandenburg.de",
  "potsdam.de",
  "cottbus.de",
  "stadt-brandenburg.de",
  "frankfurt-oder.de",
  "oranienburg.de",
  "oberhavel.de",
  "falkensee.de",
  "eberswalde.de",
  "lobetal.de",
  "bernau.de",
  "koenigs-wusterhausen.de",
  "neuruppin.de",
  "drk-kfm.de",
  "awo-bb-sued.de",
  "awo-potsdam.de",
  "fluechtlingsrat-brandenburg.de",
] as const;

function isPrivateIp(address: string) {
  if (address === "::1" || address.toLowerCase().startsWith("fe80:")) return true;
  const parts = address.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isInteger(part))) return false;
  return (
    parts[0] === 10 ||
    parts[0] === 127 ||
    parts[0] === 169 && parts[1] === 254 ||
    parts[0] === 192 && parts[1] === 168 ||
    parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31
  );
}

export function isAllowedEmbedHost(hostname: string) {
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return EMBED_ALLOWED_HOSTS.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
}

export function redactEmbedUrl(rawUrl: string) {
  try {
    const url = new URL(rawUrl);
    if (url.searchParams.has("u")) url.searchParams.set("u", "[REDACTED]");
    return url.toString();
  } catch {
    return "[REDACTED]";
  }
}

export function isSafeHttpsUrl(raw: string) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (host === "localhost" || host.endsWith(".local") || host.endsWith(".localhost")) return false;
    if (isPrivateIp(host) || host === "::1") return false;
    return isAllowedEmbedHost(host);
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

type EmbedProxyOptions = {
  fetchImpl?: typeof fetch;
  lookupImpl?: (
    hostname: string,
    options: { all: true },
  ) => Promise<Array<{ address: string; family: number }>>;
};

export async function proxyEmbed(
  request: Request,
  options: EmbedProxyOptions = {},
): Promise<Response> {
  const fetchImpl = options.fetchImpl ?? fetch;
  const lookupImpl =
    options.lookupImpl ??
    (async (hostname: string, lookupOptions: { all: true }) =>
      lookup(hostname, lookupOptions));
  const incoming = new URL(request.url);
  const target = incoming.searchParams.get("u") ?? "";
  if (!isSafeHttpsUrl(target)) {
    return Response.json({ error: "forbidden" }, {
      status: 403,
      headers: { "cache-control": "public, max-age=600" },
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const headers = new Headers();
    const accept = request.headers.get("accept");
    const contentType = request.headers.get("content-type");
    if (accept) headers.set("accept", accept);
    if (contentType) headers.set("content-type", contentType);
    headers.set("user-agent", request.headers.get("user-agent") ?? "BrandenburgHelfer/0.2");

    let nextUrl = target;
    let upstream: Response | undefined;
    for (let redirectCount = 0; redirectCount < 6; redirectCount++) {
      if (!isSafeHttpsUrl(nextUrl)) {
        return Response.json({ error: "redirect forbidden" }, {
          status: 403,
          headers: { "cache-control": "public, max-age=600" },
        });
      }

      const parsed = new URL(nextUrl);
      try {
        const addresses = await lookupImpl(parsed.hostname, { all: true });
        if (addresses.length === 0 || addresses.some((address) => isPrivateIp(address.address))) {
          return Response.json({ error: "redirect forbidden" }, {
            status: 403,
            headers: { "cache-control": "public, max-age=600" },
          });
        }
      } catch {
        return Response.json({ error: "host not found" }, {
          status: 502,
          headers: { "cache-control": "public, max-age=600" },
        });
      }

      const method = request.method.toUpperCase();
      upstream = await fetchImpl(nextUrl, {
        method: redirectCount === 0 ? method : "GET",
        headers,
        redirect: "manual",
        signal: controller.signal,
        body: redirectCount === 0 && method !== "GET" && method !== "HEAD"
          ? await request.arrayBuffer()
          : undefined,
      });

      if (upstream.status < 300 || upstream.status >= 400) break;
      const location = upstream.headers.get("location");
      if (!location) break;
      nextUrl = new URL(location, nextUrl).href;
    }

    if (!upstream) {
      return Response.json({ error: "bad gateway" }, { status: 502 });
    }

    const out = new Headers();
    const type = upstream.headers.get("content-type") ?? "application/octet-stream";
    out.set("content-type", type);
    out.set("cache-control", "public, max-age=600");
    out.set("x-frame-options", "SAMEORIGIN");

    if (type.includes("text/html")) {
      const html = await upstream.text();
      if (new TextEncoder().encode(html).byteLength > MAX_BYTES) {
        return Response.json({ error: "response too large" }, {
          status: 502,
          headers: { "cache-control": "public, max-age=600" },
        });
      }
      return new Response(rewriteHtml(html, nextUrl, incoming.origin), { status: upstream.status, headers: out });
    }

    const body = await upstream.arrayBuffer();
    if (body.byteLength > MAX_BYTES) {
      return Response.json({ error: "response too large" }, {
        status: 502,
        headers: { "cache-control": "public, max-age=600" },
      });
    }
    return new Response(body, { status: upstream.status, headers: out });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return Response.json({ error: "timeout" }, {
        status: 504,
        headers: { "cache-control": "public, max-age=600" },
      });
    }
    console.error("[embed] upstream failed", redactRequestUrl(request.url), error instanceof Error ? error.name : "error");
    return Response.json({ error: "bad gateway" }, {
      status: 502,
      headers: { "cache-control": "public, max-age=600" },
    });
  } finally {
    clearTimeout(timeout);
  }
}
