# Submission sequence

1. TestFlight + Google Play internal track  
2. 48 hours without blockers  
3. App Review / production

Human gates this environment cannot close:

- Confirm ladungsfähige Anschrift in `src/data/operator.ts` (lines 11–13 are placeholders)
- Phone-check the ten office numbers in `src/data/city-offices.ts` (marked ungeprüft)
- Legal review of `src/pages/Datenschutz.tsx` and the dictionary keys `legal.*` in `src/lib/i18n.ts`
- Device matrix and uninvolved testers
- Signed store build (`eas build`) on the operator's account
- Store screenshots on 6.7", 5.5", 1080×1920, 1920×1080 in five languages
- Production hostname for sitemap and `security.txt` Canonical
