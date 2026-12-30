// DROGA z danych: autor podaje piętra (od góry do dołu), miejsce drogi na każdej płytce i stronę; nici, skrzyżowania, przełączenia i końce układają się same.
//   pietra: [{ p: płytka, w: 'pole płytki' albo [x, y] / [x, y, a, b], s: 'L' | 'P', o: ['zdanie…'], str: '…', … }]
//     s – strona obrazu; gdzie strona się zmienia, droga krzyżuje się (na piętrze wyższym, a z polem x: 1 – na tym, przy którym stoi)
//     n: 'identyfikator jądra' – tu kończy się jeden neuron i zaczyna następny · dodaj, bez, napis, tytul – jak w s-droga-korowo-rdzeniowa.js
//     kora: .3 – na półkulach: w którym miejscu kory nici się zaczynają albo kończą (0 – przy szczelinie, 1 – z boku); przez: [[x, y], …] – którędy przez półkulę
//   konce: [{ pietro: nr, do: 'mięśnie ręki', ile: '55%', n: 5 }] – w dół: gdzie nici się kończą; poczatki: [{ pietro: nr, od: 'skóra' }] – w górę: skąd przychodzą
import { schemat } from '../opis.js';
import { elipsa } from '../plytki.js';

export function droga(o) {
  const ton = o.ton || 'ruch', gore = o.wGore ?? /czucie/.test(ton), n = o.pietra.length, ILE = o.ile || 9, ID = o.droga || (o.temat || [])[0], S = q => (q.s === 'P' ? 1 : -1), leza = o.pietra.filter(q => !q.p.kora).length, zKora = !!o.pietra[0].p.kora;
  // wysokości: półkule zajmują górę, reszta pięter równo do dołu
  const y0 = zKora ? 350 : 150, krok = leza > 1 ? Math.min(zKora ? 100 : 118, (742 - y0) / (leza - 1)) : 0, start = zKora ? y0 : (150 + 742 - krok * (leza - 1)) / 2; let nr = 0;
  const pietra = o.pietra.map((q, i) => {
    const wl = Array.isArray(q.w), id = 'p' + i, y = q.p.kora ? 202 : start + krok * nr++, pl = wl ? { ...q.p, drogi: { ...q.p.drogi, [ID]: { n: q.nazwa || o.nazwa || o.tytul.toLowerCase(), k: elipsa(q.w[0], q.w[1], q.w[2] || 9, q.w[3] || q.w[2] || 9), os: [q.w[0], q.w[1]], w: [q.w[0], q.w[1]] } } } : q.p, ukl = q.p.kora && Array.isArray(q.n);
    return { id, y, strona: S(q), plytka: pl, stoi: !!q.p.kora, duzaSkala: q.p.kora ? .84 * (q.p.skalaStoi || 1) : undefined, drogi: q.p.kora || !q.w ? [] : [wl ? ID : q.w], napis: q.napis || q.p.nazwa.replace(/^Rdzeń, /, '').toLowerCase(), tytul: q.tytul || q.p.nazwa, podtytul: q.podtytul || q.p.poziom, opis: [].concat(q.o || []), str: q.str || q.p.str, bez: q.bez, dodaj: q.dodaj, nazwy: q.nazwy, nad: q.nad, kula: q.n ? (ukl ? { cel: q.n[0], z: [q.n[1], q.n[2]], barwa: q.barwa || (ton.startsWith('ruch') ? 'ruch' : 'czucie') } : { cel: q.n, barwa: q.barwa || (ton.startsWith('ruch') ? 'ruch' : 'czucie') }) : undefined };
  });
  const kol = gore ? [...pietra.keys()].reverse() : [...pietra.keys()], konce = (gore ? o.poczatki : o.konce) || [], TONY = gore ? [ton + '3', ton, ton + '2'] : [ton, ton + '3', ton + '2'], rozne = /^(ruch|czucie)$/.test(ton);
  const neurony = konce.map((k, i) => ({ pietro: 'p' + k.pietro, grupa: 'k' + i, y: Math.min(764, pietra[k.pietro].y + (k.pietro === n - 1 && gore ? 30 : 10)), ile: k.ile, doCzego: gore ? k.od : k.do, ton: gore ? TONY[0] : undefined, ...(gore ? { doRdzenia: true, znak: k.znak || 'skora', cel: k.cel || 'korzen-grzbietowy', komorka: k.zwoj || 'zwoj-rdzeniowy', barwa: 'czucie', z: k.z || [20, -60], zwoj: [478, Math.min(764, pietra[k.pietro].y + (k.pietro === n - 1 ? 30 : 10)) - 4] } : { cel: k.cel || 'korzen-brzuszny', komorka: k.komorka || 'jadra-ruchowe', znak: k.znak, z: k.z }) }));
  return schemat({
    rodzina: 'droga', umie: ['impuls'], ...o, ton, pietra, neurony, idy: [...new Set(o.pietra.flatMap(q => (q.p.orient ? q.p.pola.map(x => x.cel) : [])).filter(Boolean))],
    niciDrogi(T) {
      const N = [], O = {}, CX = T.w.x, X = i => T.miejsce('p' + i)[0], dzial = konce.length ? konce.flatMap((k, i) => Array(k.n || 1).fill(i)) : [0], K = pietra[0];
      // odcinki wspólne: przejście przez każdą płytkę i skrzyżowanie tam, gdzie zmienia się strona
      const krzyz = {}; kol.forEach((i, j) => { const nast = kol[j + 1]; if (nast != null && S(o.pietra[i]) !== S(o.pietra[nast])) krzyz[o.pietra[nast].x ? nast : i] = o.pietra[nast].x ? 'przed' : 'po'; });
      for (const i of kol) { if (pietra[i].stoi) continue; O['s' + i] = T.odcinek('p' + i, { gore, ciasno: o.pietra[i].ciasno || .8 }); if (krzyz[i]) { const [x, y] = T.miejsce('p' + i), x1 = CX + (CX - x), m = krzyz[i] === 'po' ? 1 : -1; O['x' + i] = { os: m > 0 ? [i === kol[0] ? [x + (CX - x) * .05, y + 1] : [x + (CX - x) * .15, y + 4], [CX, y + 9], [x1 - (CX - x) * .15, y + (gore ? 3 : 14)]] : [[x1 - (CX - x) * .15, y - 12], [CX, y - 6], [x + (CX - x) * .15, y - 1]], ciasno: .5, sila: .4, pietro: 'p' + i }; } }
      const [wx, wy] = K.stoi && K.kula ? T.punkt('p0', K.kula.z, K.strona) : [], przez = (o.pietra[0].przez || []).map(p => T.punkt('p0', p, K.strona));
      if (K.stoi) { const os = przez.length > 1 ? przez : wx != null ? [[wx - K.strona * 2, wy - 6], [wx + K.strona * 6, wy - 40]] : [[CX + K.strona * 52, K.y - 10], [CX + K.strona * 47, K.y + 34]]; O.tor = { os: gore && przez.length > 1 ? os.slice().reverse() : os, ciasno: .7, sila: .5, pietro: 'p0' }; if (gore && wx != null) O.doJadra = { os: [[wx + K.strona * 2, wy + 30], [wx, wy + 5]], ciasno: .6, pietro: 'p0' }; }
      for (let t = 0; t < ILE; t++) {
        const grupa = dzial[Math.floor(t / ILE * dzial.length)], gr = konce[grupa], odc = []; let nrN = 0, czesc = [];
        const nowy = () => { odc.push(czesc); czesc = []; nrN++; };
        for (const i of kol) {
          if (gore && gr && i > gr.pietro) continue;
          if (pietra[i].stoi) { const u = (o.pietra[i].kora ?? .32) + (t - (ILE - 1) / 2) * .021, ss = o.pietra[i].p.skalaStoi || 1, ds = o.pietra[i].p.dyStoi || 0, wK = w => { const q = o.pietra[i].p.naKorze(u, w / ss); return [q[0] * ss, (q[1] + ds) * ss]; }, a = wK(7), b = wK(25), z = pietra[i].strona, k = 'k' + t, P = [[CX + z * a[0], K.y + a[1]], [CX + z * b[0], K.y + b[1]]]; O[k] = { os: gore ? P.reverse() : P, sila: .5, pietro: 'p0' }; if (gore) { if (O.doJadra) { czesc.push('doJadra'); nowy(); } czesc.push('tor', k); } else czesc.push(k, 'tor'); continue; }
          if (krzyz[i] === 'przed') czesc.push('x' + i); if (i !== kol[0] || !krzyz[i]) czesc.push('s' + i); if (o.pietra[i].n && i !== kol[0] && i !== kol[kol.length - 1]) nowy(); if (krzyz[i] === 'po') czesc.push('x' + i); if (!gore && gr && i === gr.pietro) break;
        }
        odc.push(czesc); const L = odc.filter(c => c.length); L.forEach((d, j) => N.push({ id: `n${t}.${j}`, nr: t, grupa: (gore ? j === 0 : j === L.length - 1) ? 'k' + grupa : 'n' + j, cel: (o.neurony || [])[j] || ID, ton: rozne ? TONY[Math.min(j, 2)] : ton, dalej: L[j + 1] ? `n${t}.${j + 1}` : undefined, droga: d }));
      }
      for (const id in O) if (!N.some(q => q.droga.includes(id))) delete O[id]; return { nici: N, odcinki: O };
    },
  });
}
