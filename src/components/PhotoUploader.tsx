import { useEffect, useState } from "react";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { FileText, Trash2, Upload } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";

const DB_NAME = "brandenburg-helfer-documents";
const STORE_NAME = "documents";
const MAX_FILE_SIZE = 15 * 1024 * 1024;

type SavedDocument = {
  id: string;
  name: string;
  type: string;
  createdAt: number;
  blob: Blob;
  extractedText?: string;
  translatedText?: string;
  translatedLang?: Lang;
};

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getDocuments(): Promise<SavedDocument[]> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE_NAME, "readonly").objectStore(STORE_NAME).getAll();
    request.onsuccess = () => resolve((request.result as SavedDocument[]).sort((a, b) => b.createdAt - a.createdAt));
    request.onerror = () => reject(request.error);
  });
}

async function saveDocument(document: SavedDocument): Promise<void> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(document);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function removeDocument(id: string): Promise<void> {
  const db = await database();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).delete(id);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function extractText(file: Blob, type: string): Promise<string> {
  if (type === "application/pdf") {
    const pdfjs = await import("pdfjs-dist");
    pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
    const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      pages.push(content.items.map((item) => ("str" in item ? item.str : "")).join(" "));
    }
    return pages.join("\n").trim();
  }

  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker("deu+eng");
  try {
    const result = await worker.recognize(file);
    return result.data.text.trim();
  } finally {
    await worker.terminate();
  }
}

function summaryFor(text: string, lang: Lang): string {
  const normalized = text.toLowerCase();
  const points = [
    /frist|bis zum|deadline|fällig|spätestens/.test(normalized) ? t("upload.point.deadline", lang) : "",
    /termin|appointment|vorladung|einladung/.test(normalized) ? t("upload.point.appointment", lang) : "",
    /zahlung|betrag|euro|€|kosten|payment/.test(normalized) ? t("upload.point.payment", lang) : "",
    /nachweis|unterlagen|dokument|einreichen|beifügen/.test(normalized) ? t("upload.point.documents", lang) : "",
  ].filter(Boolean);
  if (points.length === 0) points.push(t("upload.point.generic", lang));
  const excerpt = text.replace(/\s+/g, " ").trim().slice(0, 360);
  return `${points.join(" ")}\n\n${excerpt}`;
}

function parseTranslation(payload: unknown): string {
  if (!Array.isArray(payload) || !Array.isArray(payload[0])) throw new Error("Invalid translation response");
  return payload[0]
    .map((segment: unknown) => Array.isArray(segment) && typeof segment[0] === "string" ? segment[0] : "")
    .join("");
}

async function translateText(text: string, lang: Lang): Promise<string> {
  const query = new URLSearchParams({ client: "gtx", sl: "auto", tl: lang, dt: "t", q: text.slice(0, 4500) });
  const response = await fetch(`https://translate.googleapis.com/translate_a/single?${query}`);
  if (!response.ok) throw new Error("Translation request failed");
  return parseTranslation(await response.json());
}

function DocumentPreview({ document }: { document: SavedDocument }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const nextUrl = URL.createObjectURL(document.blob);
    setUrl(nextUrl);
    return () => URL.revokeObjectURL(nextUrl);
  }, [document.blob]);

  if (!url) return <div className="h-36 animate-pulse rounded-lg bg-soft" />;
  if (document.type.startsWith("image/")) {
    return <img className="max-h-40 w-full rounded-lg bg-soft object-contain" src={url} alt={document.name} />;
  }
  return (
    <PdfPreview
      blob={document.blob}
      name={document.name}
    />
  );
}

function PdfPreview({ blob, name }: { blob: Blob; name: string }) {
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!canvas || failed) return;
    let active = true;
    blob.arrayBuffer()
      .then(async (data) => {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
        return pdfjs.getDocument({ data }).promise;
      })
      .then(async (pdf) => {
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale: 0.45 });
        if (!active) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("Canvas unavailable");
        await page.render({ canvas, canvasContext: context, viewport }).promise;
      })
      .catch(() => setFailed(true));
    return () => {
      active = false;
    };
  }, [blob, canvas, failed]);

  if (failed) {
    return <div className="flex h-40 items-center justify-center rounded-lg bg-soft"><FileText className="size-10 text-primary" aria-hidden /></div>;
  }
  return <canvas ref={setCanvas} aria-label={name} className="max-h-40 max-w-full rounded-lg bg-soft object-contain" />;
}

