// PRZEKRÓJ i PRZEKRÓJ NARZĄDU z danych: jeden rysunek (płytka) i nazwy; miejsce nazw, odnośniki i układ na każdym ekranie liczą się same.
//   pola: [['identyfikator', 'barwa', kształt, { opcje }], …]   od najniższej warstwy; nazwa bierze się z rejestru; null zamiast identyfikatora – tło
//     kształt: [[x, y], …] gładka zamknięta krzywa · elipsa(x, y, a, b, obrót) · pas([[x, y], …], szer) · pierscien(x, y, r1, r2, od, do)
//     opcje: n: 'inny napis' · wz: 'komorki' | 'slupki' | 'wlokna' | 'kropki' | 'zraziki' (deseń) · w: [x, y] miejsce kropki · gladkosc: 0 (proste boki) · bezNazwy: 1 · srodek: 1, strona: ±1 (gdy odbij)
//   obrys: [[x, y], …]      brzeg całości; odbij: 1 – podajesz tylko prawą połowę (obrys od środka z tyłu do środka z przodu), lewa powstaje z odbicia
//   plytka: gotowa płytka z plytki/ – sama albo z własnymi „pola” na jej obrysie
//   warstwy: `identyfikator grubość barwa [deseń] [fala]`   jeden wiersz = jedna warstwa od góry; wiersz „identyfikator:” = nazwa grupy, a jej warstwy są wcięte
//   dodaj: [['identyfikator', x, y], …]                       miejsce z nazwą, które nie ma własnego pola
//   Nazwę od razu mają struktury z listy ● (podpisy sceny); pozostałe pokazują ją po dotknięciu. Zmienia to opcja { od: 1 } albo { od: 0 }.
//   obok: [{ p: podkład, napis: 'z przodu', pola: […] }, …]       kilka podkładów obok siebie, każdy z własnymi polami (ciało z przodu i z tyłu, głowa); siatka: 2 – po dwa w rzędzie
//   poziomy: [[płytka, 'podpis'], …]                         kilka przekrojów pod sobą (ta sama struktura na każdym świeci razem)
import { schemat } from '../opis.js';
import { symetria, rozciagnij, podkladPole } from '../plytki.js';

const pole = q => podkladPole(q);
export function przekroj(o) {
  const { obrys, odbij = 1, pola = [], gladkosc, warstwy, poziomy, obok, pokaz, plytka, podklad, tlo, wierzch, bryla, malarz, dodaj: dod, bez, drogi, ton, strona, pol, ramka, grupy, ...reszta } = o, S = warstwy ? stos(warstwy, pola.map(pole)) : null, dodaj = (dod || []).map(q => (Array.isArray(q) ? { cel: q[0], x: q[1], y: q[2], ...q[3] } : q));
  const pod = podklad || plytka, p = pod ? naPodkladzie(pod, o) : (S ? S.plytka : obok ? { obok: 1, siatka: o.siatka, bezOdbicia: 1, pola: [], czesci: obok.map((q, i) => ({ napis: q.napis, s: q.skala, p: naPodkladzie(q.p, { pokaz, grupy, bez, ...q, id: o.id + '-' + (i + 1) }) })) } : poziomy ? { czesci: poziomy.map(([p, napis], i) => ({ p: p.pola ? naPodkladzie(p, { pokaz, grupy, bez, id: o.id + '-' + (i + 1) }) : p, napis })), pola: [], bezOdbicia: 1 } : { id: o.rodzina === 'polaczenia' ? undefined : o.id, tlo, wierzch, bryla, malarz, nazwa: o.tytul, obrys: obrys && odbij ? symetria(obrys) : obrys, gladkosc, bezOdbicia: odbij ? 0 : 1, pole: ramka, pola: pola.map(pole), drogi: {} });
  const czesci = p.czesci ? p.czesci.map(c => c.p) : [p], idy = [...new Set([...czesci.flatMap(c => [...c.pola.map(q => q.cel), ...Object.keys(c.drogi || {}).filter(d => (drogi || []).includes(d))]), ...dodaj.map(q => q.cel), ...Object.keys(S?.grupy || {})].filter(Boolean))];
  return schemat({ rodzina: 'przekroj', umie: [], temat: [], ...reszta, ...(bez && !Array.isArray(bez) ? { bez } : {}), idy, grupy: { ...p.grupy, ...S?.grupy, ...grupy }, przekroj: { plytka: S ? Object.assign(p, { id: o.id, malarz, wierzch }) : p, dodaj, bez: Array.isArray(bez) ? bez : Object.keys(bez || {}), drogi, ton, strona, pol, skala: p.skala, naglowki: S?.naglowki, numery: reszta.numery } });
}
/** pola schematu na gotowym podkładzie: bez tkanki (sama barwa czynności albo nic) – strefa z cienką granicą; z tkanką – domalowane, więc schemat dostaje własny obraz */
const CZYNNOSC = new Set(['cz', 'ru', 'pw', 'ws', 'zl', 'am', 'n1', 'n2', 'n3', 'n4', 'n5', 'n6', 'n7', 'n8']);
function naPodkladzie(pod, { id, pola = [], tlo, wierzch, bez, pokaz, grupy }) {
  const uz = new Set([...(pokaz || []), ...Object.values(grupy || {}).flat()]);                   // pola podkładu spoza listy sceny, których schemat używa
  const nie = Array.isArray(bez) ? bez : Object.keys(bez || {}); if (nie.length) pod = { ...pod, pola: pod.pola.map(q => (nie.includes(q.cel) ? { ...q, cel: undefined } : q)) };
  const P = pola.map(pole).map(q => (q.b && !CZYNNOSC.has(q.b) ? { ...q, na: 1 } : { ...q, strefa: q.ukryte ? undefined : 1 })), wlasny = tlo || wierzch || P.some(q => q.na);
  return { ...pod, id: wlasny ? id : pod.id, ...(wlasny && pod.zdjecie ? { zdjecie: { ...pod.zdjecie, z: pod.zdjecie.z || pod.id } } : {}), tlo: [...(pod.tlo || []), ...(tlo || [])], wierzch: [...(pod.wierzch || []), ...(wierzch || [])], pola: [...pod.pola.filter(q => !P.some(w => w.cel && w.cel === q.cel && !w.dodatkowe)).map(q => (q.cel ? { ...q, n: undefined, nk: q.n, zp: uz.has(q.cel) ? undefined : 1 } : q)), ...P, ...pod.pola.filter(q => P.some(w => w.cel && w.cel === q.cel && !w.dodatkowe)).map(q => ({ ...q, cel: undefined }))] };
}
/** narząd: cały rysunek podany w całości, bez odbijania */
export const narzad = o => przekroj({ rodzina: 'narzad', odbij: 0, ...o });

