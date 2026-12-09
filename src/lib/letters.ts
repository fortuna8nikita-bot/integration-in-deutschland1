import type { Lang } from "./i18n.ts";

export const LETTER_KINDS = ["termin", "frist", "widerspruch", "nachfrage", "kuendigung"] as const;
export type LetterKind = (typeof LETTER_KINDS)[number];

export type LetterFields = {
  senderName: string;
  senderAddress: string;
  recipient: string;
  reference: string;
  subject: string;
  letterDate: string;
  extraDate: string;
  reason: string;
  phone: string;
  place: string;
};

const EMPTY = "…";

function fill(value: string): string {
  const trimmed = value.trim();
  return trimmed || EMPTY;
}

function germanBody(kind: LetterKind, fields: LetterFields): string {
  const name = fill(fields.senderName);
  const subject = fill(fields.subject);
  const extra = fill(fields.extraDate);
  const reason = fill(fields.reason);
  const phone = fill(fields.phone);
  const reference = fill(fields.reference);
  if (kind === "termin") {
    return [
      `Betreff: Bitte um einen Termin — ${subject}`,
      "",
      "Sehr geehrte Damen und Herren,",
      "",
      `ich bitte um einen Termin wegen: ${subject}.`,
      `Telefon: ${phone}.`,
      `Wunschtermin: ${extra}.`,
      `Aktenzeichen, falls vorhanden: ${reference}.`,
      "",
      "Mit freundlichen Grüßen",
      name,
    ].join("\n");
  }
  if (kind === "frist") {
    return [
      `Betreff: Bitte um Fristverlängerung — ${subject}`,
      "",
      "Sehr geehrte Damen und Herren,",
      "",
      `ich bitte um Verlängerung der Frist zum Thema: ${subject}.`,
      `Die bisherige Frist endet am: ${extra}.`,
      `Begründung: ${reason}.`,
      `Aktenzeichen: ${reference}.`,
      "",
      "Bitte bestätigen Sie die neue Frist schriftlich.",
      "",
      "Mit freundlichen Grüßen",
      name,
    ].join("\n");
  }
  if (kind === "widerspruch") {
    return [
      `Betreff: Widerspruch — ${subject}`,
      "",
      "Sehr geehrte Damen und Herren,",
      "",
      `hiermit lege ich Widerspruch ein gegen die Entscheidung vom ${extra} zum Thema: ${subject}.`,
      `Aktenzeichen: ${reference}.`,
      `Begründung: ${reason}.`,
      "",
      "Ich bitte um Prüfung und einen schriftlichen Bescheid.",
      "",
      "Mit freundlichen Grüßen",
      name,
    ].join("\n");
  }
  if (kind === "nachfrage") {
    return [
      `Betreff: Nachfrage — ${subject}`,
      "",
      "Sehr geehrte Damen und Herren,",
      "",
      `ich frage nach dem Stand zu: ${subject}.`,
      `Bezug: Schreiben vom ${extra}.`,
      `Aktenzeichen: ${reference}.`,
      `Meine Frage: ${reason}.`,
      "",
      "Bitte antworten Sie schriftlich.",
      "",
      "Mit freundlichen Grüßen",
      name,
    ].join("\n");
  }
  return [
    `Betreff: Kündigung — ${subject}`,
    "",
    "Sehr geehrte Damen und Herren,",
    "",
    `hiermit kündige ich: ${subject}.`,
    `Gewünschtes Ende: ${extra}.`,
    `Nummer / Aktenzeichen: ${reference}.`,
    `Ergänzung: ${reason}.`,
    "",
    "Bitte bestätigen Sie die Kündigung schriftlich.",
    "",
    "Mit freundlichen Grüßen",
    name,
  ].join("\n");
}

