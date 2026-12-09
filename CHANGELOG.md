# Changelog

## 0.2.1

- Briefvorlagen auf Deutsch (Termin, Frist, Widerspruch, Nachfrage, Kündigung) mit derselben Vorlage in der Sprache der Oberfläche, Kopie und `mailto:`.
- Checkliste mit Zähler und Speicherung auf dem Gerät; Frist als `.ics` und optionaler Browser-Hinweis ohne Konto.
- Web-Offline: Manifest und Service Worker halten die gewählte Stadt und die Notrufnummern.
- Embed-Proxy lehnt private und lokale Ziele ab. Query-Parameter werden in App-Logs maskiert.
- Sicherheitsheader für die Web-Antwort: CSP, Referrer-Policy, X-Content-Type-Options, Permissions-Policy, HSTS.
- Keine Schrift mehr von Google Fonts. Die Oberfläche nutzt die Schrift des Geräts.
- Orte ohne Amtsdaten liegen in `archive/orte-ohne-amtsdaten.ts` und nicht in der Suche.
- Konten bleiben aus. Die Plattformdateien für Anmeldung und Datenbank werden vom Produkt nicht aufgerufen; sie sind nicht gelöscht, weil der Build sie aus der Vorlagenkonfiguration lädt.

## 0.2.0

- Pilot mit zehn Städten, fünf Sprachen, lokalen Checklisten und Dokumentansicht.
- Erklärung zur Barrierefreiheit, Impressum ohne bestätigte Anschrift, security.txt, EUPL-1.2.
