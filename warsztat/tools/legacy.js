// Extract the note-card rules verbatim from the original stylesheet -> skin/css/90-notes-legacy.css
// (the note cards must look exactly as before; everything else on the page is restyled)
const fs = require('fs');
const css = fs.readFileSync('build/orig/app.css', 'utf8');
// --- split into top-level rules (comments skipped), keep exact text
function split(src) {
  const out = []; let i = 0, n = src.length;
  while (i < n) {
    if (/\s/.test(src[i])) { i++; continue; }
    if (src.startsWith('/*', i)) { i = src.indexOf('*/', i) + 2; continue; }
    let j = i, depth = 0;
    for (; j < n; j++) {
      const ch = src[j];
      if (ch === '"' || ch === "'") { const q = ch; j++; while (j < n && src[j] !== q) { if (src[j] === '\\') j++; j++; } continue; }
      if (ch === '{') depth++;
      else if (ch === '}') { depth--; if (depth === 0) { j++; break; } }
    }
    out.push(src.slice(i, j)); i = j;
  }
  return out;
}
const LEG = /(\.nts(?![\w])|\.nts-|\.ntsb|\.ntck|\.ntu(?![\w])|\.ntu-|\.ntu0|\.ntu4|\.ntpk|\.ntpp|\.ntb(?![\w])|\.nbx|\.ntt(?![\w-])|\.ntt-sc|\.ntfig|\.fzv|\.ann(?![\w])|\.an-|\.anp(?![\w])|\.ntapp|\.old(?![\w])|\.np(?![\w]))/;
const kept = [], skippedNt = [];
function selOf(rule) { return rule.slice(0, rule.indexOf('{')).trim(); }
for (const r of split(css)) {
  const sel = selOf(r);
  if (sel.startsWith('@media')) {
    const inner = r.slice(r.indexOf('{') + 1, r.lastIndexOf('}'));
    const parts = split(inner);
    const k = parts.filter(p => LEG.test(selOf(p)));
    parts.filter(p => !LEG.test(selOf(p)) && /\.nt|\.an|\.fz/.test(selOf(p))).forEach(p => skippedNt.push(sel + ' :: ' + selOf(p)));
    if (k.length) kept.push(sel + '{' + k.join('') + '}');
  } else if (sel.startsWith('@')) { continue; }
  else if (sel === ':root' && /--ann/.test(r)) { /* handled as scoped tokens below */ }
  else if (LEG.test(sel)) kept.push(r);
  else if (/\.nt|\.an|\.fz/.test(sel)) skippedNt.push(sel);
}
// mixed selector groups: make sure every selector in a kept group is a note selector
const mixed = [];
for (const r of kept) { const s = selOf(r); if (s.startsWith('@')) continue; s.split(',').forEach(x => { if (!LEG.test(x)) mixed.push(s); }); }
const TOK = `/* ===== NOTATKI: karty notatek bez zmian. Poniżej oryginalne zmienne (tylko w zakresie kart i przeglądarki rycin) i oryginalne reguły, co do znaku. ===== */
.nts,.fzv{
  --paper:#f2efe1; --surface:#fdfbf2; --glass:rgba(253,251,242,.8);
  --ink:#1b2520; --ink2:#55605a; --ink3:#636d66; --line:#e2dfcc; --line2:#d0ccb4;
  --latin:#1e5a45; --latin-soft:#e1ede3;
  --good:#2f7d32; --good-soft:#e2f0d6; --bad:#a3173f; --bad-soft:#f8e1e7; --gold:#cf8a1c; --gold-soft:#f9edd0; --gold-ink:#8a560c; --good2:#74b868;
  --fig-art:#b5443a; --fig-ven:#3f6c9c; --fig-mix:#8a5a8c; --fig-oth:#6f7f4f; --fig-soft:#f0e2d6;
  --tis:#2c6a55; --tis2:#8fb8a4; --tis-soft:#e1ede3; --tis-deep:#1a4537; --btn:#235a47; --btn2:#2f705a;
  --serif:'Fraunces Var','Iowan Old Style','Palatino Linotype',Georgia,serif;
  --sans:'Jakarta Var',system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;
  --sh1:0 1px 2px rgba(28,42,34,.05),0 8px 22px -14px rgba(28,42,34,.24);
  --sh2:0 2px 6px rgba(28,42,34,.04),0 22px 44px -22px rgba(28,42,34,.34);
  --ease:cubic-bezier(.2,.8,.2,1); --spring:cubic-bezier(.3,1.5,.5,1);
  --ann:#b8623a; --ann-bg:#fbefe4; --ann-ln:#f1d6de;
  color:var(--ink); font:450 16.5px/1.5 var(--sans); font-variant-numeric:tabular-nums; font-stretch:normal; letter-spacing:normal; text-align:start;
}
.nts.pc-m{--pg:#1a4537;--pgb:#2c6a55;--pg2:#5d8a76;--pgbg:#eef4ec;--pgln:#c3d8c8;--pgds:#b0cbb8;--pgch:#dde9dd}
:where(.nts) h1,:where(.nts) h2,:where(.nts) h3{margin:0;line-height:1.12;font-family:var(--serif);font-weight:bold;font-stretch:normal;letter-spacing:normal;text-transform:none;color:inherit;font-optical-sizing:auto;text-wrap:balance}
:where(.nts) p{margin:0}
:where(.nts) :focus-visible{outline:2.5px solid var(--tis);outline-offset:2px;border-radius:10px}
:where(.nts) i.la,:where(.nts) .la i,:where(.nts) em.la{font-family:var(--serif);font-style:italic;font-weight:500;color:var(--latin)}
:where(.nts) .pgt{flex:none;margin-top:1px;padding:5px 8px 4px;border-radius:8px;background:var(--pgch);font:800 12.5px/1 var(--sans);color:var(--pg);white-space:nowrap}
:where(.nts) .own{display:inline-block;margin-left:6px;font:600 11px/1.2 var(--sans);font-style:normal;letter-spacing:.01em;color:var(--ink3);white-space:nowrap;vertical-align:1px}
:where(.nts) .own.sm{margin-left:5px;font:700 12px/1 var(--sans);font-variant-caps:all-small-caps;letter-spacing:.05em;color:var(--ink3);vertical-align:baseline;opacity:.92}
`;
const out = TOK + kept.join('\n') + '\n.nts{background:#fcfaf1}\n';
fs.mkdirSync('skin/css', { recursive: true });
fs.writeFileSync('skin/css/90-notes-legacy.css', out);
console.log('kept rules:', kept.length, 'bytes', out.length);
console.log('--- mixed groups (need review):', mixed.length); mixed.forEach(m => console.log('  ', m));
console.log('--- nt-ish rules NOT kept (page chrome, restyled):'); skippedNt.forEach(s => console.log('  ', s.slice(0, 150)));
