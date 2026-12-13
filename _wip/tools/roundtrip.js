const fs = require('fs');
const R = f => fs.readFileSync('build/orig/' + f, 'utf8');
let js = R('app.js');
for (const d of ['GFX', 'DATASETS', 'NTD']) js = js.replace(`/*@@DATA:${d}@@*/`, () => R(`data-${d}.js`));
const out = [R('head.html'), '<style>', R('fonts.css'), '', '</style>', '<style>', R('app.css'), '', '</style>', '</head>', R('body.html'), '<script>', js, '</script>', '</body>', '</html>', ''].join('\n');
fs.writeFileSync('build/roundtrip.html', out);
const orig = fs.readFileSync('src/orig.html', 'utf8');
console.log('identical:', out === orig, out.length, orig.length);
if (out !== orig) { let i = 0; while (out[i] === orig[i]) i++; console.log('diff at', i, JSON.stringify(out.slice(i - 40, i + 60)), JSON.stringify(orig.slice(i - 40, i + 60))); }
