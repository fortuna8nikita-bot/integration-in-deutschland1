import { useEffect, useState } from "react";
import { ExternalLink, FileText, Trash2, Upload, X } from "lucide-react";
import { t, type Lang } from "@/lib/i18n";
import { GLOSSARY } from "@/data/content";
import { DocumentTranslationError, translateDocumentText } from "@/lib/document-translation";
import { summarizeDocument } from "@/lib/document-summary";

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

async function loadPdfJs() {
  const [{ default: workerSrc }, pdfjs] = await Promise.all([
    import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    import("pdfjs-dist"),
  ]);
  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
  return pdfjs;
}

async function prepareImageForOcr(file: Blob): Promise<Blob> {
  if (typeof createImageBitmap !== "function") return file;
  const bitmap = await createImageBitmap(file);
  const maxEdge = 2000;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    return file;
  }
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  return blob ?? file;
}

async function createOcrWorker() {
  const [{ createWorker }, workerModule] = await Promise.all([
    import("tesseract.js"),
    import("tesseract.js/dist/worker.min.js?url"),
  ]);
  const worker = await createWorker("deu+eng", 1, {
    workerPath: workerModule.default,
    langPath: "https://tessdata.projectnaptha.com/4.0.0",
    gzip: true,
  });
  await worker.setParameters({
    user_defined_dpi: "300",
    preserve_interword_spaces: "1",
  });
  return worker;
}

async function extractText(file: Blob, type: string): Promise<string> {
  if (type === "application/pdf") {
    const pdfjs = await loadPdfJs();
    const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = content.items.map((item) => {
        if (!("str" in item)) return "";
        return `${item.str}${"hasEOL" in item && item.hasEOL ? "\n" : " "}`;
      }).join("").trim();
      pages.push(pageText);
    }
    const embedded = pages.join("\n").trim();
    if (embedded.length >= 24) return embedded;

    const worker = await createOcrWorker();
    try {
      const ocrPages: string[] = [];
      for (let pageNumber = 1; pageNumber <= Math.min(pdf.numPages, 3); pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 1.6 });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const context = canvas.getContext("2d");
        if (!context) continue;
        await page.render({ canvas, canvasContext: context, viewport }).promise;
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) continue;
        const result = await worker.recognize(blob);
        ocrPages.push(result.data.text.trim());
      }
      return ocrPages.join("\n").trim();
    } finally {
      await worker.terminate();
    }
  }

  const worker = await createOcrWorker();
  try {
    const result = await worker.recognize(await prepareImageForOcr(file));
    return result.data.text.trim();
  } finally {
    await worker.terminate();
  }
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
        const pdfjs = await loadPdfJs();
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

