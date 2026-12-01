import assert from "node:assert/strict";
import test from "node:test";
import { DICT, LANGS } from "./i18n.ts";

test("every dictionary key has all five languages", () => {
  const missing: string[] = [];
  for (const [key, entry] of Object.entries(DICT)) {
    for (const { code } of LANGS) {
      const value = entry[code];
      if (typeof value !== "string" || value.trim() === "") missing.push(`${key} [${code}]`);
    }
  }
  assert.deepEqual(missing, []);
});
