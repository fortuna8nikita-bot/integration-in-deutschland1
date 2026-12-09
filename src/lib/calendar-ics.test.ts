import assert from "node:assert/strict";
import test from "node:test";
import { deadlineIcs } from "./calendar-ics.ts";

test("a deadline becomes an all-day calendar event without an account", () => {
  const ics = deadlineIcs({
    uid: "frist-1@brandenburg-helfer",
    title: "Frist Anmeldung",
    date: "2026-12-15",
    description: "Potsdam\nBitte prüfen",
    now: new Date("2026-12-02T00:00:00Z"),
  });
  assert.match(ics, /DTSTART;VALUE=DATE:20261215/);
  assert.match(ics, /DTEND;VALUE=DATE:20261216/);
  assert.match(ics, /SUMMARY:Frist Anmeldung/);
  assert.match(ics, /DESCRIPTION:Potsdam\\nBitte prüfen/);
  assert.equal(ics.includes("mailto:"), false);
});
