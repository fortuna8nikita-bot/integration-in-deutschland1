import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { CITY_OFFICES, officeBySlug } from "../data/city-offices.ts";
import type { Lang } from "./i18n.ts";

test("ten pilot cities have Bürgeramt address, hours, appointment URL and MBE phone", () => {
  assert.equal(CITY_OFFICES.length, 10);
  for (const office of CITY_OFFICES) {
    assert.ok(office.buergeramt.street.includes(" "));
    assert.ok(office.buergeramt.hours.de.length > 8);
    assert.ok(office.buergeramt.url.startsWith("https://"));
    assert.equal(office.reviewStatus, "ungeprüft");
    assert.match(office.sourceDate, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(`${office.website} ${office.buergeramt.url} ${office.migrationsberatung.url}`.includes("google."), false);
    assert.ok(/\d/.test(office.migrationsberatung.phone));
    assert.ok(officeBySlug(office.slug)?.cityName === office.cityName);
  }
});

test("Cottbus Arabic search alias is كوت بوس, not a mixed-script token", () => {
  const source = readFileSync(new URL("../data/cities.ts", import.meta.url), "utf8");
  assert.match(source, /"Cottbus \/ Chóśebuz": \["Kottbus", "Коттбусс", "كوت بوس"\]/u);
  assert.doesNotMatch(source, /كوتブ/u);
});

test("office hours are localized for every supported language", () => {
  const otherLanguages: Lang[] = ["en", "ru", "uk", "ar"];
  const contacts = CITY_OFFICES.flatMap((office) => [office.buergeramt, office.migrationsberatung]);

  for (const contact of contacts) {
    for (const lang of otherLanguages) {
      assert.ok(contact.hours[lang].length > 0);
      assert.notEqual(contact.hours[lang], contact.hours.de);
    }
  }
});
