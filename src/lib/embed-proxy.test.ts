import assert from "node:assert/strict";
import test from "node:test";
import { embedSrc, isSafeHttpsUrl, proxyEmbed, redactRequestUrl } from "./embed-proxy.ts";

test("only public https urls are proxied", () => {
  assert.equal(isSafeHttpsUrl("https://termin.potsdam.de/"), true);
  assert.equal(isSafeHttpsUrl("http://termin.potsdam.de/"), false);
  assert.equal(isSafeHttpsUrl("https://localhost/secret"), false);
  assert.equal(isSafeHttpsUrl("https://127.0.0.1/"), false);
  assert.equal(isSafeHttpsUrl("https://169.254.169.254/latest"), false);
  assert.equal(isSafeHttpsUrl("https://10.0.0.5/"), false);
  assert.equal(isSafeHttpsUrl("https://192.168.1.1/"), false);
  assert.equal(isSafeHttpsUrl("https://user:pass@www.potsdam.de/"), false);
});

test("embed logs do not keep the target query", () => {
  const redacted = redactRequestUrl("https://app.example/api/embed?u=https%3A%2F%2Fwww.potsdam.de%2Fsecret");
  assert.equal(redacted.includes("potsdam"), false);
  assert.match(decodeURIComponent(redacted), /\[redacted\]/);
  assert.equal(redacted.startsWith("/api/embed"), true);
});

test("embed src stays on the app origin", () => {
  assert.equal(embedSrc("https://termin.potsdam.de/x").startsWith("/api/embed?u="), true);
});

const lookupPublic = async () => [{ address: "203.0.113.10", family: 4 }];

test("allowed host returns 200", async () => {
  const response = await proxyEmbed(
    new Request("http://localhost/api/embed?u=https://www.potsdam.de/"),
    {
      lookupImpl: lookupPublic,
      fetchImpl: (async () => new Response("<html>ok</html>", {
        status: 200,
        headers: { "content-type": "text/html", "set-cookie": "secret=1" },
      })) as typeof fetch,
    },
  );
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "public, max-age=600");
  assert.equal(response.headers.get("set-cookie"), null);
});

test("disallowed host returns 403", async () => {
  const response = await proxyEmbed(
    new Request("http://localhost/api/embed?u=https://example.com/"),
  );
  assert.equal(response.status, 403);
});

test("oversized body returns 502", async () => {
  const response = await proxyEmbed(
    new Request("http://localhost/api/embed?u=https://www.potsdam.de/"),
    {
      lookupImpl: lookupPublic,
      fetchImpl: (async () => new Response(new Uint8Array(2 * 1024 * 1024 + 1), {
        status: 200,
        headers: { "content-type": "application/octet-stream" },
      })) as typeof fetch,
    },
  );
  assert.equal(response.status, 502);
});

test("redirect into private range is rejected", async () => {
  const response = await proxyEmbed(
    new Request("http://localhost/api/embed?u=https://www.potsdam.de/"),
    {
      lookupImpl: lookupPublic,
      fetchImpl: (async () => new Response(null, {
        status: 302,
        headers: { location: "http://10.0.0.1/admin" },
      })) as typeof fetch,
    },
  );
  assert.equal(response.status, 403);
});

test("timeout returns 504", async () => {
  const response = await proxyEmbed(
    new Request("http://localhost/api/embed?u=https://www.potsdam.de/"),
    {
      lookupImpl: lookupPublic,
      fetchImpl: (async (_url: string | URL | Request, init?: RequestInit) => {
        await new Promise((_, reject) => {
          init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
        });
        throw new Error("unreachable");
      }) as typeof fetch,
    },
  );
  assert.equal(response.status, 504);
});
