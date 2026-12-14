// Inject clearly-fake sample data (tools/mockdata.js) into a copy of the page so empty views render.
// Usage: node tools/mock.js <in.html> <out.html>
const fs = require('fs');
const path = require('path');
const M = require('./mockdata');

const [, , inp, out] = process.argv;
if (!inp || !out) { console.error('usage: node tools/mock.js <in.html> <out.html>'); process.exit(2); }
let html = fs.readFileSync(inp, 'utf8');
const lines = html.split('\n');

function findLine(re, what) {
  const idx = [];
  lines.forEach((l, i) => { if (re.test(l)) idx.push(i); });
  if (idx.length !== 1) { console.error(`mock: expected exactly one line for ${what}, found ${idx.length}`); process.exit(1); }
  return idx[0];
}
function replaceExact(text, what) {
  const i = findLine(new RegExp('^\\s*' + text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$'), what);
  return i;
}

const iBZE = replaceExact('var BZE={};', 'BZE');
const iWYE = replaceExact('var WYE={"WE":{},"WDE":{},"WN":{}};', 'WYE');
const iWYD = replaceExact('var WYD={"secs":[]};', 'WYD');
const iBZD = findLine(/^\s*var BZD=\{.*\};\s*$/, 'BZD');

const bzdSrc = lines[iBZD].trim().replace(/^var BZD=/, '').replace(/;$/, '');
let BZD;
try { BZD = JSON.parse(bzdSrc); } catch (e) { console.error('mock: BZD line is not JSON: ' + e.message); process.exit(1); }
if (!Array.isArray(BZD.cats) || !Array.isArray(BZD.q)) { console.error('mock: BZD has no cats/q'); process.exit(1); }
if (BZD.q.length) console.error(`mock: note: input already has ${BZD.q.length} questions; replacing them with mock data`);

const cats = BZD.cats.concat(M.extraCats.filter(c => !BZD.cats.some(x => x.id === c.id)));
const byId = {}; cats.forEach(c => { byId[c.id] = c; });
const q = M.questions.map(x => {
  const c = byId[x.cat];
  if (!c) { console.error('mock: question ' + x.id + ' has unknown category ' + x.cat); process.exit(1); }
  return Object.assign({ pc: c.pc }, x);
});
// keep questions grouped in category order (the app lists them in BZD.q order within each category)
const catOrder = cats.map(c => c.id);
q.sort((a, b) => catOrder.indexOf(a.cat) - catOrder.indexOf(b.cat));
const missing = BZD.cats.filter(c => !q.some(x => x.cat === c.id)).map(c => c.id);
if (missing.length) console.error('mock: warning: categories without mock questions: ' + missing.join(', '));

const J = o => JSON.stringify(o).replace(/<\/script/gi, '<\\/script');
const ind = s => lines[s].match(/^\s*/)[0];
lines[iBZE] = ind(iBZE) + 'var BZE=' + J(M.bze) + ';';
lines[iBZD] = ind(iBZD) + 'var BZD=' + J({ cats, q, sys: BZD.sys }) + ';';
lines[iWYE] = ind(iWYE) + 'var WYE=' + J(M.wye) + ';';
lines[iWYD] = ind(iWYD) + 'var WYD=' + J(M.wyd) + ';';

fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
fs.writeFileSync(out, lines.join('\n'));
const nd = M.wyd.secs.reduce((a, s) => a + s.decks.length, 0), nc = M.wyd.secs.reduce((a, s) => a + s.decks.reduce((b, d) => b + d.cards.length, 0), 0);
console.log(`mock: ${out}: ${q.length} questions in ${cats.length} categories, ${M.wyd.secs.length} wym sections / ${nd} decks / ${nc} cards`);
