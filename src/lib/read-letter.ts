import { createWorker, PSM, setLogging, type Worker } from "tesseract.js";

let workerPromise: Promise<Worker> | null = null;

function getWorker() {
  if (!workerPromise) {
    setLogging(false);
    workerPromise = createWorker("deu+eng")
      .then(async (worker) => {
        await worker.setParameters({
          tessedit_pageseg_mode: PSM.AUTO,
          preserve_interword_spaces: "1",
        });
        return worker;
      })
      .catch((error: unknown) => {
        workerPromise = null;
        throw error;
      });
  }
  return workerPromise;
}

export async function readLetterPhoto(image: string): Promise<string> {
  const worker = await getWorker();
  const { data } = await worker.recognize(image, {}, { text: true });
  return data.text
    .replace(/\u00ad/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
