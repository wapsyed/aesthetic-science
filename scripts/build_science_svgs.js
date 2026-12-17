// Build static Science (AAAS) style chart SVGs from the R gallery previews (assets/charts/r-previews.js).
// Usage: node scripts/build_science_svgs.js
// - recolors var(--cb-c0..c5) with the Science AAAS palette (Burnt Orange/Amber + Steel Blue/Cyan)
// - sets Science style typography: Barlow Condensed headings, Roboto Mono numeric readouts, Inter body/labels
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'assets/charts/r-previews.js'), 'utf8');
const ctx = { window: {} };
vm.runInNewContext(src, ctx);
const map = ctx.window.R_PREVIEWS;

const SCIENCE = ['#2B5C8F', '#4E89AE', '#2E9BC7', '#F28E2B', '#E67822', '#C84B11'];
const FONT_HEAD = "'Barlow Condensed', 'Roboto Condensed', 'Arial Narrow', sans-serif";
const FONT_MONO = "'Roboto Mono', 'Liberation Mono', monospace";

function extractStyle(tag) {
  const k = tag.indexOf("style='");
  if (k < 0) return null;
  const start = k + "style='".length;
  const re = /'(\s(?:[a-zA-Z-]+)=|>)/g;
  re.lastIndex = start;
  const m = re.exec(tag);
  if (!m) return null;
  return { start, end: m.index, value: tag.slice(start, m.index) };
}

function retypeset(svg) {
  return svg.replace(/<text\b[^>]*>[\s\S]*?<\/text>/g, tag => {
    const st = extractStyle(tag);
    if (!st) return tag;
    const style = st.value;
    const sizeM = style.match(/font-size:\s*([\d.]+)px/);
    const size = sizeM ? parseFloat(sizeM[1]) : 0;
    const bold = /font-weight:\s*bold/.test(style);
    const text = tag.replace(/<[^>]+>/g, '').trim();
    const numeric = /^[+\-\u2212]?[$€£]?\d[\d.,%]*\s*[%kKmM]?$/.test(text);
    let font = null;
    if (bold && size >= 11) font = FONT_HEAD;
    else if (bold && numeric) font = FONT_MONO;
    if (!font) return tag;
    const newStyle = style.replace(/font-family:[^;]*;?/i, 'font-family: ' + font + ';');
    let out = tag.slice(0, st.start) + newStyle + tag.slice(st.end);
    // let the new font set its natural width instead of squeezing into the Inter metrics
    out = out.replace(/\s+textLength='[^']*'/g, '').replace(/\s+lengthAdjust='[^']*'/g, '');
    return out;
  });
}

const outDir = path.join(root, 'assets/charts/science');
fs.mkdirSync(outDir, { recursive: true });
let n = 0;
for (const [key, svg] of Object.entries(map)) {
  let out = svg
    .replace(/var\(--cb-c(\d)\)/g, (m, i) => SCIENCE[+i])
    .replace(/var\(--cb-bg\)/g, '#FFFFFF');
  if (/var\(--cb-/.test(out)) throw new Error('unreplaced CSS var in ' + key);
  out = retypeset(out);
  fs.writeFileSync(path.join(outDir, key + '.svg'), out, 'utf8');
  n++;
}
console.log('Science SVGs written:', n, '->', outDir);
