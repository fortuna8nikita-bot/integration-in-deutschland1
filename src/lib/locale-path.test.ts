import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { languageFromPreferences } from "./i18n.ts";
import { langFromPathname, localeHeadLinks, withLocale } from "./locale-path.ts";

test("locale path keeps the page and swaps only the language", () => {
  assert.equal(withLocale("/de/impressum", "ar"), "/ar/impressum");
  assert.equal(withLocale("/ru", "en"), "/en");
  assert.equal(langFromPathname("/uk/city/potsdam"), "uk");
  const links = localeHeadLinks("ar", "/ar/datenschutz");
  assert.equal(links[0]?.href, "/ar/datenschutz");
  assert.equal(links.find((link) => link.hrefLang === "de")?.href, "/de/datenschutz");
  assert.equal(links.find((link) => link.hrefLang === "x-default")?.href, "/de/datenschutz");
});

test("browser language preferences select a supported language before consent", () => {
  assert.equal(languageFromPreferences(["fr-CA", "uk-UA"]), "uk");
  assert.equal(languageFromPreferences(["ar_EG"]), "ar");
  assert.equal(languageFromPreferences(["fr-CA"]), "de");
});

test("city list no longer sends localities to a search engine", () => {
  const source = readFileSync(new URL("../data/cities.ts", import.meta.url), "utf8");
  assert.equal(source.includes("google.com"), false);
  assert.match(source, /export const CITIES/);
  assert.doesNotMatch(source, /CITIES_LATER/);
  assert.equal(source.includes("Pirow"), false);
  const archive = readFileSync(new URL("../../archive/orte-ohne-amtsdaten.ts", import.meta.url), "utf8");
  assert.match(archive, /ORTE_OHNE_AMTSDATEN/);
  assert.match(archive, /Pirow/);
  assert.equal(source.includes("كوت بوس"), true);
  assert.equal(source.includes("\u30c3"), false);
});