function DocumentViewer({ document, lang, onClose }: { document: SavedDocument; lang: Lang; onClose: () => void }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    const objectUrl = URL.createObjectURL(document.blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [document.blob]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-bg pt-safe" role="dialog" aria-modal="true" aria-label={document.name}>
      <header className="flex min-h-14 items-center gap-3 border-b border-line px-3 py-2">
        <button className="inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-primary" onClick={onClose}>
          <X className="size-5" aria-hidden />
          {t("upload.close", lang)}
        </button>
        <p className="min-w-0 flex-1 truncate text-sm font-bold">{document.name}</p>
        {url && <a className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-3 text-sm font-bold" href={url} target="_blank" rel="noreferrer">
          <ExternalLink className="size-4" aria-hidden />
          {t("upload.openExternal", lang)}
        </a>}
      </header>
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto p-2">
        {url && (document.type.startsWith("image/")
          ? <img className="max-h-full max-w-full object-contain" src={url} alt={document.name} />
          : <iframe className="h-full w-full border-0 bg-surface" title={document.name} src={url} />)}
      </div>
    </div>
  );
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
  const [viewerOpen, setViewerOpen] = useState(false);

  function translationErrorKey(error: unknown) {
    if (!(error instanceof DocumentTranslationError)) return "upload.translateError";
    if (error.reason === "quota") return "upload.translateQuota";
    if (error.reason === "tooLong") return "upload.translateTooLong";
    if (error.reason === "network") return "upload.translateNetwork";
    if (error.reason === "empty") return "upload.translateEmpty";
    return "upload.translateError";
  }

  async function explain() {
    setBusy(true);
    setError("");
    let extractedText = "";
    try {
      extractedText = await extractText(document.blob, document.type);
    } catch {
      setError(t("upload.ocrError", lang));
      setBusy(false);
      return;
    }

    const extractedDocument = { ...document, extractedText, translatedText: undefined, translatedLang: undefined };
    await onChange(extractedDocument);
    if (!extractedText) {
      setError(t("upload.noText", lang));
      setBusy(false);
      return;
    }

    if (translateConsent) {
      try {
        const translatedText = await translateDocumentText(extractedText, lang);
        await onChange({ ...extractedDocument, translatedText, translatedLang: lang });
      } catch (error) {
        setError(t(translationErrorKey(error), lang));
      }
    }
    setBusy(false);
  }

  async function translate() {
    if (!document.extractedText || !translateConsent) return;
    setBusy(true);
    setError("");
    try {
      const translatedText = await translateDocumentText(document.extractedText, lang);
      await onChange({ ...document, translatedText, translatedLang: lang });
    } catch (error) {
      setError(t(translationErrorKey(error), lang));
    } finally {
      setBusy(false);
    }
  }

  const summary = document.extractedText ? summarizeDocument(document.extractedText, lang, t) : null;
  const terms = document.extractedText
    ? GLOSSARY.filter((item) => document.extractedText!.toLocaleLowerCase().includes(item.de.toLocaleLowerCase()))
    : [];

  return (
    <li className="grid gap-3 rounded-card border border-line bg-surface p-3">
      <button className="grid gap-2 text-start" type="button" onClick={() => setViewerOpen(true)} aria-label={`${t("upload.open", lang)}: ${document.name}`}>
        <DocumentPreview document={document} />
        <span className="text-sm font-bold text-primary">{t("upload.open", lang)}</span>
      </button>
      <p className="break-words font-bold">{document.name}</p>
      <label className="flex items-start gap-2 text-sm">
        <input className="mt-1 size-6 accent-primary" type="checkbox" checked={translateConsent} onChange={(event) => {
          const next = event.target.checked;
          setTranslateConsent(next);
          if (!next && document.translatedText) {
            void onChange({ ...document, translatedText: undefined, translatedLang: undefined });
          }
        }} />
        <span>{t("upload.consent", lang)}</span>
      </label>
      <p className="text-xs text-muted">{t("upload.translateNotice", lang)}</p>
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
      {document.extractedText && summary && (
        <>
          <div className="rounded-lg bg-soft p-3" lang={lang}>
            <h3 className="mb-1 font-bold">{t("upload.summary", lang)}</h3>
            <p className="mb-2 font-bold">{summary.kind}</p>
            <ul className="grid list-disc gap-1 ps-5 text-sm">
              {summary.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted">{t("upload.explainHint", lang)}</p>
          </div>
          {terms.length > 0 && (
            <div className="rounded-lg border border-line p-3" lang={lang}>
              <h3 className="mb-2 font-bold">{t("upload.terms", lang)}</h3>
              <ul className="grid gap-2">
                {terms.map((item) => (
                  <li key={item.id}>
                    <p className="font-bold">{item.de} — {t(item.tr, lang)}</p>
                    <p className="text-sm text-muted">{t(item.why, lang)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <details className="rounded-lg border border-line p-3" open>
            <summary className="cursor-pointer font-bold">{t("upload.text", lang)}</summary>
            <p className="mt-2 whitespace-pre-wrap text-sm">{document.extractedText}</p>
          </details>
          {document.translatedText && document.translatedLang === lang && (
            <div className="rounded-lg border border-line p-3" lang={lang}>
              <h3 className="mb-1 font-bold">{t("upload.fullLetter", lang)}</h3>
              <p className="whitespace-pre-wrap text-sm">{document.translatedText}</p>
            </div>
          )}
        </>
      )}
      {error && <p className="text-sm font-bold text-warn" role="alert">{error}</p>}
      {viewerOpen && <DocumentViewer document={document} lang={lang} onClose={() => setViewerOpen(false)} />}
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
      <div className="flex flex-wrap gap-2">
        <label className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-card bg-primary px-4 font-bold text-primary-fg">
          <Upload className="size-5" aria-hidden />
          {t("upload.choose", lang)}
          <input className="sr-only" type="file" accept="image/*,application/pdf" multiple onChange={(event) => {
            void addFiles(event.currentTarget.files);
            event.currentTarget.value = "";
          }} />
        </label>
        <label className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-card border border-line px-4 font-bold">
          {t("upload.camera", lang)}
          <input className="sr-only" type="file" accept="image/*" capture="environment" onChange={(event) => {
            void addFiles(event.currentTarget.files);
            event.currentTarget.value = "";
          }} />
        </label>
      </div>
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