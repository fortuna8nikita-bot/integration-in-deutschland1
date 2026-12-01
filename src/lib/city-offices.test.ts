import assert from "node:assert/strict";
import test from "node:test";
import { CITY_OFFICES, officeBySlug } from "../data/city-offices.ts";

test("ten pilot cities have Bürgeramt address, hours, appointment URL and MBE phone", () => {
  assert.equal(CITY_OFFICES.length, 10);
  for (const office of CITY_OFFICES) {
    assert.ok(office.buergeramt.street.includes(" "));
    assert.ok(office.buergeramt.hours.length > 8);
    assert.ok(office.buergeramt.url.startsWith("https://"));
    assert.ok(/\d/.test(office.migrationsberatung.phone));
    assert.ok(officeBySlug(office.slug)?.cityName === office.cityName);
  }
});
