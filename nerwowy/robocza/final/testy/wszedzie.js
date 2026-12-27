// wszystkie główne widoki na wielu szerokościach: przepełnienie w bok, ucięty tekst, za małe cele dotyku, błędy. node wszedzie.js plik [katalog na zrzuty] [szer x wys do zrzutów]
const { chromium } = require('playwright'); const [, , f, kat, tylko] = process.argv;
const kl = (p, s) => p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(x => x.getClientRects().length); if (!e) throw new Error('nie ma ' + s); e.click(); }, s);
const W = {
  baza: async p => {}, 'baza-pytanie': async p => { await kl(p, '.lista [data-pytanie="08-3"]'); }, 'baza-obwodowy': async p => { await kl(p, '[data-czesc="1"]'); }, 'baza-brak': async p => { await p.fill('.szukaj input', 'zzz'); },
  wym: async p => { await kl(p, '#z-wymienianka'); }, 'wym-karta': async p => { await kl(p, '#z-wymienianka'); await kl(p, '[data-v="deck:z-glowa"]'); }, 'wym-odslonieta': async p => { await kl(p, '#z-wymienianka'); await kl(p, '[data-v="deck:z-glowa"]'); await p.waitForTimeout(400); await kl(p, '[data-wym=pokaz]'); },
  'wym-przeglad': async p => { await kl(p, '#z-wymienianka'); await kl(p, '[data-wym=plan]'); await p.waitForTimeout(100); await kl(p, '.wym-kratka'); },
  atlas: async p => { await kl(p, '#z-atlas'); }, notatki: async p => { await kl(p, '#z-notatki'); },
  lac: async p => { await kl(p, '#z-lacina'); }, 'lac-czaszkowe': async p => { await kl(p, '#z-lacina'); await kl(p, '#p-lacina [data-lac=czesc][data-v=obwodowy]'); await kl(p, '[data-lac=swiat][data-v=czaszkowe]'); }, 'lac-lista': async p => { await kl(p, '#z-lacina'); await kl(p, '[data-lac=lista]'); }, 'lac-szufladka': async p => { await kl(p, '#z-lacina'); await kl(p, '[data-lac=szufladka]'); },
  'lac-fiszka': async p => { await kl(p, '#z-lacina'); await kl(p, '.lac-start'); await p.waitForTimeout(1900); await kl(p, '.lac-dol .przejdz'); }
};
(async () => { const b = await chromium.launch(); let zle = 0;
  const roz = tylko ? [tylko.split('x').map(Number)] : [[360, 740], [390, 844], [599, 900], [699, 1000], [700, 1000], [834, 1194], [999, 800], [1000, 700], [1024, 768], [1180, 820], [1366, 768], [1920, 1080], [844, 390]];
  for (const [w, h] of roz) { const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: kat ? 1.5 : 1 });
    for (const [n, co] of Object.entries(W)) { const p = await c.newPage(); const bl = []; p.on('pageerror', e => bl.push(e.message)); p.on('console', m => m.type() === 'error' && bl.push(m.text()));
      await p.goto('file://' + f); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('nerwowy-umiem', '["08-1","08-4","08-5"]'); }); await p.reload(); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(60);
      try { await co(p); } catch (e) { bl.push(e.message); } await p.waitForTimeout(350);
      const r = await p.evaluate(() => { const wid = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'; const op = e => (e.className.baseVal ?? e.className) + ' „' + e.textContent.trim().slice(0, 26) + '”';
        return { szer: document.documentElement.scrollWidth - innerWidth,
          male: [...document.querySelectorAll('button,a,input')].filter(e => wid(e) && !e.disabled && e.id !== 'lac-in' && !e.closest('p')).filter(e => { const q = (e.matches('input') ? e.parentNode : e).getBoundingClientRect(); return q.height < 43.5 || q.width < 43.5; }).map(e => op(e) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 3),
          uciete: [...document.querySelectorAll('button,span,b,i,p,h1,h2,h3,li,a,small')].filter(e => wid(e) && e.textContent.trim() && !e.closest('svg') && getComputedStyle(e).display !== 'inline').filter(e => { const s = getComputedStyle(e); return (e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0 && s.clipPath === 'none' && !e.closest('.lac-lista')) || (e.getBoundingClientRect().right > innerWidth + 1); }).map(e => op(e) + ` ${e.scrollWidth}>${e.clientWidth}`).slice(0, 3),
          przyciete: [...document.querySelectorAll('button,span,b,i,p,h1,h2,h3,a,small,div')].filter(e => wid(e) && !e.children.length && e.textContent.trim() && /hidden|clip/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight && getComputedStyle(e).clipPath === 'none').map(e => op(e) + ` ${e.scrollHeight}>${e.clientHeight}`).slice(0, 3) }; });
      const ok = r.szer <= 0 && !r.male.length && !r.uciete.length && !r.przyciete.length && !bl.length; if (!ok) { zle++; console.log(`${w}x${h} ${n}`, JSON.stringify(r), bl.slice(0, 2)); }
      if (kat) await p.screenshot({ path: `${kat}/w-${w}-${n}.png` }); await p.close(); } await c.close(); }
  console.log('źle:', zle); await b.close(); })();
