import { t, type Lang } from "@/data/content";

export type LetterTemplate = {
  id: string;
  title: Record<Lang, string>;
  when: Record<Lang, string>;
  subject: string;
  body: string;
  askExtra: boolean;
};

export const LETTERS: LetterTemplate[] = [
  {
    id: "termin",
    title: t("Bitte um einen Termin", "Просьба о записи", "Прохання про запис", "طلب موعد"),
    when: t("Wenn online kein Termin frei ist.", "Если онлайн нет свободной записи.", "Якщо онлайн немає вільного запису.", "إذا لم يوجد موعد على الإنترنت."),
    subject: "Bitte um einen Termin beim Bürgeramt",
    askExtra: false,
    body: `Sehr geehrte Damen und Herren,

ich bitte um einen Termin beim Bürgeramt in {{place}}.

Name: {{name}}
Adresse: {{street}}, {{plz}} {{place}}
Anliegen: Anmeldung oder Ummeldung

Bitte nennen Sie mir einen freien Termin schriftlich. Ich spreche wenig Deutsch. Eine kurze Antwort in einfacher Sprache hilft mir.

Mit freundlichen Grüßen
{{name}}`,
  },
  {
    id: "wohn",
    title: t("Wohnungsgeberbestätigung erbitten", "Попросить подтверждение арендодателя", "Попросити підтвердження орендодавця", "طلب شهادة المؤجر"),
    when: t(
      "An die Vermieterin oder den Vermieter, vor dem Amt.",
      "Арендодателю, до визита в ведомство.",
      "Орендодавцю, до візиту в установу.",
      "إلى المؤجر، قبل زيارة المكتب.",
    ),
    subject: "Bitte um die Wohnungsgeberbestätigung",
    askExtra: false,
    body: `Sehr geehrte Damen und Herren,

für die Anmeldung beim Bürgeramt brauche ich die Wohnungsgeberbestätigung.

Name: {{name}}
Wohnung: {{street}}, {{plz}} {{place}}
Einzug: {{date}}

Bitte füllen Sie das Formular der Stadt aus und unterschreiben Sie es.

Vielen Dank.
{{name}}`,
  },
  {
    id: "frist",
    title: t("Mehr Zeit bitten", "Попросить больше времени", "Попросити більше часу", "طلب مزيد من الوقت"),
    when: t(
      "Nur wenn im Brief eine Frist steht. Das neue Datum muss das Amt bestätigen.",
      "Только если в письме есть срок. Новую дату должно подтвердить ведомство.",
      "Лише якщо в листі є строк. Нову дату має підтвердити установа.",
      "فقط إذا كان في الخطاب مهلة. يجب أن يؤكد المكتب التاريخ الجديد.",
    ),
    subject: "Bitte um mehr Zeit, Aktenzeichen {{file}}",
    askExtra: true,
    body: `Sehr geehrte Damen und Herren,

zu Ihrem Schreiben mit dem Aktenzeichen {{file}} bitte ich um mehr Zeit.

Name: {{name}}
Adresse: {{street}}, {{plz}} {{place}}
Grund: {{extra}}

Bitte bestätigen Sie mir das neue Datum schriftlich.

Mit freundlichen Grüßen
{{name}}`,
  },
  {
    id: "widerspruch",
    title: t("Widerspruch, kurz", "Короткое возражение", "Коротке заперечення", "اعتراض قصير"),
    when: t(
      "Sofort, solange die Frist im Bescheid läuft. Begründung können Sie nachreichen. Danach zur Beratung.",
      "Сразу, пока срок в решении не кончился. Причины можно дослать. Потом — на консультацию.",
      "Одразу, поки строк у рішенні не скінчився. Причини можна дослати. Потім — на консультацію.",
      "فورًا ما دامت المهلة في القرار سارية. يمكن إرسال الأسباب لاحقًا. ثم إلى الاستشارة.",
    ),
    subject: "Widerspruch, Aktenzeichen {{file}}",
    askExtra: false,
    body: `Sehr geehrte Damen und Herren,

hiermit lege ich Widerspruch gegen Ihren Bescheid ein.

Aktenzeichen: {{file}}
Name: {{name}}
Adresse: {{street}}, {{plz}} {{place}}
Datum: {{date}}

Die Begründung schicke ich nach. Bitte bestätigen Sie, dass dieser Widerspruch bei Ihnen eingegangen ist.

Mit freundlichen Grüßen
{{name}}`,
  },
  {
    id: "unterlagen",
    title: t("Fehlende Unterlagen ankündigen", "Сообщить о недостающих бумагах", "Повідомити про бракуючі папери", "الإبلاغ عن أوراق ناقصة"),
    when: t("Wenn das Amt Papiere nachfordert.", "Если ведомство просит донести бумаги.", "Якщо установа просить донести папери.", "إذا طلب المكتب أوراقًا إضافية."),
    subject: "Unterlagen zum Aktenzeichen {{file}}",
    askExtra: true,
    body: `Sehr geehrte Damen und Herren,

ich schicke die Unterlagen zu Ihrem Schreiben.

Aktenzeichen: {{file}}
Name: {{name}}
Adresse: {{street}}, {{plz}} {{place}}
Dabei ist: {{extra}}

Bitte bestätigen Sie den Eingang.

Mit freundlichen Grüßen
{{name}}`,
  },
  {
    id: "sprache",
    title: t("Um einfache Sprache bitten", "Попросить простой язык", "Попросити просту мову", "طلب لغة بسيطة"),
    when: t(
      "Damit Antworten schriftlich und einfach kommen.",
      "Чтобы ответы приходили письменно и просто.",
      "Щоб відповіді надходили письмово і просто.",
      "لكي تأتي الردود مكتوبة وبلغة بسيطة.",
    ),
    subject: "Bitte um einfache Sprache",
    askExtra: false,
    body: `Sehr geehrte Damen und Herren,

ich spreche wenig Deutsch.

Name: {{name}}
Adresse: {{street}}, {{plz}} {{place}}
Aktenzeichen, falls vorhanden: {{file}}

Bitte schreiben Sie mir in einfacher Sprache. Bitte wiederholen Sie wichtige Termine und Fristen im Brief.

Mit freundlichen Grüßen
{{name}}`,
  },
];

export type LetterFields = {
  name: string;
  street: string;
  plz: string;
  place: string;
  file: string;
  date: string;
  extra: string;
};

export function fillLetter(text: string, fields: LetterFields) {
  return text.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    const value = fields[key as keyof LetterFields]?.trim();
    return value || "……";
  });
}
