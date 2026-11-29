import assert from "node:assert/strict";
import test from "node:test";
import { calculateMoveInDeadline, formatDateOnly } from "./move-in-deadline.ts";

test("deadline is 14 days after moving in, across month and year ends", () => {
  const now = new Date(2026, 0, 1);
  assert.equal(calculateMoveInDeadline("2026-01-20", now)?.date, "2026-02-03");
  assert.equal(calculateMoveInDeadline("2025-12-25", now)?.date, "2026-01-08");
  assert.equal(calculateMoveInDeadline("2028-02-20", now)?.date, "2028-03-05");
});

test("days count down to the deadline and go negative when overdue", () => {
  assert.equal(calculateMoveInDeadline("2026-03-01", new Date(2026, 2, 1))?.days, 14);
  assert.equal(calculateMoveInDeadline("2026-03-01", new Date(2026, 2, 15))?.days, 0);
  assert.equal(calculateMoveInDeadline("2026-03-01", new Date(2026, 2, 20))?.days, -5);
});

test("rejects malformed and impossible dates", () => {
  for (const value of ["", "2026-02-30", "2026-13-01", "01.03.2026", "0099-01-01"]) {
    assert.equal(calculateMoveInDeadline(value), null, value);
  }
});

test("formats date-only values without shifting the day", () => {
  assert.equal(formatDateOnly("2026-03-01", "de"), "1.3.2026");
  assert.equal(formatDateOnly("bad", "de"), "bad");
});
