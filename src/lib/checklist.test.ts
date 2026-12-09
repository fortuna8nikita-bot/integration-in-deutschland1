import assert from "node:assert/strict";
import test from "node:test";
import { checklistCount } from "./checklist.ts";

test("checklist progress counts only the open service", () => {
  const checked = { "anmeldung:passport": true, "ummeldung:passport": true, "anmeldung:wohn": false };
  assert.deepEqual(checklistCount(["passport", "wohn"], checked, "anmeldung"), { done: 1, total: 2 });
  assert.deepEqual(checklistCount(["passport", "wohn"], {}, "anmeldung"), { done: 0, total: 2 });
});
