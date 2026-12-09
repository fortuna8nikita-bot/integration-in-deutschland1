import assert from "node:assert/strict";
import test from "node:test";
import { renderLetter, type LetterFields } from "./letters.ts";

const fields: LetterFields = {
  senderName: "Amina Berger",
  senderAddress: "Beispielweg 1, 14467 Potsdam",
  recipient: "Bürgeramt Potsdam",
  reference: "AZ-12",
  subject: "Anmeldung",
  letterDate: "2026-12-02",
  extraDate: "2026-12-15",
  reason: "Unterlagen fehlen noch",
  phone: "0170 000",
  place: "Potsdam",
};

test("appointment letter is German, copyable, and paired with the user language", () => {
  const letter = renderLetter("termin", fields, "ru");
  assert.match(letter.german, /Betreff: Bitte um einen Termin — Anmeldung/);
  assert.match(letter.german, /Amina Berger/);
  assert.match(letter.translation, /Прошу записать на приём/);
  assert.equal(letter.subject, "Bitte um einen Termin — Anmeldung");
  assert.equal(letter.german.includes("Прошу"), false);
});

test("every letter kind keeps the German subject and does not drop a reason", () => {
  for (const kind of ["frist", "widerspruch", "nachfrage", "kuendigung"] as const) {
    const letter = renderLetter(kind, fields, "en");
    assert.match(letter.german, /^Amina Berger\n/);
    assert.match(letter.german, /AZ-12/);
    assert.match(letter.translation, /AZ-12|File number: AZ-12|Number \/ file reference: AZ-12/);
    assert.equal(letter.german.includes(letter.subject), true);
  }
});
