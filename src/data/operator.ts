/**
 * Impressum data (§ 5 DDG). Fill in a real person or organisation and a
 * deliverable postal address before public operation; nothing is invented here.
 */
export const OPERATOR = {
  name: "",
  street: "",
  postalCode: "",
  locality: "",
  email: "",
};

export function operatorComplete(): boolean {
  return Boolean(OPERATOR.name && OPERATOR.street && OPERATOR.postalCode && OPERATOR.locality && OPERATOR.email);
}

export const ISSUES_URL = "https://github.com/fortuna8nikita-bot/integration-in-deutschland1/issues";
