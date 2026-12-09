import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
function read(path) {
  return readFileSync(join(root, path), "utf8");
}

const failures = [];
const rootTsx = read("src/routes/__root.tsx");
const css = read("src/styles.css");
if (rootTsx.includes("fonts.googleapis.com")) failures.push("__root still loads Google Fonts");
if (rootTsx.includes("user-scalable=no") || rootTsx.includes("maximum-scale=1")) failures.push("viewport blocks zoom");
if (!rootTsx.includes("LANG_BOOTSTRAP_SCRIPT")) failures.push("lang/dir bootstrap missing");
if (!css.includes(":focus-visible")) failures.push("focus-visible missing");
if (!css.includes("button:disabled")) failures.push("disabled button style missing");

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name === "node_modules") continue;
      walk(path);
      continue;
    }
    if (!path.endsWith(".tsx")) continue;
    const text = readFileSync(path, "utf8");
    if (/<img\b(?![^>]*\balt=)/.test(text)) failures.push(`img without alt: ${path}`);
  }
}
walk(join(root, "src"));

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("a11y source checks ok");
