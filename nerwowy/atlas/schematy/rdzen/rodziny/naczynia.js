// GEOMETRIA NACZYŃ na drzewku: z układu (drzewko.js: kto skąd odchodzi i gdzie stoi) powstają osie i grubości rur (rury.js).
// Pień jest tym grubszy, im więcej z niego odchodzi, i traci grubość przy każdej gałęzi; gałąź zaczyna się rozszerzeniem wewnątrz pnia i łagodnie z niego wyrasta;
// koniec gałęzi zwęża się i rozchodzi na drobne gałązki w narządzie. Naczynie, od którego zaczyna się pień, to grubsza rura z przekrojem na końcach.
import { bezier, odcinekProsty, sklej, RODZAJ, rodzajRury } from '../rury.js';
import { odl } from '../nici.js';

const gladko = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)), og = (x, a, b) => Math.max(a, Math.min(b, x));
/** wielkość poddrzewa: liść 1; od niej zależy grubość */
export const rozmiar = q => (q.roz ??= q.gal?.length ? .6 + q.gal.reduce((a, x) => a + rozmiar(x), 0) : 1);
/** R1 – promień gałązki, z którego nic już nie odchodzi; zależy od tego, jak gęsto stoją wiersze */
export const promien = (typ, s, R1) => R1 * Math.min(3, Math.pow(s, .47)) * RODZAJ[rodzajRury(typ)].k;
/** pień, którego dotyczy i-ty wiersz „<”: ten, który stoi w danych pod nim */
export const pienP = ({ pien, P }, i) => { const K = pien.id ? [pien] : pien.gal; return K[Math.min(P[i].przed || 0, K.length - 1)]; };
/** grubość (promień) i-tego naczynia początkowego, gdy jest ich kilka: tym cieńsze, im więcej ich przy pniu */
export const promienP = (M, i, R1) => { const w = pienP(M, i), ile = M.P.filter((_, j) => pienP(M, j) === w).length; return promien(M.P[i].typ, Math.max(1.4, rozmiar(w) / ile + .5), R1); };
/** gładkie, stałe „pole pofalowania”: naczynia nie są od linijki, a rozwidlenia dalej się schodzą, bo przesunięcie zależy tylko od miejsca */
const fala = ([x, y]) => [x + .9 * Math.sin(y / 31 + x * .019), y + 1.25 * Math.sin(x / 53 + y * .045) + .55 * Math.sin(x / 21 + y * .12)];

