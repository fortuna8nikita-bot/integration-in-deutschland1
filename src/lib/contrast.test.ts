import assert from "node:assert/strict";
import test from "node:test";

function channel(hex: string, index: number) {
  const value = parseInt(hex.slice(1 + index * 2, 3 + index * 2), 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  return 0.2126 * channel(hex, 0) + 0.7152 * channel(hex, 1) + 0.0722 * channel(hex, 2);
}

function contrast(a: string, b: string) {
  const left = luminance(a);
  const right = luminance(b);
  return (Math.max(left, right) + 0.05) / (Math.min(left, right) + 0.05);
}

const pairs: Array<[string, string, string]> = [
  ["light text", "#1c1915", "#f3efe6"],
  ["light muted", "#5e574c", "#f3efe6"],
  ["light link", "#0c6b52", "#f3efe6"],
  ["light button", "#f4fff9", "#0c6b52"],
  ["disabled on surface", "#5e574c", "#fffdf8"],
  ["focus outline on surface", "#1c1915", "#fffdf8"],
  ["dark text", "#f6f1e8", "#141210"],
  ["dark muted", "#c8bfb2", "#141210"],
  ["dark link", "#3dbe96", "#141210"],
  ["dark button", "#06281c", "#3dbe96"],
];

test("theme tokens and render states meet WCAG 2.1 AA contrast 4.5:1", () => {
  const renderStates: Array<[string, string, string]> = [
    ["light hover text", "#06281c", "#dff3eb"],
    ["light focus text", "#1c1915", "#fffdf8"],
    ["light disabled text", "#504a42", "#e8e2d7"],
    ["dark hover text", "#dff7ed", "#1e4f3f"],
    ["dark focus text", "#f6f1e8", "#26221e"],
    ["dark disabled text", "#c8bfb2", "#29251f"],
  ];
  for (const [name, foreground, background] of [...pairs, ...renderStates]) {
    assert.ok(contrast(foreground, background) >= 4.5, name);
  }
});
