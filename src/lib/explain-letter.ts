import { createServerFn } from "@tanstack/react-start";

const LANG_NAME = {
  de: "German",
  en: "English",
  ru: "Russian",
  uk: "Ukrainian",
  ar: "Arabic",
} as const;

type ExplainLang = keyof typeof LANG_NAME;

function asInput(input: unknown): { image: string; lang: ExplainLang } {
  if (!input || typeof input !== "object") throw new Error("bad");
  const row = input as Record<string, unknown>;
  const image = typeof row.image === "string" ? row.image : "";
  const lang = row.lang;
  if (!(lang === "de" || lang === "en" || lang === "ru" || lang === "uk" || lang === "ar")) throw new Error("bad");
  if (!image.startsWith("data:image/jpeg;base64,") && !image.startsWith("data:image/png;base64,")) throw new Error("bad");
  if (image.length > 700_000) throw new Error("big");
  return { image, lang };
}

export const explainLetter = createServerFn({ method: "POST" })
  .validator(asInput)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, reason: "off" as const };

    const body = {
      model: "grok-4.5",
      max_tokens: 280,
      temperature: 0.2,
      messages: [
        {
          role: "system",
          content:
            "You explain a German official letter to someone who is new to German offices. " +
            `Reply only in ${LANG_NAME[data.lang]}, in four short calm sentences: who wrote, what they ask, the date or deadline if it is visible, and one next step. ` +
            "If you cannot see a date, say that you do not see one. If the photo is unreadable, say that in one sentence. " +
            "Do not invent dates, amounts, names, or file numbers. Do not give legal advice. Do not sound stern.",
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Please explain this letter." },
            { type: "image_url", image_url: { url: data.image } },
          ],
        },
      ],
    };

    const call = () =>
      fetch("https://api.x.ai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify(body),
      });

    let res = await call();
    if (!res.ok && (res.status === 429 || res.status >= 500)) res = await call();
    if (!res.ok) return { ok: false as const, reason: "error" as const };
    const payload = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    const text = payload.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) return { ok: false as const, reason: "error" as const };
    return { ok: true as const, text };
  });
