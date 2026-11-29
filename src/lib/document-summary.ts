import type { Lang } from "@/lib/i18n";

type Translate = (key: string, lang: Lang) => string;

export type DocumentSummary = {
  kind: string;
  points: string[];
};

function uniqueMatches(text: string, pattern: RegExp, limit = 4): string[] {
  return [...new Set(text.match(pattern) ?? [])].slice(0, limit);
}

export function summarizeDocument(text: string, lang: Lang, translate: Translate): DocumentSummary {
  const normalized = text.toLocaleLowerCase();
  const isJobcenter = /jobcenter|bürgergeld|sgb\s*ii|agentur für arbeit|центр\s+занятости|джобцентр|مركز\s+العمل/u.test(normalized);
  const isHousing = /mietangebot|wohnung|miete|kaution|umzug|zuzug|vermieter|аренд|жиль|переезд|засел|залог|السكن|إيجار|الانتقال/u.test(normalized);
  const kind = isJobcenter
    ? translate("upload.kind.jobcenter", lang)
    : isHousing
      ? translate("upload.kind.housing", lang)
      : /rechnung|invoice|faktura|счет|счёт|квитанция|فاتورة/u.test(normalized)
        ? translate("upload.kind.invoice", lang)
        : /bescheid|entscheidung|decision|решени|уведомлени|постановлени|قرار/u.test(normalized)
          ? translate("upload.kind.decision", lang)
          : /termin|appointment|einladung|при[её]м|встреч|приглаш|موعد|دعوة/u.test(normalized)
            ? translate("upload.kind.appointment", lang)
            : /vertrag|contract|vereinbarung|договор|контракт|عقد|اتفاق/u.test(normalized)
              ? translate("upload.kind.contract", lang)
              : translate("upload.kind.generic", lang);

  const points: string[] = [];
  if (isHousing) {
    points.push(translate("upload.point.housing", lang));
  }
  if (/kosten der unterkunft|heizkosten|wohnkosten|mietkosten|расходы на жиль|стоимость жилья|отоплен|تكاليف السكن|التدفئة/u.test(normalized)) {
    points.push(translate("upload.point.housingCosts", lang));
  }
  if (/frist|bis zum|deadline|fällig|spätestens|срок|не позднее|до \d|الموعد النهائي|بحلول/u.test(normalized)) {
    points.push(translate("upload.point.deadline", lang));
  }
  if (/termin|appointment|vorladung|einladung|при[её]м|встреч|приглаш|موعد/u.test(normalized)) {
    points.push(translate("upload.point.appointment", lang));
  }
  if (/nachweis|unterlagen|dokument|einreichen|beifügen|документ|подтверждени|предоставить|مستند|وثيقة|إثبات/u.test(normalized)) {
    points.push(translate("upload.point.documents", lang));
  }
  if (/kaution|mietkaution|darlehen|залог|за[её]м|депозит|قرض|وديعة/u.test(normalized)) {
    points.push(translate("upload.point.deposit", lang));
  }
  if (/anerkannt|bewilligt|zugestimmt|recognized|approved|признан[аоы]?|одобрен[аоы]?|визнан[ао]?|схвален[ао]?|معترف|تمت الموافقة/u.test(normalized)) {
    points.push(translate("upload.point.recognition", lang));
  }

  const numericDates = uniqueMatches(text, /\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b/gu);
  const writtenDates = uniqueMatches(text, /\b\d{1,2}\s+[\p{L}]+\s+\d{4}\b/giu);
  const dates = [...new Set([...numericDates, ...writtenDates])].slice(0, 5);
  if (dates.length) points.push(`${translate("upload.fact.dates", lang)} ${dates.join(", ")}`);

  const amounts = uniqueMatches(
    text,
    /\b\d[\d .]*(?:[,.]\d{1,2})?\s*(?:€|EUR|Euro|евро|UAH|грн)(?![\p{L}])/giu,
    5,
  );
  if (amounts.length) points.push(`${translate("upload.fact.amounts", lang)} ${amounts.join(", ")}`);

  const places = uniqueMatches(text, /(?<![\p{L}\p{N}])(?:0\d{4}|1\d{4})\s+[\p{L}][\p{L}-]{2,}(?![\p{L}\p{N}])/gu, 3);
  if (places.length) points.push(`${translate("upload.fact.places", lang)} ${places.join("; ")}`);

  const emails = uniqueMatches(text, /\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b/gu, 2);
  const phones = uniqueMatches(text, /(?<!\d)(?:\+49|0)\s?[\d ()/-]{7,}\d/gu, 2);
  const contacts = [...emails, ...phones];
  if (contacts.length) points.push(`${translate("upload.fact.contacts", lang)} ${contacts.join(", ")}`);

  if (points.length === 0) points.push(translate("upload.point.generic", lang));
  return { kind, points: points.slice(0, 8) };
}