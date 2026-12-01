// Verifies WCAG contrast for the brand palette pairings actually used in the UI.
// Run: node scripts/check-contrast.mjs
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
const colors = Object.fromEntries([...css.matchAll(/--color-([\w-]+):\s*(#[a-f\d]{6});/gi)]
  .map(([, name, value]) => [name, value]));
const white = "#ffffff";

const hex = (h) => h.replace("#", "").match(/../g).map((x) => parseInt(x, 16) / 255);
const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const lum = (h) => { const [r, g, b] = hex(h).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

const pairs = [
  // [foreground, background, usage, minimum]
  [white, colors.teal, "white on teal", 4.5],
  [colors.yellow, colors.teal, "yellow on teal", 4.5],
  [white, colors["orange-deep"], "white on orange-deep (buttons)", 4.5],
  [white, colors["orange-deeper"], "white on orange-deep hover", 4.5],
  [colors["orange-deep"], colors.cream, "orange-deep link on cream", 4.5],
  [colors["orange-deep"], white, "orange-deep link on white", 4.5],
  [colors.ink, colors.cream, "charcoal on cream", 4.5],
  [colors.ink, colors.beige, "charcoal on beige", 4.5],
  [colors["ink-muted"], colors.cream, "grey on cream", 4.5],
  [colors["ink-muted"], white, "grey on white", 4.5],
  [colors["ink-muted-strong"], colors.beige, "muted-strong on beige", 4.5],
  [colors["orange-deeper"], colors.beige, "orange-deeper text on beige", 4.5],
  [colors["orange-deeper"], "#FFF0E5", "orange-deeper link in error summary", 4.5],
  [colors["teal-muted"], colors.teal, "teal-muted text on teal", 4.5],
  [white, colors["teal-secondary"], "white on secondary teal", 4.5],
  [colors.ink, colors.orange, "ink on burnt orange", 4.5],
  [colors.ink, colors.yellow, "ink on warm gold", 4.5],
  [colors.focus, colors.cream, "focus outline on cream", 3],
  [colors.focus, colors.beige, "focus outline on beige", 3],
  [colors.focus, colors.teal, "focus outline on teal", 3],
];
let fail = 0;
for (const [fg, bg, label, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) fail++;
  console.log(`${ok ? "PASS" : "FAIL"}  ${r.toFixed(2).padStart(5)} : 1  ${label}`);
}
process.exit(fail ? 1 : 0);
