export type ShellLang = "de" | "en";

const de = {
  noUrlTitle: "Website address missing",
  noUrlBody: "Set extra.appUrl in mobile/app.json to the published https address, or set EXPO_PUBLIC_APP_URL.",
  blocked: "Link blocked: https only.",
  close: "Close",
  offlineTitle: "No connection",
  offlineBody: "Cached city data and emergency numbers stay available. Checklists and notes are stored on this device.",
  retry: "Try again",
  emergency: "Emergency",
  police: "Police",
  fire: "Fire and ambulance",
  medical: "Non-emergency medical on-call",
  office: "Citizens' office",
  hours: "Hours",
  phone: "Phone",
  advice: "Migration counselling",
  loading: "Loading Brandenburg Helfer",
  back: "Back",
  exit: "Close app",
  browser: "In-app browser",
};

const en = {
  noUrlTitle: "Website address missing",
  noUrlBody: "Set extra.appUrl in mobile/app.json to the published https address, or set EXPO_PUBLIC_APP_URL.",
  blocked: "Link blocked: https only.",
  close: "Close",
  offlineTitle: "No connection",
  offlineBody: "Cached city data and emergency numbers stay available. Checklists and notes are stored on this device.",
  retry: "Try again",
  emergency: "Emergency",
  police: "Police",
  fire: "Fire and ambulance",
  medical: "Non-emergency medical on-call",
  office: "Citizens' office",
  hours: "Hours",
  phone: "Phone",
  advice: "Migration counselling",
  loading: "Loading Brandenburg Helfer",
  back: "Back",
  exit: "Close app",
  browser: "In-app browser",
};

const deUi: typeof de = {
  ...de,
  noUrlTitle: "Keine Website-Adresse",
  noUrlBody: "Tragen Sie in mobile/app.json unter extra.appUrl die veröffentlichte https-Adresse ein oder setzen Sie EXPO_PUBLIC_APP_URL.",
  blocked: "Link gesperrt: nur https.",
  close: "Schließen",
  offlineTitle: "Keine Verbindung",
  offlineBody: "Zwischengespeicherte Stadtangaben und Notrufe bleiben verfügbar. Checkliste und Notizen liegen auf diesem Gerät.",
  retry: "Erneut versuchen",
  emergency: "Notruf",
  police: "Polizei",
  fire: "Feuerwehr und Rettung",
  medical: "Ärztlicher Bereitschaftsdienst",
  office: "Bürgeramt",
  hours: "Zeiten",
  phone: "Telefon",
  advice: "Migrationsberatung",
  loading: "Brandenburg Helfer wird geladen",
  back: "Zurück",
  exit: "App beenden",
  browser: "Browser in der App",
};

export function shellStrings(lang: ShellLang) {
  return lang === "de" ? deUi : en;
}
