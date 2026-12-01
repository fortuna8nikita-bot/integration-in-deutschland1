/**
 * Anbieterangaben für Impressum, security.txt und Barrierefreiheit.
 * Name und E-Mail stammen aus der Git-Identität des Repositories.
 * Eine ladungsfähige Anschrift lag im Repository nicht vor — sie muss vom
 * Betreiber bestätigt werden, bevor der Text als TMG/DDG-fertig gilt.
 */

export const OPERATOR = {
  status: "Träger in Gründung",
  name: "Nikita Fortuna",
  street: "Straße und Hausnummer folgen",
  zip: "PLZ folgt",
  city: "Ort folgt",
  email: "fortuna8nikita@gmail.com",
} as const;

/** Canonical der security.txt, solange kein DE-Host live ist. */
export const SECURITY_TXT_CANONICAL =
  "https://raw.githubusercontent.com/fortuna8nikita-bot/integration-in-deutschland1/main/public/.well-known/security.txt";

export function operatorImpressumBlock(): string {
  return [
    `${OPERATOR.status}, verantwortlich: ${OPERATOR.name}`,
    OPERATOR.street,
    `${OPERATOR.zip} ${OPERATOR.city}`,
    `E-Mail: ${OPERATOR.email}`,
  ].join("\n");
}
