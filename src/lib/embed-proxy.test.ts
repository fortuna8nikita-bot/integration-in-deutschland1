import assert from "node:assert/strict";
import test from "node:test";
import { embedSrc, isSafeHttpsUrl } from "./embed-proxy.ts";

test("only public https urls are proxied", () => {
  assert.equal(isSafeHttpsUrl("https://termin.potsdam.de/"), true);
  assert.equal(isSafeHttpsUrl("http://termin.potsdam.de/"), false);
  assert.equal(isSafeHttpsUrl("https://localhost/secret"), false);
});

test("embed src stays on the app origin", () => {
  assert.equal(embedSrc("https://termin.potsdam.de/x").startsWith("/api/embed?u="), true);
});
