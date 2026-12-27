// które reguły CSS spowalniają przeliczanie stylów odsłoniętej karty: usuwa po jednej grupie i mierzy
const { chromium } = require('playwright'); const f = process.argv[2];
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, hasTouch: true }); const p = await c.newPage();
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); await p.click('#z-wymienianka'); await p.waitForTimeout(300); await p.click('[data-v="deck:z-glowa"]'); await p.waitForTimeout(500); await p.evaluate(() => document.querySelector('[data-wym=pokaz]').click()); await p.waitForTimeout(1200);
  const w = await p.evaluate(() => {
    const art = document.querySelector('.wym-karta'); let n = 0;
    const mierz = (ile = 24) => { const d = []; for (let i = 0; i < ile; i++) { const t = performance.now(); art.style.setProperty('--sk', 1 + (++n % 2)*.001); getComputedStyle(art.querySelector('.wym-nr')).color; art.offsetHeight; d.push(performance.now() - t); } d.sort((a, b) => a - b); return d[d.length >> 1]; };
    mierz(40); const baza = mierz(40); const wyn = [];
    [...document.styleSheets].forEach((s, i) => { s.disabled = true; mierz(6); wyn.push(['arkusz ' + i + ' (' + s.cssRules.length + ' reguł) wyłączony', mierz()]); s.disabled = false; mierz(6); });
    return { baza, wyn, el: art.querySelectorAll('*').length };
  });
  console.log('elementów', w.el, 'przeliczenie [ms]', w.baza.toFixed(1)); for (const [k, v] of w.wyn) console.log(' ', k, v.toFixed(1));
  // połowienie: reguły usuwane pojedynczo z najwolniejszego arkusza
  const r = await p.evaluate(() => {
    const art = document.querySelector('.wym-karta'); let n = 0;
    const mierz = (ile = 10) => { const d = []; for (let i = 0; i < ile; i++) { const t = performance.now(); art.style.setProperty('--sk', 1 + (++n % 2)*.001); getComputedStyle(art.querySelector('.wym-nr')).color; art.offsetHeight; d.push(performance.now() - t); } d.sort((a, b) => a - b); return d[d.length >> 1]; };
    const plaskie = []; const zbierz = (g, s) => { for (let i = 0; i < g.cssRules.length; i++) { const r = g.cssRules[i]; if (r.selectorText) plaskie.push([g, r]); else if (r.cssRules) zbierz(r, s); } }; [...document.styleSheets].forEach(s => zbierz(s)); mierz(30); const baza = mierz(30), wyn = [];
    for (const [g, r] of plaskie) { let pasuje = false; try { pasuje = [art, ...art.querySelectorAll('*')].some(e => e.matches(r.selectorText.replace(/::[\w-]+/g, ''))); } catch { pasuje = true; } if (!pasuje) continue; const i = [...g.cssRules].indexOf(r), t = r.cssText; g.deleteRule(i); mierz(3); const m = mierz(); g.insertRule(t, i); wyn.push([+(baza - m).toFixed(2), t.slice(0, 110)]); }
    return { baza, wyn: wyn.sort((a, b) => b[0] - a[0]).slice(0, 14) };
  });
  console.log('baza', r.baza.toFixed(1)); for (const x of r.wyn) console.log(' -', x[0], x[1]);
  await b.close(); })();
