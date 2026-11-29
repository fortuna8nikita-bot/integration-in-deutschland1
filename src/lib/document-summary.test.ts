import assert from "node:assert/strict";
import test from "node:test";
import { summarizeDocument } from "./document-summary.ts";

const testTranslate = (key: string) => key;

test("summarizes a noisy Jobcenter housing letter with extracted facts", () => {
  const text = "Jobcenter Prignitz Mietangebot Umzug Zustimmung zum Zuzug. Kosten der Unterkunft. Mietangebot vom 29.10.2026. Warmmiete: 420,00 Euro. Meyenburger Tor 45, 16928 Pritzwalk. kirsten@example.de Tel. 03305 758-324";
  const summary = summarizeDocument(text, "ru", testTranslate);

  assert.equal(summary.kind, "upload.kind.jobcenter");
  assert.ok(summary.points.some((point) => point.includes("29.10.2026")));
  assert.ok(summary.points.some((point) => point.includes("420,00 Euro")));
  assert.ok(summary.points.some((point) => point.includes("16928 Pritzwalk")));
  assert.ok(summary.points.some((point) => point.includes("kirsten@example.de")));
});

test("provides a neutral fallback for unknown document types", () => {
  const summary = summarizeDocument("OCR text without recognized categories", "en", testTranslate);
  assert.equal(summary.kind, "upload.kind.generic");
  assert.ok(summary.points.length > 0);
});

test("recognizes Russian OCR from a Jobcenter housing decision", () => {
  const text = "Центр занятости Пригниц. Проверка предложения об аренде квартиры и необходимости переезда. Расходы на жилье и отопление могут быть признаны. Предоставление займа на арендный залог не требуется. Дата 29.10.2026. Общая аренда 420 евро. 16928 Прицвальк. kirsten@example.de";
  const summary = summarizeDocument(text, "ru", testTranslate);

  assert.equal(summary.kind, "upload.kind.jobcenter");
  assert.ok(summary.points.includes("upload.point.housing"));
  assert.ok(summary.points.includes("upload.point.housingCosts"));
  assert.ok(summary.points.some((point) => point.includes("29.10.2026")));
  assert.ok(summary.points.some((point) => point.includes("420 евро")));
  assert.ok(summary.points.some((point) => point.includes("16928 Прицвальк")));
  assert.ok(summary.points.some((point) => point.includes("kirsten@example.de")));
  assert.ok(summary.points.includes("upload.point.deposit"));
  assert.ok(summary.points.includes("upload.point.recognition"));
});