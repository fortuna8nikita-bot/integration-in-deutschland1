# Submission sequence

1. TestFlight + Google Play internal track  
2. 48 hours without blockers  
3. App Review / production

Human gates this environment cannot close:

- Confirm ladungsfähige Anschrift in `src/data/operator.ts`
- Phone-check Potsdam and Cottbus numbers
- Device matrix, 10 uninvolved testers
- `eas build --platform all --profile production` on a signed Expo account
- Store screenshots on 6.7", 5.5", 1080×1920, 1920×1080 in five languages
