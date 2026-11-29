# Brandenburg Helfer

Simple, multilingual help for registering an address (Anmeldung/Ummeldung) and
dealing with public offices in Brandenburg. Languages: Deutsch, English,
Русский, Українська, العربية (RTL). German version: [README.de.md](README.de.md).

## Accounts and data (decision for 0.2)

**Version 0.2 has no user accounts and no sign-in.** Everything you enter
(city, moving date, notes, uploaded documents) is stored only on your device,
in the browser's `localStorage` and IndexedDB. Nothing is sent to a server of
ours. Exceptions the user triggers explicitly: opening official websites, and
the optional machine translation of a document via MyMemory.
Accounts or cross-device sync would need a separate decision, a privacy review
and an update of the privacy policy.

## URLs

Every page exists per language: `/de`, `/en`, `/ru`, `/uk`, `/ar`, plus legal
pages such as `/de/impressum` and `/de/barrierefreiheit`. `/` redirects using
the saved language or `Accept-Language`. Pages carry `hreflang` alternates; set
`VITE_SITE_URL` (e.g. `https://example.org`) to make them absolute to the
production domain.

## Development

```sh
npm ci
npm run dev        # http://localhost:8080
npm run lint && npm run typecheck && npm test
npm run build && node scripts/check-home-bundle.mjs
```

City contacts (`src/data/offices.ts`) are copied from official city websites;
each entry links its source and check date. Legal operator data for the
Impressum lives in `src/data/operator.ts`.

## Security and license

See [SECURITY.md](SECURITY.md). Code is licensed under the [EUPL-1.2](LICENSE). Texts and translations (dictionary in `src/lib/i18n.ts`, legal and help texts) are licensed under [CC BY-SA 4.0](LICENSE-CONTENT).
