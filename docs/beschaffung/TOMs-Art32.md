# Technische und organisatorische Maßnahmen (Art. 32 DSGVO)

Status: Entwurf für den Pilot. Nicht als abgeschlossenes Verzeichnis der Verarbeitungstätigkeiten zu lesen.

## Stand

Checklisten, Notizen, Fristen und Dokumente werden nur auf dem Endgerät verarbeitet. Es gibt keine Konten und keine serverseitige Ablage dieser Inhalte. Eine ladungsfähige Anschrift des Verantwortlichen steht noch aus.

## Vertraulichkeit

- Kein Nutzerkonto, kein zentrales Nutzerverzeichnis.
- Signierschlüssel und Zugangsdaten liegen nicht im Repository.
- Amtsseiten in der nativen App laufen im System-WebView, ohne dass der Betreiber den Seiteninhalt sieht.
- Im Web-Pilot kann die Ziel-URL eines eingebetteten Amtsauftritts in Serverprotokollen stehen. Vor Produktivbetrieb sind Query-Strings in Logs zu unterdrücken.
- Übersetzung nur nach ausdrücklicher Einwilligung an MyMemory. Mit MyMemory besteht kein AVV. Die Funktion ist vor Produktivbetrieb abzuschalten oder zu ersetzen.

## Integrität

- Städte ohne geprüfte Amtsdaten sind nicht in der Suche. Sie liegen in `archive/orte-ohne-amtsdaten.ts`.
- Amtsangaben der zehn Pilotstädte stammen von öffentlichen Seiten, Stand 2026-12-02, und sind nicht telefonisch geprüft.
- Briefvorlagen sind als Vorlage gekennzeichnet, nicht als Rechtsberatung.

## Verfügbarkeit

- Die gewählte Stadt und die Notrufnummern 110, 112 und 116117 werden für die Offline-Nutzung im Service Worker vorgehalten.
- Eine zugesicherte Verfügbarkeit gibt es im Pilot nicht. Siehe SLA-Entwurf.

## Belastbarkeit und Wiederherstellung

- Es gibt keine Nutzerdatenbank, die der Betreiber wiederherstellen könnte.
- Der Quelltext liegt im Versionsstand des Repositories.

## Verschlüsselung

- Öffentliche Auslieferung nur über HTTPS, sobald ein DE-Host steht.
- Lokale Browserdaten sind nicht zusätzlich vom Betreiber verschlüsselt. Das Gerät des Nutzers ist die Vertrauensgrenze.

## Messung

Keine Analyse- und keine Marketing-Tracker.

## Überprüfung

Diese Maßnahmen sind mit der ersten Produktivumgebung neu zu prüfen. Eine externe Datenschutz-Folgenabschätzung ist nicht erfolgt.
