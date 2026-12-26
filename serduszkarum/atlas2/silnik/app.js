/* ATLAS 2 – aplikacja wokół rdzenia (atlas.js): pasek, wyszukiwarka, okolice i tablice, droga krwi, opis, schemat rozgałęzień, sprawdzian,
   numerki, szczegóły, pamięć stanu. Panele stoją OBOK ryciny (PC) albo POD nią (telefon) – nigdy na niej.
   const ap = Atlas2App({drzewa: [['t', korzeń], ['z', korzeń], ['o', korzeń]], regiony: {t: […], o: […]}, zrodla: {t, z, o}, dane, adres: plik => url, jezyk: () => 'la'|'en'});  ap.otworz({id?, tablica?, uklad?}); ap.zamknij(); ap._t – testy.
   dane – wynik zloz_atlas.py (tablice, przydział id, indeks, strony gałęzi, poziomy orientacyjne, angielski). */
(function () {
'use strict';
const KEY = 'naczyniarum:mapa-tetnic:v2', KA2 = 'naczyniarum:mapa-tetnic:a2', KSCH = 'naczyniarum:mapa-tetnic:schem';
const el = (t, k, tx) => { const e = document.createElement(t); if (k) e.className = k; if (tx != null) e.textContent = tx; return e; };
const ik = (d, g) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${g || 2.1}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IK = {
  wroc: ik('<path d="M15 5l-7 7 7 7"/>'), szukaj: ik('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>'), menu: ik('<path d="M5 7h14M5 12h14M5 17h14"/>'), dol: ik('<path d="M7 10l5 5 5-5"/>'), x: ik('<path d="M6 6l12 12M18 6L6 18"/>'),
  cofnij: ik('<path d="M9 7L4 12l5 5"/><path d="M4 12h10a5 5 0 0 1 0 10h-2" transform="translate(0 -2)"/>'), podpisy: ik('<path d="M4 7h16M4 12h10M4 17h13"/>'), numerki: ik('<circle cx="12" cy="12" r="8"/><path d="M10.8 9.2l1.9-1.1V16"/>'),
  rozwin: ik('<path d="M12 3v18M12 8L6 4M12 8l6-4M12 14l-6-3M12 14l6-3"/>'), zwin: ik('<path d="M12 3v18M12 8L9.4 6.3M12 8l2.6-1.7"/>'), quiz: ik('<path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.1-1.5 2.1v.4"/><circle cx="12" cy="18" r=".7" fill="currentColor"/>'),
  schemat: ik('<path d="M7 3v18"/><path d="M7 8q0 3 3 3h7"/><path d="M7 14q0 3 3 3h7"/>'), legenda: ik('<path d="M4 6h4M12 6h8M4 12h4M12 12h8M4 18h4M12 18h8"/>'), plus: ik('<path d="M12 5v14M5 12h14"/>'), minus: ik('<path d="M5 12h14"/>'),
  calosc: ik('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), ekran: ik('<path d="M9 4H4v5M15 20h5v-5M4 4l6 6M20 20l-6-6"/>'), g: ik('<path d="M12 19V5M6 11l6-6 6 6"/>'), d: ik('<path d="M12 5v14M6 13l6 6 6-6"/>'), l: ik('<path d="M19 12H5M11 6l-6 6 6 6"/>'), p: ik('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  serce: '<svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21c-6-4.300-9-7.600-9-11.300A4.700 4.700 0 0 1 12 7.500a4.700 4.700 0 0 1 9 2.200C21 13.400 18 16.700 12 21z"/></svg>'
};
const UKL = [['a', 'Tętnice'], ['v', 'Żyły'], ['o', 'Oddechowy'], ['all', 'Wszystko']], UT = {a: 't', v: 'z', o: 'o', all: 'w', t: 't', z: 'z', w: 'w'}, UA = {t: 'a', z: 'v', o: 'o', w: 'all'};   // zapis stanu używa oznaczeń ze starego atlasu (a, v, o, all)
/* Słownictwo układów: tętnica odchodzi od pnia i ma gałęzie, żyła uchodzi do większej i ma dopływy, narząd składa się z części. */
const SL = {
  t: {atlas: 'Atlas tętnic', haslo: 'Od serca po łuk podeszwowy', il: ['tętnica', 'tętnice', 'tętnic'], lista: 'Tętnice na tej tablicy', ods: 'Odsłonięte tętnice', od: 'Odchodzi od', dz: 'Gałęzie', dz1: 'Gałąź', bez: 'bez gałęzi', gora: 'Pień', szczyt: 'początek', pop: 'Poprzednia gałąź', nas: 'Następna gałąź', kon: ['pierwsza', 'ostatnia'], dal: 'przedłużenie', dal2: 'dalej: ', inne: ['inna gałąź', 'inne gałęzie', 'innych gałęzi'], przo: ['naczynie', 'naczynia', 'naczyń'], zwin: 'Zwiń gałęzie na mapie', rozw: 'Rozwiń gałęzie na mapie', spr: 'Sprawdź się z gałęzi', od2: 'od: ', grupa: 'grupa gałęzi', droga: 'Droga krwi od serca', sch: 'Schemat rozgałęzień', para: 'Żyła o tej nazwie'},
  z: {atlas: 'Atlas żył', haslo: 'Żyły całego ciała', il: ['żyła', 'żyły', 'żył'], lista: 'Żyły na tej tablicy', ods: 'Odsłonięte żyły', od: 'Uchodzi do', dz: 'Dopływy', dz1: 'Dopływ', bez: 'bez dopływów', gora: 'Uchodzi do', szczyt: 'serce', pop: 'Poprzedni dopływ', nas: 'Następny dopływ', kon: ['pierwszy', 'ostatni'], dal: 'przedłużenie', dal2: 'dalej: ', inne: ['inny dopływ', 'inne dopływy', 'innych dopływów'], przo: ['naczynie', 'naczynia', 'naczyń'], zwin: 'Zwiń dopływy na mapie', rozw: 'Rozwiń dopływy na mapie', spr: 'Sprawdź się z dopływów', od2: 'do: ', grupa: 'grupa dopływów', droga: 'Droga krwi do serca', sch: 'Schemat dopływów', para: 'Tętnica o tej nazwie'},
  o: {atlas: 'Układ oddechowy', haslo: 'Od nozdrzy po pęcherzyki płucne', il: ['struktura', 'struktury', 'struktur'], lista: 'Struktury na tej tablicy', ods: 'Odsłonięte struktury', od: 'Część', dz: 'Składa się z', dz1: 'Składa się z', bez: 'bez części', gora: 'Należy do', szczyt: 'całość', pop: 'Poprzednia część', nas: 'Następna część', kon: ['pierwsza', 'ostatnia'], dal: '', dal2: '', inne: ['inna część', 'inne części', 'innych części'], przo: ['poziom', 'poziomy', 'poziomów'], zwin: 'Zwiń części na mapie', rozw: 'Rozwiń części na mapie', spr: 'Sprawdź się z części', od2: 'część: ', grupa: 'grupa', droga: 'Położenie w układzie oddechowym', sch: 'Schemat budowy', para: ''},
  w: {atlas: 'Atlas naczyń i układu oddechowego', haslo: 'Tętnice i żyły na jednej rycinie', il: ['struktura', 'struktury', 'struktur'], ods: 'Odsłonięte nazwy', droga: 'Droga krwi', sch: 'Schemat'}
};
const odm = (n, a, b, c) => { const d = n % 10, e = n % 100; return n === 1 ? a : d >= 2 && d <= 4 && (e < 12 || e > 14) ? b : c; };
const pelna = s => s.replace(/(^|[\s(/])żż\. /g, '$1żyły ').replace(/(^|[\s(/])ż\. /g, '$1żyła ').replace(/(^|[\s(/])mm\. /g, '$1mięśnie ').replace(/(^|[\s(/])m\. /g, '$1mięsień ').replace(/(^|[\s(/])tt\. /g, '$1tętnice ').replace(/(^|[\s(/])t\. /g, '$1tętnica ').replace(/(^|[\s(/])gg\. /g, '$1gałęzie ').replace(/(^|[\s(/])g\. /g, '$1gałąź ');
const duza = s => s.charAt(0).toUpperCase() + s.slice(1);
/* Miękkie podziały długich słów na sylaby (dwuznaki razem; zbitka spółgłosek dzieli się przed ostatnią) – do wąskich przycisków steru i schematu. */
const dziel = t => t.replace(/[^\s\u00a0-]{10,}/g, w => {
  const T = w.match(/ch|cz|sz|rz|dz|dź|dż|i(?=[aeouyąęó])|./gi), sam = q => /^[aeiouyąęó]$/i.test(q) && q.length === 1; const jest = T.map((q, i) => sam(q) && !(q.toLowerCase() === 'i' && T[i + 1] && sam(T[i + 1]))); let r = '', ile = 0, ost = -1;
  for (let i = 0; i < T.length; i++) { if (jest[i]) ost = i; const nast = jest.indexOf(true, i); if (ost >= 0 && i > ost && nast === i + 1 && !(T[i].toLowerCase() === 'i') && ile > 2 && w.length - ile > 2) { r += '\u00ad'; } else if (ost >= 0 && nast === i + 2 && T[i + 1].toLowerCase() === 'i' && i > ost && ile > 2 && w.length - ile > 2) r += '\u00ad'; r += T[i]; ile += T[i].length; }
  return r;
});
const prosto = s => String(s || '').toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const norma = s => prosto(s).replace(/\b(tt?|gg?|aa?|rr?|mm?|nn?|zz?|vv?)\./g, ' ').replace(/\b(zyla|zyly|zyle|zyl|vena|venae|vein|veins|tetnica|tetnice|tetnicy|tetnic|galaz|galezie|galezi|arteria|arteriae|ramus|rami|artery|arteries|branch|branches)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const wczyt = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (_) { return null; } };
const zapisz = (k, v) => { try { localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); } catch (_) { /* pamięć niedostępna – atlas działa bez niej */ } };

function Atlas2App(o) {
  const TABEN = {"serce": "Heart", "aorta-piersiowa": "Aortic arch and thoracic aorta", "klatka-przod": "Anterior thoracic wall (tłum. własne)", "szyja": "Neck", "glowa-bok": "Head", "jezyk-gardlo": "Tongue and pharynx", "szczekowa": "Maxillary artery", "jama-nosowa": "Nasal cavity", "ucho": "Ear", "mozg": "Brain", "oczodol": "Orbit", "rdzen": "Spinal cord", "pacha": "Axillary region", "ramie": "Arm and elbow", "przedramie": "Forearm", "reka": "Hand", "aorta-brzuszna": "Abdominal aorta", "pien-trzewny": "Coeliac trunk", "krezkowe": "Superior and inferior mesenteric arteries", "miednica-meska": "Male pelvis (tłum. własne)", "miednica-zenska": "Female pelvis (tłum. własne)", "krocze": "Perineum", "pachwina": "Inguinal region", "udo": "Thigh", "kolano": "Knee", "podudzie": "Leg", "stopa": "Foot", "zatoki": "Dural venous sinuses", "nieparzyste": "Azygos vein", "wrotna": "Hepatic portal vein", "zyly-kg": "Superficial veins of upper limb (tłum. własne)", "zyly-kd": "Superficial veins of lower limb (tłum. własne)", "odd-calosc": "Respiratory system", "nos": "Nose", "jama-nosowa-sciany": "Nasal cavity", "zatoki-nosa": "Paranasal sinuses", "krtan-chrzastki": "Laryngeal cartilages", "krtan-wiezadla": "Laryngeal joints and ligaments (tłum. własne)", "krtan-jama": "Laryngeal cavity", "krtan-miesnie": "Laryngeal muscles", "tchawica": "Trachea and main bronchi (tłum. własne)", "oskrzela": "Bronchial tree (tłum. własne)", "pluco-prawe": "Right lung", "pluco-lewe": "Left lung", "segmenty": "Bronchopulmonary segments", "naczynia-pluc": "Vessels and nodes of lungs (tłum. własne)", "oplucna": "Pleura", "granice-oplucnej": "Borders of lungs and pleura (tłum. własne)", "srodpiersie": "Mediastinum"}, TABENZ = {"szczekowa": "Pterygoid venous plexus", "aorta-piersiowa": "Superior vena cava", "aorta-brzuszna": "Inferior vena cava", "pien-trzewny": "Splenic and gastric veins (tłum. własne)", "krezkowe": "Superior and inferior mesenteric veins"};   // tytuły tablic w trybie angielskim (FIPAT; własne oznaczone)
  const {D, L: LISTA} = window.Atlas2.drzewa(o.drzewa), DN = o.dane, TAB = DN.tablice, ISTN = (t, u) => { u = u || ST.u; return !!TAB[t] && (u === 'w' || TAB[t].u.includes(u)); };   // tablica jest i ma rysunek dla układu
  const nt = t => (ST.u === 'z' && TAB[t].nz) || TAB[t].n, CAL = u => (ISTN('calosc', u) ? 'calosc' : ISTN('odd-calosc', u) ? 'odd-calosc' : null), CALE = ['calosc', 'odd-calosc'], uDla = id => (ST.u === 'w' || !D[id] || D[id].ukl === ST.u ? ST.u : D[id].ukl), sl = id => SL[id && D[id] ? D[id].ukl : ST.u];
  const REG = Object.fromEntries([...o.regiony.t, ...o.regiony.o].map(r => [r.id, r.n])), REGU = u => (u === 'o' ? o.regiony.o.filter(r => r.id !== 'odd') : u === 'w' ? [...o.regiony.t, {id: 'odd', n: 'Oddechowy'}] : o.regiony.t), NACZ = LISTA.filter(n => n.nacz), ILE = {t: 0, z: 0, o: 0}; for (const n of NACZ) ILE[n.ukl]++; const NT = ILE.t, ileU = u => (u === 'w' ? NACZ.length : ILE[u]);
  const TWORZY = {}; for (const n of LISTA) for (const i of n.tworza || []) (TWORZY[i] = TWORZY[i] || []).push(n.id);
  const LIN = {}; for (const [v, k, cap, przed] of DN.linie) LIN[v + k] = {cap, przed};
  for (const n of LISTA) { n.klucz = norma(pelna(n.n)) + ' ' + norma(n.la) + ' ' + norma(DN.en[n.id]); n.klucz0 = prosto(n.n) + ' ' + prosto(n.la) + ' ' + prosto(DN.en[n.id]); }
  const jezyk = () => (o.jezyk && o.jezyk() === 'en' ? 'en' : 'la');
  const ST = {u: 't', per: {}, sel: null, mode: 'auto', x: {}, lab: 'n', quiz: 0, qr: {}, qs: null, zak: 'opis', ark: 'pol', schl: null, kam: null};
  let root = null, at = null, C = {}, otw = false, uk = 'pc', HIST = 0, ostFokus = null, HI = [], oknoZ = null, podpT = 0, zapT = 0, autoF = null, exp = {};

  // ================================================================ budowa
  const guz = (kl, tx, ikona, fn, etyk) => { const b = el('button', kl); b.type = 'button'; if (ikona) b.innerHTML = IK[ikona]; if (tx) b.append(el('span', '', tx)); if (etyk) { b.setAttribute('aria-label', etyk); b.title = etyk; } if (fn) b.onclick = fn; return b; };
  function buduj() {
    root = el('div', 'a2'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-label', 'Atlas naczyń i układu oddechowego');
    const gora = el('header', 'a2-gora'), dr = el('div', 'a2-dr'), qb = el('div', 'a2-qb'), sr = el('div', 'a2-sr'), szyna = el('nav', 'a2-szyna'), schl = el('section', 'a2-schl'), ryc = el('div', 'a2-ryc'), pan = el('aside', 'a2-pan'), podp = el('div', 'a2-podp');
    const szuk = el('div', 'a2-szuk'), inp = el('input'), wyn = el('div', 'a2-wyn'); inp.type = 'search'; inp.placeholder = 'Szukaj w atlasie…'; inp.id = 'a2-szukaj'; inp.autocomplete = 'off'; inp.spellcheck = false;
    for (const [a, v] of [['aria-label', 'Szukaj po nazwie: tętnice, żyły, układ oddechowy, tablice'], ['role', 'combobox'], ['aria-expanded', 'false'], ['aria-autocomplete', 'list'], ['aria-controls', 'a2-wyniki'], ['enterkeyhint', 'search']]) inp.setAttribute(a, v);
    wyn.id = 'a2-wyniki'; wyn.setAttribute('role', 'listbox'); wyn.hidden = true; szuk.innerHTML = IK.szukaj; szuk.append(inp, guz('a2-szx', '', 'x', () => szukajPokaz(false), 'Zamknij wyszukiwarkę'), wyn);
    const okol = el('nav', 'a2-okol'); okol.setAttribute('aria-label', 'Okolice i narządy');
    const ukl = el('div', 'a2-ukl a2-seg'); ukl.setAttribute('role', 'group'); ukl.setAttribute('aria-label', 'Układ'); for (const [id, n] of UKL) { const b = guz('', n, '', () => uklad(id)); b.dataset.u = id; b.setAttribute('aria-pressed', 'false'); ukl.append(b); }
    const wyb = guz('a2-wyb', 'Tablica', '', () => wyborTablicy(null, wyb), 'Wybierz okolicę i tablicę'); wyb.insertAdjacentHTML('beforeend', IK.dol); const ukm = guz('a2-ukm', 'Tętnice', '', () => ukladOkno(ukm), 'Wybierz układ: tętnice, żyły, oddechowy, wszystko'); ukm.insertAdjacentHTML('beforeend', IK.dol);
    gora.append(guz('a2-wroc', 'Wróć', 'wroc', () => zamknij(), 'Zamknij atlas i wróć'), wyb, szuk, okol, ukl, ukm, guz('a2-lupa', '', 'szukaj', () => szukajPokaz(true), 'Szukaj w atlasie'), guz('a2-men', '', 'menu', e => menu(e.currentTarget), 'Więcej narzędzi'));
    const okr = el('nav', 'a2-okr'), uj = el('div', 'a2-uj'); okr.setAttribute('aria-label', 'Droga krwi od serca'); uj.setAttribute('role', 'group'); uj.setAttribute('aria-label', 'Ujęcia na tej tablicy');
    dr.append(guz('a2-cof', '', 'cofnij', () => cofnij(), 'Poprzednio oglądane'), okr, uj, guz('a2-cal', '', 'calosc', () => at.dopasuj(true), 'Pokaż całą tablicę'));
    const qw = guz('a2-qw', 'Odsłoń', '', () => odslonWszystkie(), 'Odsłoń wszystkie'); qw.append(el('i', '', ' wszystkie')); qb.hidden = true; qb.append(el('span', 'a2-qn'), qw, guz('', 'Od nowa', '', () => { ST.qr = {}; odswiezQuiz(); }), guz('a2-qx', '', 'x', () => sprawdzian(false), 'Zakończ sprawdzian'));
    szyna.setAttribute('aria-label', 'Narzędzia ryciny'); const nz = (id, n, f, tog) => { const b = guz('a2-nz', n, id, f, n === 'Rozwiń' ? 'Rozwiń wszystko' : n === 'Zwiń' ? 'Zwiń do głównych pni' : null); b.dataset.nz = id; if (tog) b.setAttribute('aria-pressed', 'false'); return b; };
    szyna.append(nz('podpisy', 'Podpisy', () => napisy('n'), 1), nz('numerki', 'Numerki', () => napisy('num'), 1), nz('rozwin', 'Rozwiń', () => tryb('all'), 1), nz('zwin', 'Zwiń', () => tryb('trunks'), 1), nz('quiz', 'Sprawdź się', () => sprawdzian(!ST.quiz), 1), nz('schemat', 'Schemat', () => schematPrzel(), 1), nz('legenda', 'Legenda', e => legendaOkno(e.currentTarget)), el('i', 'a2-odst'),
      nz('plus', 'Bliżej', () => at.skok(1.5)), nz('minus', 'Dalej', () => at.skok(1 / 1.5)), nz('calosc', 'Całość', () => at.dopasuj(true)), nz('ekran', 'Ekran', () => pelnyEkran(), 1));
    schl.setAttribute('aria-label', 'Schemat'); pan.setAttribute('aria-label', 'Opis'); podp.setAttribute('role', 'status'); podp.setAttribute('aria-live', 'polite');
    sr.append(szyna, schl, ryc, pan); root.append(gora, dr, qb, sr, guz('a2-zen', 'Zamknij pełny ekran', 'x', () => pelnyEkran(false)));
    C = {gora, dr, qb, sr, szyna, schl, ryc, pan, podp, szuk, inp, wyn, okol, ukl, ukm, wyb, okr, uj, cof: dr.firstChild};
    at = window.Atlas2(ryc, {D, spis: {id: DN.id}, indeks: DN.indeks, tablica: wczytajTab, jest: t => ISTN(t), obraz: n => o.adres(n), powloka: 1, zakryj});
    at.naWybor = poWyborze; ryc.append(podp); at.naTablice = poTablicy; at.naCel = celNaRycinie; at.naNajazd = podswietl; at.naKamere = () => { zachowaj(); autoOgnisko(); };
    at.naPrzejscie = p => { if (!ISTN(p.t)) return podpowiedz('Ta tablica jest jeszcze w przygotowaniu'); const ma = D[p.id] && (DN.indeks[p.id] || []).includes(p.t); zapamietaj(); at.otworz(p.t, ma ? p.id : null); };
    at.naPole = p => { const L = tabPola(p); if (!L.length) return podpowiedz('Tablice tej okolicy są jeszcze w przygotowaniu'); if (L.length === 1) idzTablica(L[0]); else wyborTablicy(L, null, p.n); };
    at.brakTablicy = (t, id) => podpowiedz(navigator.onLine === false ? 'Brak połączenia – nie udało się wczytać tablicy' : ISTN(t) ? 'Nie udało się wczytać tablicy „' + nt(t) + '”. Spróbuj ponownie.' : 'Tablica „' + (TAB[t] ? nt(t) : DN.plan[t] || t) + '” jest jeszcze w przygotowaniu');
    inp.addEventListener('input', () => szukaj(inp.value)); inp.addEventListener('keydown', szukajKlaw); inp.addEventListener('focus', () => { if (inp.value) szukaj(inp.value); });
    inp.addEventListener('blur', () => setTimeout(() => { if (otw && !C.wyn.contains(document.activeElement) && document.activeElement !== inp) szukajPokaz(false, true); }, 160));
    root.addEventListener('keydown', klawisz); pan.addEventListener('pointerdown', arkDol); pan.addEventListener('pointermove', arkRuch); pan.addEventListener('pointerup', arkGora); pan.addEventListener('pointercancel', arkGora);
    for (const e of [pan, schl]) { e.addEventListener('pointerover', ev => { if (ev.pointerType === 'mouse') { const b = ev.target.closest('[data-id]'); at.najedz(b ? b.dataset.id : null, null, true); podswietl(b ? b.dataset.id : null); } }); e.addEventListener('pointerleave', () => { at.najedz(null, null, true); podswietl(null); }); }
    for (const n of ['gesturestart', 'gesturechange', 'gestureend']) root.addEventListener(n, e => e.preventDefault(), {passive: false});   // iOS: szczypanie całej strony
    if (window.ResizeObserver) new ResizeObserver(() => { if (otw) uklStrony(); }).observe(root);
  }
  /* Warstwy tablicy (tętnice / żyły / oddechowy) leżą w osobnych plikach; tryb decyduje, które wczytać. W trybie Żyły tętnice dochodzą blado. */
  const WAR = {}, KONC = {t: '.json', z: '.zyly.json', o: '.odd.json'};
  const warstwa = (t, u) => WAR[t + u] || (WAR[t + u] = fetch(o.adres(t + KONC[u])).then(r => { if (!r.ok) throw r.status; return r.json(); }).catch(e => { delete WAR[t + u]; throw e; }));
  function wczytajTab(t) { const u = ST.u; if (!ISTN(t, u)) return Promise.reject(t); return Promise.all([...TAB[t].u].filter(w => u === 'w' || w === u || (u === 'z' && w === 't')).map(w => warstwa(t, w).then(j => [w, j]))).then(L => { const T = window.Atlas2.zloz(Object.fromEntries(L), u); if (T && T.pola) { const P = T.pola.filter(p => tabPola(p).length); T.pola = P.length ? P : undefined; } return T; }); }
  /* Pole okolicy na „Całości”: tablice podane przez rysownika, które mają ten układ, i nowe tablice tej samej okolicy (np. zatoki przy głowie). */
  const DOD = {'glowa-bok': ['zatoki'], serce: ['nieparzyste'], 'aorta-brzuszna': ['wrotna'], pacha: ['zyly-kg'], ramie: ['zyly-kg'], przedramie: ['zyly-kg'], udo: ['zyly-kd'], podudzie: ['zyly-kd']};
  const tabPola = p => [...new Set([...(p.tt || [p.t]), ...(DOD[p.t] || [])])].filter(t => ISTN(t));
  /* PC (panele obok) od 900 px albo telefon poziomo; niżej – arkusz pod ryciną. */
  function uklStrony() {
    const W = root.clientWidth, H = root.clientHeight, byl = uk; uk = W >= 900 || (W >= 640 && H < 560) ? 'pc' : 'tel'; root.dataset.u = uk; root.classList.toggle('ciasno', W < 1250); root.classList.toggle('niski', H < 560); root.classList.toggle('szeroki', uk === 'pc' && W >= 1560);
    if (byl !== uk) { ark = null; panel(); } schematLewy(); if (uk === 'tel') arkUstaw(); at.odswiez();
  }

  // ================================================================ otwieranie, stan
  function otworz(p) {
    p = p || {}; if (!root) buduj(); if (!otw) { ostFokus = document.activeElement; document.body.append(root); otw = true; document.documentElement.classList.add('a2-on'); if (!p.bezHist) dopiszHist(); window.addEventListener('popstate', cofnieto); }
    const s0 = odczytaj(); if (p.uklad && UT[p.uklad]) ST.u = UT[p.uklad]; if (p.id && D[p.id]) ST.u = uDla(p.id); if (p.tablica && !ISTN(p.tablica) && TAB[p.tablica]) ST.u = TAB[p.tablica].u[0]; if (!Object.keys(TAB).some(t => ISTN(t))) ST.u = 't'; ustawU(ST.u); const s = ST.per[ST.u] || (ST.u === s0.u ? s0 : {});
    const id = p.id && D[p.id] ? p.id : p.tablica ? null : s.sel && D[s.sel] ? s.sel : null, t = p.tablica && ISTN(p.tablica) ? p.tablica : null, kam = !p.id && !p.tablica ? s.kam : null;
    if (document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (otw) { if (uk === 'tel') arkUstaw(); at.zmierz(); } });
    pokazTryby(); uklStrony(); panel(); at.pole.focus({preventScroll: true});
    const start = t || (!p.id && s.t && ISTN(s.t) ? s.t : null), dom = CAL(ST.u);
    at.tryb = ST.lab; at.szczeg = ST.mode;
    return (async () => {
      if (start) { await at.otworz(start, null, {cicho: true}); if (id) await at.wybierz(id, {tu: true, kadr: kam ? 'nic' : 'zawsze', cicho: true}); }
      else if (id) await at.wybierz(id, {kadr: 'zawsze'});
      if (!at.tablica) { if (dom) await at.otworz(dom); else { const f = Object.keys(TAB).find(t => ISTN(t)); if (f) await at.otworz(f); if (!id) wyborTablicy(null, C.wyb); } if (id && at.tablica) await at.wybierz(id, {kadr: 'pokaz'}); }
      if (kam && at.tablica && at.tablica.id === s.t) at._t.ustaw(...kam); return true;
    })();
  }
  const dopiszHist = () => { try { history.pushState({a2: 1}, ''); HIST = 1; } catch (_) { HIST = 0; } };
  const cofnieto = () => { if (otw && HIST) { HIST = 0; zamknij(true); } };
  function zamknij(zCofniecia) {
    if (!otw) return; zachowajTeraz(); otw = false; at.stoj(); oknoZamknij(); pelnyEkran(false); window.removeEventListener('popstate', cofnieto); if (!zCofniecia && HIST) { HIST = 0; try { history.back(); } catch (_) { /* ramka bez historii */ } }
    root.remove(); document.documentElement.classList.remove('a2-on'); if (ostFokus && ostFokus.focus) try { ostFokus.focus({preventScroll: true}); } catch (_) { /* element zniknął */ }
    if (ap.poZamknieciu) ap.poZamknieciu();
  }
  /* Oddanie ekranu innemu oknu (stary atlas): najpierw cofnięcie własnego wpisu historii, potem otwarcie tamtego, na końcu zamknięcie. */
  function przekaz(fn) {
    window.removeEventListener('popstate', cofnieto); zachowajTeraz(); let raz = 0; const kon = () => { if (raz++) return; window.removeEventListener('popstate', kon); fn(); zamknij(true); };
    if (HIST) { HIST = 0; window.addEventListener('popstate', kon); setTimeout(kon, 300); try { history.back(); } catch (_) { kon(); } } else kon();
  }
  /* Stan: klucz v2 jest wspólny ze starym atlasem (te same pola), nowe pola osobno w :a2 – stary zapis je by skasował. */
  function odczytaj() {
    const v = wczyt(KEY) || {}, a = wczyt(KA2), s = a || v; ST.mode = ['all', 'trunks'].includes(s.mode) ? s.mode : 'auto'; ST.x = s.x || {}; ST.lab = s.lab === 'num' ? 'num' : 'n'; ST.quiz = s.quiz ? 1 : 0; ST.qr = s.qr || {}; ST.qs = (a && a.qs) || null; if (ST.quiz) ST.lab = 'n';
    ST.u = UT[(a && a.u) || v.sys] || 't'; ST.per = {}; const dobra = q => (q && typeof q === 'object' ? {t: q.t, sel: q.sel && D[q.sel] && !D[q.sel].grupa ? q.sel : null, kam: Array.isArray(q.kam) && q.kam.length === 3 && q.kam.every(Number.isFinite) ? q.kam : null} : null); for (const u of 'tzow') { const q = dobra(a && a.per && a.per[u]); if (q) ST.per[u] = q; }
    ST.zak = (a && a.zak) || 'opis'; ST.ark = (a && a.ark) || 'pol'; const sc = wczyt(KSCH) || {}; ST.schl = sc.desktop == null ? 1 : sc.desktop; const q = dobra(s) || {}; if (q.sel && ST.u !== 'w' && D[q.sel].ukl !== ST.u) q.sel = null; if (!a) q.t = q.kam = null; return {...q, u: ST.u};
  }
  function zachowaj() { clearTimeout(zapT); zapT = setTimeout(zachowajTeraz, 250); }
  function zachowajTeraz() {
    clearTimeout(zapT); if (!otw || !at.tablica) return; const {kam} = miejsce(), w = {x: ST.x, mode: ST.mode, lab: ST.lab, sel: at.wybrane, quiz: ST.quiz, qr: ST.qr}, st = wczyt(KEY) || {};
    ST.per[ST.u] = miejsce(); zapisz(KEY, {...st, ...w, sys: UA[ST.u]}); zapisz(KA2, {...w, u: UA[ST.u], per: ST.per, t: at.tablica.id, kam, zak: ST.zak, ark: ST.ark, qs: ST.qs});
  }

  const miejsce = () => { const k = at.kamera; return {t: at.tablica.id, sel: at.wybrane, kam: [+(k.k / k.kF).toFixed(3), Math.round((k.W / 2 - k.x) / k.k), Math.round((k.H / 2 - k.y) / k.k)]}; };

  // ================================================================ układy: Tętnice | Żyły | Oddechowy | Wszystko
  function ustawU(u) {
    ST.u = u; at.uklad = u; root.dataset.uklad = u; for (const b of C.ukl.children) b.setAttribute('aria-pressed', String(UT[b.dataset.u] === u)); C.okol.textContent = ''; for (const [id, n] of [['calosc', 'Całość'], ...REGU(u).map(r => [r.id, r.n])]) { const b = guz('', KROT[n] || n, '', () => okolica(id, b)); if (KROT[n]) b.title = n; b.dataset.o = id; C.okol.append(b); }
    C.ukm.firstChild.textContent = UKL.find(q => UT[q[0]] === u)[1]; at.pole.setAttribute('aria-label', 'Rycina: ' + SL[u].atlas + '. Przeciągnij, aby przesunąć; dwa palce lub kółko – przybliżenie; dotknij, aby zobaczyć opis. Strzałki: góra i dół – po drzewie, w bok – sąsiednie.');
  }
  const KROT = {'Nos zewnętrzny i jama nosowa': 'Nos', 'Tchawica i jej gałęzie': 'Tchawica i oskrzela'};
  /* Naczynie o tej samej nazwie w drugim układzie (t. łokciowa ↔ żż. łokciowe) – do przełączania układu i odsyłacza w opisie. */
  let PARY = null; const rdzen = n => prosto(n.n).replace(/^(tt?|zz?)\. /, '').replace(/[^a-z ]+/g, ' ').trim().split(/\s+/).map(w => (w.length > 4 ? w.replace(/(ich|ych|ej|ie|ia|[aeyi])$/, '') : w)).join(' ');
  function para(id) { const n = D[id]; if (!n || !n.nacz || n.ukl === 'o') return null; if (!PARY) { PARY = {}; for (const q of NACZ) if (q.ukl !== 'o') { const k = q.ukl + rdzen(q); PARY[k] = k in PARY ? null : q.id; } } if (!/^(tt?|żż?)\. /.test(n.n)) return null; const p = PARY[(n.ukl === 't' ? 'z' : 't') + rdzen(n)]; return p && /^(tt?|żż?)\. /.test(D[p].n) ? p : null; }
  /* Przełączenie układu: ta sama tablica i kadr, gdy ma ten układ; inaczej ostatnio oglądana w nim, a na początku „Całość”. */
  function uklad(id) {
    const u = UT[id]; if (!u || u === ST.u) return Promise.resolve(false); if (!Object.keys(TAB).some(t => ISTN(t, u))) { podpowiedz('Ten układ jest jeszcze w przygotowaniu'); return Promise.resolve(false); }
    const t0 = at.tablica && at.tablica.id, s0 = at.wybrane; if (t0) { zapamietaj(); ST.per[ST.u] = miejsce(); } if (ST.quiz) { ST.qr = {}; ST.qs = null; } ustawU(u); const tu = t0 && ISTN(t0), P = ST.per[u] || {}, t = tu ? t0 : P.t && ISTN(P.t) ? P.t : CAL(u) || Object.keys(TAB).find(q => ISTN(q));
    return at.otworz(t, null, {cicho: true, zostaw: tu}).then(() => {
      const zost = s0 && (u === 'w' || D[s0].ukl === u) ? s0 : s0 && para(s0), sel = tu ? (zost && at.naTablicy(zost, true) ? zost : null) : P.t === t && P.sel && D[P.sel] ? P.sel : null; if (sel) return at.wybierz(sel, {tu: true, kadr: tu ? 'dosun' : 'pokaz'}); if (!tu && P.t === t && P.kam) at._t.ustaw(...P.kam);
    }).then(() => { if (ST.quiz) odswiezQuiz(); pokazTryby(); zachowaj(); return true; });
  }
  function ukladOkno(kot) { const f = el('div', 'a2-seg a2-kol'); for (const [id, n] of UKL) { const b = guz('', n, '', () => { oknoZamknij(); uklad(id); }); b.setAttribute('aria-pressed', String(UT[id] === ST.u)); f.append(b); } okno('Układ', f, kot, 'waskie'); }

  // ================================================================ chodzenie: wybór, historia, okolice
  /* wybór naczynia z innego układu sam przełącza układ (poza „Wszystko”) */
  const przejdzDo = id => { if (id && uDla(id) !== ST.u) { ST.per[ST.u] = miejsce(); ustawU(uDla(id)); } };
  const idz = (id, op) => { if (ST.quiz && zakryj(id)) { ST.qr[id] = 1; odswiezQuiz(); return; } zapamietaj(); przejdzDo(id); return at.wybierz(id, op); };
  function zapamietaj() { const t = at.tablica && at.tablica.id, id = at.wybrane, u = ST.u, z = HI[HI.length - 1]; if (t && !(z && z.t === t && z.id === id && z.u === u)) { HI.push({t, id, u}); if (HI.length > 60) HI.shift(); } C.cof.disabled = !HI.length; }
  function cofnij() { let z = HI.pop(); while (z && at.tablica && z.t === at.tablica.id && z.id === at.wybrane && z.u === ST.u) z = HI.pop(); C.cof.disabled = !HI.length; if (!z) return; if (z.u !== ST.u) ustawU(z.u); at.otworz(z.t, null, {cicho: true}).then(() => z.id ? at.wybierz(z.id, {tu: true}) : at.wybierz(null).then(() => at.dopasuj(true))); }
  function idzTablica(t) { oknoZamknij(); zapamietaj(); at.otworz(t); }
  function okolica(id, b) { if (id === 'calosc') { const c = CAL(ST.u); return c ? idzTablica(c) : wyborTablicy(null, b); } const L = tabOkolicy(id); if (!L.length) return podpowiedz('Tablice tej okolicy są jeszcze w przygotowaniu'); if (L.length === 1) return idzTablica(L[0]); if (oknoZ && oknoZ.kot === b) return oknoZamknij(); wyborTablicy(L, b, id === 'odd' ? 'Układ oddechowy' : REG[id]); }
  const OKO = o.regiony.o.map(r => r.id), tabOkolicy = id => Object.keys(TAB).filter(t => ISTN(t) && (TAB[t].o === id || (id === 'odd' && ST.u === 'w' && OKO.includes(TAB[t].o))) && !(ST.u !== 'w' && t === 'odd-calosc' && id !== 'odd'));
  function celNaRycinie(id) { if (ST.quiz && zakryj(id)) { ST.qr[id] = 1; at.pilne = id; const zost = quizLista().filter(zakryj).length; odswiezQuiz(); if (!zost) podpowiedz('Wszystkie nazwy odsłonięte'); if (napisWidac(id)) return true; } if (id === at.wybrane) return false; zapamietaj(); return false; }
  const napisWidac = id => at._t.napisy().some(q => q.id === id);
  function poWyborze(id, op) {
    ST.sel = id; at.pasek = !id; /* telefon: przy opisie przejścia są w nim (przyciski „Tablica: …”), miejsce zostaje dla ryciny */ if (id) { for (const p of at.droga(id)) if (p !== id && ST.x[p] === 0) delete ST.x[p]; if (ST.zak === 'tablica') ST.zak = 'opis'; } root.classList.toggle('sel', !!id); ukryjGalezie(); panel(); okruszki(); if (uk === 'tel') arkUstaw(); zachowaj();
  }
  function poTablicy(t) {
    const T = at.tablica; exp = {}; autoF = null; ST.ark0 = 'maly'; C.wyb.firstChild.textContent = nt(t); const o1 = (TAB[t] || {}).o, ok = t === CAL(ST.u) ? 'calosc' : ST.u === 'w' && OKO.includes(o1) ? 'odd' : o1; for (const b of C.okol.children) { const on = b.dataset.o === ok; b.setAttribute('aria-pressed', String(on)); if (on) wPole(C.okol, b); }
    C.uj.textContent = ''; if (T.widoki.length > 1) for (const w of T.widoki) C.uj.append(guz('a2-u', w.n, '', () => at.pokazWidok(w, true), w.o || null)); ST.sel = null; at.pasek = true; root.classList.remove('sel'); ukryjGalezie(); okruszki(); panel(); if (ST.quiz) odswiezQuiz(); if (uk === 'tel') arkUstaw(); zachowaj();
  }
  const wPole = (r, b) => { const x = b.offsetLeft - r.offsetLeft, w = b.offsetWidth; if (x < r.scrollLeft + 14 || x + w > r.scrollLeft + r.clientWidth - 14) r.scrollLeft = x - (r.clientWidth - w) / 2; };
  const nazwa = id => (zakryj(id) ? '?' : D[id].n);
  function lk(id, kl, tx) { const b = guz(kl || 'a2-lk', '', '', () => idz(id)); b.dataset.id = id; b.append(tx || nazwa(id)); if (zakryj(id)) b.classList.add('zak'); b.classList.add('u-' + D[id].ukl); return b; }
  function okruszki() {
    const id = at.wybrane; C.okr.textContent = ''; C.cof.disabled = !HI.length; if (!id) { const T = at.tablica; if (T) { C.okr.append(el('b', 'a2-tt', nt(T.id))); if (T.skad) C.okr.append(el('span', 'a2-ts', T.skad)); } return; }
    /* żyły: krew płynie od wybranego naczynia do serca, więc droga czyta się od niego */ const zy = D[id].ukl === 'z', dr = at.droga(id); C.okr.setAttribute('aria-label', sl(id).droga); (zy ? dr.reverse() : dr).forEach((i, j) => { if (j) C.okr.append(el('i', '', zy ? '→' : '›')); const b = lk(i, 'a2-ok'); if (i === id) b.setAttribute('aria-current', 'true'); C.okr.append(b); }); C.okr.scrollLeft = zy ? 0 : 1e6;
  }

  // ================================================================ szczegóły, napisy, sprawdzian
  const pien = n => n.dz.length > 0 || (n.w || 0) >= 1;
  function widoczne(id) { const n = D[id]; if (!n) return true; for (let p = n.rp; p; p = D[p].rp) if (ST.x[p] === 0) return false; if (ST.mode !== 'trunks' || pien(n) || ST.x[n.rp] === 1) return true; const s = at.wybrane; return !!s && (id === s || at.droga(s).includes(id)); }
  function ukryjGalezie() { if (!at.tablica) return; const z = new Set(); for (const c of [...at.czesci, ...at.ksztalty]) if (!c.bl && !widoczne(c.id)) z.add(c.id); at.ukryj(z); }
  function tryb(m) { ST.mode = ST.mode === m ? 'auto' : m; ST.x = {}; pokazTryby(); at.szczeg = ST.mode; ukryjGalezie(); panel(); zachowaj(); podpowiedz(ST.mode === 'all' ? 'Rozwinięto wszystko – w całym atlasie ' + ileU(ST.u) + ' ' + odm(ileU(ST.u), ...SL[ST.u].il) : ST.mode === 'trunks' ? (ST.u === 'o' ? 'Zostały większe struktury' : 'Zostały główne pnie') : 'Szczegóły pojawiają się po przybliżeniu'); }
  function napisy(v) { ST.lab = v; if (v === 'num' && ST.quiz) sprawdzian(false); at.tryb = v; pokazTryby(); panel(); zachowaj(); if (v === 'num') podpowiedz('Dotknij numerka, aby zobaczyć nazwę'); }
  function pokazTryby() { const S = {podpisy: ST.lab === 'n', numerki: ST.lab === 'num', rozwin: ST.mode === 'all', zwin: ST.mode === 'trunks', quiz: !!ST.quiz, schemat: root.classList.contains('szeroki') ? !!ST.schl : ST.zak === 'schemat', ekran: root.classList.contains('zen')}; for (const k in S) { const b = C.szyna.querySelector('[data-nz=' + k + ']'); if (b) b.setAttribute('aria-pressed', String(S[k])); } C.qb.hidden = !ST.quiz; }
  function zakryj(id) { return !!(ST.quiz && D[id] && D[id].nacz && !ST.qr[id] && id !== at.wybrane && (!ST.qs || D[ST.qs].dz.includes(id))); }
  function quizLista() { const T = at.tablica; if (!T) return []; return [...new Set(T.podp.map(p => p.id))].filter(i => D[i] && D[i].nacz && widoczne(i) && (!ST.qs || D[ST.qs].dz.includes(i))); }
  function odswiezQuiz() { pokazTryby(); if (ST.quiz) { const L = quizLista(), a = L.filter(i => !zakryj(i)).length; C.qb.firstChild.innerHTML = L.length ? '<i>Odsłonięte </i><b>' + a + '</b> z ' + L.length : 'Na tej tablicy nie ma pytań'; } at.tresc(); at.dobierz(); okruszki(); panel(); zachowaj(); }
  function sprawdzian(on, zakres) {
    ST.quiz = on ? 1 : 0; ST.qr = {}; ST.qs = on && zakres ? zakres : null; if (on && ST.lab === 'num') { ST.lab = 'n'; at.tryb = 'n'; } if (on && zakres) { delete ST.x[zakres]; const L = D[zakres].dz, t0 = at.tablica.id, ile = t => (t && ISTN(t) && !(CALE.includes(t) && t !== t0) ? L.filter(i => (DN.indeks[i] || []).includes(t)).length : 0), naj = [t0, ...Object.keys(TAB)].reduce((a, b) => (ile(b) > ile(a) ? b : a)); if (naj !== t0) { zapamietaj(); at.otworz(naj, null, {cicho: true}).then(() => at.wybierz(zakres, {tu: at.naTablicy(zakres, true), kadr: 'nic'}).then(() => { odswiezQuiz(); at.odswiez(); at.kadrGalezi(zakres); })); } }
    odswiezQuiz(); at.odswiez(); if (on && zakres) at.kadrGalezi(zakres); if (on) podpowiedz('Dotknij znaku zapytania, aby odsłonić nazwę');
  }
  function odslonWszystkie() { for (const i of quizLista()) ST.qr[i] = 1; odswiezQuiz(); }

  // ================================================================ panel: nagłówek + zakładki Opis | Schemat | Tablica
  const klawPanel = () => (uk === 'tel' ? 1 : 0);
  function panel() {
    if (!root || !at.tablica) return; const id = at.wybrane, n = id && D[id], P = C.pan, przew = P.dataset.id === (id || '') + ST.zak ? (P.querySelector('.a2-tr') || {}).scrollTop : 0; P.textContent = ''; P.dataset.id = (id || '') + ST.zak;
    const gl = el('div', 'a2-gl'); gl.append(el('i', 'a2-uch')); const tt = el('div', 'a2-tyt'); let zak = ST.zak; const schOsobno = root.classList.contains('szeroki') && ST.schl;
    if (n) {
      const t = at.tablica; tt.append(el('span', 'a2-reg', (REG[n.r] || '') + (n.typ === 'luk' || n.typ === 'kolo' ? ' · zespolenie' : '') + (gdzieIndziej(id) || nt(t.id) === REG[n.r] ? '' : ' · ' + nt(t.id))), el('h2', '', duza(pelna(n.n)) + (n.nr ? ' (' + n.nr + ')' : ''))); const obc = nazwaObca(n); if (obc) tt.append(obc);
      gl.append(tt, guz('a2-x', '', 'x', () => at.wybierz(null), 'Zamknij opis')); P.append(gl, ster(id)); if (zak === 'tablica' && uk !== 'pc') zak = 'tablica';
    } else {
      const T = at.tablica, cala = T.id === CAL(ST.u), I = zTablicy(T), ile = u => { const k = I.filter(i => D[i].ukl === u).length; return k ? k + ' ' + odm(k, ...SL[u].il) : ''; }; tt.append(el('span', 'a2-reg', cala ? SL[ST.u].atlas : REG[(TAB[T.id] || {}).o] || ''), el('h2', '', cala ? SL[ST.u].haslo : nt(T.id))); if (!cala) tt.append(el('p', jezyk() === 'en' ? 'a2-la en' : 'a2-la', [jezyk() === 'en' ? (ST.u === 'z' && TABENZ[T.id]) || TABEN[T.id] || '' : ST.u === 'z' && TAB[T.id].nz ? '' : T.la, ...'tzo'.split('').map(ile)].filter(Boolean).join(' · ')));
      gl.append(tt); if (uk === 'tel') gl.append(guz('a2-roz', '', 'g', () => { ST.ark0 = ST.ark0 === 'pol' ? 'maly' : 'pol'; arkUstaw(); }, 'Rozwiń listę')); P.append(gl); if (zak === 'opis') zak = 'tablica';
    }
    if (schOsobno && zak === 'schemat') zak = n ? 'opis' : 'tablica';
    const zk = el('div', 'a2-zk a2-seg'); zk.setAttribute('role', 'tablist'); for (const [k, nn] of [['opis', 'Opis'], ['schemat', 'Schemat'], ['tablica', 'Tablica']]) { if ((k === 'opis' && !n) || (k === 'schemat' && schOsobno)) continue; const b = guz('', nn, '', () => { ST.zak = k; panel(); pokazTryby(); if (uk === 'tel') { if (n && ST.ark === 'maly') ST.ark = 'pol'; if (!n) ST.ark0 = 'pol'; arkUstaw(); } zachowaj(); }); b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(k === zak)); zk.append(b); }
    const tr = el('div', 'a2-tr'); tr.append(zak === 'opis' ? opis(n) : zak === 'schemat' ? schemat(id || autoF || domyslne()) : spisTablicy()); P.append(zk, tr); if (przew) tr.scrollTop = przew; if (schOsobno) schematLewy();
  }
  const zTablicy = T => [...new Set([...T.nacz.filter(c => !c.t && !c.bl), ...T.obsz, ...T.lin, ...T.pkt].map(c => c.id))].filter(i => D[i] && D[i].nacz);
  const gdzieIndziej = id => { const g = DN.id[id]; return g !== at.tablica.id; };
  function nazwaObca(n) { if (jezyk() === 'en' && DN.en[n.id]) { const e = DN.en[n.id], w = e[0] === '~', p = el('p', 'a2-la en', w ? e.slice(1) : e); if (w) { const s = el('small', '', ' (tłum. własne)'); p.append(s); } return p; } return n.la ? el('p', 'a2-la', n.la) : null; }
  /* Ster: cztery kierunki po drzewie, z nazwami – to samo co strzałki na klawiaturze. */
  function ster(id) {
    const s = el('div', 'a2-ster'), n = D[id], S = sl(id), i = at.rodzenstwo(id), w = i.indexOf(id); s.setAttribute('role', 'group'); s.setAttribute('aria-label', 'Chodzenie po drzewie');
    for (const [k, c, op, brak] of [['g', n.rp, S.gora, S.szczyt], ['l', i[w - 1], S.pop, S.kon[0]], ['p', i[w + 1], S.nas, S.kon[1]], ['d', n.dz[0], n.dz.length > 1 ? S.dz + ' (' + n.dz.length + ')' : S.dz1, S.bez]]) { const b = guz('', '', k, () => idz(c), op + (c ? ': ' + nazwa(c) : ' – brak')); b.append(el('span', '', c ? dziel(nazwa(c)) : brak)); if (c) b.dataset.id = c; b.disabled = !c; s.append(b); }
    return s;
  }
  function opis(n) {
    const f = document.createDocumentFragment(), wiersz = (t, ids, em) => { const w = el('p', 'a2-w'); w.append(el('span', 'a2-k', t)); for (const i of ids) w.append(lk(i)); for (const e of em || []) if (e) w.append(el('em', '', e)); f.append(w); }, id = n.id, S = sl(id), r = at.rodzenstwo(id), li = i => i && D[i] ? [i] : [], st = at.stos;
    if (st && st.length > 1 && st.includes(id)) { const nx = st[(st.indexOf(id) + 1) % st.length], p = el('p', 'a2-gl2', st.indexOf(id) < st.length - 1 ? 'Dotknij tego miejsca jeszcze raz: ' : 'Dotknij jeszcze raz, aby wrócić do: '); p.append(lk(nx)); f.append(p); }
    if (n.i) f.append(el('p', 'a2-i', n.i)); if (n.cz) { const p = el('p', 'a2-i'); p.append(el('b', '', 'Czynność: '), n.cz); f.append(p); }
    if (n.rp) wiersz(S.od, [n.rp], [n.gr ? D[n.gr].n : '', n.u === 'dalej' ? S.dal : '', r.length > 1 ? (r.indexOf(id) + 1) + '. z ' + r.length : '']);
    if (n.zr2 && D[n.zr2]) wiersz('Drugie źródło', [n.zr2], [D[n.zr2].rp ? 'z: ' + D[D[n.zr2].rp].n : '']);
    const wsp = [...new Set([...li(n.do), ...(TWORZY[id] || [])])]; if (wsp.length) wiersz('Współtworzy', wsp); if (n.jak && D[n.jak]) wiersz('Dalej jak', [n.jak]); if (n.tworza) wiersz('Tworzą je', n.tworza.filter(i => D[i]));
    const zes = [...(n.zesp || []), ...n.c.filter(c => D[c].typ === 'kolo')].filter(i => D[i]); if (zes.length) wiersz('Zespolenie', zes); if (n.x && n.x.filter(i => D[i]).length) wiersz('Naczynia', n.x.filter(i => D[i])); const pr = para(id); if (pr && !zes.includes(pr)) wiersz(S.para, [pr]);
    if (n.dz.length) {
      const g = el('div', 'a2-gal'); g.append(el('span', 'a2-k', S.dz + ' · ' + n.dz.length)); let luz = null; const dod = i => { if (!luz) { luz = el('div', 'a2-gb'); g.append(luz); } const b = lk(i, D[i].u === 'dalej' || D[i].u === 'tor' ? 'a2-lk gr' : 'a2-lk'); if (D[i].u === 'dalej') b.prepend(el('small', '', S.dal2)); if (D[i].dz.length) b.append(el('sup', '', D[i].dz.length)); luz.append(b); };
      for (const c of n.c) { const q = D[c]; if (q.typ === 'kolo') continue; if (q.grupa) { luz = null; g.append(el('em', 'a2-gn', q.n + (q.d ? ' – ' + q.d : ''))); q.c.forEach(dod); luz = null; } else dod(c); } f.append(g);
    }
    const a = el('div', 'a2-akc'), naT = n.dz.filter(c => at.naTablicy(c)); a.append(guz('a2-b', 'Pokaż na rycinie', '', () => { if (uk === 'tel' && ST.ark === 'duzy') { ST.ark = 'pol'; arkUstaw(); } if (at.naTablicy(id, true)) at.kadruj('zawsze'); else at.wybierz(id, {kadr: 'zawsze'}); }));
    for (const t of DN.indeks[id] || []) if (t !== at.tablica.id && ISTN(t) && !CALE.includes(t)) a.append(guz('a2-b', 'Tablica: ' + nt(t), '', () => { zapamietaj(); at.otworz(t, id); }));
    if (naT.length) { const wid = naT.some(widoczne); a.append(guz('a2-b', wid ? S.zwin : S.rozw, '', () => { ST.x[id] = wid ? 0 : 1; ukryjGalezie(); panel(); zachowaj(); if (!wid) at.kadruj('pokaz'); })); }
    if (n.dz.length) a.append(guz('a2-b', S.spr, '', () => sprawdzian(true, id))); f.append(a); if (n.str) f.append(el('p', 'a2-src', o.zrodla[n.ukl] + ', s. ' + n.str + (n.s ? '' : ' (rozdział)'))); return f;
  }
  /* Zakładka „Tablica”: co tu jest (drzewko naczyń tej ryciny), dokąd dalej, legenda. */
  function spisTablicy() {
    const T = at.tablica, f = document.createDocumentFragment();
    if (T.id === CAL(ST.u)) f.append(el('p', 'a2-i', ileU(ST.u) + ' ' + odm(ileU(ST.u), ...SL[ST.u].il) + ' z notatki i z Bochenka. Dotknij okolicy, aby otworzyć jej tablice, albo ' + (ST.u === 'o' ? 'narządu, aby zobaczyć opis i części.' : 'naczynia, aby zobaczyć opis i całą drogę krwi ' + (ST.u === 'z' ? 'do serca.' : 'od serca.'))));
    const num = ST.lab === 'num' ? at.numery : null, ma = new Set([...T.nacz.filter(c => !c.bl && (!c.t || (num && num[c.id]))), ...T.obsz, ...T.lin, ...T.pkt].map(c => c.id).filter(i => D[i] && D[i].nacz && !zakryj(i))); let ost = 0;
    for (const u of 'tzo') { const ul = el('div', 'a2-lista'); let ile = 0; for (const n of LISTA) if (n.ukl === u && ma.has(n.id)) { let g = 0; for (let p = n.rp; p; p = D[p].rp) if (ma.has(p)) g++; const b = lk(n.id, 'a2-li'); b.style.setProperty('--g', Math.min(g, 5)); if (num && num[n.id]) b.prepend(el('b', '', num[n.id])); if (n.id === at.wybrane) b.setAttribute('aria-current', 'true'); ul.append(b); ile++; }
      if (ile) { ost += ile; f.append(el('span', 'a2-k', num ? 'Numerki na rycinie' + (ST.u === 'w' ? ' – ' + SL[u].il[1] : '') : ST.quiz ? SL[u].ods : SL[u].lista + ' · ' + ile), ul); } }
    if (ost) { /* lista jest */ } else if (ST.quiz) f.append(el('p', 'a2-i', 'Nazwij w myślach ' + (ST.u === 'o' ? 'strukturę' : 'naczynie') + ' ze znakiem zapytania, potem dotknij znaku, aby sprawdzić. Odsłonięte nazwy zbierają się tutaj.'));
    const dal = [...new Set(T.przej.map(p => p.t))].filter(t => ISTN(t)); if (dal.length && T.id !== CAL(ST.u)) { f.append(el('span', 'a2-k', 'Sąsiednie tablice')); f.append(kafle(dal)); }
    const tl = [...new Map(T.tlop.filter(q => q.n.length > 2).map(q => [q.n, q])).values()].sort((a, b) => a.n.localeCompare(b.n, 'pl')); if (tl.length) { const d = el('details', 'a2-tl'), en = jezyk() === 'en'; d.append(el('summary', '', 'Kości, mięśnie i narządy na rycinie · ' + tl.length)); for (const q of tl) { const p = el('p', '', q.n), e = en && q.la && DN.enT[q.la]; if (e || q.la) p.append(el('i', '', e ? (e[0] === '~' ? e.slice(1) + ' (tłum. własne)' : e) : q.la)); d.append(p); } f.append(d); }
    f.append(el('span', 'a2-k', 'Legenda'), legenda(), el('p', 'a2-src', (T.uklady.includes('t') || T.uklady.includes('z') ? 'Naczynia parzyste pokazano po lewej stronie ciała. ' : '') + 'Źródło: ' + [...new Set(T.uklady.map(u => o.zrodla[u]))].join('; ') + '.')); return f;
  }
  function legenda() {
    const u = el('ul', 'a2-leg'), nn = ST.u === 'o' ? 'struktura' : 'naczynie', W = ST.u === 'w', L = [['k1', 'linia przerywana – ' + nn + ' za kością, mięśniem lub narządem'], ['k2', 'przecięty koniec – naczynie biegnie dalej, poza rycinę lub w głąb'], ['k3', 'ciemniejsze – leży głębiej'], ['k4', 'bledsze – powtórzone z innej tablicy dla orientacji']];
    if (ST.u === 'z') L[3] = ['k4', 'blade czerwone – tętnice, dla orientacji']; if (ST.u === 'z' || W) L.unshift(['k6', 'granatowe – żyły; żyły płucne są czerwone, bo niosą krew tętniczą']); if (W) L.unshift(['k0', 'czerwone – tętnice']);
    if (ST.u !== 'o') L.push(['k5', 'żółta poświata – droga krwi ' + (W ? 'między sercem a wybranym naczyniem' : ST.u === 'z' ? 'od wybranej żyły do serca' : 'od serca do wybranego naczynia')]); if (ST.u === 'o' || W) L.push(['k7', 'złota obwódka – wybrana struktura; dotknij tego samego miejsca ponownie, aby przejść do części głębszej']);
    for (const [k, t] of ST.u === 'o' ? L.filter(q => q[0] === 'k7' || q[0] === 'k1' || q[0] === 'k2') : L) { const l = el('li'); l.append(el('i', k), t); u.append(l); } return u;
  }

  // ================================================================ schemat rozgałęzień
  const domyslne = () => { const T = at.tablica, I = new Set(zTablicy(T)), L = LISTA.filter(n => I.has(n.id)); return (L.find(n => n.dz.length > 1) || L[0] || D[{z: 'z-glowna-gorna', o: 'o-uklad-oddechowy'}[ST.u] || 'luk-aorty']).id; };
  /* Bez wyboru ogniskiem jest naczynie, na które patrzy kamera: najwięcej długości w kadrze, najlepiej z gałęziami. */
  function autoOgnisko() {
    if (at.wybrane || !at.tablica || !schematWidac()) return; const {k, x, y, W, H} = at.kamera, S = {}; for (const c of at.ksztalty) if (c.rodz === 'o' && D[c.id] && D[c.id].nacz) { const w = Math.min(W, c.b[2] * k + x) - Math.max(0, c.b[0] * k + x), h = Math.min(H, c.b[3] * k + y) - Math.max(0, c.b[1] * k + y); if (w > 0 && h > 0) S[c.id] = (S[c.id] || 0) + Math.min(w * h / (W * H), .7) * (D[c.id].dz.length ? 1.6 : 1) * 100; }
    for (const c of at.czesci) if (!c.t && !c.bl && D[c.id] && D[c.id].nacz) { let n = 0; for (let i = 0; i < c.pr2.length; i += 2) { const a = c.pr2[i] * k + x, b = c.pr2[i + 1] * k + y; if (a > 0 && a < W && b > 0 && b < H) n++; } if (n) S[c.id] = (S[c.id] || 0) + n * (c.r[0] + 2) * (D[c.id].dz.length ? 1.6 : 1); }
    let b = null; for (const i in S) if (!b || S[i] > S[b]) b = i; if (!b || b === autoF || (autoF && S[autoF] > S[b] * .75)) return; autoF = b; if (root.classList.contains('szeroki') && ST.schl) schematLewy(); else if (ST.zak === 'schemat') panel();
  }
  const schematWidac = () => (root.classList.contains('szeroki') && ST.schl) || (ST.zak === 'schemat' && (uk === 'pc' || (at.wybrane ? ST.ark : ST.ark0) !== 'maly'));
  function schematPrzel() { if (root.classList.contains('szeroki')) { ST.schl = ST.schl ? 0 : 1; const s = wczyt(KSCH) || {}; s.desktop = ST.schl; zapisz(KSCH, s); schematLewy(); panel(); at.odswiez(); } else { ST.zak = ST.zak === 'schemat' && uk === 'pc' ? 'opis' : 'schemat'; if (uk === 'tel') { ST.ark = ST.ark === 'maly' ? 'pol' : ST.ark; ST.ark0 = 'pol'; } panel(); if (uk === 'tel') arkUstaw(); } pokazTryby(); zachowaj(); }
  function schematLewy() { const on = root.classList.contains('szeroki') && !!ST.schl; C.schl.hidden = !on; if (!on || !at.tablica) return; const p = C.schl.scrollTop; C.schl.textContent = ''; const g = el('div', 'a2-sg'); g.append(el('b', '', SL[ST.u].sch), guz('a2-x', '', 'x', schematPrzel, 'Schowaj schemat')); C.schl.append(g, schemat(at.wybrane || autoF || domyslne())); C.schl.scrollTop = p; }
  const waga = n => ((n.w || 0) >= 2 ? 6 : n.w === 1 ? 4.5 : n.dz.length ? 3.4 : 2.4);
  /* Układ: szyna przodków od serca z lewej, od niej łukiem wybrane naczynie, od którego gałęzie odchodzą po tej stronie i w tej kolejności co na rycinie; przerywane linie = poziomy orientacyjne. */
  function modelSchematu(id) {
    const F = D[id], S = sl(id), W = [], e = exp[id] || {}, sc = at.droga(id), serce = D[sc[0]].typ === 'serce' ? sc.shift() : null; let anc = sc.slice(0, -1); const lin = (v, k) => LIN[v + k];
    if (serce) W.push({t: 'serce', id: serce}); if (id === serce) return W; if (!e.anc && anc.length > 4) { const u = anc.slice(0, -3); W.push({t: 'wiecej', k: 'anc', n: '⋯ ' + u.length + ' ' + odm(u.length, ...S.przo)}); anc = anc.slice(-3); }
    let pop = null; for (const a of anc) { liniaMiedzy(pop, a); W.push({t: 'anc', id: a}); pop = a; }
    function liniaMiedzy(p, s) { let l = lin(s, 'p'); if (!l && p) { const q = lin(p, 'd'); if (q) { const K = D[p].dz, b = K.indexOf(q.przed), i = K.indexOf(s); if (b >= 0 && i >= b) l = q; } } if (l) W.push({t: 'linia', n: l.cap, sz: 1}); }
    const R = F.rp && D[F.rp].typ !== 'serce' ? D[F.rp].dz : [id], fi = R.indexOf(id), przed = R.slice(0, fi), po = R.slice(fi + 1), lim = 3, sz = po.length > 0;
    const ub = e.sib ? 0 : Math.max(0, przed.length - lim); if (ub) W.push({t: 'wiecej', k: 'sib', n: '+' + ub + ' ' + odm(ub, ...S.inne)}); for (const s of przed.slice(ub)) W.push({t: 'rodz', id: s}); liniaMiedzy(F.rp && D[F.rp].typ !== 'serce' ? F.rp : null, id);
    const B = DN.boki, K = F.dz.map((c, i) => { const b = B[c]; return {c, i, b: b ? b[0] : null, m: b ? b[1] : null, dal: D[c].u === 'dalej' && c === F.dz[F.dz.length - 1]}; }), zn = K.filter(q => q.m != null).length, ryc = zn >= K.length * .5 && zn > 0;
    if (ryc) { let m = 0; for (const q of K) { if (q.m == null) q.m = m; m = q.m; if (!q.b) q.b = 'P'; } K.sort((a, b) => a.dal - b.dal || a.m - b.m || a.i - b.i); } else for (const q of K) q.b = 'P';
    const dwie = K.some(q => q.b === 'L' && !q.dal) && K.some(q => q.b === 'P' && !q.dal); if (!dwie) for (const q of K) q.b = 'P';
    W.push({t: 'fokus', id, dwie, sz, ma: K.length > 0, dal: F.u === 'dalej'}); const ld = lin(id, 'd'); let lb = ld ? K.findIndex(q => q.c === ld.przed) : -1, gr = null; if (ld && lb < 0) lb = K.length;
    for (let i = 0; i < K.length; i++) {
      const q = K[i], g = D[q.c].gr; if (i === lb) { W.push({t: 'linia', n: ld.cap, sz, tor: 1}); lb = -9; } if (!ryc && g !== gr) { gr = g; if (g) W.push({t: 'grupa', n: D[g].n, sz}); }
      if (q.dal) { W.push({t: 'dalej', id: q.c, sz}); continue; } const s = K[i + 1], para = dwie && s && !s.dal && s.b !== q.b && i + 1 !== lb && q.m != null && Math.abs(s.m - q.m) < .06, w = {t: 'gal', sz, ost: i + (para ? 2 : 1) >= K.length, L: null, P: null}; w[q.b] = q.c; if (para) { w[s.b] = s.c; i++; } W.push(w);
    }
    if (ld && lb >= 0) W.push({t: 'linia', n: ld.cap, sz, tor: 0}); for (const z of [...(F.zesp || []), ...F.c.filter(c => D[c].typ === 'kolo')]) if (D[z]) W.push({t: 'zesp', id: z, sz});
    const ua = e.sib ? 0 : Math.max(0, po.length - lim); for (const s of po.slice(0, po.length - ua)) W.push({t: 'rodz', id: s, po: 1}); if (ua) W.push({t: 'wiecej', k: 'sib', po: 1, n: '+' + ua + ' ' + odm(ua, ...S.inne)}); const oss = [...W].reverse().find(w => w.po); if (oss) oss.konc = 1; return W;
  }
  const ODG = '<svg class="odg" width="26" height="16" viewBox="0 0 26 16" aria-hidden="true"><path d="M2 0Q2 8 11 8H18" fill="none" stroke="currentColor" stroke-width="var(--s)" stroke-linecap="round"/><path class="gr" d="M17 3.600L25 8l-8 4.400z" fill="currentColor"/><path class="do" d="M19 3.600L11 8l8 4.400z" fill="currentColor"/></svg>';
  function schemat(id) {
    const box = el('div', 'a2-sx u-' + D[id].ukl), W = modelSchematu(id), F = D[id], fo = W.find(w => w.t === 'fokus') || {}; box.style.setProperty('--x1', fo.dwie ? '47%' : '44px'); box.style.setProperty('--sf', waga(F) + 'px'); box.dataset.f = id; const par = F.rp && D[F.rp]; box.style.setProperty('--sr', (par ? waga(par) : 5) + 'px');
    const naz = (i, kl) => { const b = lk(i, 'sx-n ' + (kl || ''), zakryj(i) ? '?' : dziel(window.Atlas2.nbsp(D[i].n))); const c = D[i].dz.length; if (c && kl !== 'fok') b.append(el('sup', '', c)); return b; };
    for (const w of W) {
      const r = el('div', 'sx-w ' + w.t + (w.sz ? ' sz' : '') + (w.konc ? ' konc' : '') + (w.po ? ' po' : '') + (w.ost ? ' ost' : '') + (w.tor === 0 ? ' beztoru' : '') + (w.tor || w.t === 'gal' || w.t === 'dalej' || w.t === 'grupa' ? ' tor' : ''));
      if (w.t === 'serce') { r.innerHTML = '<span class="sx-s">' + IK.serce + '</span>'; r.append(naz(w.id)); } else if (w.t === 'anc') r.append(naz(w.id));
      else if (w.t === 'rodz') { r.innerHTML = ODG; r.style.setProperty('--s', '1.8'); r.append(naz(w.id)); }
      else if (w.t === 'wiecej') r.append(guz('sx-n wi', w.n, '', () => { exp[id] = {...(exp[id] || {}), [w.k]: 1}; if (box.closest('.a2-schl')) schematLewy(); else panel(); }));
      else if (w.t === 'fokus') { r.append(el('i', 'luk')); if (w.dal && F.rp) r.append(el('small', '', sl(id).dal)); const b = naz(id, 'fok'); b.setAttribute('aria-current', 'true'); r.append(b); if (w.ma) r.classList.add('ma'); if (w.dwie) r.classList.add('dwie'); }
      else if (w.t === 'gal') for (const s of ['L', 'P']) { const k = el('span', 'sx-k ' + s); if (w[s]) { k.innerHTML = ODG; k.style.setProperty('--s', String(Math.min(4.500, waga(D[w[s]])))); const v = el('span', 'sx-v'); v.append(naz(w[s])); const pod = D[w[s]].dz; if (pod.length && pod.length < 3 && pod.every(c => !D[c].dz.length)) for (const c of pod) v.append(naz(c, 'sub')); k.append(v); } r.append(k); }
      else if (w.t === 'dalej') { r.append(el('i', 'grot')); r.append(naz(w.id)); } else if (w.t === 'linia' || w.t === 'grupa') r.append(el('span', '', w.n)); else if (w.t === 'zesp') { r.append(el('span', 'sx-z', '⇄ zespolenie: ')); r.append(naz(w.id)); }
      box.append(r);
    }
    return box;
  }
  function podswietl(id) { for (const r of [C.pan, C.schl, C.okr]) { for (const b of r.querySelectorAll('.hv')) b.classList.remove('hv'); if (id) for (const b of r.querySelectorAll('[data-id="' + id + '"]')) b.classList.add('hv'); } }

  // ================================================================ arkusz na telefonie: trzy wysokości, przeciągany palcem; pole ryciny zawsze nad nim
  let ark = null, cg = null; const stanArk = () => (at.wybrane ? ST.ark : ST.ark0 || 'maly');
  function wysArk(s) { const h = C.sr.clientHeight, n = [...C.pan.children].slice(0, at.wybrane ? 2 : 1).reduce((a, e) => a + e.offsetHeight, 0) + 2; return s === 'maly' ? n : s === 'pol' ? Math.round(Math.max(n + 90, Math.min(h * .47, 360))) : Math.round(h * .74); }
  function arkUstaw() { if (uk !== 'tel' || !C.pan) return; const s = stanArk(); C.pan.dataset.s = s; C.pan.style.height = wysArk(s) + 'px'; at.odswiez(); }
  function arkDol(e) { if (uk !== 'tel' || e.button > 0) return; const g = e.target.closest('.a2-gl'), t = e.target.closest('.a2-tr'); if (e.target.closest('button') || !(g || (t && stanArk() !== 'duzy' && t.scrollTop <= 0 && t.scrollHeight <= t.clientHeight + 2))) return; cg = {id: e.pointerId, y: e.clientY, h: C.pan.offsetHeight, S: [[performance.now(), e.clientY]], go: 0}; }
  function arkRuch(e) { if (!cg || e.pointerId !== cg.id) return; const dy = e.clientY - cg.y; if (!cg.go) { if (Math.abs(dy) < 6) return; cg.go = 1; try { C.pan.setPointerCapture(e.pointerId); } catch (_) { /* palec już puszczony */ } C.pan.classList.add('ciag'); } cg.S.push([performance.now(), e.clientY]); if (cg.S.length > 5) cg.S.shift(); cg.cel = Math.max(60, Math.min(C.sr.clientHeight * .8, cg.h - dy)); if (!cg.r) cg.r = requestAnimationFrame(() => { if (cg) { cg.r = 0; C.pan.style.height = cg.cel + 'px'; } }); }
  function arkGora(e) {
    if (!cg || e.pointerId !== cg.id) return; const c = cg; cg = null; C.pan.classList.remove('ciag'); const ust = s => { if (at.wybrane) ST.ark = s; else ST.ark0 = s; arkUstaw(); zachowaj(); }, s0 = stanArk(), kol = at.wybrane ? ['maly', 'pol', 'duzy'] : ['maly', 'pol', 'duzy'];
    if (!c.go) { if (e.type === 'pointerup' && e.target.closest('.a2-gl')) ust(s0 === 'maly' ? 'pol' : s0 === 'pol' ? 'duzy' : 'pol'); return; }
    const a = c.S[0], b = c.S[c.S.length - 1], v = (b[1] - a[1]) / Math.max(1, b[0] - a[0]), h = C.pan.offsetHeight - v * 160; if (at.wybrane && (s0 === 'maly' ? h : C.pan.offsetHeight) < wysArk('maly') * .55) { at.wybierz(null); return; } ust(kol.reduce((m, s) => (Math.abs(wysArk(s) - h) < Math.abs(wysArk(m) - h) ? s : m)));
  }

  // ================================================================ okna: wybór tablicy, menu, legenda
  function kafle(L) { const g = el('div', 'a2-kaf'); for (const t of L) { const b = guz('a2-kf', '', '', () => idzTablica(t)); const i = el('img'); i.src = o.adres(t + (ST.u === 'z' && TAB[t].u.includes('t') ? '.min-z.webp' : '.min.webp')); i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; b.append(i, el('span', '', nt(t))); if (at.tablica && at.tablica.id === t) b.setAttribute('aria-current', 'true'); g.append(b); } return g; }
  function wyborTablicy(L, kot, tyt) { if (oknoZ && oknoZ.kot && oknoZ.kot === kot) return oknoZamknij(); const f = document.createDocumentFragment(); if (L) f.append(kafle(L)); else for (const [r, n] of [['calosc', ''], ...REGU(ST.u).map(q => [q.id, q.id === 'odd' ? 'Układ oddechowy' : q.n])]) { const T = r === 'calosc' ? [CAL(ST.u)].filter(Boolean) : tabOkolicy(r).filter(t => t !== CAL(ST.u)); if (T.length) { if (n) f.append(el('h3', '', n)); f.append(kafle(T)); } } okno(tyt || (L ? 'Tablice' : 'Wszystkie tablice'), f, kot, L ? 'waskie' : 'szer'); const c = oknoZ.e.querySelector('[aria-current]'); if (c) c.scrollIntoView({block: 'nearest'}); }
  function legendaOkno(kot) { okno('Legenda', legenda(), kot, 'leg'); }
  function menu(kot) {
    const f = el('div', 'a2-mn'), grp = (t, L) => { f.append(el('span', 'a2-k', t)); const g = el('div', 'a2-mg'); for (const [i, n, fn, on] of L) { const b = guz('a2-mb', n, i, () => { oknoZamknij(); fn(); }); if (on != null) b.setAttribute('aria-pressed', String(!!on)); g.append(b); } f.append(g); };
    f.append(el('span', 'a2-k', 'Układ')); const u = el('div', 'a2-seg'); for (const [id, n] of UKL) { const b = guz('', n, '', () => { oknoZamknij(); uklad(id); }); b.setAttribute('aria-pressed', String(UT[id] === ST.u)); u.append(b); } f.append(u);
    grp('Napisy na rycinie', [['podpisy', 'Podpisy', () => napisy('n'), ST.lab === 'n'], ['numerki', 'Numerki', () => napisy('num'), ST.lab === 'num']]); grp('Szczegóły', [['rozwin', 'Rozwiń wszystko', () => tryb('all'), ST.mode === 'all'], ['zwin', 'Zwiń', () => tryb('trunks'), ST.mode === 'trunks']]);
    grp('Nauka', [['quiz', 'Sprawdź się', () => sprawdzian(!ST.quiz), !!ST.quiz], ['schemat', SL[ST.u].sch, () => { ST.zak = 'opis'; schematPrzel(); }], ['legenda', 'Legenda', () => legendaOkno(null)], ['ekran', 'Sama rycina', () => pelnyEkran(true)]]);
    okno('Narzędzia', f, kot, 'menu');
  }
  function okno(tyt, tresc, kot, kl) {
    oknoZamknij(); const z = el('div', 'a2-okno ' + (kl || '')), e = el('div', 'a2-ram'), g = el('div', 'a2-og'); e.setAttribute('role', 'dialog'); e.setAttribute('aria-label', tyt); g.append(el('h2', '', tyt), guz('a2-x', '', 'x', () => oknoZamknij(), 'Zamknij')); const t = el('div', 'a2-ot'); t.append(tresc); e.append(g, t); z.append(e); z.addEventListener('pointerdown', ev => { if (ev.target === z) { ev.preventDefault(); oknoZamknij(); } }); root.append(z); oknoZ = {z, e, kot, wr: document.activeElement};
    if (uk === 'pc' && kot) { const b = kot.getBoundingClientRect(), r = root.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight, bok = kot.closest('.a2-szyna'); e.style.left = Math.round(Math.max(10, Math.min(r.width - w - 10, bok ? b.right - r.left + 8 : b.left - r.left + b.width / 2 - w / 2))) + 'px'; e.style.top = Math.round(bok ? Math.max(10, Math.min(r.height - h - 10, b.top - r.top)) : b.bottom - r.top + 8) + 'px'; } else e.classList.add('srodek');
    const f = e.querySelector('.a2-ot button'); (f || e.querySelector('button')).focus({preventScroll: true});
  }
  function oknoZamknij() { if (!oknoZ) return; const q = oknoZ; oknoZ = null; const mial = q.z.contains(document.activeElement); q.z.remove(); if (mial && otw) (q.wr && root.contains(q.wr) ? q.wr : at.pole).focus({preventScroll: true}); }
  function pelnyEkran(on) { if (!root) return; if (on == null) on = !root.classList.contains('zen'); if (on === root.classList.contains('zen')) return; root.classList.toggle('zen', on); try { if (on && root.requestFullscreen) root.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch (_) { /* ramka nie pozwala – zostaje sama rycina */ } pokazTryby(); at.odswiez(); }
  function podpowiedz(t) { C.podp.textContent = t; C.podp.classList.add('w'); clearTimeout(podpT); podpT = setTimeout(() => C.podp.classList.remove('w'), 2800); }

  // ================================================================ wyszukiwarka
  function szukajPokaz(on, cicho) { root.classList.toggle('szuka', on); if (on) { C.inp.focus(); return; } C.wyn.hidden = true; C.inp.setAttribute('aria-expanded', 'false'); if (!cicho) { C.inp.value = ''; if (document.activeElement === C.inp) at.pole.focus({preventScroll: true}); } }
  function znajdz(q) {
    const t = norma(q).split(' ').filter(Boolean), t0 = prosto(q).trim(), R = []; if (!t.length && !t0) return R; const chce = /(^|\s)(zyl|zz?\.|ven|vein|vv?\.)/.test(t0) ? 'z' : /(^|\s)(tetnic|tt?\.|arter|aa?\.)/.test(t0) ? 't' : null;   // „żyła łokciowa”, „t. łokciowa” mówią, o który układ chodzi
    for (const n of LISTA) { if (n.typ === 'serce' || (n.grupa && !(n.rp && D[n.rp].nacz))) continue; let s = 0; const ws = n.klucz.split(' '), i0 = t0 ? n.klucz0.indexOf(t0) : -1; if (i0 >= 0) s += i0 === 0 ? 60 : 30;
      for (const w of t) { let h = 0; for (const x of ws) { if (x === w) { h = 3; break; } if (x.startsWith(w)) h = Math.max(h, 2); else if (x.includes(w)) h = Math.max(h, 1); } if (!h) { s = -1; break; } s += h * 10; } if (s > 0) R.push({n, s: s + (n.ukl === (chce || (ST.u === 'w' ? 't' : ST.u)) ? 14 : 0) + (chce && n.ukl === chce ? 30 : 0) - n.gl * .2 - (n.grupa ? 5 : 0) + (n.w || 0) * 2}); }
    for (const t1 in TAB) for (const nn of new Set([TAB[t1].n, TAB[t1].nz])) { const i = nn ? prosto(nn).indexOf(t0) : -1; if (t0.length > 1 && i >= 0 && !R.some(r => r.t === t1)) R.push({t: t1, tn: nn, u: nn === TAB[t1].nz ? 'z' : null, s: i ? 34 : 58}); } return R.sort((a, b) => b.s - a.s).slice(0, 16);
  }
  function szukaj(q) {
    const R = znajdz(q); C.wyn.textContent = ''; if (!prosto(q).trim()) { C.wyn.hidden = true; C.inp.setAttribute('aria-expanded', 'false'); return; }
    R.forEach((r, i) => { const b = guz(i ? '' : 'def', '', '', () => wybierzWynik(r)); b.id = 'a2-w' + i; b.setAttribute('role', 'option'); b.setAttribute('aria-selected', 'false'); b._r = r; const n = r.n; if (n) { b.append(el('b', '', duza(pelna(n.n)))); const s = el('small'), en = DN.en[n.id]; const ob = jezyk() === 'en' && en ? en.replace('~', '') : n.la; if (ob) s.append(el('i', '', ob), ' · '); s.append((n.grupa ? sl(n.id).grupa + ' · ' : '') + (n.nr ? 'nr ' + n.nr + ' · ' : '') + (n.rp ? sl(n.id).od2 + D[n.rp].n : '')); b.classList.add('u-' + n.ukl); b.append(s); } else { b.append(el('b', '', r.tn), el('small', '', 'tablica · ' + (REG[TAB[r.t].o] || 'całe ciało'))); } C.wyn.append(b); });
    if (!R.length) C.wyn.append(el('p', '', 'Nie ma takiej nazwy w atlasie')); C.wyn.hidden = false; C.inp.setAttribute('aria-expanded', 'true');
  }
  function wybierzWynik(r) { const pyt = prosto(C.inp.value); szukajPokaz(false); C.inp.blur(); at.pole.focus({preventScroll: true}); if (r.t) { zapamietaj(); if (r.u || !ISTN(r.t)) { const u = r.u || TAB[r.t].u[0]; if (ST.u !== 'w' && u !== ST.u) { ST.per[ST.u] = miejsce(); ustawU(u); } } return idzTablica(r.t); }
    /* hasła „męskie / żeńskie”: pytanie o część żeńską otwiera miednicę żeńską */
    if (/^(t-nasieniowodu-t-maciczna|t-jadrowa-t-jajnikowa)$/.test(r.n.id) && /macic|jajnik|uteri|ovari/.test(pyt)) { zapamietaj(); return at.otworz('miednica-zenska', r.n.id); }
    wybierzId(r.n.id); }
  function wybierzId(id) { const n = D[id]; if (!n) return; if (ST.quiz && zakryj(id)) ST.qr[id] = 1; if (n.grupa && n.rp) { if (ST.x[n.rp] === 0 || ST.mode === 'trunks') ST.x[n.rp] = 1; } zapamietaj(); przejdzDo(id); return at.wybierz(id, {kadr: 'zawsze'}); }
  function szukajKlaw(e) {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); if (!C.wyn.hidden && uk === 'pc') { C.wyn.hidden = true; C.inp.setAttribute('aria-expanded', 'false'); } else szukajPokaz(false); return; } if (C.wyn.hidden) return; const B = [...C.wyn.querySelectorAll('button')]; if (!B.length) return; let i = B.findIndex(b => b.classList.contains('cur'));
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const d = e.key === 'ArrowDown' ? 1 : -1; i = i < 0 ? (d > 0 ? 0 : B.length - 1) : (i + d + B.length) % B.length; B.forEach((b, j) => { b.classList.remove('def'); b.classList.toggle('cur', j === i); b.setAttribute('aria-selected', String(j === i)); }); C.inp.setAttribute('aria-activedescendant', B[i].id); B[i].scrollIntoView({block: 'nearest'}); } else if (e.key === 'Enter') { e.preventDefault(); wybierzWynik(B[Math.max(0, i)]._r); }
  }

  // ================================================================ klawiatura
  function klawisz(e) {
    if (e.key === 'Escape') { e.preventDefault(); if (oknoZ) return oknoZamknij(); if (root.classList.contains('zen')) return pelnyEkran(false); if (at.wybrane) return at.wybierz(null); if (ST.quiz) return sprawdzian(false); return zamknij(); }
    if (e.key === 'Tab') { const r = oknoZ ? oknoZ.e : root, f = [...r.querySelectorAll('button:not([disabled]),input,[tabindex="0"]')].filter(x => x.offsetParent !== null && getComputedStyle(x).visibility !== 'hidden'); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } return; }
    if (e.target.tagName === 'INPUT') return; if (e.key === '/') { e.preventDefault(); szukajPokaz(true); } else if (e.key === 'Backspace' || (e.altKey && e.key === 'ArrowLeft')) { e.preventDefault(); e.stopPropagation(); cofnij(); }
    else if (/^(Arrow|\+|=|-|_|0$)/.test(e.key) && !at.pole.contains(e.target) && !oknoZ && !(e.key.startsWith('Arrow') && e.target.closest('.a2-tr'))) { e.preventDefault(); at.pole.dispatchEvent(new KeyboardEvent('keydown', {key: e.key, shiftKey: e.shiftKey, bubbles: false})); }
  }

  // ================================================================ interfejs testowy (nazwy jak w starym atlasie)
  const _t = {
    at: () => at, app: () => ({ST, C, uk, HI}), state: () => { const k = at.kamera, s = at.wybrane; return {t: at.tablica && at.tablica.id, k: k.k, z: k.k / k.kF, tx: k.x, ty: k.y, W: k.W, H: k.H, sel: s, mode: ST.mode, lab: ST.lab, quiz: ST.quiz, qs: ST.qs, open: otw ? 1 : 0, sys: UA[ST.u], u: ST.u, x: ST.x, labs: at._t.napisy().filter(q => q.id).length, zak: ST.zak, ark: uk === 'tel' ? stanArk() : null, uk, cof: HI.length, anim: at._t.wRuchu()}; },
    pos: (id, t) => _t.poss(id, t)[0] || null, poss: (id, t) => { const k = at.kamera, K = at.ksztalty.filter(c => c.id === id); if (K.length) return K.map(c => { const p = at._t.srodek(c); return [p[0] * k.k + k.x, p[1] * k.k + k.y]; }); return at.czesci.filter(c => c.id === id && !c.bl).map(c => { const i = Math.floor(c.os.length / 2 * (t ?? .5)) * 2; return [c.os[Math.min(i, c.os.length - 2)] * k.k + k.x, c.os[Math.min(i + 1, c.os.length - 1)] * k.k + k.y]; }); },
    boxOf: id => { const p = at._t.pudlo(id), k = at.kamera; return p && [p[0] * k.k + k.x, p[1] * k.k + k.y, p[2] * k.k + k.x, p[3] * k.k + k.y]; }, geo: id => D[id].dz.map(c => ({id: c, b: DN.boki[c] || null})), vis: id => at.naTablicy(id, true) && widoczne(id), act: id => !!D[id], sys: uklad, sysOf: id => (D[id] ? UA[D[id].ukl] : null), nzyl: () => ILE.z, nart: () => NT, nodd: () => ILE.o, para, stos: () => at.stos, jest: ISTN,
    path: id => at.droga(id), hit: (x, y, t) => at._t.traf(x, y, t || 12), panel: () => (C.pan ? C.pan.innerText : ''), lab: id => napisWidac(id), look: id => wybierzId(id), sel: id => at.wybierz(id), reg: r => okolica(r, C.okol.querySelector('[data-o="' + r + '"]')), plate: t => at.otworz(t), fly: (z, x, y, ms) => at.lec(z, x, y, ms), cam: (z, x, y) => at._t.ustaw(z, x, y),
    ident: () => NACZ.map(n => [n.id, n.n, n.la || '', n.rp || ''].join('\t')).sort(), shown: () => new Set(at.czesci.filter(c => widoczne(c.id)).map(c => c.id)).size, cover: u => { const L = NACZ.filter(n => n.ukl === (u || 't')), b = L.filter(n => !DN.indeks[n.id]).map(n => n.id); return {nart: L.length, authored: L.length - b.length, missing: b}; }, inPlate: (id, t) => (DN.indeks[id] || []).includes(t), plates: () => Object.keys(TAB).map(id => ({id, n: TAB[id].n, o: TAB[id].o, u: TAB[id].u})), dump: () => at.czesci.map(c => [c.id, at.tablica.id, c.L]), hits: () => at._t.napisy(), labels: () => at._t.napisy().filter(q => q.id),
    find: q => znajdz(q).map(r => (r.n ? r.n.id : 'tablica:' + r.t)), pick: wybierzId, hl: () => 1, diag: () => null, budget: () => 0, vel: () => null, gesture: () => null, sheet: () => (uk === 'tel' ? {maly: 'peek', pol: 'peek', duzy: 'full'}[stanArk()] : 'none'),
    schem: () => { const b = root.querySelector('.a2-sx'); return b ? {focus: b.dataset.f, auto: autoF, open: true, rows: [...b.children].map(r => ({t: r.classList[1], id: (r.querySelector('[data-id]') || {dataset: {}}).dataset.id || null, tx: r.innerText}))} : {open: false}; }, schemLayout: id => modelSchematu(id), schemSvg: id => schemat(id).outerHTML, schemSet: v => { if (v && v.open != null && v.open !== schematWidac()) schematPrzel(); return schematWidac(); }, schemAct: i => { const b = root.querySelectorAll('.a2-sx .sx-w')[i]; const q = b && b.querySelector('button'); if (q) q.click(); }, schemBack: cofnij, schemAuto: () => { autoOgnisko(); return autoF; }, lmk: () => DN.linie, quiz: () => ({a: quizLista().filter(i => !zakryj(i)).length, b: quizLista().length})
  };
  const ap = {otworz, zamknij, przekaz, wybierz: wybierzId, get otwarty() { return otw; }, get element() { return root; }, ILE, NT, tablice: TAB, uklad, jezykZmiana: () => { if (otw) panel(); }, dopiszHist, _t, poZamknieciu: null, D};
  return ap;
}
window.Atlas2App = Atlas2App;
})();