function DocumentCard({ document, lang, onChange, onDelete }: {
  document: SavedDocument;
  lang: Lang;
  onChange: (document: SavedDocument) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [translateConsent, setTranslateConsent] = useState(false);

  async function explain() {
    setBusy(true);
    setError("");
    try {
      const extractedText = await extractText(document.blob, document.type);
      await onChange({ ...document, extractedText, translatedText: undefined, translatedLang: undefined });
      if (!extractedText) setError(t("upload.noText", lang));
    } catch {
      setError(t("upload.ocrError", lang));
    } finally {
      setBusy(false);
    }
  }

  async function translate() {
    if (!document.extractedText || !translateConsent) return;
    setBusy(true);
    setError("");
    try {
      const translatedText = await translateText(document.extractedText, lang);
      await onChange({ ...document, translatedText, translatedLang: lang });
    } catch {
      setError(t("upload.translateError", lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="grid gap-3 rounded-card border border-line bg-surface p-3">
      <DocumentPreview document={document} />
      <p className="break-words font-bold">{document.name}</p>
      <div className="flex flex-wrap gap-2">
        <button className="min-h-11 rounded-lg bg-primary px-3 font-bold text-primary-fg disabled:opacity-60" disabled={busy} onClick={explain}>
          {busy ? t("upload.extracting", lang) : t("upload.explain", lang)}
        </button>
        <button className="min-h-11 rounded-lg border border-line px-3 font-bold disabled:opacity-60" disabled={busy || !document.extractedText || !translateConsent} onClick={translate}>
          {busy ? t("upload.translating", lang) : t("upload.translate", lang)}
        </button>
        <button className="ml-auto inline-flex min-h-11 items-center gap-1 font-bold text-warn" aria-label={t("upload.remove", lang)} onClick={() => void onDelete(document.id)}>
          <Trash2 className="size-4" aria-hidden />
          <span className="sr-only">{t("upload.remove", lang)}</span>
        </button>
      </div>
      {document.extractedText && (
        <>
          <div className="rounded-lg bg-soft p-3">
            <h3 className="mb-1 font-bold">{t("upload.summary", lang)}</h3>
            <p className="whitespace-pre-wrap text-sm">{summaryFor(document.extractedText, lang)}</p>
            <p className="mt-2 text-xs text-muted">{t("upload.explainHint", lang)}</p>
          </div>
          <details className="rounded-lg border border-line p-3">
            <summary className="cursor-pointer font-bold">{t("upload.text", lang)}</summary>
            <p className="mt-2 whitespace-pre-wrap text-sm">{document.extractedText}</p>
          </details>
          <label className="flex items-start gap-2 text-sm">
            <input className="mt-1 size-4 accent-primary" type="checkbox" checked={translateConsent} onChange={(event) => setTranslateConsent(event.target.checked)} />
            <span>{t("upload.consent", lang)}</span>
          </label>
          <p className="text-xs text-muted">{t("upload.translateNotice", lang)}</p>
          {document.translatedText && document.translatedLang === lang && (
            <div className="rounded-lg border border-line p-3">
              <h3 className="mb-1 font-bold">{t("upload.translate", lang)}</h3>
              <p className="whitespace-pre-wrap text-sm">{document.translatedText}</p>
            </div>
          )}
        </>
      )}
      {error && <p className="text-sm font-bold text-warn" role="alert">{error}</p>}
    </li>
  );
}

export function PhotoUploader({ lang }: { lang: Lang }) {
  const [documents, setDocuments] = useState<SavedDocument[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    getDocuments().then(setDocuments).catch(() => setError(t("upload.storageError", lang)));
  }, [lang]);

  async function addFiles(files: FileList | null) {
    if (!files?.length) return;
    setError("");
    const additions: SavedDocument[] = [];
    for (const file of Array.from(files)) {
      if (!(file.type.startsWith("image/") || file.type === "application/pdf") || file.size > MAX_FILE_SIZE) {
        setError(t("upload.limit", lang));
        continue;
      }
      additions.push({ id: crypto.randomUUID(), name: file.name, type: file.type, createdAt: Date.now(), blob: file });
    }
    try {
      for (const document of additions) await saveDocument(document);
      setDocuments(await getDocuments());
    } catch {
      setError(t("upload.storageError", lang));
    }
  }

  async function updateDocument(document: SavedDocument) {
    await saveDocument(document);
    setDocuments((current) => current.map((item) => item.id === document.id ? document : item));
  }

  async function deleteDocument(id: string) {
    await removeDocument(id);
    setDocuments((current) => current.filter((item) => item.id !== id));
  }

  return (
    <section className="mb-6 rounded-card border border-line bg-surface p-4">
      <h2 className="mb-1 text-lg font-bold">{t("upload.title", lang)}</h2>
      <p className="mb-3 text-sm text-muted">{t("upload.description", lang)}</p>
      <p className="mb-3 text-xs text-muted">{t("upload.offline", lang)}</p>
      <label className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-card bg-primary px-4 font-bold text-primary-fg">
        <Upload className="size-5" aria-hidden />
        {t("upload.choose", lang)}
        <input className="sr-only" type="file" accept="image/*,application/pdf" multiple onChange={(event) => {
          void addFiles(event.currentTarget.files);
          event.currentTarget.value = "";
        }} />
      </label>
      {error && <p className="mt-2 text-sm font-bold text-warn" role="alert">{error}</p>}
      {documents.length > 0 && (
        <>
          <h3 className="mb-2 mt-4 font-bold">{t("upload.files", lang)}</h3>
          <ul className="grid gap-3">
            {documents.map((document) => (
              <DocumentCard key={document.id} document={document} lang={lang} onChange={updateDocument} onDelete={deleteDocument} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}