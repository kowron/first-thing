// node tools/artclear.js <html> [widths] [margin]
// True-shape test: does any painted piece of the poster art lie under (or within <margin> px of) a line of poster text?
// Uses hit-testing on the real SVG geometry (not bounding boxes). Scenes: Latin home for every world (LA + EN), notes, Wiaderko list.
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const html = process.argv[2]; const widths = (process.argv[3] || '320,340,360,375,390,412,430,480,560,600,700,768,820,900,1040,1280,1440,1920').split(',').map(Number); const M = +(process.argv[4] || 5);
  const b = await chromium.launch(); let bad = 0, n = 0;
  const probe = (M) => { const lead = document.querySelector('.lead'); if (!lead) return null; const wyc = lead.querySelector('.wyc'); if (!wyc) return { none: 1 };
    const st = document.createElement('style'); st.textContent = '.wyc,.wyc *{pointer-events:auto!important}.lead>*:not(.wyc),.top,#top,.dock{pointer-events:none!important}'; document.head.appendChild(st);
    const hits = {}; const tw = document.createTreeWalker(lead, NodeFilter.SHOW_TEXT); let t;
    while ((t = tw.nextNode())) { if (!t.nodeValue.trim() || wyc.contains(t)) continue; const pe = t.parentElement; if (!pe || getComputedStyle(pe).visibility === 'hidden') continue; if (pe.closest('.tiles')) continue;
      const rg = document.createRange(); rg.selectNodeContents(t);
      for (const r of rg.getClientRects()) { if (r.width < 2 || r.bottom < 0 || r.top > innerHeight) continue;
        for (let y = r.top - M; y <= r.bottom + M; y += 3) for (let x = r.left - M; x <= r.right + M; x += 3) { if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
          let pc = null; for (const e of document.elementsFromPoint(x, y)) { if (e.classList && e.classList.contains('wyp')) continue; const c = e.closest && e.closest('.wyp'); if (c) { pc = c; break; } } if (pc) { const k = (pe.tagName.toLowerCase() + (pe.className && typeof pe.className === 'string' ? '.' + pe.className.split(' ')[0] : '')) + ' "' + t.nodeValue.trim().slice(0, 22) + '" <- ' + pc.getAttribute('class').replace('wyp ', ''); hits[k] = (hits[k] || 0) + 1; } } } }
    st.remove(); return { hits }; };
  for (const w of widths) { const mobile = w < 700; const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: mobile, isMobile: mobile }); const p = await ctx.newPage();
    for (const lang of ['la', 'en']) {
      await p.addInitScript(l => { try { localStorage.setItem('naczyniarum:lang', l); } catch (e) {} }, lang);
      await p.goto('file://' + path.resolve(html)); await p.waitForTimeout(700);
      const scenes = [];
      const click = async s => { const e = await p.$(s); if (!e) return false; if (!(await e.isVisible())) return false; await e.evaluate(x => x.click()); return true; };
      // notes
      if (await click('#t-notatki')) { await p.waitForTimeout(2300); scenes.push(['notes', await p.evaluate(probe, M)]); }
      // wiaderko (phone: one tab; desktop: two)
      for (const id of ['#t-bazum', '#t-bazum-pok', '#t-bazum-mp']) if (await click(id)) { await p.waitForTimeout(2300); scenes.push([id, await p.evaluate(probe, M)]); }
      if (await click('#t-wym')) { await p.waitForTimeout(2300); scenes.push(['wym', await p.evaluate(probe, M)]); }
      if (await click('#t-lacina')) { await p.waitForTimeout(600); const nt = await p.$$eval('.tiles .tile', x => x.length);
        for (let i = 1; i <= Math.max(1, nt); i++) { if (nt) { await p.$eval('.tiles .tile:nth-child(' + i + ')', x => x.click()); } await p.waitForTimeout(2300); scenes.push(['lacina' + i, await p.evaluate(probe, M)]); } }
      for (const [name, r] of scenes) { n++; const h = r && r.hits ? Object.entries(r.hits) : []; if (h.length) { bad++; console.log(w, lang, name, h.map(([k, v]) => k + ' ×' + v).join('  |  ')); } }
    }
    await ctx.close(); }
  console.log('scenes checked', n, 'with art under/near text', bad, '(margin ' + M + 'px)'); await b.close();
})();
