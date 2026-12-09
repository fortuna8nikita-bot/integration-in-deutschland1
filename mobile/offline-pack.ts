export type PackedOffice = {
  cityName: string;
  slug: string;
  fallback?: boolean;
  buergeramt: { name: string; street: string; zip: string; place: string; hours: string; phone: string };
  mbe: { name: string; street: string; zip: string; place: string; hours: string; phone: string };
};

export const PACKED_OFFICES: PackedOffice[] = [
  {
    cityName: "Potsdam",
    slug: "potsdam",
    buergeramt: { name: "Bürgerservicecenter Stadtmitte", street: "Yorckstraße 22", zip: "14467", place: "Potsdam", hours: "Mo 10–18, Di–Do 8–18, Fr 8–14, Sa 8–12 nur mit Termin", phone: "0331 289-4444" },
    mbe: { name: "DRK Migrationsberatung (MBE)", street: "Oskar-Meßter-Straße 4–6", zip: "14480", place: "Potsdam", hours: "Do 9–12", phone: "0160 94672134" },
  },
  {
    cityName: "Cottbus / Chóśebuz",
    slug: "cottbus",
    buergeramt: { name: "Bürgerservice, Technisches Rathaus", street: "Karl-Marx-Straße 67", zip: "03044", place: "Cottbus", hours: "Mit Termin; ohne Termin Di 13–18", phone: "0355 612-3315" },
    mbe: { name: "AWO Migrationsberatung (MBE)", street: "Straße der Jugend 33", zip: "03050", place: "Cottbus", hours: "Termin telefonisch", phone: "0355 4837394" },
  },
  {
    cityName: "Brandenburg an der Havel",
    slug: "brandenburg-an-der-havel",
    buergeramt: { name: "Bürgerservice", street: "Nicolaiplatz 30", zip: "14770", place: "Brandenburg an der Havel", hours: "Mo/Di/Do/Fr Sprechzeiten, Mi nur Termin", phone: "03381 581350" },
    mbe: { name: "AWO Migrationsberatung (MBE)", street: "Rosa-Luxemburg-Allee 2", zip: "14772", place: "Brandenburg an der Havel", hours: "Mo–Fr 8–16:30", phone: "03381 7978463" },
  },
  {
    cityName: "Frankfurt (Oder)",
    slug: "frankfurt-oder",
    buergeramt: { name: "Bürgerservice", street: "Marktplatz 1", zip: "15230", place: "Frankfurt (Oder)", hours: "Mo 8–15, Di 8–18, Mi geschlossen, Do 8–16, Fr 8–12", phone: "0335 552-0" },
    mbe: { name: "Caritas Migrationsberatung", street: "Leipziger Straße 53/54", zip: "15230", place: "Frankfurt (Oder)", hours: "Termine über die Beratungsstelle", phone: "0335 5654150" },
  },
  {
    cityName: "Oranienburg",
    slug: "oranienburg",
    buergeramt: { name: "Bürgeramt", street: "Schloßplatz 1, Haus II", zip: "16515", place: "Oranienburg", hours: "Di ohne Termin, sonst mit Online-Termin", phone: "03301 600-640" },
    mbe: { name: "DRK Migrationsberatung (MBE)", street: "Albert-Buchmann-Straße 17", zip: "16515", place: "Oranienburg", hours: "Di/Do 10–12 ohne Termin", phone: "0173 6872078" },
  },
  {
    cityName: "Falkensee",
    slug: "falkensee",
    buergeramt: { name: "Bürgeramt", street: "Poststraße 31", zip: "14612", place: "Falkensee", hours: "siehe Stadtseite", phone: "03322 281-0" },
    mbe: { name: "AWO Migrationsberatung Havelland", street: "Poststraße 31, Raum 1.21", zip: "14612", place: "Falkensee", hours: "1. Montag 10–14, mit Termin", phone: "0151 70420445" },
  },
  {
    cityName: "Eberswalde",
    slug: "eberswalde",
    buergeramt: { name: "Bürgeramt", street: "Breite Straße 41–44", zip: "16225", place: "Eberswalde", hours: "Di/Do 8–11:30 und 13–18, Fr 8–12", phone: "03334 64-0" },
    mbe: { name: "Lobetal Migrationsfachdienst", street: "Frankfurter Allee 64", zip: "16227", place: "Eberswalde", hours: "Termine über die Beratungsstelle", phone: "03334 279996" },
  },
  {
    cityName: "Bernau bei Berlin",
    slug: "bernau",
    buergeramt: { name: "Stadtverwaltung / Einwohnermeldeamt", street: "Bürgermeisterstraße 25", zip: "16321", place: "Bernau bei Berlin", hours: "Di/Do/Fr Sprechzeiten", phone: "03338 365-0" },
    mbe: { name: "Lobetal Büro Bernau", street: "Sonnenallee 4", zip: "16321", place: "Bernau bei Berlin", hours: "Termine über die Beratungsstelle", phone: "03338 661630" },
  },
  {
    cityName: "Königs Wusterhausen",
    slug: "koenigs-wusterhausen",
    buergeramt: { name: "Bürgerservice", street: "Schlossstraße 3", zip: "15711", place: "Königs Wusterhausen", hours: "Mo–Fr Sprechzeiten, Mi geschlossen", phone: "03375 273-373" },
    mbe: { name: "Diakonie Lübben MBE", street: "Maxim-Gorki-Straße 6/7", zip: "15711", place: "Königs Wusterhausen", hours: "nur mit Termin", phone: "03375 2108123" },
  },
  {
    cityName: "Neuruppin",
    slug: "neuruppin",
    buergeramt: { name: "Bürgerbüro", street: "Karl-Liebknecht-Straße 33/34", zip: "16816", place: "Neuruppin", hours: "Termin nötig, Mo–Fr Sprechzeiten", phone: "03391 355-0" },
    mbe: { name: "ESTAruppin e.V. (MBE)", street: "Karl-Marx-Straße 98/99", zip: "16816", place: "Neuruppin", hours: "Di/Do 9–13 mit Termin", phone: "0151 16688059" },
  },
];

export const PACKED_EMERGENCY = [
  { phone: "110", de: "Polizei", en: "Police" },
  { phone: "112", de: "Feuerwehr und Rettung", en: "Fire and ambulance" },
  { phone: "116117", de: "Ärztlicher Bereitschaftsdienst", en: "Non-emergency medical on-call" },
] as const;

export function packedOffice(slugOrName: string) {
  const needle = slugOrName.trim().toLowerCase();
  const match = PACKED_OFFICES.find((item) => item.slug === needle || item.cityName.toLowerCase() === needle);
  return match ? { ...match, fallback: false } : { ...PACKED_OFFICES[0], fallback: true };
}
