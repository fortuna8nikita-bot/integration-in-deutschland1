import type { Lang } from "@/lib/i18n";

const ENDPOINT = "https://api.mymemory.translated.net/get";
// MyMemory's anonymous quota is about 5000 characters a day; longer letters are
// still sent paragraph by paragraph and whatever was translated is kept.
const MAX_SOURCE_LENGTH = 20000;
const MAX_CHUNK_LENGTH = 450;
const REQUEST_TIMEOUT_MS = 12000;

export type TranslationFailure = "network" | "quota" | "provider" | "empty" | "tooLong";

export class DocumentTranslationError extends Error {
  readonly reason: TranslationFailure;
  /** Paragraphs translated before the failure, if any. */
  readonly partial?: string;

  constructor(reason: TranslationFailure, partial?: string) {
    super(reason);
    this.name = "DocumentTranslationError";
    this.reason = reason;
    this.partial = partial;
  }
}

type MyMemoryResponse = {
  responseStatus?: number;
  responseDetails?: string;
  quotaFinished?: boolean;
  responseData?: { translatedText?: string };
};

function chunksOf(text: string): string[] {
  if (text.length > MAX_SOURCE_LENGTH) throw new DocumentTranslationError("tooLong");
  const trimmed = text.trim();
  if (!trimmed) return [];
  const words = trimmed.split(/\s+/u);
  const chunks: string[] = [];
  let chunk = "";

  for (const word of words) {
    if (word.length > MAX_CHUNK_LENGTH) {
      if (chunk) chunks.push(chunk);
      chunk = "";
      const characters = Array.from(word);
      while (characters.length > MAX_CHUNK_LENGTH) {
        chunks.push(characters.splice(0, MAX_CHUNK_LENGTH).join(""));
      }
      chunk = characters.join("");
      continue;
    }

    if (chunk && chunk.length + word.length + 1 > MAX_CHUNK_LENGTH) {
      chunks.push(chunk);
      chunk = word;
    } else {
      chunk = chunk ? `${chunk} ${word}` : word;
    }
  }

  if (chunk) chunks.push(chunk);
  return chunks;
}

function decodeEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, decimal: string) => String.fromCodePoint(Number(decimal)))
    .replace(/&#x([\da-f]+);/gi, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)));
}

async function translateChunk(text: string, lang: Lang, fetcher: typeof fetch): Promise<string> {
  const url = new URL(ENDPOINT);
  url.searchParams.set("q", text);
  url.searchParams.set("langpair", `autodetect|${lang}`);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetcher(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
  } catch {
    throw new DocumentTranslationError("network");
  } finally {
    clearTimeout(timeout);
  }

  if (response.status === 429) throw new DocumentTranslationError("quota");
  if (!response.ok) throw new DocumentTranslationError("provider");

  let payload: MyMemoryResponse;
  try {
    payload = await response.json() as MyMemoryResponse;
  } catch {
    throw new DocumentTranslationError("provider");
  }

  const responseStatus = Number(payload.responseStatus);
  if (payload.quotaFinished) throw new DocumentTranslationError("quota");
  if (responseStatus === 429) throw new DocumentTranslationError("quota");
  if (
    responseStatus === 403 &&
    payload.responseDetails === "PLEASE SELECT TWO DISTINCT LANGUAGES"
  ) {
    return text;
  }
  if (responseStatus !== 200) throw new DocumentTranslationError("provider");

  const translated = payload.responseData?.translatedText;
  if (typeof translated !== "string" || !translated.trim()) {
    throw new DocumentTranslationError("empty");
  }
  return decodeEntities(translated.trim());
}

export async function translateDocumentText(
  text: string,
  lang: Lang,
  fetcher: typeof fetch = fetch,
): Promise<string> {
  if (text.length > MAX_SOURCE_LENGTH) throw new DocumentTranslationError("tooLong");
  const paragraphs = text
    .replace(/\r\n?/gu, "\n")
    .split(/\n\s*\n/gu)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/gu, " ").trim())
    .filter(Boolean);
  if (paragraphs.length === 0) throw new DocumentTranslationError("empty");

  const translatedParagraphs: string[] = [];
  for (const paragraph of paragraphs) {
    const translatedChunks: string[] = [];
    try {
      for (const chunk of chunksOf(paragraph)) {
        translatedChunks.push(await translateChunk(chunk, lang, fetcher));
      }
    } catch (error) {
      if (!(error instanceof DocumentTranslationError)) throw error;
      if (translatedChunks.length) translatedParagraphs.push(translatedChunks.join(" "));
      const partial = translatedParagraphs.join("\n\n");
      throw new DocumentTranslationError(error.reason, partial || undefined);
    }
    translatedParagraphs.push(translatedChunks.join(" "));
  }
  return translatedParagraphs.join("\n\n");
}