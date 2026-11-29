# Brandenburg Helfer

Eine mobile App (Android) mit einfacher, mehrsprachiger Hilfe bei An- und
Ummeldung und beim Umgang mit Behörden in Brandenburg: Checklisten, die
14-Tage-Frist für die Anmeldung, Sätze für den Behördenbesuch, Kontakte von 10
städtischen Bürgerämtern und eine Briefhilfe. Sprachen: Deutsch, English,
Русский, Українська, العربية (von rechts nach links). English version:
[README.md](README.md).

Die Oberfläche ist eine React-Web-App (Wurzel dieses Repositorys); `mobile/`
enthält die Android-Hülle, die sie anzeigt.

## Konten und Daten (Entscheidung für 0.2)

**Version 0.2 hat keine Benutzerkonten und keine Anmeldung.** Alles, was Sie
eingeben (Ort, Umzugsdatum, Notizen, hochgeladene Dokumente), wird nur auf
Ihrem Gerät in `localStorage` und IndexedDB gespeichert und nicht an einen
Server von uns übertragen. Ausnahmen lösen Sie selbst aus: das Öffnen
offizieller Websites und die optionale maschinelle Übersetzung eines Dokuments
über MyMemory. Konten oder Synchronisierung zwischen Geräten bräuchten eine
eigene Entscheidung, eine Datenschutzprüfung und eine angepasste
Datenschutzerklärung.

## Sprachen und Routen

Jede Sprache hat eine eigene Route: `/de`, `/en`, `/ru`, `/uk`, `/ar`, dazu
Rechtsseiten wie `/de/impressum` und `/de/barrierefreiheit`. Sprache und
Schreibrichtung (`lang`/`dir`) folgen der Route, Arabisch läuft also ab dem
ersten Bildschirm von rechts nach links. `/` öffnet die gespeicherte Sprache,
sonst die Gerätesprache.

## Entwicklung

```sh
npm ci
npm run dev        # http://localhost:8080
npm run lint && npm run typecheck && npm test
npm run build && node scripts/check-home-bundle.mjs
```

Die Kontaktdaten der Städte (`src/data/offices.ts`) stammen von den
offiziellen Websites der Städte; jeder Eintrag nennt Quelle und Stand.
`verifiedBy` wird ausgefüllt, sobald jemand den Eintrag telefonisch bestätigt
hat. Die Angaben für das Impressum stehen in `src/data/operator.ts`.

## Sicherheit und Lizenz

Siehe [SECURITY.md](SECURITY.md). Der Code steht unter der [EUPL-1.2](LICENSE). Texte und Übersetzungen (Wörterbuch in `src/lib/i18n.ts`, Rechts- und Hilfetexte) stehen unter [CC BY-SA 4.0](LICENSE-CONTENT).
