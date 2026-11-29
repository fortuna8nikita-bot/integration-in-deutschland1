/**
 * Public contact points as listed on the city website linked in `source`,
 * as of `checked`. Not yet confirmed by phone: `verifiedBy` stays empty until
 * a maintainer has called the office and filled it in.
 * "citizen" = Bürgeramt / Bürgerservice; "cityHall" = main switchboard of the
 * city administration, used where no separate Bürgeramt number is listed.
 */
export type Office = {
  city: string;
  kind: "citizen" | "cityHall";
  name: string;
  street: string;
  postalCode: string;
  locality: string;
  phone: string;
  source: string;
  checked: string;
  verifiedBy: string;
};

const CHECKED = "2026-11-29";

export const OFFICES: Office[] = [
  { city: "Potsdam", kind: "citizen", name: "Bürgerservicecenter Stadtmitte", street: "Yorckstraße 22", postalCode: "14467", locality: "Potsdam", phone: "0331 289-4444", source: "https://www.potsdam.de/de/buergerservicecenter", checked: CHECKED, verifiedBy: "" },
  { city: "Cottbus / Chóśebuz", kind: "citizen", name: "Fachbereich Bürgerservice (Technisches Rathaus)", street: "Karl-Marx-Straße 67", postalCode: "03044", locality: "Cottbus", phone: "0355 612-3315", source: "https://cottbus.de/verwaltung/gb-3/dz-3-1/fb-33-buergerservice/", checked: CHECKED, verifiedBy: "" },
  { city: "Brandenburg an der Havel", kind: "citizen", name: "Bürgerservice", street: "Nicolaiplatz 30", postalCode: "14770", locality: "Brandenburg an der Havel", phone: "03381 58-1350", source: "https://www.stadt-brandenburg.de/struktur/buergerservice", checked: CHECKED, verifiedBy: "" },
  { city: "Frankfurt (Oder)", kind: "cityHall", name: "Stadtverwaltung Frankfurt (Oder)", street: "Marktplatz 1", postalCode: "15230", locality: "Frankfurt (Oder)", phone: "0335 552-0", source: "https://www.frankfurt-oder.de/", checked: CHECKED, verifiedBy: "" },
  { city: "Oranienburg", kind: "cityHall", name: "Stadtverwaltung Oranienburg", street: "Schloßplatz 1", postalCode: "16515", locality: "Oranienburg", phone: "03301 600-5", source: "https://oranienburg.de/Rathaus-Service/B%C3%BCrgerservice/", checked: CHECKED, verifiedBy: "" },
  { city: "Falkensee", kind: "citizen", name: "Bürgeramt Falkensee", street: "Poststraße 31", postalCode: "14612", locality: "Falkensee", phone: "03322 281-115", source: "https://www.falkensee.de/seite/387867/b%C3%BCrgeramt.html", checked: CHECKED, verifiedBy: "" },
  { city: "Eberswalde", kind: "cityHall", name: "Stadtverwaltung Eberswalde", street: "Breite Straße 41–44", postalCode: "16225", locality: "Eberswalde", phone: "03334 64-0", source: "https://www.eberswalde.de/buergerservice/dienstleistungen", checked: CHECKED, verifiedBy: "" },
  { city: "Bernau bei Berlin", kind: "cityHall", name: "Stadtverwaltung Bernau bei Berlin", street: "Bürgermeisterstraße 25", postalCode: "16321", locality: "Bernau bei Berlin", phone: "03338 365-0", source: "https://www.bernau.de/de/rathaus-service.html", checked: CHECKED, verifiedBy: "" },
  { city: "Königs Wusterhausen", kind: "citizen", name: "Bürgerservice", street: "Schlossstraße 3", postalCode: "15711", locality: "Königs Wusterhausen", phone: "03375 273-373", source: "https://www.koenigs-wusterhausen.de/buergerservice", checked: CHECKED, verifiedBy: "" },
  { city: "Fürstenwalde/Spree", kind: "cityHall", name: "Stadtverwaltung Fürstenwalde/Spree", street: "Am Markt 4", postalCode: "15517", locality: "Fürstenwalde/Spree", phone: "03361 557-0", source: "https://www.fuerstenwalde-spree.de/", checked: CHECKED, verifiedBy: "" },
];

export function officeFor(cityName: string): Office | undefined {
  return OFFICES.find((office) => office.city === cityName);
}

/** `tel:` URI in E.164 form, e.g. "0331 289-4444" -> "tel:+493312894444". */
export function telHref(phone: string): string {
  return `tel:+49${phone.replace(/\D/g, "").replace(/^0/, "")}`;
}
