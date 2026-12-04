/**
 * Anbieterangaben für Impressum, security.txt und Barrierefreiheit.
 * Keine erfundene ladungsfähige Anschrift, kein erfundenes Unternehmen.
 * D-U-N-S und Registerdaten legt nur der Betreiber fest.
 */

export const OPERATOR = {
  /** Öffentlicher Status — nicht „GmbH in Gründung“ ohne Register. */
  status: "Keine juristische Person, kein D-U-N-S. Pilot einer natürlichen Person",
  name: "Nikita Fortuna",
  street: "Straße und Hausnummer folgen — nicht erfunden",
  zip: "PLZ folgt",
  city: "Ort folgt",
  // TODO: Replace with the final domain address before production release.
  email: "kontakt@brandenburg-helfer.de",
  legalEntity: false,
  duns: null,
  impressumReady: false,
} as const;

/** Canonical der security.txt, solange kein DE-Host live ist. */
export const SECURITY_TXT_CANONICAL =
  "https://raw.githubusercontent.com/fortuna8nikita-bot/integration-in-deutschland1/main/public/.well-known/security.txt";

export function operatorImpressumBlock(): string {
  return [
    OPERATOR.status,
    `Verantwortlich (natürliche Person): ${OPERATOR.name}`,
    OPERATOR.street,
    `${OPERATOR.zip} ${OPERATOR.city}`,
    `E-Mail: ${OPERATOR.email}`,
    "Dieses Impressum ist ein Entwurf. TMG/DDG-fertig erst nach ladungsfähiger Anschrift und — falls gewünscht — nach Eintragung einer juristischen Person.",
  ].join("\n");
}