function translatedBody(kind: LetterKind, lang: Exclude<Lang, "de">, fields: LetterFields): string {
  const name = fill(fields.senderName);
  const subject = fill(fields.subject);
  const extra = fill(fields.extraDate);
  const reason = fill(fields.reason);
  const phone = fill(fields.phone);
  const reference = fill(fields.reference);
  const copy = {
    en: {
      termin: [`Subject: Request for an appointment — ${subject}`, "", "I request an appointment about: " + subject + ".", `Phone: ${phone}.`, `Preferred date: ${extra}.`, `File number, if any: ${reference}.`],
      frist: [`Subject: Request to extend a deadline — ${subject}`, "", `I ask to extend the deadline for: ${subject}.`, `The current deadline ends on: ${extra}.`, `Reason: ${reason}.`, `File number: ${reference}.`, "", "Please confirm the new deadline in writing."],
      widerspruch: [`Subject: Objection — ${subject}`, "", `I object to the decision of ${extra} about: ${subject}.`, `File number: ${reference}.`, `Reason: ${reason}.`, "", "Please review this and send a written decision."],
      nachfrage: [`Subject: Follow-up — ${subject}`, "", `I am asking about the status of: ${subject}.`, `Reference: letter of ${extra}.`, `File number: ${reference}.`, `My question: ${reason}.`, "", "Please reply in writing."],
      kuendigung: [`Subject: Cancellation — ${subject}`, "", `I cancel: ${subject}.`, `Requested end date: ${extra}.`, `Number / file reference: ${reference}.`, `Note: ${reason}.`, "", "Please confirm the cancellation in writing."],
      close: ["", "Yours sincerely", name],
    },
    ru: {
      termin: [`Тема: Просьба о записи — ${subject}`, "", `Прошу записать на приём по вопросу: ${subject}.`, `Телефон: ${phone}.`, `Желаемая дата: ${extra}.`, `Номер дела, если есть: ${reference}.`],
      frist: [`Тема: Просьба продлить срок — ${subject}`, "", `Прошу продлить срок по вопросу: ${subject}.`, `Текущий срок истекает: ${extra}.`, `Причина: ${reason}.`, `Номер дела: ${reference}.`, "", "Прошу письменно подтвердить новый срок."],
      widerspruch: [`Тема: Возражение — ${subject}`, "", `Подаю возражение на решение от ${extra} по вопросу: ${subject}.`, `Номер дела: ${reference}.`, `Обоснование: ${reason}.`, "", "Прошу проверить и прислать письменное решение."],
      nachfrage: [`Тема: Запрос о статусе — ${subject}`, "", `Прошу сообщить статус по вопросу: ${subject}.`, `Ссылка: письмо от ${extra}.`, `Номер дела: ${reference}.`, `Мой вопрос: ${reason}.`, "", "Прошу ответить письменно."],
      kuendigung: [`Тема: Расторжение — ${subject}`, "", `Настоящим расторгаю: ${subject}.`, `Желаемая дата окончания: ${extra}.`, `Номер / дело: ${reference}.`, `Дополнение: ${reason}.`, "", "Прошу письменно подтвердить расторжение."],
      close: ["", "С уважением", name],
    },
    uk: {
      termin: [`Тема: Прохання про запис — ${subject}`, "", `Прошу записати на прийом щодо: ${subject}.`, `Телефон: ${phone}.`, `Бажана дата: ${extra}.`, `Номер справи, якщо є: ${reference}.`],
      frist: [`Тема: Прохання продовжити строк — ${subject}`, "", `Прошу продовжити строк щодо: ${subject}.`, `Поточний строк спливає: ${extra}.`, `Причина: ${reason}.`, `Номер справи: ${reference}.`, "", "Прошу письмово підтвердити новий строк."],
      widerspruch: [`Тема: Заперечення — ${subject}`, "", `Подаю заперечення на рішення від ${extra} щодо: ${subject}.`, `Номер справи: ${reference}.`, `Обґрунтування: ${reason}.`, "", "Прошу перевірити і надіслати письмове рішення."],
      nachfrage: [`Тема: Запит про стан — ${subject}`, "", `Прошу повідомити стан щодо: ${subject}.`, `Посилання: лист від ${extra}.`, `Номер справи: ${reference}.`, `Моє питання: ${reason}.`, "", "Прошу відповісти письмово."],
      kuendigung: [`Тема: Розірвання — ${subject}`, "", `Цим розриваю: ${subject}.`, `Бажана дата закінчення: ${extra}.`, `Номер / справа: ${reference}.`, `Доповнення: ${reason}.`, "", "Прошу письмово підтвердити розірвання."],
      close: ["", "З повагою", name],
    },
    ar: {
      termin: [`الموضوع: طلب موعد — ${subject}`, "", `أطلب موعدًا بخصوص: ${subject}.`, `الهاتف: ${phone}.`, `التاريخ المرغوب: ${extra}.`, `رقم الملف إن وُجد: ${reference}.`],
      frist: [`الموضوع: طلب تمديد المهلة — ${subject}`, "", `أطلب تمديد المهلة بخصوص: ${subject}.`, `تنتهي المهلة الحالية في: ${extra}.`, `السبب: ${reason}.`, `رقم الملف: ${reference}.`, "", "يرجى تأكيد المهلة الجديدة كتابيًا."],
      widerspruch: [`الموضوع: اعتراض — ${subject}`, "", `أعترض على القرار الصادر في ${extra} بخصوص: ${subject}.`, `رقم الملف: ${reference}.`, `التسبيب: ${reason}.`, "", "يرجى المراجعة وإرسال قرار مكتوب."],
      nachfrage: [`الموضوع: استفسار عن الحالة — ${subject}`, "", `أطلب معرفة الحالة بخصوص: ${subject}.`, `المرجع: الرسالة بتاريخ ${extra}.`, `رقم الملف: ${reference}.`, `سؤالي: ${reason}.`, "", "يرجى الرد كتابيًا."],
      kuendigung: [`الموضوع: إنهاء — ${subject}`, "", `أنهى بهذا: ${subject}.`, `تاريخ الانتهاء المرغوب: ${extra}.`, `الرقم / الملف: ${reference}.`, `إضافة: ${reason}.`, "", "يرجى تأكيد الإنهاء كتابيًا."],
      close: ["", "مع التحية", name],
    },
  } as const;
  return [...copy[lang][kind], ...copy[lang].close].join("\n");
}

export function renderLetter(kind: LetterKind, fields: LetterFields, lang: Lang): { german: string; translation: string; subject: string } {
  const name = fill(fields.senderName);
  const address = fill(fields.senderAddress);
  const recipient = fill(fields.recipient);
  const place = fill(fields.place);
  const letterDate = fill(fields.letterDate);
  const germanHead = [name, address, "", recipient, "", `${place}, den ${letterDate}`, ""].join("\n");
  const german = `${germanHead}${germanBody(kind, fields)}`;
  const subjectLine = german.split("\n").find((line) => line.startsWith("Betreff: ")) ?? "Betreff: Schreiben";
  const subject = subjectLine.replace(/^Betreff:\s*/, "");
  if (lang === "de") {
    return { german, translation: german, subject };
  }
  const translationHead = [name, address, "", recipient, "", `${place}, ${letterDate}`, ""].join("\n");
  return { german, translation: `${translationHead}${translatedBody(kind, lang, fields)}`, subject };
}
