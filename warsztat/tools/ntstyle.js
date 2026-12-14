// Compare computed styles of every element (and ::before/::after) inside note cards: original vs candidate.
// usage: node tools/ntstyle.js [candidate.html] [--widths=390,1440] [--lang=la]
const { chromium } = require('playwright'); const path = require('path');
const args = process.argv.slice(2);
const opt = (n, d) => { const a = args.find(x => x.startsWith('--' + n + '=')); return a ? a.slice(n.length + 3) : d; };
const CAND = path.resolve(args.find(a => !a.startsWith('--')) || 'build/brzuszek.html');
const ORIG = path.resolve(opt('orig', 'src/orig.html'));
const WIDTHS = opt('widths', '390,1440').split(',').map(Number);
const LANG = opt('lang', 'la');
async function grab(b, file, w) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, hasTouch: w < 700, isMobile: w < 700 });
  const p = await ctx.newPage();
  await p.addInitScript(l => { try { localStorage.setItem('naczyniarum:lang', l); } catch (e) {} }, LANG);
  await p.goto('file://' + file + '#notatki'); await p.waitForTimeout(1800);
  const r = await p.evaluate(() => {
    const out = [];
    const desc = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (e.className && typeof e.className === 'string' ? '.' + e.className.trim().split(/\s+/).join('.') : '');
    const dump = (e, ps) => { const cs = getComputedStyle(e, ps || null); if (ps && (cs.content === 'none' || cs.content === 'normal')) return null; const o = {}; for (let i = 0; i < cs.length; i++) { const k = cs[i]; o[k] = cs.getPropertyValue(k); } return o; };
    document.querySelectorAll('section.nts').forEach(sec => {
      [sec, ...sec.querySelectorAll('*')].forEach((e, i) => {
        const pth = sec.id + ' > ' + desc(e) + ' [' + i + ']';
        out.push([pth, dump(e)]);
        for (const ps of ['::before', '::after']) { const d = dump(e, ps); if (d) out.push([pth + ps, d]); }
      });
    });
    return out;
  });
  await ctx.close(); return r;
}
(async () => {
  const b = await chromium.launch(); let bad = 0;
  for (const w of WIDTHS) {
    const A = await grab(b, ORIG, w), B = await grab(b, CAND, w);
    console.log('width', w, 'entries', A.length, B.length);
    const n = Math.min(A.length, B.length); const seen = {};
    for (let i = 0; i < n; i++) {
      if (A[i][0] !== B[i][0]) { console.log('  STRUCTURE differs at', i, A[i][0], '|', B[i][0]); bad++; break; }
      const a = A[i][1], c = B[i][1];
      for (const k of Object.keys(a)) if (a[k] !== c[k]) {
        const key = k + '|' + a[k] + '|' + c[k]; seen[key] = seen[key] || { n: 0, ex: A[i][0] }; seen[key].n++; bad++;
      }
    }
    const keys = Object.keys(seen).sort((x, y) => seen[y].n - seen[x].n);
    for (const k of keys.slice(0, 60)) { const [p, x, y] = k.split('|'); console.log('  ' + p + ': orig=' + x.slice(0, 90) + '  new=' + y.slice(0, 90) + '  ×' + seen[k].n + '  e.g. ' + seen[k].ex); }
    if (keys.length > 60) console.log('  … and', keys.length - 60, 'more kinds');
  }
  await b.close(); console.log(bad ? 'DIFFERENCES: ' + bad : 'computed styles identical'); process.exit(bad ? 1 : 0);
})();
