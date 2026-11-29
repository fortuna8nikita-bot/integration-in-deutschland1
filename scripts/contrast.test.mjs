// WCAG 2.1 AA contrast (>= 4.5:1) for every text/background pair the UI uses,
// in all three themes, read straight from src/styles.css.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");

function tokens(selector) {
  const start = css.indexOf(selector);
  const block = css.slice(css.indexOf("{", start) + 1, css.indexOf("}", start));
  return Object.fromEntries([...block.matchAll(/--color-([\w-]+):\s*(#[0-9a-f]{3,6})/gi)].map((m) => [m[1], m[2]]));
}

function luminance(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const PAIRS = [
  ["fg", "bg"], ["fg", "surface"], ["fg", "soft"], ["fg", "mark"],
  ["muted", "bg"], ["muted", "surface"], ["muted", "soft"],
  ["primary", "bg"], ["primary", "surface"], ["primary", "soft"],
  ["primary-fg", "primary"],
  ["warn", "warn-bg"], ["ok", "ok-bg"],
];

const light = tokens("@theme");
const themes = {
  light,
  dark: { ...light, ...tokens("html.dark {") },
  contrast: { ...light, ...tokens("html.contrast {") },
};

for (const [name, colors] of Object.entries(themes)) {
  test(`contrast: ${name} theme`, () => {
    for (const [fg, bg] of PAIRS) {
      const value = ratio(colors[fg], colors[bg]);
      assert.ok(value >= 4.5, `${name}: ${fg} on ${bg} = ${value.toFixed(2)}:1`);
    }
  });
}
