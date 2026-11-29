import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { DICT, LANGS, pickLang } from "./i18n.ts";

const CODES = LANGS.map((l) => l.code);

test("dictionary parity: every key has a non-empty value in every language", () => {
  const missing: string[] = [];
  for (const [key, values] of Object.entries(DICT)) {
    for (const code of CODES) {
      const value = (values as Record<string, string | undefined>)[code];
      if (!value || !value.trim()) missing.push(`${key}:${code}`);
    }
  }
  assert.deepEqual(missing, []);
});

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx?$/.test(name) && !name.endsWith(".test.ts") ? [path] : [];
  });
}

test("every literal t(\"key\") used in src exists in the dictionary", () => {
  const unknown = new Set<string>();
  for (const file of sourceFiles("src")) {
    for (const match of readFileSync(file, "utf8").matchAll(/\bt\("([\w.-]+)"/g)) {
      if (!(match[1] in DICT)) unknown.add(`${match[1]} (${file})`);
    }
  }
  assert.deepEqual([...unknown], []);
});

test("pickLang maps Accept-Language to a supported language", () => {
  assert.equal(pickLang("uk-UA,uk;q=0.9,en;q=0.8"), "uk");
  assert.equal(pickLang("fr-FR,ar;q=0.5"), "ar");
  assert.equal(pickLang("fr-FR"), "de");
  assert.equal(pickLang(""), "de");
  assert.equal(pickLang("fr;q=1,en;q=0.2,ru;q=0.9"), "ru");
  assert.equal(pickLang("en;q=0,uk"), "uk");
});
