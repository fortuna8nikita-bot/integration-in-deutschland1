# Betriebshandbuch

Status: Entwurf für den Pilot. Nicht produktiv. Keine Rechtsberatung.

## Gegenstand

Brandenburg Helfer ist eine lokale Orientierung zu Anmeldung, Ummeldung und verwandten Schritten in Brandenburg. Zehn Pilotstädte haben hinterlegte Amtsdaten. Es gibt keine Nutzerkonten.

## Verantwortliche Person

Träger in Gründung, verantwortlich: Nikita Fortuna.
Straße und Hausnummer folgen. PLZ folgt. Ort folgt.
E-Mail: fortuna8nikita@gmail.com.

Die ladungsfähige Anschrift ist nicht bestätigt. Bis dahin ist dieser Text kein fertiges Impressum.

## Was das Produkt speichert

Sprache, Stadt, Checkliste, Frist, Notizen und hochgeladene Dokumente bleiben im Browser (localStorage, IndexedDB). Der Betreiber hat darauf keinen Zugriff.

Der optionale Server sieht nur, was der Web-Pilot technisch anfragt: Übersetzungsproxy und, wenn eine Amtsseite im Rahmen geöffnet wird, die Ziel-URL. Die native App öffnet Amtsseiten direkt und ohne diesen Proxy.

## Betrieb

Ziel: Hosting in Deutschland (Hetzner oder IONOS), C5-fähig. Ein Produktivhost ist nicht zugewiesen.

Vor einem Produktivstart: Anschrift bestätigen, Hosting-AVV abschließen, MyMemory abschalten oder durch einen Dienst mit AVV ersetzen. Die App-Logs des Embed-Proxys maskieren die Query. Es gibt keinen Analyse-Tracker. Schriften kommen vom Gerät.

## Backup

Es gibt keine Nutzerdatenbank. Zu sichern sind Quelltext, dieser Ordner und später die Serverkonfiguration. Checklisten der Nutzer können vom Betreiber nicht wiederhergestellt werden.

## Störung

Meldung an fortuna8nikita@gmail.com und über `/.well-known/security.txt`.
Eine Vertretung ist nicht benannt. TODO: Stellvertretung durch den Betreiber eintragen.

## Freigabe

Dieser Pilot ist nicht für den Produktivbetrieb freigegeben.
