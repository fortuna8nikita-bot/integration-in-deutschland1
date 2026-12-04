import assert from "node:assert/strict";
import test from "node:test";
import { packedOffice } from "./offline-pack.ts";

test("unknown slug exposes Potsdam fallback", () => {
  const result = packedOffice("unknown-city");
  assert.equal(result.slug, "potsdam");
  assert.equal(result.fallback, true);
});

test("known slug is not a fallback", () => {
  const result = packedOffice("cottbus");
  assert.equal(result.slug, "cottbus");
  assert.equal(result.fallback, false);
});
