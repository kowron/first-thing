// ROZWIJANIE DUŻYCH DRZEWEK NERWÓW – co z drzewa stoi na ekranie.
// Drzewko, które się mieści (najwyżej „ile” zakończeń), stoi w całości. Większe pokazuje najpierw pień i gałęzie główne; dotknięcie gałęzi rozwija ją i zwija z powrotem,
// a to, co się nie mieści, zbiera się w jedną pozycję „+ 4 dalsze”. Na ekranie nigdy nie ma więcej zakończeń, niż da się przeczytać.
// Stan widoku: null – przegląd; { otw: id } – rozwinięta gałąź; { otw: id, reszta: 1 } – to, co przy niej było zebrane; od: n – następna porcja bardzo długiej listy.
// Gałąź główna: uwaga [glowna] w wierszu (gdy stoi przy którymś z rodzeństwa, główne są tylko oznaczone); bez niej – gałąź z dalszymi gałęziami albo z nazwą widoczną od razu (lista „podpisy” sceny, „1”).
// [otwarta] – gałąź rozwinięta już w przeglądzie, jeśli się zmieści.

/** ile zakończeń mieści się naraz: tablet poziomo i komputer, tablet w pionie, telefon */
export const ileNaraz = pole => (!pole ? 13 : pole.tel ? 12 : 15);
/** „1 gałąź, 2 gałęzie, 5 gałęzi” */
export const odmien = (n, [jedna, dwie, wiele]) => (n === 1 ? jedna : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? dwie : wiele);
const DALSZE = ['dalsza', 'dalsze', 'dalszych'], INNE = ['pozostała', 'pozostałe', 'pozostałych'], GALEZIE = ['gałąź', 'gałęzie', 'gałęzi'];
export const napisZwinietej = n => `+ ${n} ${odmien(n, GALEZIE)}`;

const zakonczen = q => (q.gal.length ? q.gal.reduce((a, x) => a + zakonczen(x), 0) : 1);
const typy = q => [...new Set([...(q.w || []), ...q.gal.flatMap(typy)])];
const glowne = (c, rodzenstwo) => (rodzenstwo.some(s => s.fl.has('glowna')) ? c.fl.has('glowna') : c.gal.length > 0 || !c.drobna);
/** dzieli na główne i zebrane; pojedynczej gałęzi się nie zbiera */
const podzial = L => { const g = [], d = []; for (const c of L) (glowne(c, L) ? g : d).push(c); if (d.length === 1) return [L, []]; return [g, d]; };

/** pozycja zbiorcza „+ n …” – nie jest strukturą; dotknięta otwiera widok „cel” */
function zbior(nad, L, slowa, cel, nr) {
  const w = [...new Set(L.flatMap(typy))];
  return { id: `rozwin:${nad.id || 'pien'}~${nr}`, zbior: L.map(x => x.id), cel: null, fl: new Set(), gal: [], dz: [], miejsca: [], nad, ro: 'n', w, napis: `+ ${L.length} ${odmien(L.length, slowa)}`, widok: cel, pelna: '' };
}
const zwin = q => { if (!q.gal.length) return q; q.zwiniety = q.gal.length; q.w = typy(q); q.gal = []; q.dz = []; q.miejsca = []; return q; };
/** kolejność dzieci zostaje, zebrane stoją w miejscu pierwszego z nich */
const ustaw = (q, pokaz, grupy) => { const G = grupy.filter(g => g.L.length), z = new Map(G.map(g => [g.L[0], g.poz])), schow = new Set(G.flatMap(g => g.L)), W = []; for (const c of q.gal) { if (z.has(c)) W.push(z.get(c)); else if (!schow.has(c) && pokaz.includes(c)) W.push(c); } q.gal = W; q.dz = [...q.miejsca, ...W]; };

