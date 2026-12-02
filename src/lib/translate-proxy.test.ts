import assert from "node:assert/strict";
import test from "node:test";
import { myMemoryUrl, parseTranslateRequest, proxyTranslate } from "./translate-proxy.ts";

test("MyMemory pairs German Amt letters with the UI language", () => {
  assert.match(myMemoryUrl("Frist morgen", "ru").search, /langpair=de%7Cru/u);
});

test("rejects missing language or oversized queries", () => {
  assert.equal(parseTranslateRequest(new Request("http://app.local/api/translate?q=Hallo&lang=xx")), null);
  assert.equal(parseTranslateRequest(new Request(`http://app.local/api/translate?q=${"x".repeat(451)}&lang=ru`)), null);
  assert.ok(parseTranslateRequest(new Request("http://app.local/api/translate?q=Hallo&lang=ru")));
});

test("German UI language is answered locally", async () => {
  const response = await proxyTranslate(
    new Request("http://app.local/api/translate?q=Guten%20Tag&lang=de"),
    async () => {
      throw new Error("must not call MyMemory");
    },
  );
  const payload = await response.json() as { responseData: { translatedText: string } };
  assert.equal(payload.responseData.translatedText, "Guten Tag");
});
