// Droga studenta prawdziwymi dotknięciami: wejście → okolica → nerw → gałąź z karty → wstecz → szukanie → spis → tryby. Zrzut po każdym kroku, na końcu uwagi.
//   node narzedzia/testy/droga.mjs tablet|pion|telefon|komputer dzien|noc [katalog_strony]        (ok. minuty, puść w tle)
import fs from 'fs';
import { otworz } from '../zrzuty.mjs';
const KAT = (process.env.ATLAS_SCRATCH || '/tmp/claude-0/s/560123589124/scratchpad') + '/nerw/atlas/testy'; fs.mkdirSync(KAT, { recursive: true });
const [,, ekran = 'tablet', motyw = 'dzien', strona] = process.argv, wy = KAT + '/droga', { b, p, bledy } = await otworz({ ekran, motyw, strona, wejscie: 1 }), dot = ekran !== 'komputer', W = [], zadania = [];
p.on('request', r => { if (!/^(file|data|blob):/.test(r.url()) && !r.url().startsWith('http://127.0.0.1')) W.push('ŻĄDANIE NA ZEWNĄTRZ ' + r.url()); }); p.on('requestfailed', r => W.push('NIEUDANE ŻĄDANIE ' + r.url()));
const tap = async (x, y) => dot ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
await p.evaluate(() => {
  window.napisyStan = () => { const w = innerWidth, h = innerHeight, R = [...document.querySelectorAll('.an-napisy .an-n')].filter(e => +getComputedStyle(e).opacity > .5 && e.offsetWidth && !e.closest('[hidden]')).map(e => ({ t: e.innerText.replace(/\n/g, ' '), r: e.getBoundingClientRect() })), U = [...document.querySelectorAll('.an-gora > *:not(.an-rozporka):not(.an-tytul), .an-tytul > h2, .an-karta.an-jest, .an-pod-kciuk > *, .an-gleb:not([hidden]) button')].filter(e => { for (let q = e; q && q !== document.body; q = q.parentElement) { const s = getComputedStyle(q); if (+s.opacity < .3 || s.visibility === 'hidden') return false; } return true; }).map(e => ({ t: e.className || e.tagName, r: e.getBoundingClientRect() })).filter(q => q.r.width), prz = (a, b, z = 1) => a.left < b.right - z && b.left < a.right - z && a.top < b.bottom - z && b.top < a.bottom - z, zle = [];
    R.forEach((q, i) => { for (const z of R.slice(i + 1)) if (prz(q.r, z.r, 2)) zle.push(`„${q.t}” na „${z.t}”`); for (const u of U) if (prz(q.r, u.r, 2)) zle.push(`„${q.t}” pod ${u.t}`); if (q.r.left < -1 || q.r.right > w + 1 || q.r.top < -1 || q.r.bottom > h + 1) zle.push(`„${q.t}” poza ekranem`); }); return { ile: R.length, zle, R: R.map(q => q.t) }; };
  window.stan = () => ({ wyb: a.wyb && a.wyb.klucz, okol: a.okol && a.sk ? a.okol : null, m: +a.K.m.toFixed(2), az: Math.round(a.K.az), el: Math.round(a.K.elw), tryb: a.tryb, karta: !!document.querySelector('.an-karta.an-jest'), n: napisyStan() });
  window.srodek = (sel, t) => { const e = [...document.querySelectorAll(sel)].find(q => (!t || q.innerText.replace(/\s+/g, ' ').trim().startsWith(t)) && q.getBoundingClientRect().width && +getComputedStyle(q).opacity > .3); if (!e) return null; e.scrollIntoView && e.closest('.an-karta,.an-okno') && e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  /** punkt na rurce struktury, który naprawdę widać (dotknięcie trafi w nią) */
  window.punktNerwu = id => { const w = innerWidth, h = innerHeight, o = [0, 0, 0]; const S = a.D.st.get(id), T = S && S.krz ? S.krz : []; for (let y = 90; y < h - 60; y += 7) for (let x = 20; x < w - 20; x += 7) { const e = document.elementFromPoint(x, y); if (!e || e.closest('button,.an-karta,.an-napisy .an-n')) continue; const q = a.poka ? null : a.trafienie ? a.trafienie(x, y) : null; if (q && (q.S || q).id === id) return [x, y]; } return null; };
});
let nr = 0; const krok = async (n, f, spr) => { const przed = await p.evaluate(() => stan()); const w = await f(); if (w === null) { W.push(`${n}: NIE MA CZEGO DOTKNĄĆ`); return przed; } await p.waitForTimeout(120); await p.evaluate(() => cisza()); await p.waitForTimeout(450); const po = await p.evaluate(() => stan()); const s = spr ? spr(przed, po) : null; if (s) W.push(`${n}: ${s}`); if (po.n.zle.length) W.push(`${n}: napisy: ${po.n.zle.join(' · ')}`); await p.screenshot({ path: `${wy}-${ekran}-${motyw}-${String(++nr).padStart(2, '0')}.png` }); console.log(String(nr).padStart(2), n.padEnd(34), `wyb ${po.wyb || '–'}  okolica ${po.okol || '–'}  m ${po.m}  az ${po.az}  karta ${po.karta ? 'tak' : 'nie'}  napisów ${po.n.ile}`); return po; };
const dotknij = (sel, t) => async () => { const q = await p.evaluate(([s, t]) => srodek(s, t), [sel, t]); if (!q) return null; await tap(...q); };
await krok('wejście', async () => {}, (a, b) => b.n.ile < 4 && 'za mało napisów');
if (ekran === 'telefon') { await krok('dotknięcie nazwy na postaci', dotknij('.an-napisy .an-n', 'nerwy kończyny górnej'), (a, b) => !b.okol && 'nie weszło w okolicę'); await krok('spis', dotknij('.an-gora button[aria-label^="Szukaj"]')); await krok('splot ramienny ze spisu', dotknij('.an-okno .an-wynik', 'Splot ramienny'), (a, b) => b.okol !== 'o-splot-ramienny' && 'nie weszło w okolicę'); }
else await krok('dotknięcie nazwy „splot ramienny”', dotknij('.an-napisy .an-n', 'splot ramienny'), (a, b) => b.okol !== 'o-splot-ramienny' && 'nie weszło w okolicę');
const pkt = await p.evaluate(() => { const L = a.napisy.lista().filter(q => /pachowy|mięśniowo/.test(q.t || q.n || '')); return L.map(q => [q.t || q.n, q.ax, q.ay]); }); console.log('   kropki:', JSON.stringify(pkt));
await krok('dotknięcie nerwu (nazwa)', dotknij('.an-napisy .an-n', 'n. '), (a, b) => (!b.wyb && 'nic nie wybrano') || (b.m < a.m - .02 && `wybór oddalił ${a.m} → ${b.m}`) || (!b.karta && 'brak karty'));
await krok('gałąź z karty: rozwinięcie', dotknij('.an-karta summary', 'Gałęzie'));
await krok('gałąź z karty', dotknij('.an-karta details[open] button, .an-karta details[open] a', ''), (a, b) => (b.wyb === a.wyb && 'karta nie przeszła dalej'));
await krok('wstecz (do poprzedniego nerwu)', dotknij('.an-gora button[aria-label="Wróć"]'), (a, b) => (!b.wyb || b.wyb === a.wyb) && 'nie wróciło do poprzedniego nerwu');
await krok('krzyżyk karty', dotknij('.an-karta .an-zamknij'), (a, b) => (b.wyb && 'nadal wybrane') || (b.okol !== 'o-splot-ramienny' && 'wyszło z okolicy'));
await krok('wstecz (na całą postać)', dotknij('.an-gora button[aria-label="Wróć"]'), (a, b) => (b.okol || b.m > 1.1) && 'nie wróciło na całą postać');
await krok('szukaj', dotknij('.an-gora button[aria-label^="Szukaj"]'), () => null);
await krok('wpisane „strzalkowy”', async () => { const q = await p.evaluate(() => srodek('.an-okno input')); if (!q) return null; await tap(...q); await p.keyboard.type('strzalkowy'); });
await krok('wynik szukania', dotknij('.an-okno .an-wynik', 'Nerw strzałkowy wspólny'), (a, b) => (b.wyb !== 'nerw-strzalkowy-wspolny' && 'nie wybrało: ' + b.wyb));
await krok('wstecz po szukaniu', dotknij('.an-gora button[aria-label="Wróć"]'), (a, b) => b.wyb && 'nadal wybrane');
await krok('spis', async () => { const q = await p.evaluate(() => srodek('.an-gora button[aria-label^="Szukaj"]')); if (!q) return null; await tap(...q); });
await krok('okolica ze spisu', dotknij('.an-okno .an-wynik', 'Stopa'), (a, b) => b.okol !== 'o-stopa' && 'nie weszło w stopę');
await krok('wstecz', dotknij('.an-gora button[aria-label="Wróć"]'), (a, b) => b.okol && 'nadal w okolicy');
await krok('tryb Zmysły', dotknij('.an-tryby button', 'Zmysły'), (a, b) => b.tryb !== 'zmysly' && 'tryb się nie zmienił');
await krok('tryb Układ nerwowy', dotknij('.an-tryby button', 'Układ nerwowy'), (a, b) => b.tryb !== 'uklad' && 'tryb się nie zmienił');
console.log(W.length ? 'UWAGI:\n  ' + W.join('\n  ') : 'bez uwag'); console.log(bledy.length ? 'KONSOLA:\n' + [...new Set(bledy)].join('\n') : 'konsola czysta'); await b.close();