/** tnie drzewo (w miejscu) do tego, co ma być widać. Zwraca { duze, schowane: Map(id → widok, który je pokaże), rozwijalne: Map(id → liczba gałęzi), nadWidoku } */
export function przytnij(pien, stan, ile) {
  const nad = new Map(), wszystkie = new Map(), idz = q => { if (q.id) wszystkie.set(q.id, q); for (const c of q.miejsca) { nad.set(c.id, q); wszystkie.set(c.id, c); } for (const c of q.gal) { nad.set(c.id, q); idz(c); } }; idz(pien);
  if (zakonczen(pien) <= ile) return { duze: false, schowane: new Map(), rozwijalne: new Map(), nad };
  const rozwijalne = new Map([...wszystkie.values()].filter(q => q.gal?.length && q !== pien).map(q => [q.id, [...q.miejsca, ...q.gal].map(c => c.id)]));      // gałąź → co od niej odchodzi (dla karty)
  // przed cięciem: jaki widok pokaże każdą strukturę, gdyby nie było jej na ekranie
  const odslona = new Map(); for (const n of wszystkie.values()) if (n.gal) { const rodz = n.gal, poza = n === pien; for (const c of rodz) odslona.set(c.id, glowne(c, rodz) ? (poza ? null : { otw: n.id }) : { otw: n.id || pien.id, reszta: 1 }); for (const c of n.miejsca) odslona.set(c.id, poza ? null : { otw: n.id }); }
  const F = stan?.otw && wszystkie.get(stan.otw)?.gal?.length ? wszystkie.get(stan.otw) : pien, droga = []; for (let q = F; q; q = nad.get(q.id)) { droga.unshift(q); if (q === pien) break; }
  // co pokazać jako otwarte: droga do rozwiniętej gałęzi i gałęzie „otwarta” (tylko w przeglądzie)
  const plan = scisk => {
    const P = new Map();                                            // węzeł → { pokaz, grupy: [{ L, poz }] }
    for (let i = 0; i < droga.length - 1; i++) {
      const q = droga[i], dalej = droga[i + 1], inne = q.gal.filter(c => c !== dalej), v = q === pien ? null : { otw: q.id };
      if (scisk >= 1 && inne.length > 1) P.set(q, { pokaz: [dalej], grupy: [{ L: inne, poz: zbior(q, inne, INNE, v, 'i') }] });
      else { const [g, d] = podzial(inne); P.set(q, { pokaz: [dalej, ...g], grupy: [{ L: d, poz: d.length && zbior(q, d, DALSZE, { otw: q.id, reszta: 1 }, 'd') }] }); }
    }
    const rozwin = q => {
      const v = q === pien ? null : { otw: q.id }, [g, d] = podzial(q.gal);
      if (q === F && stan?.reszta && d.length) return { pokaz: d, grupy: [{ L: g, poz: g.length && zbior(q, g, INNE, v, 'g') }] };
      if (q !== pien && scisk < 2) return { pokaz: q.gal, grupy: [] };        // rozwinięta gałąź pokazuje wszystko, póki się mieści
      return { pokaz: g, grupy: [{ L: d, poz: d.length && zbior(q, d, DALSZE, { otw: q.id, reszta: 1 }, 'd') }] };
    };
    let p = rozwin(F);
    if (scisk >= 3) {                                              // bardzo długa lista: porcjami
      const L = p.pokaz, poza = licz(P) - 0, m = Math.max(3, ile - poza - 2), od = Math.min(stan?.od || 0, Math.max(0, L.length - 1)), czesc = L.slice(od, od + m), rest = L.filter(c => !czesc.includes(c));
      const g = p.grupy.flatMap(x => x.L); p = { pokaz: czesc, grupy: rest.length + g.length ? [{ L: [...rest, ...g], poz: zbior(F, [...rest, ...g], DALSZE, { otw: F.id, reszta: stan?.reszta, od: od + m < L.length ? od + m : 0 }, 'p') }] : [] };
    }
    P.set(F, p);
    if (F === pien && !stan?.reszta) {                               // przegląd: gałęzie oznaczone [otwarta]
      const dalej = q => { for (const c of P.get(q).pokaz) if (c.gal.length && c.fl.has('otwarta') && scisk < 1) { const [g, d] = podzial(c.gal); P.set(c, { pokaz: g, grupy: [{ L: d, poz: d.length && zbior(c, d, DALSZE, { otw: c.id, reszta: 1 }, 'd') }] }); dalej(c); } }; dalej(pien);
    }
    return P;
  };
  function licz(P) { const f = q => { const p = P.get(q); if (!p) return 1; return p.pokaz.reduce((a, c) => a + f(c), 0) + p.grupy.filter(g => g.L.length).length; }; return P.has(pien) ? f(pien) : 0; }
  let P = plan(0); for (let s = 1; s <= 3 && licz(P) > ile; s++) P = plan(s);
  const wytnij = q => { const p = P.get(q); if (!p) return zwin(q); ustaw(q, p.pokaz, p.grupy); for (const c of q.gal) if (!c.zbior) wytnij(c); return q; }; wytnij(pien);
  const widac = new Set(), zbierz = q => { if (q.id) widac.add(q.id); for (const c of q.miejsca) widac.add(c.id); q.gal.forEach(zbierz); }; zbierz(pien);
  const schowane = new Map([...odslona].filter(([id]) => !widac.has(id)));
  return { duze: true, schowane, rozwijalne, nad };
}
