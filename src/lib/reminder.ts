/** Phone calendars honor VALARM even when this app is closed. */
export function downloadDeadlineIcs(moveIn: string) {
  const start = new Date(`${moveIn}T12:00:00`);
  if (Number.isNaN(start.getTime())) return;
  const due = new Date(start);
  due.setDate(due.getDate() + 14);
  const day = due.toISOString().slice(0, 10).replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Brandenburg Helfer//DE",
    "BEGIN:VEVENT",
    `UID:bb-helfer-${moveIn}@brandenburg-helfer`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day}`,
    "SUMMARY:Anmeldung: Frist beim Bürgeramt",
    "DESCRIPTION:Zwei Wochen nach dem Einzug. Originale und Wohnungsgeberbestätigung mitnehmen.",
    "BEGIN:VALARM",
    "TRIGGER:-P2D",
    "ACTION:DISPLAY",
    "DESCRIPTION:Anmeldung in zwei Tagen",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const file = new Blob([ics], { type: "text/calendar" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "anmeldung-frist.ics";
  link.click();
  URL.revokeObjectURL(url);
}
