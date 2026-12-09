# Brandenburg Helfer

Schritt-für-Schritt-Orientierung zu ausgewählten Behördenwegen im Land Brandenburg.

Keine Rechtsberatung. Kein Behördenangebot. Keine offizielle Übersetzung.

License: EUPL-1.2

## Für wen

Für Menschen, die in Brandenburg wohnen oder zuziehen und eine erste Orientierung zu Ummeldung, Anmeldung und verwandten Schritten brauchen. Die Oberfläche ist auf Deutsch, Englisch, Russisch, Ukrainisch und Arabisch verfügbar.

## Status

**Pilot, nicht produktiv.**

Der Quellcode ist ein Pilot. Er ist nicht für den Regelbetrieb einer Kommune oder Landesbehörde freigegeben.

## Screenshots

Startansicht (Desktop):

![Startansicht Desktop](screenshots/app-builder-preview.png)

Startansicht (Mobil):

![Startansicht Mobil](screenshots/app-builder-preview-mobile.png)

Produktionsbuild (Desktop):

![Produktionsbuild Desktop](screenshots/app-builder-built.png)

## Funktionalität

- Stadtauswahl über Ortsliste und PLZ-Suche
- Checklisten zu Ummeldung, Anmeldung, Kindergeld, Krankenkasse, Jobcenter, Sprachkurs, Führerschein und digitalen Zugängen
- Hinweise zu typischen Unterlagen, Fristen und nächsten Schritten
- Briefgenerator: Terminvereinbarung, Fristverlängerung, Widerspruch, Nachfrage, Kündigung. Deutscher Text zum Kopieren und per `mailto:`, daneben dieselbe Vorlage in der gewählten Sprache
- Checklisten mit Zähler und lokaler Speicherung; Frist als Kalenderdatei (`.ics`) und optionaler Browser-Hinweis ohne Konto
- Offline: Manifest und Service Worker, Vorhalt der gewählten Stadt und der Notrufnummern
- Briefvorlagen und lokale Notizen (einschließlich Foto/Dokument im Browser)
- Glossar und Beispielsätze
- Optionale Texterkennung und Übersetzung eines hochgeladenen Dokuments nur nach gesonderter Einwilligung (Weitergabe an MyMemory)
- Rechtstexte in der App (Impressum, Datenschutz, AGB, Cookie-Hinweise)

## Einschränkungen

- Pilot, keine Rechtsberatung, kein Ersatz für Amt, Formular oder Termin
- In der Oberfläche 10 Pilotstädte mit Amtsadresse, Termin-URL und Migrationsberatung aus öffentlichen Seiten (**ungeprüft**, nicht telefonisch bestätigt). Die übrigen Orte liegen in `archive/orte-ohne-amtsdaten.ts` und sind nicht suchbar. Keine Suchmaschinen-Links als Ersatz für ein Amt.
- Impressum nennt Name und E-Mail; die ladungsfähige Anschrift muss der Betreiber noch bestätigen
- Keine Nutzerkonten, keine Fachverfahren-Anbindung, keine geprüfte Barrierefreiheit nach BITV/EN 301 549

## Datenschutz

Personenbezogene Inhalte (Sprache, Stadt, Checklisten, Notizen, hochgeladene Dokumente) bleiben im Browser (`localStorage`, IndexedDB). Es gibt keine Konten und keinen eigenen Server für diese Inhalte.

HTTP-Cookies für Tracking werden nicht gesetzt. Es gibt keinen Analyse- oder Marketing-Tracker.

Erkannter Dokumenttext wird nur nach ausdrücklicher Einwilligung an MyMemory (`api.mymemory.translated.net`) gesendet. Die Einwilligung kann abgelehnt oder widerrufen werden.

Die Oberfläche nutzt Schriften des Geräts. Es wird keine Schrift von einem Drittanbieter geladen.

Vor einem produktiven Betrieb müssen Verantwortliche Stelle, vollständige Datenschutzerklärung und Hosting-AVV nach DSGVO nachgezogen werden.

Mit MyMemory besteht **kein AVV**. Die Übersetzungsfunktion ist nur Pilot mit Einwilligung.

Öffentliche Kurzfassung: [`README.de.md`](README.de.md).

## Was Code nicht schließt

- Juristische Person und D-U-N-S: nicht vorhanden, nicht erfunden.
- Telefonische Prüfung der 10 Amtskontakte: nicht erfolgt; Oberfläche sagt **ungeprüft**.
- Kontrast-CI prüft Theme-Tokens für Text, Fokus und deaktivierte Flächen. Eine unabhängige BITV-Prüfung gibt es nicht.
- Datenschutzerklärung und Erklärung zur Barrierefreiheit: **Entwurf**, ohne anwaltliche Freigabe.

Öffentliche Texte: `/impressum`, `/datenschutz`, `/barrierefreiheit` (und sprachpräfigierte Pfade).

## WebView und Drittseiten

WebView / WKWebView / Android WebView sind in Deutschland nicht verboten. Maßgeblich sind DSGVO, BITV 2.0 / EN 301 549, Impressum/Datenschutz und — bei Store-Vertrieb — dass die App keine bloße Website-Hülle ist (offline Checkliste, Notizen, Kamera, lokale Fristbenachrichtigungen).

- Nur https. `mailto:` / `tel:` gehen an das System, nicht in den Viewer.
- Native App: Drittseite läuft direkt im System-WebView. Der Betreiber sieht diesen Verkehr nicht.
- Web-Pilot: Route `/api/embed` lädt die Ziel-URL, damit die Seite trotz `X-Frame-Options` im App-Rahmen bleibt. Keine Tracker, keine Übernahme von Upstream-Cookies. Die Ziel-URL steht in der Query und kann in Access-Logs erscheinen; vor Produktivbetrieb Query-Strings in Logs unterdrücken.
- Inhalte der Amtsseite: Impressum, Datenschutz und Barrierefreiheit des jeweiligen Anbieters. Sie fallen nicht unter die Erklärung zur Barrierefreiheit dieses Pilots.
- Native App und lokale Funktionen (Checkliste, Notizen, Glossar) sind unabhängig vom WebView.

## Konten

**Konten: nein.**

Keine Nutzerkonten, keine Anmeldung, keine serverseitige Speicherung von Checklisten, Notizen oder Dokumenten. `VITE_AUTH_ENABLED=false`. Eine Kontenfunktion ist nicht geplant.

## Betrieb

Ziel: DE-Hosting (Hetzner/IONOS), C5-fähig.

`vercel.json` ist entfernt. Ein Betrieb auf Vercel (USA) ist nicht das Ziel.

Lokaler Start (Entwicklung): Node.js 22, `npm install`, `npm run dev`.

## Lizenz

License: EUPL-1.2

Der vollständige Lizenztext steht in [`LICENSE`](LICENSE). Offizielle Sprachfassungen der EUPL 1.2: [Joinup](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12).

## Kontakt

Dieses Repository: <https://github.com/fortuna8nikita-bot/integration-in-deutschland1>

Sicherheitshinweise: `/.well-known/security.txt`  
Kontakt: fortuna8nikita@gmail.com

Hinweise und Fehler bitte als GitHub-Issue.
