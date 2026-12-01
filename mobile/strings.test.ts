import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

test("mobile shell has no Cyrillic strings", () => {
  const dir = dirname(fileURLToPath(import.meta.url));
  const files = ["App.tsx", "strings.ts", "PUBLISH.txt", "offline-pack.ts"];
  for (const file of files) {
    const text = readFileSync(join(dir, file), "utf8");
    assert.equal(/\p{Script=Cyrillic}/u.test(text), false, file);
  }
});
