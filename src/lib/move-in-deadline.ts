import type { Lang } from "@/lib/i18n";

const DAY_MS = 24 * 60 * 60 * 1000;

type DateParts = { year: number; month: number; day: number };

function parseDateOnly(value: string): DateParts | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const check = new Date(Date.UTC(year, month - 1, day));

  if (
    year < 100 ||
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }

  return { year, month, day };
}

export function calculateMoveInDeadline(moveIn: string, now = new Date()) {
  const parts = parseDateOnly(moveIn);
  if (!parts) return null;

  const deadlineEpoch = Date.UTC(parts.year, parts.month - 1, parts.day + 14);
  const todayEpoch = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const deadline = new Date(deadlineEpoch);

  return {
    date: [deadline.getUTCFullYear(), String(deadline.getUTCMonth() + 1).padStart(2, "0"), String(deadline.getUTCDate()).padStart(2, "0")].join("-"),
    days: Math.round((deadlineEpoch - todayEpoch) / DAY_MS),
  };
}

export function formatDateOnly(value: string, lang: Lang): string {
  const parts = parseDateOnly(value);
  if (!parts) return value;
  const date = new Date(Date.UTC(parts.year, parts.month - 1, parts.day, 12));
  const locale = lang === "de" ? "de-DE" : lang;
  return date.toLocaleDateString(locale, { timeZone: "UTC" });
}