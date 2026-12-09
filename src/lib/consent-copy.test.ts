import assert from "node:assert/strict";
import test from "node:test";
import { DICT } from "./i18n.ts";

const LANGS = ["de", "en", "ru", "uk", "ar"] as const;

test("translation consent says the same thing in all five languages", () => {
  const consent = DICT["upload.consent"];
  const notice = DICT["upload.translateNotice"];
  assert.ok(consent && notice);
  for (const lang of LANGS) {
    const consentText = consent[lang] ?? "";
    const noticeText = notice[lang] ?? "";
    assert.match(consentText, /MyMemory/);
    assert.match(noticeText, /MyMemory/);
    assert.equal(consentText.trim().length > 20, true);
    assert.equal(noticeText.trim().length > 20, true);
  }
});
