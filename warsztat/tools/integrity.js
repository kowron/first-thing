// Verify that nothing but appearance changed: compare the script of the original file with the script of the new file line by line.
const fs = require('fs');
const [,, A = 'src/orig.html', B = 'build/brzuszek.html'] = process.argv;
const scr = f => { const s = fs.readFileSync(f, 'utf8'); const i = s.lastIndexOf('<script>'), j = s.lastIndexOf('</script>'); return s.slice(i + 8, j); };
const a = scr(A).split('\n'), b = scr(B).split('\n');
// longest common subsequence on lines is heavy for ~1200 long lines but fine
const setB = new Map(); b.forEach((l, i) => { if (!setB.has(l)) setB.set(l, []); setB.get(l).push(i); });
let j = 0; const removed = [], kept = [];
const usedB = new Set();
for (let i = 0; i < a.length; i++) {
  const cands = setB.get(a[i]); let hit = -1;
  if (cands) for (const c of cands) if (c >= j) { hit = c; break; }
  if (hit >= 0) { usedB.add(hit); j = hit + 1; kept.push(i); } else removed.push(i);
}
const added = []; b.forEach((l, i) => { if (!usedB.has(i)) added.push(i); });
const short = s => s.length > 150 ? s.slice(0, 110) + ' … ' + s.slice(-30) + '  (' + s.length + ' chars)' : s;
console.log('orig lines', a.length, 'new lines', b.length, 'identical', kept.length, 'changed/removed in orig', removed.length, 'new/changed in new', added.length);
console.log('--- lines of the ORIGINAL that are not in the new file verbatim:');
removed.forEach(i => console.log(String(i + 1).padStart(5), short(a[i])));
console.log('--- lines of the NEW file that are not in the original:');
added.forEach(i => console.log(String(i + 1).padStart(5), short(b[i])));
