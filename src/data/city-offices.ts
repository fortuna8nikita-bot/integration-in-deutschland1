/** Local office facts for the ten pilot cities. Sources: official websites, 2026-12-02.
 * Phone-call verification of Potsdam and Cottbus is an operator step, not claimed here. */

export type OfficeContact = {
  name: string;
  street: string;
  zip: string;
  place: string;
  hours: string;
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
      hours: "Mo 10–18, Di–Do 8–18, Fr 8–14, Sa 8–12 nur mit Termin",
      phone: "0331 289-4444",
      url: "https://www.potsdam.de/de/buergerservicecenter",
    },
    migrationsberatung: {
      name: "DRK Migrationsberatung (MBE)",
      street: "Oskar-Meßter-Straße 4–6",
      zip: "14480",
      place: "Potsdam",
      hours: "Do 9–12 (weitere Standorte Dortustr. 46 / Alleestr. 5)",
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
      hours: "Vorrangig mit Termin; ohne Termin Di 13–18 (Ausländerbehörde bis 16:30)",
      phone: "0355 612-3315",
      url: "https://cottbus.de/verwaltung/gb-3/dz-3-1/fb-33-buergerservice/",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung (MBE)",
      street: "Straße der Jugend 33",
      zip: "03050",
      place: "Cottbus",
      hours: "Termin telefonisch oder per E-Mail",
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
      hours: "Mo 9–11:30/13–15, Di 9–11:30/14–18, Mi 9–11:30 nur Termin, Do 8–11:30/13–15, Fr 8–12",
      phone: "03381 581350",
      url: "https://termine.stadt-brandenburg.de/m/buergerservice/extern/calendar/?lang=de",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung (MBE)",
      street: "Rosa-Luxemburg-Allee 2",
      zip: "14772",
      place: "Brandenburg an der Havel",
      hours: "Mo–Fr 8–16:30, Termine nach Vereinbarung",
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
      hours: "Mo 8–15, Di 8–18, Mi geschlossen, Do 8–16, Fr 8–12",
      phone: "0335 552-0",
      url: "https://www.frankfurt-oder.de/Verwaltung-Stadtpolitik/Verwaltung/B%C3%BCrger-und-Unternehmensservice-A-Z/B%C3%BCrgerservice.php?FID=2616.539.1&ModID=10",
    },
    migrationsberatung: {
      name: "Caritas Migrationsberatung Frankfurt (Oder)",
      street: "Leipziger Straße 53/54",
      zip: "15230",
      place: "Frankfurt (Oder)",
      hours: "Termine über die Beratungsstelle",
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
      hours: "Mo/Mi 9–14 mit Termin, Di 9–12/13:30–18 ohne Termin, Do 9–12/13:30–16, Fr 7–12",
      phone: "03301 600-640",
      url: "https://www.oranienburg.de/termine",
    },
    migrationsberatung: {
      name: "DRK Migrationsberatung (MBE)",
      street: "Albert-Buchmann-Straße 17",
      zip: "16515",
      place: "Oranienburg",
      hours: "Ohne Termin Di/Do 10–12; sonst Mail/SMS/Signal",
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
      hours: "Sprechzeiten auf der Stadtseite; MBE vor Ort jeden 1. Montag 10–14",
      phone: "03322 281-0",
      url: "https://www.falkensee.de",
    },
    migrationsberatung: {
      name: "AWO Migrationsberatung Havelland",
      street: "Poststraße 31, Raum 1.21",
      zip: "14612",
      place: "Falkensee",
      hours: "Jeden 1. Montag 10–14, nur mit Termin",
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
      hours: "Mo/Mi geschlossen, Di/Do 8–11:30 und 13–18, Fr 8–12",
      phone: "03334 64-0",
      url: "https://www.eberswalde.de/buergerservice",
    },
    migrationsberatung: {
      name: "Hoffnungstaler Stiftung Lobetal, Migrationsfachdienst",
      street: "Frankfurter Allee 64",
      zip: "16227",
      place: "Eberswalde",
      hours: "Termine über die Beratungsstelle",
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
      hours: "Di 8:30–12 und 13–17:30 (EMA bis 18:30), Do 8:30–12 und 13–15:30 (EMA bis 17:30), Fr 9–12",
      phone: "03338 365-0",
      url: "https://www.bernau.de/de/rathaus-service/buergerservice/oeffnungszeiten.html",
    },
    migrationsberatung: {
      name: "Hoffnungstaler Stiftung Lobetal, Büro Bernau",
      street: "Sonnenallee 4",
      zip: "16321",
      place: "Bernau bei Berlin",
      hours: "Termine über die Beratungsstelle",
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
      hours: "Mo 8–12, Di 8–12 und 14–18, Mi geschlossen, Do 8–11 und 13–17, Fr 7–12",
      phone: "03375 273-373",
      url: "https://www.koenigs-wusterhausen.de/rathaus",
    },
    migrationsberatung: {
      name: "Diakonie Lübben, Migrationsfachberatung (MBE)",
      street: "Maxim-Gorki-Straße 6/7",
      zip: "15711",
      place: "Königs Wusterhausen",
      hours: "Keine offene Sprechstunde, Termin nötig",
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
      hours: "Mo 8–12, Di/Do 8–12 und 14–17:30, Mi geschlossen, Fr 8–12, 1. Sa 8–12; Termin nötig",
      phone: "03391 355-0",
      url: "https://neuruppin.de/oeffnungszeiten",
    },
    migrationsberatung: {
      name: "ESTAruppin e.V. (MBE), Haus der Vielfalt",
      street: "Karl-Marx-Straße 98/99",
      zip: "16816",
      place: "Neuruppin",
      hours: "Di/Do 9–13 mit Termin (WhatsApp)",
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
