import { isLang, type Lang } from "./i18n.ts";

const MYMEMORY = "https://api.mymemory.translated.net/get";
export const MAX_TRANSLATE_QUERY = 450;

export function parseTranslateRequest(request: Request): { q: string; lang: Lang } | null {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? "";
  const lang = url.searchParams.get("lang") ?? "";
  if (!isLang(lang) || !q.trim() || q.length > MAX_TRANSLATE_QUERY) return null;
  return { q, lang };
}

export function myMemoryUrl(q: string, lang: Lang): URL {
  const target = new URL(MYMEMORY);
  target.searchParams.set("q", q);
  target.searchParams.set("langpair", `de|${lang}`);
  return target;
}

export async function proxyTranslate(request: Request, fetcher: typeof fetch = fetch): Promise<Response> {
  if (request.method !== "GET") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const parsed = parseTranslateRequest(request);
  if (!parsed) {
    return Response.json(
      { responseStatus: 400, responseData: { translatedText: "" } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  if (parsed.lang === "de") {
    return Response.json(
      { responseStatus: 200, responseData: { translatedText: parsed.q } },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const response = await fetcher(myMemoryUrl(parsed.q, parsed.lang), {
      headers: { Accept: "application/json" },
    });
    const body = await response.text();
    return new Response(body, {
      status: response.ok ? 200 : response.status,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return Response.json(
      { responseStatus: 503, responseData: { translatedText: "" } },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
