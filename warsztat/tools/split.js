// Split the original html into editable parts under build/orig/
const fs = require('fs');
const src = fs.readFileSync('src/orig.html', 'utf8');
const L = src.split('\n');
fs.mkdirSync('build/orig', { recursive: true });
// 1-based line helpers
const ln = (a, b) => L.slice(a - 1, b).join('\n');
fs.writeFileSync('build/orig/head.html', ln(1, 9));
fs.writeFileSync('build/orig/fonts.css', ln(11, 16));
fs.writeFileSync('build/orig/app.css', ln(20, 1042));
fs.writeFileSync('build/orig/body.html', ln(1045, 1055));
// script: lines 1057..2268 (between <script> and </script>)
const js = L.slice(1056, 2268);
const DATA = ['GFX', 'DATASETS', 'NTD'];
const out = js.map(line => {
  for (const d of DATA) if (line.startsWith('var ' + d + '=')) { fs.writeFileSync(`build/orig/data-${d}.js`, line); return `/*@@DATA:${d}@@*/`; }
  return line;
});
fs.writeFileSync('build/orig/app.js', out.join('\n'));
console.log('script lines', js.length, 'first:', js[0].slice(0, 40), 'last:', js[js.length - 1].slice(0, 40));
console.log(L[9], '|', L[16], '|', L[17], '|', L[18], '|', L[1042], '|', L[1043], '|', L[1055], '|', L[2268]);
