import assert from "node:assert/strict";
import test from "node:test";
import { CITIES, searchCities } from "../data/cities.ts";

test("city search finds a pilot city by postcode and ignores empty input", () => {
  assert.equal(searchCities("", "de").length, CITIES.length);
  const found = searchCities("14467", "ru");
  assert.equal(found.length, 1);
  assert.equal(found[0]?.name, "Potsdam");
  assert.equal(searchCities("كوت بوس", "ar").some((city) => city.name.startsWith("Cottbus")), true);
});
