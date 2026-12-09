import type { Lang } from "../lib/i18n.ts";
import { officeByCityName } from "./city-offices.ts";

export type City = { name: string; plz: string; kreis: string };

/** Zehn Pilotstädte. Weitere Orte ohne Amtsdaten sind nicht in der Suche. */
export const CITIES: City[] = [
  { name: "Potsdam", plz: "14467", kreis: "kreisfrei" },
  { name: "Cottbus / Chóśebuz", plz: "03046", kreis: "kreisfrei" },
  { name: "Brandenburg an der Havel", plz: "14770", kreis: "kreisfrei" },
  { name: "Frankfurt (Oder)", plz: "15230", kreis: "kreisfrei" },
  { name: "Oranienburg", plz: "16515", kreis: "Oberhavel" },
  { name: "Falkensee", plz: "14612", kreis: "Havelland" },
  { name: "Eberswalde", plz: "16225", kreis: "Barnim" },
  { name: "Bernau bei Berlin", plz: "16321", kreis: "Barnim" },
  { name: "Königs Wusterhausen", plz: "15711", kreis: "Dahme-Spreewald" },
  { name: "Neuruppin", plz: "16816", kreis: "Ostprignitz-Ruppin" },
];

const CITY_LOCALIZED_NAMES: Record<string, Partial<Record<Lang, string>>> = {
  Potsdam: { ru: "Потсдам", uk: "Потсдам", ar: "بوتسدام" },
  "Cottbus / Chóśebuz": { en: "Cottbus", ru: "Котбус", uk: "Котбус", ar: "كوتبوس" },
  "Brandenburg an der Havel": { ru: "Бранденбург-на-Хафеле", uk: "Бранденбург-на-Гафелі", ar: "براندنبورغ آن دير هافل" },
  "Frankfurt (Oder)": { ru: "Франкфурт-на-Одере", uk: "Франкфурт-на-Одері", ar: "فرانكفورت (أودر)" },
  Oranienburg: { ru: "Ораниенбург", uk: "Оранієнбург", ar: "أورانينبورغ" },
  Falkensee: { ru: "Фалькензе", uk: "Фалькензе", ar: "فالكينزي" },
  Eberswalde: { ru: "Эберсвальде", uk: "Еберсвальде", ar: "إبرسفالد" },
  "Bernau bei Berlin": { ru: "Бернау-бай-Берлин", uk: "Бернау-бай-Берлін", ar: "بيرناو قرب برلين" },
  "Königs Wusterhausen": { ru: "Кёнигс-Вустерхаузен", uk: "Кенігс-Вустергаузен", ar: "كونيغس فوسترهاوزن" },
  "Fürstenwalde/Spree": { ru: "Фюрстенвальде/Шпрее", uk: "Фюрстенвальде/Шпрее", ar: "فورستنوالده/شبريه" },
  Neuruppin: { ru: "Нойруппин", uk: "Нойруппін", ar: "نويروبين" },
  "Schwedt/Oder": { ru: "Шведт-на-Одере", uk: "Шведт-на-Одері", ar: "شفيدت/أودر" },
  Strausberg: { ru: "Штраусберг", uk: "Штраусберг", ar: "شتراوسبرغ" },
  Hennigsdorf: { ru: "Хеннигсдорф", uk: "Геннігсдорф", ar: "هينيغسدورف" },
  Ludwigsfelde: { ru: "Людвигсфельде", uk: "Людвігсфельде", ar: "لودفيغسفيلده" },
  Teltow: { ru: "Тельтов", uk: "Тельтов", ar: "تيلتو" },
  Rathenow: { ru: "Ратенов", uk: "Ратенов", ar: "راتينو" },
  Senftenberg: { ru: "Зенфтенберг", uk: "Зенфтенберг", ar: "زِنفتنبيرغ" },
  Eisenhüttenstadt: { ru: "Айзенхюттенштадт", uk: "Айзенгюттенштадт", ar: "آيزنهوتنشتات" },
  Wittenberge: { ru: "Виттенберге", uk: "Віттенберге", ar: "فيتنبرغه" },
  Luckenwalde: { ru: "Люккенвальде", uk: "Люккенвальде", ar: "لوكنفالده" },
  Prenzlau: { ru: "Пренцлау", uk: "Пренцлау", ar: "برينتسلاو" },
  Guben: { ru: "Губен", uk: "Губен", ar: "غوبن" },
  Spremberg: { ru: "Шпремберг", uk: "Шпремберг", ar: "شبريمبيرغ" },
  "Forst (Lausitz)": { ru: "Форст (Лаузиц)", uk: "Форст (Лужиця)", ar: "فورست (لوساتيا)" },
  "Lübbenau/Spreewald": { ru: "Люббенау/Шпревальд", uk: "Люббенау/Шпревальд", ar: "لوبيناو/شبريفالد" },
  Templin: { ru: "Темплин", uk: "Темплін", ar: "تمبلين" },
};

