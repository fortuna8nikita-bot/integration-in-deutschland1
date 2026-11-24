import type { City } from "./cities";

const CYR: Record<string, string> = {
  а: "a", б: "b", в: "f", г: "g", д: "d", е: "e", ё: "o", ж: "zh", з: "s", и: "i",
  й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "b", р: "r", с: "s", т: "t",
  у: "o", ф: "f", х: "h", ц: "s", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "",
  э: "e", ю: "u", я: "a", і: "i", ї: "i", є: "e", ґ: "g",
};

const AR: Record<string, string> = {
  ا: "a", أ: "a", إ: "a", آ: "a", ب: "b", ت: "t", ث: "t", ج: "j", ح: "h", خ: "h",
  د: "d", ذ: "d", ر: "r", ز: "s", س: "s", ش: "sh", ص: "s", ض: "d", ط: "t", ظ: "s",
  ع: "a", غ: "g", ف: "f", ق: "k", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", ة: "h",
  و: "o", ي: "i", ى: "i", ء: "", پ: "b", چ: "ch", ڤ: "f", ئ: "i", ؤ: "o",
};

function letters(raw: string) {
  let out = "";
  for (const ch of raw) {
    if (CYR[ch]) out += CYR[ch];
    else if (AR[ch]) out += AR[ch];
    else out += ch;
  }
  return out;
}

/** One spelling key for German, Russian, Ukrainian, Arabic and English. */
export function searchKey(raw: string) {
  let x = letters(raw.toLowerCase().replace(/[\u064b-\u0652\u0670\u0640]/g, ""));
  x = x.normalize("NFD").replace(/\p{M}/gu, "");
  x = x.replace(/ß/g, "s");
  x = x.replace(/tsch/g, "ch");
  x = x.replace(/sch/g, "sh");
  x = x.replace(/ei/g, "ay");
  x = x.replace(/eu/g, "oy");
  x = x.replace(/ck/g, "k");
  x = x.replace(/ph/g, "f");
  x = x.replace(/w/g, "f");
  x = x.replace(/v/g, "f");
  x = x.replace(/z/g, "s");
  x = x.replace(/c/g, "k");
  x = x.replace(/j/g, "y");
  x = x.replace(/q/g, "k");
  x = x.replace(/h/g, "");
  x = x.replace(/p/g, "b");
  x = x.replace(/u/g, "o");
  x = x.replace(/[^a-z0-9]/g, "");
  x = x.replace(/(.)\1+/g, "$1");
  return x;
}

function skeleton(key: string) {
  return key.replace(/[aeiouy]/g, "");
}

export function cityMatches(city: City, query: string) {
  const q = query.trim();
  if (!q) return true;
  const raw = q.toLowerCase();
  if (city.plz.startsWith(q)) return true;
  if (city.name.toLowerCase().includes(raw) || city.kreis.toLowerCase().includes(raw)) return true;
  const key = searchKey(q);
  if (key.length < 2) return false;
  const name = searchKey(city.name);
  const kreis = searchKey(city.kreis);
  if (name.includes(key) || kreis.includes(key)) return true;
  const bones = skeleton(key);
  if (bones.length < 3) return false;
  return skeleton(name).includes(bones) || skeleton(kreis).includes(bones);
}