/** warstwy od góry do dołu: klocek szeroki na 200, wysoki na 260 jednostek; na nim pola (włos, naczynie, komórka) w tych samych współrzędnych: x od −100 do 100, y od 0 do 260 */
const DESENIE = ['komorki', 'slupki', 'wlokna', 'kropki', 'zraziki'], SZ = 100;
function stos(t, naWierzchu, WYS = 260) {
  const W = [], grupy = {}, naglowki = []; let gr = null; for (const [i, w0] of t.split('\n').entries()) { const w = w0.replace(/(^|\s)\/\/.*$/, ''); if (!w.trim()) continue; const wc = w.search(/\S/), s = w.trim(); if (gr && wc <= gr.wc) gr = null; if (s.endsWith(':')) { gr = { id: s.slice(0, -1).trim(), wc }; grupy[gr.id] = []; continue; } const [id, g, b, ...f] = s.split(/\s+/); if (!(+g > 0) || !b) throw new Error(`Warstwy, wiersz ${i + 1}: nie rozumiem „${s}”. Ma być: identyfikator grubość barwa [deseń] [fala].`); W.push({ id, g: +g, b, f, gr: gr?.id }); if (gr) grupy[gr.id].push(id); }
  const suma = W.reduce((a, q) => a + q.g, 0), k = WYS / suma; let y = 0; const brzeg = (y, fala, z) => { const n = fala ? 24 : 1; return Array.from({ length: n + 1 }, (_, i) => { const x = -SZ + 2 * SZ * i / n; return [Math.round(x * 10) / 10, Math.round((y + (fala ? Math.sin(i / n * Math.PI * 9) * Math.min(5, z * .3) : 0)) * 10) / 10]; }); };
  const pola = W.map((q, i) => { const h = q.g * k, g0 = brzeg(y, W[i - 1]?.f.includes('fala'), Math.min(h, (W[i - 1]?.g || 0) * k)), d0 = brzeg(y + h, q.f.includes('fala'), Math.min(h, (W[i + 1]?.g || 0) * k)); q.y = y + h / 2; y += h; return { cel: q.id === '-' ? undefined : q.id, b: q.b, wz: q.f.find(x => DESENIE.includes(x)), od: 1, w: [SZ - 8, q.y], k: { d: `M${g0.join('L')}L${d0.reverse().join('L')}Z`, s: [SZ - 8, q.y], g: [-SZ, y - h, SZ, y] } }; });
  for (const id in grupy) naglowki.push({ cel: id, przed: grupy[id][0], naglowek: 1 }); return { grupy, naglowki, plytka: { wyzszy: w => ({ ...stos(t, naWierzchu.map(q => ({ ...q, k: rozciagnij(q.k, w / 260), w: q.w && [q.w[0], q.w[1] * w / 260] })), w).plytka, razy: w / 260 }), bezOdbicia: 1, warstwy: 1, gladkosc: 0, obrys: [[-SZ, 0], [SZ, 0], [SZ, WYS], [-SZ, WYS]], pola: [...pola, ...naWierzchu], drogi: {} } };
}
