export function isAllowed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "mailto:" || parsed.protocol === "tel:") return true;
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isStartUrl(url: string) {
  return url.startsWith("https://") && !url.includes("REPLACE-WITH-PUBLISHED-SITE");
}

export function isInternalUrl(url: string, startUrl: string) {
  try {
    const target = new URL(url);
    const app = new URL(startUrl);
    return target.protocol === "https:" && target.origin === app.origin;
  } catch {
    return false;
  }
}