export function geometria(M, U) {
  const { pien, P } = M, { KON, X0, waski, wielu, LEWA, R1, szczyt } = U, O = {}, r = (q, s = rozmiar(q)) => promien(q.typ, s, R1);
  let nr = 0;
  const zapisz = (id, w, s, przodkowie, o = {}) => {
    while (O[id]) id += '~';
    const W = RODZAJ[rodzajRury(w.typ)];
    if (W.paciorki) { let l = 0; for (let i = 0; i < s.P.length; i++) { if (i) l += odl(s.P[i], s.P[i - 1]); s.R[i] *= 1 + W.paciorki * Math.pow(Math.max(0, Math.sin(l * Math.PI / 6.5)), 3) - W.paciorki * .25; } }
    const nad = O[przodkowie.at(-1)]; O[id] = { cel: w.id, typ: w.typ, inny: !!nad && nad.typ !== w.typ, P: s.P, R: s.R, przodkowie, ...o }; return id;
  };
  /** strzałka nurtu w środku rury: tętnica od pnia, żyła, zatoka i chłonka – ku pniowi */
  const nurt = (id, xa, xb, y, rr, kier) => { if (xb - xa < 60 || rr < 2.4 || !O[id]) return; const h = og(rr * .52, 2, 4.8); O[id].nurt = [xa + (xb - xa) * (kier === 'do' ? .5 : .56), y, kier === 'do' ? 180 : 0, h]; };

  /** koniec gałęzi: zwężenie i dwie drobne gałązki w narządzie */
  const koniec = (w, s, x0, r0, rr) => {
    const y = w.y, kon = KON - 1, ogon = Math.min(78, (kon - x0) * .65);
    s.dodaj(odcinekProsty([x0, y], [kon, y], 7), (t, i, p) => (r0 + (rr - r0) * gladko((p[0] - x0) / 26)) * (1 - .66 * gladko((p[0] - (kon - ogon)) / ogon)));
    // gałązka odchodzi stycznie i coraz bardziej odchyla się w bok, cieńsza aż do włosa
    const zn = nr++ % 2 ? -1 : 1, roz = 5 + rr * 1.35, g = (xa, dl, dy, gr) => { const L = bezier([xa, y], [xa + dl * .45, y], [xa + dl * .68, y + dy * .55], [xa + dl, y + dy], 2.2); return [L, L.map((_, i) => gr * (1 - .72 * i / (L.length - 1)))]; };
    if (rr < 2 || ogon < 22 || w.typ === 'zat') return [];     // zatoka zaczyna się ślepo: sam zwężony koniec
    const a = g(kon - ogon * .72, ogon * .56, -roz * zn, rr * .6), b = g(kon - ogon * .4, ogon * .4, roz * .86 * zn, rr * .48), m = a[0][Math.floor(a[0].length * .5)], k = [bezier(m, [m[0] + ogon * .09, m[1] - 1.5 * zn], [m[0] + ogon * .17, m[1] - 1.2 * zn], [m[0] + ogon * .24, m[1] + roz * .12 * zn], 2)];
    return ogon < 45 ? [a, b] : [a, b, [k[0], k[0].map((_, i) => rr * .3 * (1 - .65 * i / (k[0].length - 1)))]];
  };
  const lisc = (w, we, przod, start) => {
    const x0 = start ? start.x : w.x, rr = start ? Math.min(r(w), start.r * .97) : r(w), s = we || sklej(), galazki = koniec(w, s, x0, start ? start.r : rr, rr);
    const id = zapisz(w.id, w, s, przod, { galazki, od: we?.od, c0: we?.c0, swiatlo: we?.swiatlo, glad0: we?.c0 === false, glad1: true }); w.odc = [[id, x0, KON, w.y]]; nurt(id, x0 + 6, KON - 70, w.y, rr, w.kier);
  };
  /** gałąź z pnia w: oś od wnętrza pnia (xd − rozbieg) do początku jej własnego biegu; na wąskim ekranie przez pionowy tor */
  const skret = (w, q, xd, xp, rp) => Math.max(xp + 1, xd - og(Math.abs(q.y - w.y) * .1 + rp * .9, 5, 20));
  const galaz = (w, q, xd, xp, rp, przod, ostatnia) => {
    const rq = Math.min(r(q), rp * .9), r0 = ostatnia ? rp : Math.min(rp * .93, rq * 1.55 + .8), y = w.y, dy = q.y - y, znak = Math.sign(dy) || 1, x0 = skret(w, q, xd, xp, rp), s = sklej();
    let L;
    if (q.tor) { const R = Math.max(3, Math.min(q.r + 4, Math.abs(dy) / 2)), T = q.tor, a = Math.max(x0, T - R), b = Math.min(T + R, Math.max(T + 2, q.x));
      L = [...odcinekProsty([x0, y], [a, y], 3), ...bezier([a, y], [a + (T - a) * .62, y], [T, y + znak * R * .38], [T, y + znak * R]), ...odcinekProsty([T, y + znak * R], [T, q.y - znak * R], 6), ...bezier([T, q.y - znak * R], [T, q.y - znak * R * .38], [T + (b - T) * .38, q.y], [b, q.y]), ...odcinekProsty([b, q.y], [Math.max(b, q.x), q.y], 4)]; }
    else { const dl = q.x - x0; L = bezier([x0, y], [x0 + dl * .4, y], [x0 + dl * .42, q.y], [q.x, q.y]); }
    let l = 0; const dl = (ostatnia ? 22 : 11) + r0 * 1.8;
    s.dodaj(L, (t, i, p) => { if (i) l += odl(p, L[i - 1]); return rq + (r0 - rq) * Math.exp(-Math.pow(l / dl, 2)); });
    s.od = ostatnia ? 0 : (xd - x0) + rp * (q.tor ? 1.2 : 1) + 2; s.c0 = !ostatnia;
    if (q.gal.length) idz(q, s, przod); else lisc(q, s, przod, null);
  };
  /** naczynie z gałęziami: kawałki pnia od rozwidlenia do rozwidlenia; start – skąd i z jaką grubością biegnie dalej prosto */
  const idz = (w, we, przod, start) => {
    w.odc = []; const sr = w.sr, D = w.gal.filter(q => q !== sr).sort((a, b) => a.xd - b.xd); let reszta = rozmiar(w), x = start ? start.x : w.x, rPrzed = start ? start.r : r(w), ids = [...przod], i = 0, s = we;
    const kawalek = (xk, plasko) => {
      const rr = start ? Math.min(r(w, reszta), start.r * .97) : r(w, reszta), x0 = x, r0 = rPrzed; s ||= sklej();
      s.dodaj(odcinekProsty([x0 - (i ? 1.2 : 0), w.y], [xk, w.y], 6), (t, j, p) => r0 + (rr - r0) * gladko((p[0] - x0) / 18));
      const id = zapisz(`${w.id}:${i}`, w, s, ids, { od: we && !i ? we.od : 0, c0: we && !i ? we.c0 : true, c1: !plasko, swiatlo: we && !i ? we.swiatlo : null, glad0: !!(we && !i && we.c0 === false) }); ids = [...ids, id]; w.odc.push([id, x0, xk, w.y]); s = null; i++; return rr;
    };
    let rozwidlony = false;
    for (const [nrg, q] of D.entries()) {
      const xd = Math.max(x + 6, q.xd), xp = x;
      // ostatnia gałąź pnia bez dalszego biegu: pień się po prostu w nią skręca, bez kikuta
      if (!sr && nrg === D.length - 1 && i) {
        let rp = r(w, reszta); const x0 = skret(w, q, xd, xp, rp);
        if (x0 > x + 2) kawalek(x0 + .5, true); else { O[ids.at(-1)].c1 = false; rp = rPrzed; }
        galaz(w, q, xd, x0 > x + 2 ? xp : x - 1, rp, ids, true); rozwidlony = true; break;
      }
      const rr = kawalek(xd); galaz(w, q, xd, xp, rr, ids); reszta -= rozmiar(q); rPrzed = rr; x = xd;
    }
    const xk = Math.max(x, sr ? sr.xd : x); if (!rozwidlony && (!i || xk > x + 1)) { rPrzed = kawalek(xk); x = xk; }
    if (sr) { sr.y = w.y; if (sr.gal.length) idz(sr, null, ids, { x, r: rPrzed }); else lisc(sr, null, ids, { x, r: rPrzed }); }
    const naj = w.odc.reduce((a, q) => (q[2] - q[1] > a[2] - a[1] ? q : a)); nurt(naj[0], naj[1] + 8, naj[2] - 8, w.y, r(w, reszta), w.kier);
  };

  // ——— skąd zaczyna się pień ———
  const korzenie = pien.id ? [pien] : pien.gal, skad = [];
  if (P.length && !wielu) {
    const q = P[0], d = waski ? .5 : 1, w0 = korzenie[0], xa = w0.x, y = w0.y, rp = Math.min(R1 * 3.6, Math.max(r(q, 2.4), r(w0) * 1.16 + 1.6)), kat = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
    // wąski ekran: naczynie schodzi z góry (spod swojej nazwy) i przy pniu wybrzusza się w jego stronę
    let L, wierzch;
    if (szczyt != null) { const xv = xa - 15, xw = xa - 3, g = Math.min(y - 30, Math.max(szczyt + 24, 0)), a = Math.max(g + 2, y - 62); L = [...odcinekProsty([xv, g], [xv, a], 6), ...bezier([xv, a], [xv, a + (y - a) * .6], [xw, y - 24], [xw, y]), ...bezier([xw, y], [xw, y + 24], [xv, y + 30], [xv, y + 58])]; wierzch = xw; }
    else { L = bezier([xa - 26 * d, y - 112 * d], [xa + 2, y - 50 * d], [xa + 2, y + 50 * d], [xa - 26 * d, y + 112 * d]); wierzch = xa - 6.5 * d + 1.5; }
    const s = sklej().dodaj(L, rp);
    skad.push(zapisz('pocz0', q, s, [], { c0: false, c1: false, swiatlo: [[...L[0], kat(L[0], L[1]), rp], [...L.at(-1), kat(L.at(-2), L.at(-1)), rp]] }));
    q.rr = rp; q.luk = wierzch;
  }
  if (wielu) P.forEach((q, i) => {
    const w = pienP(M, i), rp = promienP(M, i, R1), x0 = LEWA - (waski ? 14 : 10), x1 = waski ? X0 - 30 : LEWA + 30, x2 = w.x + (waski ? 12 : 20), yk = w.y, s = sklej();
    s.dodaj(odcinekProsty([x0, q.y], [x1, q.y], 4), rp).dodaj(bezier([x1, q.y], [x1 + (x2 - x1) * .55, q.y], [x1 + (x2 - x1) * .45, yk], [x2, yk]), rp);
    skad.push(zapisz('pocz' + i, q, s, [], { c0: false, swiatlo: [[x0, q.y, 0, rp]] })); q.rr = rp;
  });
  korzenie.forEach(w => {
    const s = sklej(), rr = r(w);
    if (P.length && !wielu) { const x = P[0].luk, r0 = Math.min(P[0].rr * .96, rr * 1.4 + .8), L = odcinekProsty([x, w.y], [w.x, w.y], 2); s.dodaj(L, (t, j, p) => rr + (r0 - rr) * Math.exp(-Math.pow((p[0] - x) / (13 + r0), 2))); s.od = P[0].rr + 2; }
    else if (!wielu || !P.some((_, j) => pienP(M, j) === w)) { s.dodaj([[w.x, w.y], [w.x + 1, w.y]], rr); s.c0 = false; s.swiatlo = [[w.x, w.y, 0, rr]]; }
    const przod = wielu ? skad.filter((_, j) => pienP(M, j) === w) : skad;
    if (w.gal.length) idz(w, s, przod); else lisc(w, s, przod, null);
  });
  // pofalowanie na końcu: wszystko przesuwa się razem
  for (const q of Object.values(O)) {
    q.P = q.P.map(fala); if (q.galazki) q.galazki = q.galazki.map(([p, rr]) => [p.map(fala), rr]);
    if (q.swiatlo) q.swiatlo = q.swiatlo.map(([x, y, k, rr]) => [...fala([x, y]), k, rr]);
    if (q.nurt) { const [x, y, k, h] = q.nurt, a = fala([x - 4, y]), b = fala([x + 4, y]); q.nurt = [...fala([x, y]), k + Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, h]; }
  }
  return { odcinki: O };
}
