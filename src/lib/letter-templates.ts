export const LETTER_TEMPLATES = [
  {
    id: "appointment",
    labelKey: "letterTemplate.appointment",
    subject: "Bitte um einen Termin im Bürgeramt",
    body: `Sehr geehrte Damen und Herren,

ich möchte einen Termin im Bürgeramt vereinbaren.
Mein Anliegen ist: [Anliegen].

Bitte teilen Sie mir mit, welche Termine verfügbar sind und welche Unterlagen ich mitbringen soll.

Mit freundlichen Grüßen
[Vor- und Nachname]`,
  },
  {
    id: "documents",
    labelKey: "letterTemplate.documents",
    subject: "Nachreichung angeforderter Unterlagen",
    body: `Sehr geehrte Damen und Herren,

anbei sende ich Ihnen die angeforderten Unterlagen zu meinem Anliegen.
Aktenzeichen: [Aktenzeichen]

Bitte bestätigen Sie mir den Eingang.

Mit freundlichen Grüßen
[Vor- und Nachname]`,
  },
  {
    id: "question",
    labelKey: "letterTemplate.question",
    subject: "Rückfrage zu Ihrem Schreiben",
    body: `Sehr geehrte Damen und Herren,

ich habe Ihr Schreiben vom [Datum] erhalten.
Dazu habe ich folgende Frage:
[Frage]

Bitte teilen Sie mir mit, was ich tun muss und welche Frist gilt.

Mit freundlichen Grüßen
[Vor- und Nachname]`,
  },
] as const;
