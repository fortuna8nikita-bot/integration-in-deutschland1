import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { shellLanguageFor, shellStrings } from "./i18n.ts";

test("device locale selects English or falls back to German", () => {
  assert.equal(shellLanguageFor("en-US"), "en");
  assert.equal(shellLanguageFor("de-DE"), "de");
  assert.equal(shellLanguageFor("fr-FR"), "de");
  assert.equal(shellLanguageFor(undefined), "de");
});

test("German shell copy uses the requested exact labels", () => {
  const copy = shellStrings("de");
  assert.equal(copy.noUrlTitle, "Keine Adresse hinterlegt");
  assert.equal(copy.blocked, "Link blockiert: nur https erlaubt.");
  assert.equal(copy.close, "Schließen");
});

test("mobile shell has no Cyrillic strings", () => {
  const dir = dirname(fileURLToPath(import.meta.url));
  const files = ["App.tsx", "i18n.ts", "offline-cache.ts", "PUBLISH.txt", "offline-pack.ts"];
  for (const file of files) {
    const text = readFileSync(join(dir, file), "utf8");
    assert.equal(/\p{Script=Cyrillic}/u.test(text), false, file);
  }
});
