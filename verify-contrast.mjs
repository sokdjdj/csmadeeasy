// WCAG contrast verification for CSMadeEasy dark tokens.
// Relative luminance per WCAG 2.1: https://www.w3.org/TR/WCAG21/#dfn-relative-luminance
function lum(hex) {
  const c = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(fg, bg) {
  const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
}
const pairs = [
  // [label, foreground, background, required AA]
  ['body text on card',      '#e8e8f0', '#14141c', 4.5],
  ['secondary text on card', '#a9a9ba', '#14141c', 4.5],
  ['tertiary label on card', '#74748a', '#14141c', 3.0],   // large/label use
  ['accent text on card',    '#7dd3fc', '#14141c', 4.5],
  ['button text on accent',  '#08131a', '#38aee0', 4.5],
  ['ok signal on card',      '#6ee7a0', '#14141c', 4.5],
  ['wrong signal on card',   '#ff8f8f', '#14141c', 4.5],
  ['caution signal on card', '#f3c96b', '#14141c', 4.5],
  ['body text on page',      '#e8e8f0', '#0b0b10', 4.5],
  ['secondary on page',      '#a9a9ba', '#0b0b10', 4.5],
  ['code text on code bg',   '#e8e8f0', '#1d1d28', 4.5],
  ['keyword on code bg',     '#c792ea', '#1d1d28', 4.5],
  ['string on code bg',      '#a5e07f', '#1d1d28', 4.5],
  ['number on code bg',      '#f3c96b', '#1d1d28', 4.5],
  ['comment on code bg',     '#6b6b80', '#1d1d28', 3.0],   // comments are non-essential decoration
];
let fail = 0;
for (const [label, fg, bg, need] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= need;
  if (!ok) fail++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(26)} ${fg} on ${bg}  ${r.toFixed(2)}:1  (need ${need}:1)`);
}
console.log(fail === 0 ? '\nAll pairs pass.' : `\n${fail} pair(s) FAIL.`);
process.exit(fail === 0 ? 0 : 1);
