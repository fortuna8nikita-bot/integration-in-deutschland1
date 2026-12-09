import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { shellI18n, shellLanguageFor, shellStrings } from "./i18n.ts";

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

test("German and English shell strings have identical keys and values", () => {
  const deKeys = Object.keys(shellI18n.de).sort();
  const enKeys = Object.keys(shellI18n.en).sort();
  assert.deepEqual(enKeys, deKeys);
  for (const key of deKeys) {
    const deValue = shellI18n.de[key as keyof typeof shellI18n.de];
    const enValue = shellI18n.en[key as keyof typeof shellI18n.en];
    assert.ok(deValue.trim().length > 0, `${key} de`);
    assert.ok(enValue.trim().length > 0, `${key} en`);
    assert.equal(/\p{Script=Cyrillic}/u.test(deValue), false, `${key} de`);
    assert.equal(/\p{Script=Cyrillic}/u.test(enValue), false, `${key} en`);
  }
});
