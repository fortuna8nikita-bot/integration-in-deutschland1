#!/usr/bin/env node
// Fails if the JavaScript loaded for the home page (/ and /$lang/) statically
// pulls in pdf.js or tesseract.js. Run after `npm run build`.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = ".vercel/output";
const ASSETS = join(OUT, "static");
const FORBIDDEN = [/tesseract/i, /GlobalWorkerOptions/, /pdf\.worker/];
const HOME_ROUTES = ["__root__", "/$lang", "/$lang/"];

const fnDir = join(OUT, "functions/__server.func");
const manifestFile = readdirSync(fnDir).find((f) => f.startsWith("_tanstack-start-manifest"));
if (!manifestFile) throw new Error("start manifest not found; run npm run build first");
const manifest = readFileSync(join(fnDir, manifestFile), "utf8");

const entry = [];
for (const route of HOME_ROUTES) {
  const key = route === "__root__" ? "__root__" : JSON.stringify(route);
  const block = manifest.split(`\t${key}: {`)[1];
  if (!block) throw new Error(`route ${route} missing from manifest`);
  const preloads = block.split(/preloads: \[/)[1].split("]")[0];
  entry.push(...[...preloads.matchAll(/"([^"]+\.js)"/g)].map((m) => m[1]));
}

const seen = new Set();
const queue = [...entry];
const offenders = [];
while (queue.length) {
  const asset = queue.shift();
  if (seen.has(asset)) continue;
  seen.add(asset);
  const code = readFileSync(join(ASSETS, asset), "utf8");
  if (FORBIDDEN.some((re) => re.test(code))) offenders.push(asset);
  // static imports only; dynamic import() chunks load on demand
  for (const m of code.matchAll(/(?:from|import)\s*["'](\.\/[^"']+\.m?js)["']/g)) {
    queue.push(join("/assets", m[1]));
  }
}

if (offenders.length) {
  console.error(`Home page bundle contains pdf.js/tesseract.js: ${offenders.join(", ")}`);
  process.exit(1);
}
console.log(`Home page bundle OK (${seen.size} chunks, no pdf.js/tesseract.js).`);
