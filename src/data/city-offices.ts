import type { Lang } from "@/lib/i18n";

/** Local office facts for the ten pilot cities. Sources: official websites, 2026-12-02.
 * Phone-call verification of Potsdam and Cottbus is an operator step, not claimed here. */

export type OfficeContact = {
  name: string;
  street: string;
  zip: string;
  place: string;
  hours: Record<Lang, string>;
  phone: string;
  url: string;
};

export type CityOffice = {
  cityName: string;
  slug: string;
  website: string;
  sourceDate: string;
  /** Public-page date only. Not a phone check. */
  reviewStatus: "ungeprüft";
  buergeramt: OfficeContact;
  migrationsberatung: OfficeContact;
};

export const CITY_OFFICES: CityOffice[] = [
  {
    cityName: "Potsdam",
    slug: "potsdam",
    website: "https://www.potsdam.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgerservicecenter Stadtmitte",
      street: "Yorckstraße 22",
      zip: "14467",
      place: "Potsdam",
      hours: {
        de: "Mo 10–18, Di–Do 8–18, Fr 8–14, Sa 8–12 nur mit Termin",
        en: "Mon 10:00–18:00, Tue–Thu 08:00–18:00, Fri 08:00–14:00, Sat 08:00–12:00 by appointment only",
        ru: "Пн 10:00–18:00, вт–чт 08:00–18:00, пт 08:00–14:00, сб 08:00–12:00 — только по записи",
        uk: "Пн 10:00–18:00, вт–чт 08:00–18:00, пт 08:00–14:00, сб 08:00–12:00 — лише за попереднім записом",
        ar: "الاثنين 10:00–18:00، الثلاثاء–الخميس 08:00–18:00، الجمعة 08:00–14:00، السبت 08:00–12:00 بموعد فقط",
      },
      phone: "0331 289-4444",
      url: "https://www.potsdam.de/de/buergerservicecenter",
    },
    migrationsberatung: {
      name: "DRK Migrationsberatung (MBE)",
      street: "Oskar-Meßter-Straße 4–6",
      zip: "14480",
      place: "Potsdam",
      hours: {
        de: "Do 9–12 (weitere Standorte Dortustr. 46 / Alleestr. 5)",
        en: "Thu 09:00–12:00 (other locations: Dortustr. 46 / Alleestr. 5)",
        ru: "Чт 09:00–12:00 (другие адреса: Dortustr. 46 / Alleestr. 5)",
        uk: "Чт 09:00–12:00 (інші адреси: Dortustr. 46 / Alleestr. 5)",
        ar: "الخميس 09:00–12:00 (عناوين أخرى: Dortustr. 46 / Alleestr. 5)",
      },
      phone: "0160 94672134",
      url: "https://www.drk-kfm.de/start/angebote/migrationsberatung-fuer-erwachsene-zugewanderte-mbe.html",
    },
  },
  {
    cityName: "Cottbus / Chóśebuz",
    slug: "cottbus",
    website: "https://cottbus.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Fachbereich Bürgerservice, Technisches Rathaus",
      street: "Karl-Marx-Straße 67",
      zip: "03044",
      place: "Cottbus",
      hours: {
        de: "Vorrangig mit Termin; ohne Termin Di 13–18 (Ausländerbehörde bis 16:30)",
        en: "Appointments preferred; walk-ins Tue 13:00–18:00 (immigration office until 16:30)",
        ru: "Предпочтительно по записи; без записи — вт 13:00–18:00 (ведомство по делам иностранцев — до 16:30)",
        uk: "Переважно за попереднім записом; без запису — вт 13:00–18:00 (відділ у справах іноземців — до 16:30)",
        ar: "يُفضّل حجز موعد؛ بدون موعد: الثلاثاء 13:00–18:00 (مكتب شؤون الأجانب حتى 16:30)",
      },
      phone: "0355 612-3315",
      url: "https://cottbus.de/verwaltung/gb-3/dz-3-1/fb-33-buergerservice/",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung (MBE)",
      street: "Straße der Jugend 33",
      zip: "03050",
      place: "Cottbus",
      hours: {
        de: "Termin telefonisch oder per E-Mail",
        en: "Make an appointment by phone or email",
        ru: "Запись по телефону или электронной почте",
        uk: "Запис телефоном або електронною поштою",
        ar: "لحجز موعد، يُرجى الاتصال هاتفيًا أو إرسال بريد إلكتروني",
      },
      phone: "0355 4837394",
      url: "https://www.awo-bb-sued.de/de/topic/56.einrichtung.html?id=73",
    },
  },
  {
    cityName: "Brandenburg an der Havel",
    slug: "brandenburg-an-der-havel",
    website: "https://www.stadt-brandenburg.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgerservice",
      street: "Nicolaiplatz 30",
      zip: "14770",
      place: "Brandenburg an der Havel",
      hours: {
        de: "Mo 9–11:30/13–15, Di 9–11:30/14–18, Mi 9–11:30 nur Termin, Do 8–11:30/13–15, Fr 8–12",
        en: "Mon 09:00–11:30 and 13:00–15:00, Tue 09:00–11:30 and 14:00–18:00, Wed 09:00–11:30 by appointment only, Thu 08:00–11:30 and 13:00–15:00, Fri 08:00–12:00",
        ru: "Пн 09:00–11:30 и 13:00–15:00, вт 09:00–11:30 и 14:00–18:00, ср 09:00–11:30 только по записи, чт 08:00–11:30 и 13:00–15:00, пт 08:00–12:00",
        uk: "Пн 09:00–11:30 та 13:00–15:00, вт 09:00–11:30 та 14:00–18:00, ср 09:00–11:30 лише за записом, чт 08:00–11:30 та 13:00–15:00, пт 08:00–12:00",
        ar: "الاثنين 09:00–11:30 و13:00–15:00، الثلاثاء 09:00–11:30 و14:00–18:00، الأربعاء 09:00–11:30 بموعد فقط، الخميس 08:00–11:30 و13:00–15:00، الجمعة 08:00–12:00",
      },
      phone: "03381 581350",
      url: "https://termine.stadt-brandenburg.de/m/buergerservice/extern/calendar/?lang=de",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung (MBE)",
      street: "Rosa-Luxemburg-Allee 2",
      zip: "14772",
      place: "Brandenburg an der Havel",
      hours: {
        de: "Mo–Fr 8–16:30, Termine nach Vereinbarung",
        en: "Mon–Fri 08:00–16:30, by appointment",
        ru: "Пн–пт 08:00–16:30, по предварительной записи",
        uk: "Пн–пт 08:00–16:30, за попереднім записом",
        ar: "الاثنين–الجمعة 08:00–16:30، حسب الموعد",
      },
      phone: "03381 7978463",
      url: "https://awo-potsdam.de/de/standort/migrationsberatung-fuer-erwachsene-zuwanderer-in-brandenburg-an-der-havel/",
    },
  },
  {
    cityName: "Frankfurt (Oder)",
    slug: "frankfurt-oder",
    website: "https://www.frankfurt-oder.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgerservice",
      street: "Marktplatz 1",
      zip: "15230",
      place: "Frankfurt (Oder)",
      hours: {
        de: "Mo 8–15, Di 8–18, Mi geschlossen, Do 8–16, Fr 8–12",
        en: "Mon 08:00–15:00, Tue 08:00–18:00, Wed closed, Thu 08:00–16:00, Fri 08:00–12:00",
        ru: "Пн 08:00–15:00, вт 08:00–18:00, ср закрыто, чт 08:00–16:00, пт 08:00–12:00",
        uk: "Пн 08:00–15:00, вт 08:00–18:00, ср зачинено, чт 08:00–16:00, пт 08:00–12:00",
        ar: "الاثنين 08:00–15:00، الثلاثاء 08:00–18:00، الأربعاء مغلق، الخميس 08:00–16:00، الجمعة 08:00–12:00",
      },
      phone: "0335 552-0",
      url: "https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/B%C3%BCrger-und-Unternehmensservice-A-Z/B%C3%BCrgerservice.php?FID=2616.539.1&ModID=10",
    },
    migrationsberatung: {
      name: "Caritas Migrationsberatung Frankfurt (Oder)",
      street: "Leipziger Straße 53/54",
      zip: "15230",
      place: "Frankfurt (Oder)",
      hours: {
        de: "Termine über die Beratungsstelle",
        en: "Appointments through the advice centre",
        ru: "Запись через консультационный центр",
        uk: "Запис через консультаційний центр",
        ar: "يُحجز الموعد عبر مركز الاستشارات",
      },
      phone: "0335 5654150",
      url: "https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/B%C3%BCrger-und-Unternehmensservice-A-Z/B%C3%BCrgerservice.php?FID=2616.539.1&ModID=10",
    },
  },
  {
    cityName: "Oranienburg",
    slug: "oranienburg",
    website: "https://www.oranienburg.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgeramt",
      street: "Schloßplatz 1, Haus II",
      zip: "16515",
      place: "Oranienburg",
      hours: {
        de: "Mo/Mi 9–14 mit Termin, Di 9–12/13:30–18 ohne Termin, Do 9–12/13:30–16, Fr 7–12",
        en: "Mon/Wed 09:00–14:00 by appointment, Tue 09:00–12:00 and 13:30–18:00 walk-ins, Thu 09:00–12:00 and 13:30–16:00, Fri 07:00–12:00",
        ru: "Пн/ср 09:00–14:00 по записи, вт 09:00–12:00 и 13:30–18:00 без записи, чт 09:00–12:00 и 13:30–16:00, пт 07:00–12:00",
        uk: "Пн/ср 09:00–14:00 за записом, вт 09:00–12:00 та 13:30–18:00 без запису, чт 09:00–12:00 та 13:30–16:00, пт 07:00–12:00",
        ar: "الاثنين/الأربعاء 09:00–14:00 بموعد، الثلاثاء 09:00–12:00 و13:30–18:00 دون موعد، الخميس 09:00–12:00 و13:30–16:00، الجمعة 07:00–12:00",
      },
      phone: "03301 600-640",
      url: "https://www.oranienburg.de/termine",
    },
    migrationsberatung: {
      name: "DRK Migrationsberatung (MBE)",
      street: "Albert-Buchmann-Straße 17",
      zip: "16515",
      place: "Oranienburg",
      hours: {
        de: "Ohne Termin Di/Do 10–12; sonst Mail/SMS/Signal",
        en: "Walk-ins Tue/Thu 10:00–12:00; otherwise by email/SMS/Signal",
        ru: "Без записи вт/чт 10:00–12:00; в остальное время — по почте/SMS/Signal",
        uk: "Без запису вт/чт 10:00–12:00; в інший час — електронною поштою/SMS/Signal",
        ar: "دون موعد الثلاثاء/الخميس 10:00–12:00؛ في غير ذلك عبر البريد الإلكتروني أو SMS أو Signal",
      },
      phone: "0173 6872078",
      url: "https://www.oberhavel.de/B%C3%BCrgerservice/Migration/Integration/Beratung/",
    },
  },
  {
    cityName: "Falkensee",
    slug: "falkensee",
    website: "https://www.falkensee.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgeramt",
      street: "Poststraße 31",
      zip: "14612",
      place: "Falkensee",
      hours: {
        de: "Sprechzeiten auf der Stadtseite; MBE vor Ort jeden 1. Montag 10–14",
        en: "Opening hours on the city website; migration advice on site on the first Monday of each month, 10:00–14:00",
        ru: "Часы приёма указаны на сайте города; консультация по вопросам миграции на месте в первый понедельник месяца, 10:00–14:00",
        uk: "Години прийому вказані на сайті міста; консультація з питань міграції на місці в перший понеділок місяця, 10:00–14:00",
        ar: "ساعات الاستقبال على موقع المدينة؛ استشارات الهجرة في الموقع في أول يوم اثنين من كل شهر، 10:00–14:00",
      },
      phone: "03322 281-0",
      url: "https://www.falkensee.de",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung Havelland",
      street: "Poststraße 31, Raum 1.21",
      zip: "14612",
      place: "Falkensee",
      hours: {
        de: "Jeden 1. Montag 10–14, nur mit Termin",
        en: "First Monday of each month, 10:00–14:00, by appointment only",
        ru: "В первый понедельник каждого месяца, 10:00–14:00, только по записи",
        uk: "У перший понеділок кожного місяця, 10:00–14:00, лише за попереднім записом",
        ar: "أول يوم اثنين من كل شهر، 10:00–14:00، بموعد فقط",
      },
      phone: "0151 70420445",
      url: "https://awo-potsdam.de/de/standort/awo-migrationsberatung-fuer-erwachsene-zuwanderer-in-falkensee/",
    },
  },
  {
    cityName: "Eberswalde",
    slug: "eberswalde",
    website: "https://www.eberswalde.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgeramt",
      street: "Breite Straße 41–44",
      zip: "16225",
      place: "Eberswalde",
      hours: {
        de: "Mo/Mi geschlossen, Di/Do 8–11:30 und 13–18, Fr 8–12",
        en: "Mon/Wed closed, Tue/Thu 08:00–11:30 and 13:00–18:00, Fri 08:00–12:00",
        ru: "Пн/ср закрыто, вт/чт 08:00–11:30 и 13:00–18:00, пт 08:00–12:00",
        uk: "Пн/ср зачинено, вт/чт 08:00–11:30 та 13:00–18:00, пт 08:00–12:00",
        ar: "الاثنين/الأربعاء مغلق، الثلاثاء/الخميس 08:00–11:30 و13:00–18:00، الجمعة 08:00–12:00",
      },
      phone: "03334 64-0",
      url: "https://www.eberswalde.de/buergerservice",
    },
    migrationsberatung: {
      name: "Hoffnungstaler Stiftung Lobetal, Migrationsfachdienst",
      street: "Frankfurter Allee 64",
      zip: "16227",
      place: "Eberswalde",
      hours: {
        de: "Termine über die Beratungsstelle",
        en: "Appointments through the advice centre",
        ru: "Запись через консультационный центр",
        uk: "Запис через консультаційний центр",
        ar: "يُحجز الموعد عبر مركز الاستشارات",
      },
      phone: "03334 279996",
      url: "https://www.lobetal.de/angebote/migration/migrationsfachdienst",
    },
  },
  {
    cityName: "Bernau bei Berlin",
    slug: "bernau",
    website: "https://www.bernau.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Stadtverwaltung / Einwohnermeldeamt",
      street: "Bürgermeisterstraße 25",
      zip: "16321",
      place: "Bernau bei Berlin",
      hours: {
        de: "Di 8:30–12 und 13–17:30 (EMA bis 18:30), Do 8:30–12 und 13–15:30 (EMA bis 17:30), Fr 9–12",
        en: "Tue 08:30–12:00 and 13:00–17:30 (residents' registration office until 18:30), Thu 08:30–12:00 and 13:00–15:30 (office until 17:30), Fri 09:00–12:00",
        ru: "Вт 08:30–12:00 и 13:00–17:30 (отдел регистрации жителей работает до 18:30), чт 08:30–12:00 и 13:00–15:30 (отдел работает до 17:30), пт 09:00–12:00",
        uk: "Вт 08:30–12:00 та 13:00–17:30 (відділ реєстрації мешканців до 18:30), чт 08:30–12:00 та 13:00–15:30 (відділ до 17:30), пт 09:00–12:00",
        ar: "الثلاثاء 08:30–12:00 و13:00–17:30 (مكتب تسجيل السكان حتى 18:30)، الخميس 08:30–12:00 و13:00–15:30 (المكتب حتى 17:30)، الجمعة 09:00–12:00",
      },
      phone: "03338 365-0",
      url: "https://www.bernau.de/de/rathaus-service/buergerservice/oeffnungszeiten.html",
    },
    migrationsberatung: {
      name: "Hoffnungstaler Stiftung Lobetal, Büro Bernau",
      street: "Sonnenallee 4",
      zip: "16321",
      place: "Bernau bei Berlin",
      hours: {
        de: "Termine über die Beratungsstelle",
        en: "Appointments through the advice centre",
        ru: "Запись через консультационный центр",
        uk: "Запис через консультаційний центр",
        ar: "يُحجز الموعد عبر مركز الاستشارات",
      },
      phone: "03338 661630",
      url: "https://www.lobetal.de/angebote/migration/migrationsfachdienst",
    },
  },
  {
    cityName: "Königs Wusterhausen",
    slug: "koenigs-wusterhausen",
    website: "https://www.koenigs-wusterhausen.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgerservice",
      street: "Schlossstraße 3",
      zip: "15711",
      place: "Königs Wusterhausen",
      hours: {
        de: "Mo 8–12, Di 8–12 und 14–18, Mi geschlossen, Do 8–11 und 13–17, Fr 7–12",
        en: "Mon 08:00–12:00, Tue 08:00–12:00 and 14:00–18:00, Wed closed, Thu 08:00–11:00 and 13:00–17:00, Fri 07:00–12:00",
        ru: "Пн 08:00–12:00, вт 08:00–12:00 и 14:00–18:00, ср закрыто, чт 08:00–11:00 и 13:00–17:00, пт 07:00–12:00",
        uk: "Пн 08:00–12:00, вт 08:00–12:00 та 14:00–18:00, ср зачинено, чт 08:00–11:00 та 13:00–17:00, пт 07:00–12:00",
        ar: "الاثنين 08:00–12:00، الثلاثاء 08:00–12:00 و14:00–18:00، الأربعاء مغلق، الخميس 08:00–11:00 و13:00–17:00، الجمعة 07:00–12:00",
      },
      phone: "03375 273-373",
      url: "https://www.koenigs-wusterhausen.de/rathaus",
    },
    migrationsberatung: {
      name: "Diakonie Lübben, Migrationsfachberatung (MBE)",
      street: "Maxim-Gorki-Straße 6/7",
      zip: "15711",
      place: "Königs Wusterhausen",
      hours: {
        de: "Keine offene Sprechstunde, Termin nötig",
        en: "No walk-in hours; appointment required",
        ru: "Приёма без записи нет; необходимо записаться",
        uk: "Прийому без запису немає; потрібно попередньо записатися",
        ar: "لا يوجد استقبال دون موعد؛ يلزم حجز موعد",
      },
      phone: "03375 2108123",
      url: "https://www.koenigs-wusterhausen.de/beratungsangebote-2adc7726432d4b91",
    },
  },
  {
    cityName: "Neuruppin",
    slug: "neuruppin",
    website: "https://neuruppin.de",
    sourceDate: "2026-12-02",
    reviewStatus: "ungeprüft",
    buergeramt: {
      name: "Bürgerbüro",
      street: "Karl-Liebknecht-Straße 33/34",
      zip: "16816",
      place: "Neuruppin",
      hours: {
        de: "Mo 8–12, Di/Do 8–12 und 14–17:30, Mi geschlossen, Fr 8–12, 1. Sa 8–12; Termin nötig",
        en: "Mon 08:00–12:00, Tue/Thu 08:00–12:00 and 14:00–17:30, Wed closed, Fri 08:00–12:00, first Sat 08:00–12:00; appointment required",
        ru: "Пн 08:00–12:00, вт/чт 08:00–12:00 и 14:00–17:30, ср закрыто, пт 08:00–12:00, первая сб 08:00–12:00; требуется запись",
        uk: "Пн 08:00–12:00, вт/чт 08:00–12:00 та 14:00–17:30, ср зачинено, пт 08:00–12:00, перша сб 08:00–12:00; потрібен попередній запис",
        ar: "الاثنين 08:00–12:00، الثلاثاء/الخميس 08:00–12:00 و14:00–17:30، الأربعاء مغلق، الجمعة 08:00–12:00، أول سبت من الشهر 08:00–12:00؛ يلزم حجز موعد",
      },
      phone: "03391 355-0",
      url: "https://neuruppin.de/oeffnungszeiten",
    },
    migrationsberatung: {
      name: "ESTAruppin e.V. (MBE), Haus der Vielfalt",
      street: "Karl-Marx-Straße 98/99",
      zip: "16816",
      place: "Neuruppin",
      hours: {
        de: "Di/Do 9–13 mit Termin (WhatsApp)",
        en: "Tue/Thu 09:00–13:00 by appointment (WhatsApp)",
        ru: "Вт/чт 09:00–13:00 по записи (WhatsApp)",
        uk: "Вт/чт 09:00–13:00 за попереднім записом (WhatsApp)",
        ar: "الثلاثاء/الخميس 09:00–13:00 بموعد مسبق (WhatsApp)",
      },
      phone: "0151 16688059",
      url: "https://www.fluechtlingsrat-brandenburg.de/organisationen/estaruppin-e-v-mbe/",
    },
  },
];

export const EMERGENCY_NUMBERS = [
  { id: "110", labelDe: "Polizei", labelEn: "Police", phone: "110" },
  { id: "112", labelDe: "Feuerwehr und Rettung", labelEn: "Fire and ambulance", phone: "112" },
  { id: "116117", labelDe: "Ärztlicher Bereitschaftsdienst", labelEn: "Non-emergency medical on-call", phone: "116117" },
] as const;

export function officeBySlug(slug: string) {
  const needle = slug.trim().toLowerCase();
  return CITY_OFFICES.find((office) => office.slug === needle) ?? null;
}

export function officeByCityName(cityName: string) {
  return CITY_OFFICES.find((office) => office.cityName === cityName) ?? null;
}
