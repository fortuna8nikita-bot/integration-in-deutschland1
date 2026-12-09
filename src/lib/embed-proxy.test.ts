import assert from "node:assert/strict";
import test from "node:test";
import { embedSrc, isSafeHttpsUrl, redactRequestUrl } from "./embed-proxy.ts";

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
