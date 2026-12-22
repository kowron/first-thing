/* ATLAS 2 – osadzenie na stronie Serduszkarum. Działa wewnątrz głównego kodu strony i zastępuje dawną „Mapę tętnic”: rejestruje się pod tym samym id
   „mapa-tetnic”, więc zakładka „Atlas”, karta w notatce i dyrektywa „@app mapa-tetnic” działają bez zmian. Miejsce wskazuje
   NAPP['mapa-tetnic'].open('t-pachowa'), window.otworzAtlas('z-udowa') albo element z atrybutem data-atlas: id („o-krtan”), tablica („tablica:reka”)
   lub tablica w wybranym układzie („tablica:serce@v”; v żyły, o oddechowy, all wszystko). Drzewa żył i układu oddechowego: DRZEWA2. */
(function () {
'use strict';
const KA2 = 'naczyniarum:mapa-tetnic:a2', KUKL = 'naczyniarum:mapa-tetnic:uklad', d = APPD['mapa-tetnic']; if (!d || !d.drzewo || !window.Atlas2App) return;
const wez = k => { try { return localStorage.getItem(k); } catch (_) { return null; } }, bezK = k => { try { localStorage.removeItem(k); } catch (_) { /* bez pamięci */ } };
const DZ = DRZEWA2.z, DO = DRZEWA2.o, LISTA = [['t', d.drzewo], ['z', DZ.drzewo], ['o', DO.drzewo]], TAB = DANE2.tablice, jest = (t, u) => !!TAB[t] && (!u || TAB[t].u.includes(u));
let ap = null; const app = () => ap || (ap = window.Atlas2App({drzewa: LISTA, regiony: {t: d.regiony, o: DO.regiony}, zrodla: {t: d.zrodlo, z: DZ.zrodlo, o: DO.zrodlo}, dane: DANE2, adres: f => 'atlas/' + f, jezyk: () => (typeof isF === 'function' && isF() ? 'en' : 'la')}));

document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-atlas]'); if (a) { e.preventDefault(); e.stopPropagation(); otworz(a.getAttribute('data-atlas')); } }, true);
function otworz(id) {
  if (typeof id === 'string' && id) { const m = /^tablica:([\w-]+)(?:@(\w+))?$/.exec(id); return app().otworz(m ? {tablica: m[1], uklad: m[2]} : {id}); }
  /* ostatni układ zapisany jeszcze przez stary atlas (osobny klucz) – użyty raz, potem układ pamięta sam atlas */
  let a = null; try { a = JSON.parse(wez(KA2)); } catch (_) { /* zły zapis */ } const u = wez(KUKL); if (u) bezK(KUKL); return app().otworz(u && !(a && a.u) ? {uklad: u} : {});
}

/* Tytuł z notatek → naczynie, narząd („Żyła pachowa”, „Zatoka szczękowa”) albo tablica („Tętnice ręki”); gdy tytuł nie mówi o niczym z atlasu – null. */
const TYT = {
  'tetnice przedramienia': 'przedramie', 'tetnice reki': 'reka', 'tetnice stopy': 'stopa', 'tetnice krezkowe': 'krezkowe', 'tetnice mozgowia': 'mozg', 'tetnice wiencowe': 'serce', 'tetnice serca': 'serce', 'naczynia sciany serca tetnice wiencowe': 'serce', 'tchawica i oskrzela glowne': 'tchawica',
  'zyly krazenia wielkiego uklad ogolny': 'calosc@v', 'zyly glowy i szyi': 'szyja@v', 'zyly konczyny gornej': 'zyly-kg', 'zyly konczyny dolnej': 'zyly-kd', 'uklad zyl nieparzystych': 'nieparzyste', 'krazenie wrotne': 'wrotna', 'krazenie male plucne': 'naczynia-pluc', 'zyly serca': 'serce@v',
  'schemat budowy ukladu oddechowego': 'odd-calosc', 'grzbiet koniec podstawa i nozdrza': 'nos', 'sciany jamy nosowej': 'jama-nosowa-sciany', 'malzowiny i przewody co gdzie uchodzi': 'jama-nosowa-sciany', 'malzowiny i przewody budowa': 'jama-nosowa-sciany', 'krtan polozenie i szkielet': 'krtan-chrzastki', 'chrzastki krtani podzial': 'krtan-chrzastki', 'krtan polaczenia': 'krtan-wiezadla', 'krtan jama': 'krtan-jama', 'pietra jamy krtani': 'krtan-jama', 'krtan miesnie i czynnosc': 'krtan-miesnie', 'poszczegolne miesnie': 'krtan-miesnie', 'budowa sciany tchawicy': 'tchawica', 'oskrzela segmentowe prawe': 'oskrzela', 'oskrzela segmentowe lewe': 'oskrzela', 'pluca budowa zewnetrzna': 'pluco-prawe', 'powierzchnie i brzegi pluca': 'pluco-prawe', 'szczeliny i platy': 'pluco-prawe', 'platy pluc': 'pluco-prawe', 'bruzdy na powierzchni srodpiersiowej': 'pluco-lewe', 'segmenty oskrzelowo-plucne': 'segmenty', 'oplucna i jama oplucnej': 'oplucna', 'zachylki oplucnej': 'oplucna', 'pozostale zachylki': 'oplucna', 'granice pluc i oplucnej': 'granice-oplucnej', 'dolne granice pluc i oplucnej': 'granice-oplucnej', 'unaczynienie pluc czynnosciowe i odzywcze': 'naczynia-pluc'
};
const TID = {
  'galezie luku aorty': 'luk-aorty', 'aorta piersiowa galezie': 'aorta-piersiowa', 'aorta brzuszna galezie': 'aorta-brzuszna',
  'zyla glowna gorna i zyly ramienno-glowowe': 'z-glowna-gorna', 'zyla glowna dolna i zyly biodrowe': 'z-glowna-dolna', 'doplywy zatoki wiencowej': 'z-zatoka-wiencowa', 'mniejsze zyly serca': 'z-przednie-serca',
  'miesnie i skora nosa': 'o-warstwa-miesniowa-nosa', 'chrzastki drobne i blona wloknista': 'o-chrzastki-skrzydlowe-mniejsze', 'malzowina i przewod nosowy dolny': 'o-malzowina-dolna', 'malzowina i przewod nosowy srodkowy': 'o-malzowina-srodkowa', 'malzowina i przewod nosowy gorny': 'o-malzowina-gorna', 'rozwor polksiezycowaty i lejek sitowy': 'o-rozwor-polksiezycowaty', 'rozwor szczekowy i ciemiaczka nosowe': 'o-rozwor-szczekowy', 'przewod nosowy wspolny i nosowo-gardlowy': 'o-przewod-wspolny', 'grobla nosa i przedsionek przewodu srodkowego': 'o-grobla-nosa', 'sploty jamiste i wyglad blony sluzowej': 'o-sploty-jamiste', 'sciana boczna': 'o-sciana-boczna',
  'brzegi i rogi': 'o-chrzastka-tarczowata', 'chrzastki nalewkowate i pozostale': 'o-chrzastki-nalewkowate', 'chrzastki rozkowate i klinowate': 'o-chrzastki-rozkowate', 'wiezadla naglosni i wiezadlo pierscienno-tchawicze': 'o-wiezadlo-gnykowo-naglosniowe', 'cialo tluszczowe i zamkniecie wejscia do krtani': 'o-cialo-tluszczowe-krtani', 'stozek sprezysty i wiezadlo glosowe': 'o-stozek-sprezysty', 'faldy kieszonki i wargi glosowe': 'o-fald-kieszonki', 'glosnia i szpara glosni': 'o-glosnia', 'blona sluzowa i gruczoly': 'o-blona-sluzowa-krtani', 'm tarczowo-nalewkowy i m glosowy': 'o-m-tarczowo-nalewkowy', 'miesnie naglosni': 'o-miesnie-wejscia-do-krtani', 'polozenia szpary glosni': 'o-szpara-glosni',
  'najmniejsze oskrzela i oskrzeliki': 'o-oskrzeliki', 'szczyt i podstawa pluca': 'o-szczyt-pluca', 'wneka i korzen pluca': 'o-wneka-pluca', 'zraziki grona i pecherzyki': 'o-zraziki-plucne', 'jama oplucnej krezka i wiezadlo plucne': 'o-jama-oplucnej', 'przednia granica oplucnej i brzeg przedni pluca': 'o-przednia-linia-graniczna', 'naczynia czynnosciowe': 'o-naczynia-plucne', 'naczynia odzywcze': 'o-naczynia-oskrzelowe', 'chlonka i nerwy pluc': 'o-naczynia-chlonne-pluc'
};
let NAZ = null;
const pr = s => String(s).replace(/<[^>]*>/g, '').replace(/\([^)]*\)/g, ' ').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[–—]/g, ' ').replace(/[^a-z\- ]+/g, ' ').replace(/\s+/g, ' ').replace(/ - /g, ' ').trim();
/* jest co pokazać: naczynie albo narząd ma rysunek na którejś gotowej tablicy */
const narys = id => (DANE2.indeks[id] ? id : null);
function zNazwy(t) {
  if (!NAZ) {
    NAZ = {}; const L = {};
    for (const [u, k] of LISTA) (function w(q) { if (q.typ !== 'grupa' && q.typ !== 'serce' && q.typ !== 'kolo' && !(u === 'o' && /^(tetnica|zyla|grupa-t|oskrzele-seg)$/.test(q.typ))) { const n = pr(q.n.replace(/^t\. /, 'tętnica ').replace(/^tt\. /, 'tętnice ').replace(/^ż\. /, 'żyła ').replace(/^żż\. /, 'żyły ')); L[u + n] = (L[u + n] || 0) + 1; if (!(n in NAZ)) NAZ[n] = u === 'o' && L[u + n] > 1 ? null : q.id; else if (u === 'o' && L[u + n] > 1 && String(NAZ[n]).startsWith('o-')) NAZ[n] = null; } (q.c || []).forEach(w); })(k);   // nazwy części powtarzające się w układzie oddechowym („brzeg górny”) nic nie znaczą bez kontekstu
    for (const n in NAZ) if (/ lew[ay]$/.test(n) && !(n.slice(0, -5) in NAZ)) NAZ[n.slice(0, -5)] = NAZ[n];
  }
  const p = pr(t), c = p.split(/ i (?=tetnic|kolo|wewnetrzn|udow|zyl)/)[0].trim(); for (const h of [p, c]) if (TYT[h]) { const [q, u] = TYT[h].split('@'), k = {v: 'z', o: 'o'}[u]; if (jest(q, k)) return 'tablica:' + TYT[h]; } if (TID[p] && narys(TID[p])) return TID[p]; if (NAZ[p] && narys(NAZ[p])) return NAZ[p]; return NAZ[c] && narys(NAZ[c]) ? NAZ[c] : null;
}
/* Karta w notatce: trzy miniatury tablic, wczytane dopiero przy zbliżeniu do ekranu; nic się nie rusza. */
function karta(e) {
  if (!e) return; const wez3 = [['serce', 'reka', ...Object.keys(TAB)], ['calosc', ...Object.keys(TAB)], ['krtan-jama', 'pluco-lewe', 'zyly-kg', 'zatoki', 'reka', ...Object.keys(TAB)]], L = []; for (const K of wez3) { const t = K.find(t => TAB[t] && !L.includes(t)); if (t) L.push(t); }
  const k = document.createElement('span'); k.className = 'a2-karta'; if (getComputedStyle(e).position === 'static') e.style.position = 'relative'; e.append(k);
  const rys = () => { for (const t of L) { const i = new Image(); i.alt = ''; i.decoding = 'async'; i.src = 'atlas/' + t + '.min.webp'; k.append(i); } };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(q => q.isIntersecting)) { io.disconnect(); rys(); } }, {rootMargin: '400px'}); io.observe(e); } else rys();
}
const ile = Object.keys(TAB).length, ma = u => Object.keys(TAB).some(t => TAB[t].u.includes(u));
NAPP['mapa-tetnic'] = {title: 'Atlas naczyń i układu oddechowego', sub: ile + ' tablic · ' + ['tętnice', ma('z') && 'żyły', ma('o') && 'układ oddechowy'].filter(Boolean).join(' · '), cta: 'Otwórz atlas', teaser: karta, open: otworz, zNazwy, get _t() { return app()._t; }};
window.otworzAtlas = otworz; try { Object.defineProperty(window, '__mapaTetnic', {configurable: true, get: () => NAPP['mapa-tetnic']._t}); } catch (_) { /* tylko testy */ }
})();
