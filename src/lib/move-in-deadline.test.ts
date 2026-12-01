import assert from "node:assert/strict";
import test from "node:test";
import { calculateMoveInDeadline } from "./move-in-deadline.ts";

test("Anmeldung deadline is 14 days after move-in", () => {
  const result = calculateMoveInDeadline("2026-03-01", new Date(Date.UTC(2026, 2, 1)));
  assert.deepEqual(result, { date: "2026-03-15", days: 14 });
});

test("deadline crosses a month boundary", () => {
  const result = calculateMoveInDeadline("2026-01-20", new Date(Date.UTC(2026, 0, 20)));
  assert.equal(result?.date, "2026-02-03");
  assert.equal(result?.days, 14);
});

test("deadline crosses a year boundary", () => {
  const result = calculateMoveInDeadline("2026-12-20", new Date(Date.UTC(2026, 11, 20)));
  assert.equal(result?.date, "2027-01-03");
});

test("invalid dates are rejected", () => {
  assert.equal(calculateMoveInDeadline(""), null);
  assert.equal(calculateMoveInDeadline("2026-13-01"), null);
  assert.equal(calculateMoveInDeadline("2026-02-31"), null);
  assert.equal(calculateMoveInDeadline("not-a-date"), null);
});

test("overdue move-in is negative days", () => {
  const result = calculateMoveInDeadline("2026-01-01", new Date(Date.UTC(2026, 0, 20)));
  assert.equal(result?.date, "2026-01-15");
  assert.ok((result?.days ?? 0) < 0);
});
