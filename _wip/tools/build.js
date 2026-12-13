// Assemble build/brzuszek.html from: new head/body/css/js + original fonts + original data lines.
const fs = require('fs');
const path = require('path');
const R = f => fs.readFileSync(f, 'utf8');
const b64 = f => fs.readFileSync(f).toString('base64');

// --- fonts: original (verbatim) + display face
const R_LAT = 'U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2010-2027,U+2030-203A,U+2044,U+20AC,U+2122,U+2190-2195,U+2212,U+2215';
const R_PL = 'U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C';
const DV = process.env.DISPLAY_VARIANT || 'b';
const stretch = DV === 'b' ? 'font-stretch:75% 100%;' : '';
const face = (file, range) => `@font-face{font-family:'Bricolage Var';font-style:normal;font-weight:200 800;${stretch}font-display:swap;src:url(data:font/woff2;base64,${b64(file)}) format('woff2');unicode-range:${range}}`;
const fontsExtra = [face(`fonts/bg-${DV}-lat.woff2`, R_LAT), face(`fonts/bg-${DV}-pl.woff2`, R_PL)].join('\n');

// --- data
function dataLine(name) {
  let line = R(`build/orig/data-${name}.js`);
  if (name === 'GFX') {
    // drop the three engraved hero plates (no longer rendered); keep everything else as is
    const js = line.slice('var GFX='.length).replace(/;\s*$/, '');
    const g = JSON.parse(js);
    const kept = {};
    for (const k of Object.keys(g)) if (!/^hero-/.test(k)) kept[k] = g[k];
    line = 'var GFX=' + JSON.stringify(kept).replace(/<\//g, '<\\/') + ';';
  }
  return line;
}
let js = R('build/new/app.js');
for (const d of ['GFX', 'DATASETS', 'NTD']) {
  if (!js.includes(`/*@@DATA:${d}@@*/`)) throw new Error('missing placeholder ' + d);
  js = js.replace(`/*@@DATA:${d}@@*/`, () => dataLine(d));
}
const cssDir = 'build/new/css';
const css = fs.readdirSync(cssDir).filter(f => f.endsWith('.css')).sort().map(f => R(path.join(cssDir, f)).replace(/\s+$/, '')).join('\n');
const out = [R('build/new/head.html'), '<style>', R('build/orig/fonts.css'), fontsExtra, '</style>', '<style>', css, '</style>', '</head>', R('build/new/body.html'), '<script>', js, '</script>', '</body>', '</html>', ''].join('\n');
const dest = process.argv[2] || 'build/brzuszek.html';
fs.writeFileSync(dest, out);
console.log('built', dest, (Buffer.byteLength(out) / 1024).toFixed(0) + ' KB', 'css', (css.length / 1024).toFixed(1) + ' KB');
