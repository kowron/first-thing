/* PLANSZE UKŁADU POKARMOWEGO – osiem plansz z tego samego modelu. Buduje: node silnik/buduj_plansze.js --uklad p; podgląd: bash cache/pp/ciemnia.sh, potem curl "localhost:8794/?u=1a,2a&m=noc&s=.6&o=/plik.png".
   Pola jak w ujecia_odd.js (nazwy bez przedrostka „p-”), a ponadto:
   scena 'id' – ustawienie z danych regionu (dane3d_pok.json: sc): co otwarte (pokaz), co szkliste, płaszczyzna cięcia i kierunek patrzenia; wszystko można nadpisać polami ujęcia;
   kadr [wzór „id/strona” brył albo „id|strona|cz” rur] zamiast cel/mm/px – kadr sam obejmuje wskazane części (szer – szerokość obrazu w px, wys – największa wysokość, luz – margines, przes [mm w prawo, mm w górę]); po poprawkach regionu nic nie trzeba przestawiać;
   nacz {id: [narządy], u: 't'|'z', bez: [wzory], droga: false} – unaczynienie z tych samych pól `nacz`, z których korzysta karta narządu: naczynia narządu podpisane, a ich droga do aorty / żyły głównej narysowana bez podpisu;
   pod '@' – wszystkie widoczne części, których nazwa jest w Łacinie działu (bezPod – wyjątki). */
const bezP = i => i.replace(/^p-/, ''), w0 = i => '^' + bezP(i).replace(/[^\w-]/g, '');
/** rozwinięcie ujęcia: scena regionu + unaczynienie → pola ciemni */
function rozwin(U0, dane, D) {
  const U = { ...U0 }, s = U.scena && dane.sc['p-' + U.scena]; if (s) { const P = (s.pokaz || []).map(i => ['^' + bezP(i) + '/', 1]), S = (s.szklo || []).filter(i => /^p-/.test(i)).map(i => [w0(i), .2]); U.odd = [...(U.odd || []), ...S.filter(([w]) => !P.some(([q]) => q === w + '/')), ...P]; if (s.tnij && U.ciecie === undefined) U.ciecie = s.tnij; if (s.widok) { if (U.az == null) U.az = s.widok[0]; if (U.el == null) U.el = s.widok[1]; } }
  if (U.ciecie && !U.bezScian) U.bezScian = U.swiatla ? ['^(?!(' + U.swiatla.join('|') + ')/)'] : ['.*'].filter(() => U.swiatla !== undefined); if (U.nacz) { const { id, u, bez = [], tylko, droga = true, dodaj = [] } = U.nacz, nie = bez.map(x => new RegExp(x)), M = new Set(), G = new Set(), T = new Set(); for (const i of id) { const q = dane.nacz['p-' + i]; if (!q) continue; for (const x of q[u] || []) M.add(x); for (const x of q[u + 'd'] || []) G.add(x); } for (const x of dodaj) M.add(x); const ok = x => !nie.some(w => w.test(x)) && (!tylko || tylko.some(t => new RegExp(t).test(x))), m = [...M].filter(ok), g = [...G].filter(x => ok(x) && !M.has(x));
    if (droga) dane.e.forEach(e => { if (!m.includes(e.i) && !g.includes(e.i)) return; for (let k = e, n = 0; k && k.od && n < 60; n++) { k = dane.e[k.od[0]]; if (k && !M.has(k.i) && !G.has(k.i)) T.add(k.i); } }); const cale = i => '^' + i + '\\|';
    U.tet = [...(U.tet || []), ...m.map(cale), ...g.map(cale)]; U.kon = [...(U.kon || []), ...[...T].filter(x => !nie.some(w => w.test(x))).map(cale)]; U.pod = [...(U.pod || []), ...m]; }
  return U;
}
const PLANSZE = [
  { nr: 1, id: 'usta', t: 'Jama ustna i gardło', pod: 'Wargi, język, podniebienie, cieśń gardła, gardło i ich naczynia' },
  { nr: 2, id: 'zeby', t: 'Zęby i ślinianki', pod: 'Łuki zębowe, budowa zęba, gruczoły ślinowe z przewodami i naczynia' },
  { nr: 3, id: 'zoladek', t: 'Przełyk, żołądek i dwunastnica', pod: 'Części, ściana, fałdy i brodawki, unaczynienie' },
  { nr: 4, id: 'jelita', t: 'Jelito cienkie i grube', pod: 'Pętle, krezka, taśmy, zastawka, wyrostek, odbytnica i naczynia' },
  { nr: 5, id: 'watroba', t: 'Wątroba, drogi żółciowe, trzustka i śledziona', pod: 'Płaty, wnęka, wyciski, przewody i naczynia' },
  { nr: 6, id: 'otrzewna', t: 'Otrzewna', pod: 'Sieci, więzadła, torba sieciowa, zachyłki i piętra jamy otrzewnej' },
  { nr: 7, id: 'tetnice', t: 'Tętnice narządów trawiennych', pod: 'Pień trzewny, tętnice krezkowe i ich gałęzie' },
  { nr: 8, id: 'zyly', t: 'Żyły i żyła wrotna', pod: 'Dorzecze żyły wrotnej, żyły wątrobowe i połączenia z żyłami głównymi' },
];
const MINI = { 1: '1a', 2: '2a', 3: '3a', 4: '4a', 5: '5a', 6: '6a', 7: '7a', 8: '8a' };
const UJECIA = [
  { id: '3a', pl: 3, t: 'Żołądek i dwunastnica – od przodu', gl: 1, az: 4, el: 16, str: 'LSP', skora: 0, cialo: [], odd: [['^(zoladek|przelyk|dwunastnica|przelyk-czesc-brzuszna)/', 1]], kadr: ['^(zoladek|dwunastnica)/'], pod: ['@'] },
  { id: '3b', pl: 3, t: 'Żołądek i dwunastnica otwarte od przodu', scena: 'zoladek-sciana', skora: 0, cialo: [], kadr: ['^(zoladek-otw|dwun-otw)'], pod: ['@'] },
  { id: '3h', pl: 3, t: 'Tętnice', az: 4, el: 16, skora: 0, cialo: [], odd: [['^(zoladek|przelyk|dwunastnica|przelyk-czesc-brzuszna)/', .3]], kadr: ['^(zoladek|dwunastnica)/'], nacz: { id: ['zoladek', 'dwunastnica'], u: 't' } },
];
module.exports = { PLANSZE, UJECIA, MINI, rozwin };