const CYRILLIC_RULES: [string, string][] = [
  ["tsch", "ч"], ["sch", "ш"], ["ch", "х"], ["ph", "ф"], ["qu", "кв"],
  ["ei", "ай"], ["ie", "и"], ["eu", "ой"], ["äu", "ой"], ["au", "ау"],
  ["ä", "е"], ["ö", "ё"], ["ü", "ю"], ["ß", "с"], ["ss", "с"], ["ck", "к"],
  ["a", "а"], ["b", "б"], ["c", "к"], ["d", "д"], ["e", "е"], ["f", "ф"],
  ["g", "г"], ["h", "х"], ["i", "и"], ["j", "й"], ["k", "к"], ["l", "л"],
  ["m", "м"], ["n", "н"], ["o", "о"], ["p", "п"], ["q", "к"], ["r", "р"],
  ["s", "с"], ["t", "т"], ["u", "у"], ["v", "ф"], ["w", "в"], ["x", "кс"],
  ["y", "ы"], ["z", "ц"],
];

const ARABIC_RULES: [string, string][] = [
  ["tsch", "تش"], ["sch", "ش"], ["ch", "خ"], ["ph", "ف"], ["qu", "كف"],
  ["ei", "آي"], ["ie", "ي"], ["eu", "أوي"], ["äu", "أوي"], ["au", "او"],
  ["ä", "ي"], ["ö", "و"], ["ü", "يو"], ["ß", "س"], ["ss", "س"], ["ck", "ك"],
  ["a", "ا"], ["b", "ب"], ["c", "ك"], ["d", "د"], ["e", "ي"], ["f", "ف"],
  ["g", "غ"], ["h", "ه"], ["i", "ي"], ["j", "ي"], ["k", "ك"], ["l", "ل"],
  ["m", "م"], ["n", "ن"], ["o", "و"], ["p", "ب"], ["q", "ك"], ["r", "ر"],
  ["s", "س"], ["t", "ت"], ["u", "و"], ["v", "ف"], ["w", "ف"], ["x", "كس"],
  ["y", "ي"], ["z", "تس"],
];

function transliterateCityName(name: string, lang: "ru" | "uk" | "ar"): string {
  const rules = lang === "ar" ? ARABIC_RULES : CYRILLIC_RULES;
  const source = name.toLocaleLowerCase("de");
  let output = "";
  for (let index = 0; index < source.length;) {
    const rule = rules.find(([from]) => source.startsWith(from, index));
    if (rule) {
      output += rule[1];
      index += rule[0].length;
    } else {
      output += source[index];
      index += 1;
    }
  }
  if (lang === "ar") return output;
  return output.replace(/(^|[\s(/-])([а-яёіїєґ])/gu, (_, separator: string, letter: string) => `${separator}${letter.toLocaleUpperCase(lang)}`);
}

const CITY_SEARCH_ALIASES: Record<string, string[]> = {
  "Cottbus / Chóśebuz": ["Kottbus", "Коттбусс", "كوت بوس"],
};

export function cityDisplayName(city: City, lang: Lang): string {
  const localized = CITY_LOCALIZED_NAMES[city.name]?.[lang];
  if (localized) return localized;
  if (lang === "de" || lang === "en") return city.name;
  return transliterateCityName(city.name, lang);
}

const CITY_LANGUAGES: Lang[] = ["de", "en", "ru", "uk", "ar"];

function normalizeCitySearch(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchCities(query: string, lang: Lang): City[] {
  const needle = normalizeCitySearch(query);
  if (!needle) return CITIES;
  const localizedLanguages = [lang, ...CITY_LANGUAGES.filter((candidate) => candidate !== lang)];
  return CITIES.filter((city) => {
    const names = [
      city.name,
      city.plz,
      city.kreis,
      ...localizedLanguages.map((candidate) => cityDisplayName(city, candidate)),
      ...(CITY_SEARCH_ALIASES[city.name] ?? []),
    ];
    return names.some((name) => normalizeCitySearch(name).includes(needle));
  });
}

const STATE_SERVICE = "https://service.brandenburg.de";

/** Pilotstädte: nur hinterlegte Amts-URLs, kein Suchmaschinen-Link. */
export function cityWebsite(city: City) {
  return officeByCityName(city.name)?.website ?? STATE_SERVICE;
}

export function terminSearch(city: City) {
  return officeByCityName(city.name)?.buergeramt.url ?? cityWebsite(city);
}

export function cityFormsSearch(city: City) {
  return officeByCityName(city.name)?.buergeramt.url ?? cityWebsite(city);
}

export function citySiteSearch(city: City) {
  return cityWebsite(city);
}

export function adviceSearch(city: City) {
  return officeByCityName(city.name)?.migrationsberatung.url ?? cityWebsite(city);
}
