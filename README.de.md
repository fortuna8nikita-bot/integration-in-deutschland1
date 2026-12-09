# Brandenburg Helfer — öffentliche Kurzfassung

**Pilot, nicht produktiv. Keine Rechtsberatung. Kein Behördenangebot.**

Lizenz: **EUPL-1.2** (siehe `LICENSE`). Die Oberfläche ist Deutsch, Englisch, Russisch, Ukrainisch, Arabisch.

## Was wir öffentlich versprechen — und was nicht

- Zehn Pilotstädte: Adresse, Zeiten, Terminlink und Migrationsberatung **von öffentlichen Webseiten**, Stand 2026-12-02, **nicht telefonisch geprüft (ungeprüft)**.
- Checkliste, Notizen, Dokumente bleiben auf dem Gerät. **Konten: nein.**
- Impressum: natürliche Person, **kein juristisches Person, kein D-U-N-S**, ladungsfähige Anschrift fehlt. Rechtstexte sind **Entwurf**.
- Übersetzung über MyMemory nur nach Einwilligung; **kein AVV**. Vor Regelbetrieb abschalten oder ersetzen.
- Barrierefreiheit: Selbstbewertung, **keine unabhängige BITV-Prüfung**. Kontrast-CI prüft Theme-Tokens einschließlich Fokus- und Disabled-Farben, nicht jeden gemalten Zustand.
- Deutsche Briefvorlagen, Kalenderdatei zur Frist und Offline-Kopie der gewählten Stadt sind im Pilot. Kein amtliches Schreiben.
- Quellcode dieses Repositories: [integration-in-deutschland1](https://github.com/fortuna8nikita-bot/integration-in-deutschland1). Ein zweites Repository `integration-in-deutschland` ist kein Spiegel dieses Stands.

## Lokale Installation

1. Installieren Sie Node.js 22.
2. Entpacken Sie das Archiv in einen leeren Ordner.
3. Führen Sie in diesem Ordner `npm install` aus.
4. Starten Sie die Anwendung mit `npm run dev`.
5. Öffnen Sie im Browser die von der Anwendung angezeigte Adresse (Port 8080).

`node_modules` ist absichtlich nicht im Archiv enthalten; `npm install` lädt die Abhängigkeiten herunter.

## Signatur der mobilen App

Die Signaturgeheimnisse für Android- und iOS-Releases werden in GitHub Actions aus GitHub Secrets bezogen. `upload.keystore`, `keystore.properties` und `credentials.json` bleiben lokal und dürfen nicht ins Repository eingecheckt werden; diese Dateien sind in `.gitignore` ausgeschlossen.

## Trägeraufgaben, die Code nicht erledigt

1. Juristische Person (oder bewusste Entscheidung: nur natürliche Person).
2. D-U-N-S, Store-Konten, DE-Hosting mit AVV.
3. Zwei Telefonate (Bürgeramt / Migrationsberatung) und Abgleich einer Adresse mit dem Kreis.
4. Muttersprachliche Freigabe von Datenschutz und Erklärung zur Barrierefreiheit.

Ausführlich: [`README.md`](README.md).
