// Okolica z widokami (mózgowie, rdzeń, narządy zmysłów) prawdziwymi dotknięciami: postać → okolica → każdy widok z przełącznika → każdy węzeł nici → dotknięcie bryły → karta → wstecz → szukanie → powrót na postać.
// Po każdym kroku sprawdza: napisy nie nachodzą na siebie ani na przyciski, mieszczą się na ekranie, jest ich tyle, ile trzeba; wypisuje trójkąty i polecenia rysowania. Zrzut każdego kroku, na końcu uwagi.
//   node narzedzia/testy/widoki.mjs o-jadra-podstawne tablet|pion|telefon|komputer dzien|noc [katalog_strony] [--nazwa mózgowie] [--szukaj przedmurze]        (ok. minuty, puść w tle)
import fs from 'fs';
import { otworz, arkusz, EK } from '../zrzuty.mjs';
const ar = process.argv.slice(2), opc = {}; for (let i = ar.length - 2; i >= 0; i--) if (ar[i].startsWith('--')) { opc[ar[i].slice(2)] = ar[i + 1]; ar.splice(i, 2); }
const [okolica, ekran = 'tablet', motyw = 'dzien', strona] = ar, KAT = (process.env.ATLAS_SCRATCH || '/tmp/claude-0/s/560123589124/scratchpad') + '/nerw/atlas/testy'; fs.mkdirSync(KAT, { recursive: true });
const { b, p, bledy } = await otworz({ ekran, motyw, strona, wejscie: 1 }), dot = ekran !== 'komputer', W = [], Z = [], tap = async (x, y) => dot ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
p.on('request', r => { if (!/^(file|data|blob):/.test(r.url()) && !r.url().startsWith('http://127.0.0.1')) W.push('ŻĄDANIE NA ZEWNĄTRZ ' + r.url()); }); p.on('requestfailed', r => W.push('NIEUDANE ŻĄDANIE ' + r.url()));
await p.evaluate(() => {
  const widac = e => { for (let q = e; q && q !== document.body; q = q.parentElement) { const s = getComputedStyle(q); if (+s.opacity < .3 || s.visibility === 'hidden' || s.display === 'none') return false; } return true; }, prz = (a, b, z) => a.left < b.right - z && b.left < a.right - z && a.top < b.bottom - z && b.top < a.bottom - z;
  window.stan = () => { const w = innerWidth, h = innerHeight, zle = [], R = [...document.querySelectorAll('.an-napisy .an-n')].filter(e => +getComputedStyle(e).opacity > .5 && e.offsetWidth && widac(e)).map(e => ({ t: e.innerText.replace(/\n/g, ' '), r: e.getBoundingClientRect() })), U = [...document.querySelectorAll('.an-gora > *:not(.an-rozporka):not(.an-tytul), .an-tytul > h2, .an-karta.an-jest, .an-pod-kciuk > *, .an-gleb:not([hidden]) button, .an-widoki:not([hidden]), .an-rozsun:not([hidden])')].filter(widac).map(e => ({ t: e.className || e.tagName, r: e.getBoundingClientRect() })).filter(q => q.r.width);
    R.forEach((q, i) => { for (const z of R.slice(i + 1)) if (prz(q.r, z.r, 2)) zle.push(`„${q.t}” na „${z.t}”`); for (const u of U) if (prz(q.r, u.r, 2)) zle.push(`„${q.t}” pod ${u.t}`); if (q.r.left < -1 || q.r.right > w + 1 || q.r.top < -1 || q.r.bottom > h + 1) zle.push(`„${q.t}” poza ekranem`); });
    const d = a.diag(), v = a.widokTeraz && a.widokTeraz(); return { wyb: a.wyb && a.wyb.klucz, okol: a.okol && a.sk ? a.okol : null, widok: v && v.id, wezel: a.wezelGl().id, m: +a.K.m.toFixed(2), karta: !!document.querySelector('.an-karta.an-jest'), n: R.map(q => q.t), zle, tr: d.trojkatyKlatki, wyw: d.wywolan }; };
  window.srodek = (sel, t) => { const e = [...document.querySelectorAll(sel)].find(q => (!t || q.innerText.replace(/\s+/g, ' ').trim().toLowerCase().startsWith(t.toLowerCase())) && q.getBoundingClientRect().width && +getComputedStyle(q).opacity > .3); if (!e) return null; if (e.closest('.an-karta,.an-okno')) e.scrollIntoView({ block: 'nearest' }); else if (e.closest('.an-widoki')) e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  /** punkt ekranu, w którym dotknięcie trafi w bryłę: [x, y, struktura] */
  window.nalezy = () => { const d = [...document.querySelectorAll('.an-karta details[open]')].find(d => d.querySelector('summary')?.innerText.trim().toLowerCase().startsWith('należy do')), e = d && d.querySelector('button, a'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; };
  window.punktBryly = (bez = []) => { const w = innerWidth, h = innerHeight, L = []; for (let y = 120; y < h - 90; y += 12) for (let x = 30; x < w - 30; x += 12) { const e = document.elementFromPoint(x, y); if (!e || e.closest('button,.an-karta,.an-widoki,.an-gleb')) continue; const B = a.trafBryle(x, y), S = B && B.wl && !B.baza && a.brylaStruktura(B); if (S && !bez.includes(S)) L.push([x, y, S]); } const n = new Map(); for (const q of L) n.set(q[2], (n.get(q[2]) || 0) + 1); const naj = [...n].sort((p, q) => q[1] - p[1])[0]; if (!naj) return null; const T = L.filter(q => q[2] === naj[0]); return T[T.length >> 1]; };
});
let nr = 0; const krok = async (n, f, spr) => { const przed = await p.evaluate(() => stan()), t = Date.now(), w = await f(); if (w === null) { W.push(`${n}: NIE MA CZEGO DOTKNĄĆ`); return przed; } await p.waitForTimeout(150); await p.evaluate(() => cisza(30000)); await p.waitForTimeout(400); const po = await p.evaluate(() => stan()), s = spr ? spr(przed, po) : null; if (s) W.push(`${n}: ${s}`); if (po.zle.length) W.push(`${n}: napisy: ${po.zle.join(' · ')}`); Z.push(await p.screenshot()); console.log(String(++nr).padStart(2), n.padEnd(36), `wyb ${po.wyb || '–'} · widok ${po.widok || '–'} · ${po.wezel} · ×${po.m} · ${(po.tr / 1000).toFixed(0)} tys. tr. · ${po.wyw} poleceń · napisów ${po.n.length}: ${po.n.join(', ')}`.slice(0, 300)); return po; };
const dotknij = (sel, t) => async () => { const q = await p.evaluate(([s, t]) => srodek(s, t), [sel, t]); if (!q) return null; await p.waitForTimeout(120); const r = await p.evaluate(([s, t]) => srodek(s, t), [sel, t]) || q; await tap(...r); }, wstecz = dotknij('.an-gora button[aria-label="Wróć"]');
await krok('wejście', async () => {}); const nazwa = opc.nazwa;
if (nazwa && await p.evaluate(t => !!srodek('.an-napisy .an-n', t), nazwa)) await krok(`dotknięcie nazwy „${nazwa}”`, dotknij('.an-napisy .an-n', nazwa), (x, y) => y.okol !== okolica && 'nie weszło w okolicę: ' + y.okol);
else { const t = await p.evaluate(o => { const q = a.D.spis.okolice[o]; return q.podstawa && q.kr ? q.kr : q.n.split(' – ')[0]; }, okolica); await krok('spis', dotknij('.an-gora button[aria-label^="Szukaj"]')); await krok(`„${t}” ze spisu`, dotknij('.an-okno .an-wynik', t), (x, y) => y.okol !== okolica && 'nie weszło w okolicę: ' + y.okol); }
const wezly = await p.evaluate(() => a.wezlyGl().map(w => [w.id, w.n])), start = await p.evaluate(() => a.wezelGl().id), widoki = await p.evaluate(() => a.widokiOkolicy().map(w => [w.id, w.n, !!w.ciecie])), min = ekran === 'telefon' ? 3 : 3;
for (const [id, n] of wezly) if (id !== start) await krok(`nić: ${n}`, dotknij(`.an-gleb button[data-w="${id}"]`, ''), (x, y) => (y.wezel !== id && 'węzeł się nie zmienił') || (y.n.length < 2 && 'za mało napisów')); if (wezly.length > 1) await krok('nić: z powrotem', dotknij(`.an-gleb button[data-w="${start}"]`, ''));
for (const [id, n] of widoki.slice(1)) await krok(`widok „${n}”`, dotknij(`.an-widoki button[data-w="${id}"]`, ''), (x, y) => (y.widok !== id && 'widok się nie zmienił') || (y.n.length < min && 'za mało napisów'));
const naBryle = n => krok(n, async () => { const q = await p.evaluate(() => punktBryly()); if (!q) return null; await tap(q[0], q[1]); }, (x, y) => (!y.wyb && 'nic nie wybrano') || (!y.karta && 'brak karty') || (y.widok !== x.widok && `widok zmienił się na ${y.widok}`));
if (widoki.some(w => w[2])) { await naBryle('dotknięcie pola na przekroju'); await krok('krzyżyk karty', dotknij('.an-karta .an-zamknij'), (x, y) => y.wyb && 'nadal wybrane'); }
if (widoki.length > 1) await krok(`widok „${widoki[0][1]}”`, dotknij(`.an-widoki button[data-w="${widoki[0][0]}"]`, ''), (x, y) => y.widok !== widoki[0][0] && 'widok się nie zmienił');
// „Należy do” mają nie wszystkie struktury (ścięty pień nie ma), więc dotykamy kolejnych brył, w razie potrzeby w kolejnych widokach, aż któraś je ma; gdy żadna – krok pomijamy bez błędu
let zNalezy = false;
await krok('dotknięcie bryły', async () => {
  const uspokoj = async () => { await p.waitForTimeout(150); await p.evaluate(() => cisza(30000)); }, zamknij = async () => { if (await p.evaluate(() => stan().karta)) { await dotknij('.an-karta .an-zamknij')(); await uspokoj(); } };
  const tu = await p.evaluate(() => stan().widok), przelacz = async w => { await zamknij(); if (await dotknij(`.an-widoki button[data-w="${w}"]`, '')() === null) return false; await uspokoj(); return true; };
  let dotkniete = 0;
  for (const w of [tu, ...widoki.map(q => q[0]).filter(q => q !== tu)]) {
    if (w !== tu && !await przelacz(w)) continue;
    for (const bylo = []; bylo.length < 6 && !zNalezy;) {
      await zamknij(); const q = await p.evaluate(b => punktBryly(b), bylo); if (!q) break;
      bylo.push(q[2]); dotkniete++; await tap(q[0], q[1]); await uspokoj(); zNalezy = await p.evaluate(() => !!nalezy());
    }
    if (zNalezy) break;
  }
  if (!dotkniete) return null;
  if (!zNalezy) { if (widoki.length > 1) await przelacz(tu); await zamknij(); const q = await p.evaluate(() => punktBryly()); if (q) await tap(q[0], q[1]); }
}, (x, y) => (!y.wyb && 'nic nie wybrano') || (!y.karta && 'brak karty'));
if (zNalezy) {
  await krok('„Należy do” z karty', async () => { await p.evaluate(() => nalezy()); await p.waitForTimeout(150); const q = await p.evaluate(() => nalezy()); if (!q) return null; await tap(...q); }, (x, y) => y.wyb === x.wyb && 'karta nie przeszła dalej');
  await krok('wstecz', wstecz, (x, y) => y.wyb === x.wyb && 'nie wróciło do poprzedniej struktury');
} else console.log('„Należy do”: żadna z dotkniętych struktur go nie ma – krok pominięty');
await krok('wstecz (zamyka kartę)', wstecz, (x, y) => (y.wyb && 'nadal wybrane') || (y.okol !== okolica && 'wyszło z okolicy'));
if (opc.szukaj) { await krok('szukaj', dotknij('.an-gora button[aria-label^="Szukaj"]')); await krok(`wpisane „${opc.szukaj}”`, async () => { const q = await p.evaluate(() => srodek('.an-okno input')); if (!q) return null; await tap(...q); await p.keyboard.type(opc.szukaj); }); await krok('wynik szukania', dotknij('.an-okno .an-wynik', opc.szukaj), (x, y) => (!y.wyb && 'nic nie wybrano') || (y.okol !== okolica && 'inna okolica: ' + y.okol)); await krok('wstecz po szukaniu', wstecz, (x, y) => y.wyb && 'nadal wybrane'); }
await krok('wstecz na postać', wstecz, (x, y) => y.okol && 'nadal w okolicy');
if (opc.szukaj) { await krok('szukaj z postaci', dotknij('.an-gora button[aria-label^="Szukaj"]')); await krok(`wpisane „${opc.szukaj}”`, async () => { const q = await p.evaluate(() => srodek('.an-okno input')); if (!q) return null; await tap(...q); await p.keyboard.type(opc.szukaj); }); await krok('wynik szukania z postaci', dotknij('.an-okno .an-wynik', opc.szukaj), (x, y) => (!y.wyb && 'nic nie wybrano') || (y.okol !== okolica && 'nie weszło w okolicę: ' + y.okol)); }
const f = `${KAT}/widoki-${okolica}-${ekran}-${motyw}.png`; await arkusz(b, Z, f, ekran === 'telefon' ? 7 : 4, ekran === 'telefon' ? 330 : Math.round(EK[ekran][0] * .5)); console.log(f);
console.log(W.length ? 'UWAGI:\n  ' + W.join('\n  ') : 'bez uwag'); console.log(bledy.length ? 'KONSOLA:\n' + [...new Set(bledy)].join('\n') : 'konsola czysta'); await b.close(); process.exit(W.length || bledy.length ? 1 : 0);
