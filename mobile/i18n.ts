export type ShellLang = "de" | "en";

export const shellI18n = {
  de: {
    noUrlTitle: "Keine Adresse hinterlegt",
    noUrlBody: "Tragen Sie in mobile/app.json unter extra.appUrl die veröffentlichte https-Adresse ein oder setzen Sie EXPO_PUBLIC_APP_URL.",
    blocked: "Link blockiert: nur https erlaubt.",
    close: "Schließen",
    offlineTitle: "Keine Verbindung",
    offlineBody: "Zwischengespeicherte Stadtangaben und Notrufe bleiben verfügbar. Checkliste und Notizen liegen auf diesem Gerät.",
    retry: "Erneut versuchen",
    checklist: "Checkliste",
    emergency: "Notruf",
    police: "Polizei",
    fire: "Feuerwehr und Rettung",
    medical: "Ärztlicher Bereitschaftsdienst",
    office: "Bürgeramt",
    street: "Straße",
    hours: "Zeiten",
    phone: "Telefon",
    advice: "Migrationsberatung",
    loading: "Brandenburg Helfer wird geladen",
    back: "Zurück",
    exit: "App beenden",
    browser: "Browser in der App",
  },
  en: {
    noUrlTitle: "Website address missing",
    noUrlBody: "Set extra.appUrl in mobile/app.json to the published https address, or set EXPO_PUBLIC_APP_URL.",
    blocked: "Link blocked: only https is allowed.",
    close: "Close",
    offlineTitle: "No connection",
    offlineBody: "Cached city data and emergency numbers stay available. Checklists and notes are stored on this device.",
    retry: "Try again",
    checklist: "Checklist",
    emergency: "Emergency",
    police: "Police",
    fire: "Fire and ambulance",
    medical: "Non-emergency medical on-call",
    office: "Citizens' office",
    street: "Street",
    hours: "Hours",
    phone: "Phone",
    advice: "Migration counselling",
    loading: "Loading Brandenburg Helfer",
    back: "Back",
    exit: "Close app",
    browser: "In-app browser",
  },
} as const;

export function shellLanguageFor(locale: string | null | undefined): ShellLang {
  const language = locale?.trim().toLowerCase().split(/[-_]/, 1)[0];
  return language === "en" ? "en" : "de";
}

export function shellStrings(lang: ShellLang) {
  return shellI18n[lang];
}
