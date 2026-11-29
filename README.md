# Brandenburg Helfer

A mobile app (Android) with simple, multilingual help for registering an
address (Anmeldung/Ummeldung) and dealing with public offices in Brandenburg:
checklists, the 14-day registration deadline, phrases for the office visit,
contacts of 10 city offices and a letter helper. Languages: Deutsch, English,
Русский, Українська, العربية (RTL). German version: [README.de.md](README.de.md).

The app UI is a React web app (this repository's root); `mobile/` contains the
Android shell that displays it.

## Accounts and data (decision for 0.2)

**Version 0.2 has no user accounts and no sign-in.** Everything you enter
(city, moving date, notes, uploaded documents) is stored only on your device,
in `localStorage` and IndexedDB. Nothing is sent to a server of ours.
Exceptions the user triggers explicitly: opening official websites, and the
optional machine translation of a document via MyMemory.
Accounts or cross-device sync would need a separate decision, a privacy review
and an update of the privacy policy.

## Languages and routes

Each language has its own route: `/de`, `/en`, `/ru`, `/uk`, `/ar`, plus legal
pages such as `/de/impressum` and `/de/barrierefreiheit`. The language and text
direction (`lang`/`dir`) follow the route, so Arabic is right-to-left from the
first screen. `/` opens the saved language, otherwise the device language.

## Development

```sh
npm ci
npm run dev        # http://localhost:8080
npm run lint && npm run typecheck && npm test
npm run build && node scripts/check-home-bundle.mjs
```

City contacts (`src/data/offices.ts`) are taken from the official city
websites; each entry links its source and date. `verifiedBy` is filled in once
a maintainer has confirmed the entry by phone. Legal operator data for the
Impressum lives in `src/data/operator.ts`.

## Security and license

See [SECURITY.md](SECURITY.md). Code is licensed under the [EUPL-1.2](LICENSE). Texts and translations (dictionary in `src/lib/i18n.ts`, legal and help texts) are licensed under [CC BY-SA 4.0](LICENSE-CONTENT).
