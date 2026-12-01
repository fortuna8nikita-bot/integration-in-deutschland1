# Signatur

`upload.keystore` ist ein **Test-Keystore, wird vor Release ersetzt**.

Nicht in das öffentliche Repository legen. Für den Release: Android Upload-Key und iOS-Zertifikate in GitHub Secrets bzw. EAS Credentials speichern, `credentialsSource` auf `remote` stellen.

Dateien lokal halten, nicht committen:

- `upload.keystore`
- `credentials.json`
- `keystore.properties`
