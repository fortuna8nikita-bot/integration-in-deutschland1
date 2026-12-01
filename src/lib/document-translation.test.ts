import assert from "node:assert/strict";
import test from "node:test";
import { DocumentTranslationError, translateDocumentText } from "./document-translation.ts";

test("detects source language and decodes the service response", async () => {
  let requestedUrl = "";
  const result = await translateDocumentText("Hello world", "ru", async (input) => {
    requestedUrl = String(input);
    return Response.json({
      responseStatus: 200,
      responseData: { translatedText: "Привет &amp; мир" },
    });
  });

  assert.equal(result, "Привет & мир");
  assert.match(requestedUrl, /langpair=autodetect%7Cru/u);
});

test("keeps the original when the detected source already matches the target", async () => {
  const result = await translateDocumentText("Guten Tag", "de", async () => Response.json({
    responseStatus: 403,
    responseDetails: "PLEASE SELECT TWO DISTINCT LANGUAGES",
    responseData: { translatedText: "PLEASE SELECT TWO DISTINCT LANGUAGES" },
  }));

  assert.equal(result, "Guten Tag");
});

test("splits long documents into service-sized chunks", async () => {
  const chunks: string[] = [];
  const result = await translateDocumentText(Array(120).fill("word").join(" "), "ar", async (input) => {
    const url = new URL(String(input));
    chunks.push(url.searchParams.get("q") ?? "");
    return Response.json({ responseStatus: 200, responseData: { translatedText: "ترجمة" } });
  });

  assert.ok(chunks.length > 1);
  assert.ok(chunks.every((chunk) => chunk.length <= 450));
  assert.equal(result, Array(chunks.length).fill("ترجمة").join(" "));
});

test("preserves paragraph breaks in translated text", async () => {
  const result = await translateDocumentText("First section\n\nSecond section", "ru", async (input) => {
    const url = new URL(String(input));
    return Response.json({ responseStatus: 200, responseData: { translatedText: `translated:${url.searchParams.get("q")}` } });
  });

  assert.equal(result, "translated:First section\n\ntranslated:Second section");
});

test("reports provider quota and offline errors", async () => {
  await assert.rejects(
    translateDocumentText("Hello", "ru", async () => new Response("", { status: 429 })),
    (error) => error instanceof DocumentTranslationError && error.reason === "quota",
  );
  await assert.rejects(
    translateDocumentText("Hello", "ru", async () => { throw new Error("offline"); }),
    (error) => error instanceof DocumentTranslationError && error.reason === "network",
  );
});

test("refuses empty OCR and over-limit text instead of silently truncating", async () => {
  let calls = 0;
  const fetcher = async () => {
    calls += 1;
    return Response.json({ responseStatus: 200, responseData: { translatedText: "x" } });
  };
  await assert.rejects(
    translateDocumentText("", "ru", fetcher),
    (error) => error instanceof DocumentTranslationError && error.reason === "empty",
  );
  await assert.rejects(
    translateDocumentText("  \n\n\t", "uk", fetcher),
    (error) => error instanceof DocumentTranslationError && error.reason === "empty",
  );
  await assert.rejects(
    translateDocumentText("x".repeat(4501), "ru", fetcher),
    (error) => error instanceof DocumentTranslationError && error.reason === "tooLong",
  );
  assert.equal(calls, 0);

  const pieces: string[] = [];
  const full = `${"a".repeat(4499)}b`;
  await translateDocumentText(full, "en", async (input) => {
    pieces.push(new URL(String(input)).searchParams.get("q") ?? "");
    return Response.json({ responseStatus: 200, responseData: { translatedText: "ok" } });
  });
  assert.equal(pieces.join(""), full);
  assert.ok(pieces.every((piece) => piece.length <= 450));
});

test("treats empty OCR provider results as a user-visible failure", async () => {
  await assert.rejects(
    translateDocumentText("Einladung zum Termin", "ar", async () =>
      Response.json({ responseStatus: 200, responseData: { translatedText: "   " } }),
    ),
    (error) => error instanceof DocumentTranslationError && error.reason === "empty",
  );
});