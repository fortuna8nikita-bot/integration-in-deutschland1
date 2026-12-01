# Store listing (pilot 0.2.0)

Status: Entwurf für die Karte. Screenshots 6,7"/5,5"/1080×1920 müssen auf Geräten erzeugt werden — hier nicht als Platzhaltergrafik.

Kategorie: Bildung / Nachschlagewerke  
Alter: 4+ / PEGI 3  
Support-URL: nach DE-Hosting eintragen (Impressum)  
Marketing-URL: dieselbe öffentliche Startseite

## DE (max. 4000)

Brandenburg Helfer ist ein Pilot für Anmeldung, Ummeldung und Behördengänge im Land Brandenburg. Keine Rechtsberatung, nicht produktiv.

Die App zeigt für zehn Städte Bürgeramt-Adresse, Sprechzeiten, Terminlink und eine Migrationsberatungsstelle mit Telefon. Checkliste, Notizen und hochgeladene Schreiben bleiben auf dem Gerät. Ohne Netz bleiben Stadtangaben und Notrufe (110, 112, 116117) aus dem Zwischenspeicher lesbar.

Übersetzung von Brieftext läuft nur nach Einwilligung über MyMemory und braucht Internet. Schriftart kann über jsDelivr/Google Fonts geladen werden, wenn eine Verbindung besteht.

Sprachen der Oberfläche: Deutsch, Englisch, Russisch, Ukrainisch, Arabisch.

## EN (max. 4000)

Brandenburg Helfer is a pilot for registration, re-registration and authority visits in the state of Brandenburg. Not legal advice, not a production service.

For ten cities it shows the Bürgeramt address, hours, an appointment link and a migration counselling office with a phone number. Checklists, notes and uploaded letters stay on the device. Offline, cached city facts and emergency numbers (110, 112, 116117) remain available.

Letter translation runs only after consent via MyMemory and needs the internet. Fonts may load from jsDelivr/Google Fonts when online.

UI languages: German, English, Russian, Ukrainian, Arabic.

## Keywords

Brandenburg, Anmeldung, Ummeldung, Bürgeramt, Termin, Migration, Integration, Behörde, Checkliste

## Privacy labels / Data safety (honest)

- Local storage: language, city, checklist, notes, documents (on device, not sold)
- Optional: MyMemory (api.mymemory.translated.net) — extracted letter text after consent
- Optional: jsDelivr / Google Fonts for typefaces when online
- No analytics SDK, no advertising ID
- Camera: letter scan, stays on device unless translation is consented
- Notifications: local deadline reminders only

## Reviewer notes (Apple)

This is not a website wrapper. The native shell keeps city offices and emergency numbers without a network, stores checklist/notes on device, opens the camera for letter capture, and schedules local notifications for the 14-day registration deadline. Test city: Potsdam (`/city/potsdam`).
