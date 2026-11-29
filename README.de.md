# Brandenburg Helfer

Einfache, mehrsprachige Hilfe bei An- und Ummeldung und beim Umgang mit
Behörden in Brandenburg. Sprachen: Deutsch, English, Русский, Українська,
العربية (von rechts nach links). English version: [README.md](README.md).

## Konten und Daten (Entscheidung für 0.2)

**Version 0.2 hat keine Benutzerkonten und keine Anmeldung.** Alles, was Sie
eingeben (Ort, Umzugsdatum, Notizen, hochgeladene Dokumente), wird nur auf
Ihrem Gerät im `localStorage` und in IndexedDB des Browsers gespeichert und
nicht an einen Server von uns übertragen. Ausnahmen lösen Sie selbst aus: das
Öffnen offizieller Websites und die optionale maschinelle Übersetzung eines
Dokuments über MyMemory. Konten oder Synchronisierung zwischen Geräten
bräuchten eine eigene Entscheidung, eine Datenschutzprüfung und eine
angepasste Datenschutzerklärung.

## Adressen (URLs)

Jede Seite gibt es pro Sprache: `/de`, `/en`, `/ru`, `/uk`, `/ar`, dazu
Rechtsseiten wie `/de/impressum` und `/de/barrierefreiheit`. `/` leitet anhand
der gespeicherten Sprache oder `Accept-Language` weiter. Die Seiten enthalten
`hreflang`-Verweise; mit `VITE_SITE_URL` (z. B. `https://example.org`) werden
sie absolut auf die Produktionsdomain gesetzt.

## Entwicklung

```sh
npm ci
npm run dev        # http://localhost:8080
npm run lint && npm run typecheck && npm test
npm run build && node scripts/check-home-bundle.mjs
```

Die Kontaktdaten der Städte (`src/data/offices.ts`) stammen von den
offiziellen Websites der Städte; jeder Eintrag nennt Quelle und Prüfdatum. Die
Angaben für das Impressum stehen in `src/data/operator.ts`.

## Sicherheit und Lizenz

Siehe [SECURITY.md](SECURITY.md). Der Code steht unter der [EUPL-1.2](LICENSE). Texte und Übersetzungen (Wörterbuch in `src/lib/i18n.ts`, Rechts- und Hilfetexte) stehen unter [CC BY-SA 4.0](LICENSE-CONTENT).
