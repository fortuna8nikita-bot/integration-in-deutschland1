import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { execSync } from "node:child_process";

const skip = new Set(["node_modules", ".git", ".vercel", "dist", "archive"]);
const patterns = [/BEGIN (?:RSA |OPENSSH |EC )?PRIVATE KEY/, /\bAKIA[0-9A-Z]{16}\b/, /storePassword\s*=/];
const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (skip.has(name)) continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      walk(path);
      continue;
    }
    if (/(keystore\.properties|credentials\.json|\.keystore|\.env)$/i.test(name)) continue;
    if (stat.size > 1_000_000) continue;
    if (/\.(png|jpg|jpeg|webp|woff2?|gif|ico)$/i.test(name)) continue;
    let text = "";
    try {
      text = readFileSync(path, "utf8");
    } catch {
      continue;
    }
    if (patterns.some((pattern) => pattern.test(text))) hits.push(path);
  }
}

walk(new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
if (hits.length) {
  console.error("secret-like content in the working tree:");
  console.error(hits.join("\n"));
  process.exit(1);
}

let history = "";
try {
  history = execSync("git log --all -S storePassword --pretty=format:%H --name-only", { encoding: "utf8" });
} catch {
  history = "";
}
if (history.trim()) {
  console.log("history still mentions storePassword in removed files. Commits (no secret printed):");
  console.log(history.split("\n").filter((line) => line && !line.includes("storePassword")).join("\n"));
}
console.log("working tree secret scan ok");
