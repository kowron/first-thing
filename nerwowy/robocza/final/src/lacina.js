/* Zakładka „Łacina”. Dane: lacina_dane.js (window.NERWOWY_LACINA, format jak lacina.json + „czesc” w każdym świecie).
   Zasady ćwiczenia są te same co na Ciałku: fiszki, wpisywanie, „naucz się” (ABCD, potem wpisywanie), szufladka, lista nazw.
   Spis: dane · zapis · sprawdzanie odpowiedzi · wspólne kawałki · ekran wyboru · szukanie · dolna belka · okno ćwiczenia ·
         sesja · fiszki · wpisywanie · naucz się · wyniki · lista nazw · zdarzenia. */
(function () {
  'use strict';
  const DANE = window.NERWOWY_LACINA || { worlds: [] };
  const panel = document.getElementById('p-lacina'), ZNAKI = window.NERWOWY_ZNAKI;      // znaki tematów: znaki.js
  const KLUCZ = 'nerwowy-lacina';
  const CZESCI = [['osrodkowy', 'Ośrodkowy'], ['obwodowy', 'Obwodowy'], ['zmysly', 'Narządy zmysłów']];
  const PO_ILE = 25;        // tyle nazw w jednym zestawie (fiszki, wpisywanie)
  const RUNDA = 7;          // tyle nazw w jednej rundzie „naucz się”
  const TRYBY = [['fiszki', 'Fiszki'], ['wpisz', 'Wpisywanie'], ['naucz', 'Naucz się']];
  const KIERUNKI = [['pl', 'z polskiego na łacinę', 'PL → łac.'], ['la', 'z łaciny na polski', 'łac. → PL'], ['mix', 'na zmianę', 'na zmianę']];
  const KOLEJNOSCI = [['los', 'losowa', 'losowo'], ['ksiazka', 'jak w Bochenku', 'jak w Bochenku']];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (s, w = document) => w.querySelector(s);
  const $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const odm = (n, a, b, c) => { const d = n % 10, h = n % 100; return n === 1 ? a : d >= 2 && d <= 4 && (h < 12 || h > 14) ? b : c; };
  const nazw = n => `${n} ${odm(n, 'nazwa', 'nazwy', 'nazw')}`;
  const spojniki = t => t.replace(/(^|[\s(])([aiouwz]) /gi, '$1$2\u00a0');
  const tasuj = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const brzdek = w => { try { navigator.vibrate && navigator.vibrate(w); } catch (e) { /* bez wibracji */ } };

  const IK = {
    x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
    ptak: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>',
    wstecz: '<svg class="lac-grot" viewBox="0 0 9 15" aria-hidden="true"><path d="M7.5 1.5l-6 6 6 6"/></svg>',
    lista: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 5h9M7.5 10h9M7.5 15h9M3.5 5h.01M3.5 10h.01M3.5 15h.01"/></svg>',
    lupa: '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.6" cy="7.6" r="5.6"/><path d="M11.9 11.9l4.1 4.1"/></svg>',
    fiszki: '<svg viewBox="0 0 24 20" aria-hidden="true"><rect x="7.5" y="2" width="14.5" height="11.5" rx="2.5"/><path d="M4.6 6.2A2.6 2.6 0 0 0 2 8.8v6.6A2.6 2.6 0 0 0 4.6 18h9.9a2.6 2.6 0 0 0 2.5-1.9M11.5 7.8h6.5"/></svg>',
    wpisz: '<svg viewBox="0 0 24 20" aria-hidden="true"><rect x="2" y="4" width="20" height="12" rx="3"/><path d="M7 7.6v4.8M10.5 12.4h4"/></svg>',
    naucz: '<svg viewBox="0 0 24 20" aria-hidden="true"><circle cx="7" cy="5.2" r="3.2"/><circle cx="17" cy="5.2" r="3.2"/><circle cx="7" cy="14.8" r="3.2"/><circle cx="17" cy="14.8" r="3.2" fill="currentColor"/></svg>',
    suwaki: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 6.5h7M15.5 6.5H17M3 13.5h1.5M10 13.5h7"/><circle cx="12.7" cy="6.5" r="2.3"/><circle cx="7.2" cy="13.5" r="2.3"/></svg>'
  };

  /* ---------- dane ---------- */
  const SWIATY = DANE.worlds, SWIAT = {}, NAZWA = {};        // NAZWA[klucz] = pierwsza nazwa o tym kluczu
  for (const w of SWIATY) {
    SWIAT[w.id] = w;
    const juz = {};                                          // ta sama nazwa w dwóch saszetkach świata liczy się raz
    for (const s of w.sections) {
      s.swiat = w;
      s.nazwy = s.items.map(it => {
        const key = it.pl + '|' + it.la + (it.ctx ? '|' + it.ctx.la : '');
        if (!juz[key]) juz[key] = { key, pl: it.pl, la: it.la, m: it.m, n: it.n, sla: it.sla, spl: it.spl, ctx: it.ctx, tom: it.tom, s: it.s, secs: [] };
        if (!juz[key].secs.includes(s)) juz[key].secs.push(s);
        return juz[key];
      });
      s.rozne = [...new Set(s.nazwy)];
      // „Rdzeń kręgowy – istota szara” w świecie „Rdzeń kręgowy” to na liście po prostu „Istota szara”
      const bez = s.name.startsWith(w.name + ' – ') ? s.name.slice(w.name.length + 3) : s.name;
      s.krotka = spojniki(bez[0].toUpperCase() + bez.slice(1)).replace(/ (\([IVX]+\))/g, '\u00a0$1');
    }
    w.nazwy = Object.values(juz);
    for (const it of w.nazwy) if (!NAZWA[it.key]) NAZWA[it.key] = it;
  }
  const TOM = { osr: 'IV', obw: 'V' };
  const zrodlo = (s, it) => it && it.s ? `Bochenek, ${TOM[it.tom] ? `t. ${TOM[it.tom]}, ` : ''}s. ${it.s}` : !s.src ? 'Bochenek' : /^(Bochenek|bajers)/.test(s.src) ? s.src : 'Bochenek, ' + s.src;

  /* ---------- zapis w przeglądarce ---------- */
  // k: stan nazwy ('k' umiem, 'm' do powtórki); d: odpowiedzi w kolejnych dniach; z: szufladka; ses: przerwana sesja;
  // learn: postęp „naucz się” dla wyborów saszetek; u: ustawienia.
  const pusty = () => ({ v: 1, k: {}, d: {}, z: {}, ses: null, learn: {}, u: {} });
  let S = pusty();
  try {
    const o = JSON.parse(localStorage.getItem(KLUCZ));
    if (o && o.v === 1) S = Object.assign(pusty(), o);
  } catch (e) { /* brak zapisu */ }
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(S)); } catch (e) { /* prywatne okno */ } };
  const U = Object.assign({ czesc: 'osrodkowy', swiat: {}, sel: {}, sam: {}, tryb: 'fiszki', kier: 'pl', kol: 'los', pomin: false, przepisuj: false }, S.u);
  U.szuf = false; S.u = U;                                   // po wejściu na stronę zawsze widać saszetki, nie szufladkę

  const dzien = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const stan = key => S.k[key] || 'n';
  function oznacz(key, st, liczyc) {
    if (st === 'n') delete S.k[key]; else S.k[key] = st;
    if (liczyc) S.d[dzien()] = (S.d[dzien()] || 0) + 1;
    zapisz();
  }
  function seriaDni() {
    let n = 0; const d = new Date();
    if (!S.d[dzien(d)]) d.setDate(d.getDate() - 1);
    while (S.d[dzien(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const licz = items => { const c = { k: 0, m: 0, n: 0, t: items.length }; for (const it of items) c[stan(it.key)]++; return c; };
  const cala = s => s.rozne.every(it => stan(it.key) === 'k');
  const szufladka = () => Object.keys(S.z).filter(k => NAZWA[k]);

  /* ---------- wybór świata i saszetek ---------- */
  const swiatyCzesci = cz => SWIATY.filter(w => w.czesc === cz);
  if (!swiatyCzesci(U.czesc).length) U.czesc = (CZESCI.find(([id]) => swiatyCzesci(id).length) || CZESCI[0])[0];
  const biezacy = () => {
    const tu = swiatyCzesci(U.czesc);
    return tu.find(w => w.id === U.swiat[U.czesc]) || tu[0] || null;
  };
  // Dopóki student sam niczego nie zaznaczy, wybrana jest pierwsza nieopanowana saszetka (U.sam[świat] = 1);
  // pierwsze stuknięcie w inną saszetkę zastępuje taki wybór, następne dokładają i odejmują.
  for (const w of SWIATY) {
    const sa = U.sel[w.id] && U.sel[w.id].filter(id => w.sections.some(s => s.id === id));
    if (sa && (sa.length || !U.sel[w.id].length) && !U.sam[w.id]) { U.sel[w.id] = sa; continue; }
    U.sel[w.id] = [(w.sections.find(s => !cala(s)) || w.sections[0]).id]; U.sam[w.id] = 1;
  }
  function wybrane(w = biezacy()) {
    const sel = U.sel[w.id], juz = new Set();
    for (const s of w.sections) if (sel.includes(s.id)) for (const it of s.nazwy) juz.add(it);
    const all = [...juz];
    return { all, todo: U.pomin ? all.filter(it => stan(it.key) !== 'k') : all };
  }
  const znakWyboru = () => { const w = biezacy(); return w.id + '|' + [...U.sel[w.id]].sort().join(','); };
  const znakSesji = () => U.tryb + '|' + U.kier + '|' + znakWyboru();

  /* ---------- sprawdzanie wpisanej odpowiedzi (te same zasady co na Ciałku) ---------- */
  const bezZnakow = s => String(s).toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function warianty(t) {                                      // nawias można pominąć albo wpisać samą jego treść
    const v = [t];
    if (/\(.*\)/.test(t)) {
      v.push(t.replace(/\s*\(.*?\)\s*/g, ' ').trim());
      const m = t.match(/\((.*?)\)/); if (m) v.push(m[1]);
      v.push(t.replace(/[()]/g, ''));
    }
    return v;
  }
  const normLa = s => (' ' + bezZnakow(s).replace(/ë/g, 'e').replace(/[^a-z\s]/g, ' ').replace(/\s+/g, ' ') + ' ')
    .replace(/ musculus /g, ' m ').replace(/ musculi /g, ' mm ').replace(/ ligamentum /g, ' lig ').replace(/ processus /g, ' proc ').trim();
  const normPl = s => (' ' + String(s).toLowerCase().replace(/[.,;:()]/g, ' ').replace(/\s+/g, ' ') + ' ')
    .replace(/ mięsień /g, ' m ').replace(/ mięśnie /g, ' mm ').trim();
  const cel = (it, dir) => dir === 'pl' ? it.la : it.pl;
  function sprawdzNazwe(it, dir, v) {
    const t = cel(it, dir), inne = (dir === 'pl' ? it.sla : it.spl) || [], norm = dir === 'pl' ? normLa : normPl;
    const druga = { ok: true, uwaga: 'Dobrze – to druga nazwa. Główna jest wyżej.' };
    if (warianty(t).some(x => norm(x) === norm(v))) return { ok: true };
    if (inne.some(x => norm(x) === norm(v))) return druga;
    if (dir === 'la' && warianty(t).some(x => normLa(x) === normLa(v))) return { ok: true, uwaga: 'Dobrze, tylko pilnuj polskich znaków.' };
    return { ok: false };
  }

  /* Pokazanie różnic: przekreślone to za dużo, podkreślone to brakuje. */
  const male = x => String(x).toLowerCase();
  function tabela(a, b) {
    const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
    for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = male(a[i]) === male(b[j]) ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    return dp;
  }
  function roznicaLiter(a, b) {
    const dp = tabela(a, b); let h = '', i = 0, j = 0;
    while (i < a.length && j < b.length) {
      if (male(a[i]) === male(b[j])) { h += esc(a[i]); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) h += `<del>${esc(a[i++])}</del>`;
      else h += `<ins>${esc(b[j++])}</ins>`;
    }
    while (i < a.length) h += `<del>${esc(a[i++])}</del>`;
    while (j < b.length) h += `<ins>${esc(b[j++])}</ins>`;
    return h;
  }
  function roznica(wpisane, dobre) {
    const A = wpisane.trim().split(/\s+/), B = dobre.trim().split(/\s+/), dp = tabela(A, B), out = [];
    let i = 0, j = 0, za = [], brak = [];
    const zrzuc = () => {
      for (let k = 0; k < Math.max(za.length, brak.length); k++) {
        const d = za[k], w = brak[k];
        // słowa podobne porównujemy literami, obce pokazujemy w całości
        if (d != null && w != null && tabela(d, w)[0][0] / Math.max(d.length, w.length) >= .5) { out.push(roznicaLiter(d, w)); continue; }
        if (d != null) out.push(`<del>${esc(d)}</del>`);
        if (w != null) out.push(`<ins>${esc(w)}</ins>`);
      }
      za = []; brak = [];
    };
    while (i < A.length && j < B.length) {
      if (male(A[i]) === male(B[j])) { zrzuc(); out.push(esc(A[i])); i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) za.push(A[i++]);
      else brak.push(B[j++]);
    }
    za.push(...A.slice(i)); brak.push(...B.slice(j)); zrzuc();
    return out.join(' ');
  }

  /* ========== wspólne kawałki (koralik, rurka i pasek są z ramy, patrz styl.css) ========== */
  const KORALIK = { k: 'umiem', m: 'powtorka', n: 'nowe' };
  const PTASZEK = '<svg viewBox="0 0 22 22"><path d="M6.4 11.5l3.2 3.2 6-6.9"/></svg>';
  const koralik = st => `<i class="koralik" data-stan="${st}" aria-hidden="true">${PTASZEK}</i>`;
  // koralik świata napełnia się po trochu, tyle ile już umiesz
  const poziom = c => `<i class="koralik lac-poziom" data-stan="${c.t && c.k === c.t ? 'umiem' : 'nowe'}" style="--p:${c.k ? Math.max(.1, c.k / c.t * .92) : 0}" aria-hidden="true">${PTASZEK}</i>`;
  const rurka = (a, b, t) => `<span class="rurka" aria-hidden="true"><i class="powtorka" style="transform:scaleX(${t ? (a + b) / t : 0})"></i><i class="umiane" style="transform:scaleX(${t ? a / t : 0})"></i></span>`;
  const opisStanu = c => `umiem ${c.k} z ${c.t}${c.m ? `, do powtórki ${c.m}` : ''}`;
  // Fiolka: komora z lewej strony tafli, w której ametystu jest tyle, ile już umiesz (jaśniejszy – do powtórki albo w trakcie).
  function fiolka({ nad, a, b = 0, t, opis }) {
    const tekst = `<p><span>${nad}</span><b>${a}</b><span>z ${t}</span></p>`;
    return `<div class="lac-fiolka" role="img" aria-label="${opis || `${nad} ${a} z ${t}`}" style="--a:${plyn(a, t)};--b:${plyn(a + b, t)}">
      ${tekst}<div class="plyn b">${tekst}</div><div class="plyn a">${tekst}</div></div>`;
  }
  // Pierwsze umiane nazwy mają być widoczne nawet w świecie z trzystoma: dno fiolki zaczyna się od 7%, a dalej płyn rośnie równo do pełna.
  const plyn = (ile, t) => !t || !ile ? 0 : +(.07 + .93 * ile / t).toFixed(4);
  const komplet = (tytul, opis) => `<div class="komplet"><i class="polysk" aria-hidden="true"></i><i class="druza" aria-hidden="true"></i><p><b>${tytul}</b><span>${opis}</span></p></div>`;
  const znaczniki = (it, poLacinie) => (poLacinie && it.m ? '<span class="lac-zn">l. mn.</span>' : '') + (it.n ? '<span class="lac-zn">niestałe</span>' : '');
  // temat saszetki (do myślnika albo dwukropka) jest grubszy, jak temat pytania w Bazie
  const zTematem = t => { const m = t.match(/^(.+?)( – |: )(.+)$/); return m ? `<b>${esc(m[1])}</b>${m[2] === ': ' ? ': ' : '\u00a0– '}${esc(m[3])}` : `<b>${esc(t)}</b>`; };

  /* ---------- podświetlanie trafień ---------- */
  // Litera po literze, żeby miejsca trafień pasowały do oryginału.
  const uprosc = t => [...t].map(z => z === 'ł' || z === 'Ł' ? 'l' : z.normalize('NFD')[0].toLowerCase()).join('');
  function zMark(t, slowa) {
    if (!slowa.length) return esc(t);
    const p = uprosc(t), traf = new Uint8Array(t.length);
    for (const s of slowa) for (let i = p.indexOf(s); i >= 0; i = p.indexOf(s, i + 1)) traf.fill(1, i, i + s.length);
    let h = '';
    for (let i = 0, j; i < t.length; i = j) {
      for (j = i + 1; j < t.length && traf[j] === traf[i];) j++;
      h += traf[i] ? `<mark>${esc(t.slice(i, j))}</mark>` : esc(t.slice(i, j));
    }
    return h;
  }
  const naSlowa = t => uprosc(t).split(/\s+/).filter(Boolean);
  const pasuje = (it, slowa) => {
    if (!it.szukany) it.szukany = uprosc([it.pl, it.la, ...(it.sla || []), ...(it.spl || [])].join(' | '));
    return slowa.every(s => it.szukany.includes(s));
  };

  // Wiersz nazwy: koralik (stuknięcie zaznacza „umiem”), nazwa polska, nazwa łacińska.
  const wierszNazwy = (it, slowa = []) => `<li><button type="button" class="lac-nazwa" data-lac="umiem-nazwe" data-v="${esc(it.key)}" data-stan="${KORALIK[stan(it.key)]}" aria-pressed="${stan(it.key) === 'k'}">
      ${koralik(KORALIK[stan(it.key)])}
      <span class="p">${it.ctx ? `<small>${esc(it.ctx.pl)}</small>` : ''}${zMark(it.pl, slowa)}${it.spl ? `<small>${it.spl.map(x => zMark(x, slowa)).join('; ')}</small>` : ''}</span>
      <span class="l"><i lang="la">${zMark(it.la, slowa)}</i>${znaczniki(it, true)}${it.sla ? `<small><i lang="la">${it.sla.map(x => zMark(x, slowa)).join('; ')}</i></small>` : ''}</span></button></li>`;

  /* ========== ekran wyboru ========== */
  let poprzednio = {};                                         // ile ametystu było w fiolce świata ostatnio – po ćwiczeniu dolewa się na oczach

  function szkielet() {
    panel.innerHTML = `
      ${DANE.przyklad ? '<p class="lac-przyklad"><b>Przykładowe nazwy.</b> Wzięte z innych działów Ciałka, żeby było na czym sprawdzić działanie. Nazwy układu nerwowego dojdą później.</p>' : ''}
      <i class="znacznik" aria-hidden="true"></i>
      <div class="gora"><div class="pasek szklo">
        <div class="czesci" role="group" aria-label="Część działu"><i class="suwak" aria-hidden="true"></i>${CZESCI.map(([id, n]) =>
          `<button type="button" data-lac="czesc" data-v="${id}">${ZNAKI.maly(ZNAKI.czesc(CZESCI.findIndex(c => c[0] === id)))}${n} <span></span></button>`).join('')}</div>
        <label class="szukaj">${IK.lupa}<input type="search" placeholder="Szukaj nazwy" aria-label="Szukaj nazwy po polsku albo po łacinie, w całym dziale" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>
        <div class="postep"></div>
      </div></div>
      <div class="lac-tresc"></div>
      <div class="lac-stopka">
        <p class="lac-dzis"></p>
        <p>Łacina tak jak w Bochenku. Nazwy w liczbie pojedynczej; „l. mn.” stoi przy tych, które zawsze występują w mnogiej. Postęp zapisuje się w tej przeglądarce.</p>
        <button type="button" data-lac="zeruj">Wyzeruj postęp łaciny</button>
      </div>
      <div class="lac-dok"></div>`;
    new IntersectionObserver(([w]) => panel.classList.toggle('stoi', !w.isIntersecting && w.boundingClientRect.top < 0)).observe($('.znacznik', panel));
    if (window.ResizeObserver) new ResizeObserver(przesunSuwak).observe($('.czesci', panel));
    addEventListener('resize', przesunSuwak);
  }
  function przesunSuwak() {
    const g = $('.czesci [aria-pressed=true]', panel), s = $('.suwak', panel); if (!g || !g.offsetWidth) return;
    s.style.width = g.offsetWidth + 'px'; s.style.transform = `translateX(${g.offsetLeft}px)`;
  }

  function dom() {
    pokazPasek(); pokazTresc(); dok();
  }
  function pokazPasek() {
    const slowa = naSlowa(szukane);
    $$('.czesci button', panel).forEach(g => {
      const nazwy = swiatyCzesci(g.dataset.v).flatMap(w => w.nazwy), ile = slowa.length ? nazwy.filter(it => pasuje(it, slowa)).length : nazwy.length;
      g.setAttribute('aria-pressed', g.dataset.v === U.czesc);
      g.classList.toggle('puste', !ile); $('span', g).textContent = ile;
    });
    const c = licz(swiatyCzesci(U.czesc).flatMap(w => w.nazwy)), dzis = S.d[dzien()] || 0, seria = seriaDni();
    $('.postep', panel).innerHTML = `<p><span class="postep-umiem">umiem <b>${c.k}</b> z <b>${c.t}</b></span><span class="postep-powtorka">${c.m ? `do powtórki <b>${c.m}</b>` : ''}</span></p>${rurka(c.k, c.m, c.t)}`;
    $('.lac-dzis', panel).innerHTML = dzis || seria > 1 ? `Dziś <b>${dzis}</b> ${odm(dzis, 'odpowiedź', 'odpowiedzi', 'odpowiedzi')}${seria > 1 ? `, <b>${seria}</b> dni z rzędu` : ''}.` : '';
    przesunSuwak();
  }

  function pokazTresc() {
    const tresc = $('.lac-tresc', panel), w = biezacy(), slowa = naSlowa(szukane);
    if (slowa.length) { tresc.innerHTML = trafienia(slowa); return; }
    if (!w) { tresc.innerHTML = '<div class="tafla szklo lac-brak"><p>Nazwy z tej części dojdą później.</p></div>'; return; }
    const z = szufladka().length;
    tresc.innerHTML = `<div class="lac-uklad">
        <nav class="lac-swiaty tafla szklo" aria-label="Światy"><ul>${swiatyCzesci(U.czesc).map(x => {
          const c = licz(x.nazwy);
          return `<li><button type="button" data-lac="swiat" data-v="${x.id}" ${!U.szuf && x === w ? 'aria-current="true"' : ''} aria-label="${esc(x.name)}, ${opisStanu(c)}">
            <i class="lac-zznak">${ZNAKI.maly(ZNAKI.swiat(x.id))}${poziom(c)}</i><span>${esc(spojniki(x.name)).replace(/(Między|Kreso)(?=mózg)/, '$1&shy;')}</span><b>${c.t}</b></button></li>`;
        }).join('')}
          <li class="szuf"><button type="button" data-lac="szufladka" ${U.szuf ? 'aria-current="true"' : ''} aria-label="Szufladka, ${nazw(z)}">
            <i class="lac-zznak">${ZNAKI.maly('szuflada')}</i><span>Szufladka</span><b>${z}</b></button></li></ul></nav>
        ${U.szuf ? widokSzufladki() : widokSwiata(w)}
      </div>`;
  }

  function widokSwiata(w) {
    const c = licz(w.nazwy), sel = U.sel[w.id], wszystkie = sel.length === w.sections.length;
    const byl = poprzednio[w.id]; poprzednio[w.id] = c;
    if (byl && byl.k !== c.k && !RM) requestAnimationFrame(() => requestAnimationFrame(() => {
      const f = $('.lac-swiat .lac-fiolka', panel); if (f) { f.style.setProperty('--a', plyn(c.k, c.t)); f.style.setProperty('--b', plyn(c.k + c.m, c.t)); }
    }));
    const pokazane = byl && !RM ? byl : c;
    const f = fiolka({ nad: 'umiem', a: c.k, b: c.m, t: c.t, opis: opisStanu(c) });
    return `<section class="lac-swiat tafla szklo">
        ${f.replace(/--a:[^"]*/, `--a:${plyn(pokazane.k, c.t)};--b:${plyn(pokazane.k + pokazane.m, c.t)}`)}
        <div>
          <header>${ZNAKI.duzy(ZNAKI.swiat(w.id))}<h2>${esc(spojniki(w.name))}</h2>
            <div class="lac-obok"><button type="button" class="przejdz cichy" data-lac="lista">${IK.lista}Lista nazw</button>
              ${w.sections.length > 1 ? `<button type="button" class="przejdz cichy" data-lac="${wszystkie ? 'zadne' : 'wszystkie'}">${wszystkie ? 'Odznacz wszystkie' : 'Zaznacz wszystkie'}</button>` : ''}</div></header>
          <ul class="lac-saszetki" aria-label="Saszetki">${w.sections.map(s => {
            const cs = licz(s.rozne), cal = cs.k === cs.t;
            return `<li><button type="button" class="lac-saszetka" data-lac="saszetka" data-v="${s.id}" aria-pressed="${sel.includes(s.id)}">
              <i class="lac-kwadrat" aria-hidden="true">${IK.ptak}</i>${ZNAKI.maly(ZNAKI.saszetka(s.id, w.id))}<span class="n">${zTematem(s.krotka)}</span>
              <span class="lac-stan">${cal ? `<span>umiesz <b>${cs.t}</b></span>${koralik('umiem')}` : `<span>${cs.k || cs.m ? `<b>${cs.k}</b> z <b>${cs.t}</b>` : nazw(cs.t)}</span>${rurka(cs.k, cs.m, cs.t)}`}</span></button></li>`;
          }).join('')}</ul>
        </div>
      </section>`;
  }

  function widokSzufladki() {
    const klucze = szufladka().sort((a, b) => S.z[b] - S.z[a]), ile = klucze.length;
    return `<section class="lac-swiat lac-swiat-szuf tafla szklo"><div>
        <header>${ZNAKI.duzy('szuflada')}<h2>Szufladka</h2>
          <p class="lac-wstep">Trafia tu każda nazwa, której nie masz dobrze za pierwszym razem, ze wszystkich światów. Wychodzi, gdy w szufladce odpowiesz dobrze od razu.</p></header>
        ${ile ? `<ul class="lac-wiersze">${klucze.map(k => wierszNazwy(NAZWA[k])).join('')}</ul>` : '<div class="lac-pusto"><i class="szczelina" aria-hidden="true"></i><p>Teraz jest pusta.</p></div>'}
      </div></section>`;
  }

  /* ---------- szukanie w całym dziale ---------- */
  let szukane = '';
  const NAJWYZEJ = 80;                                         // tyle wierszy naraz; więcej i tak nikt nie przejrzy
  function trafienia(slowa) {
    const w = swiatyCzesci(U.czesc).flatMap(x => x.sections);
    let ile = 0, h = '';
    for (const s of w) {
      const tytul = slowa.every(x => uprosc(s.name).includes(x)), nazwy = s.rozne.filter(it => pasuje(it, slowa)), wolne = NAJWYZEJ - ile;
      if (!tytul && !nazwy.length) continue;
      ile += nazwy.length; if (wolne <= 0) continue;
      h += `<section class="lac-blok tafla szklo"><header>${ZNAKI.maly(ZNAKI.saszetka(s.id, s.swiat.id))}<h3>${zMark(s.name, slowa)}<small>${esc(s.swiat.name)}, ${opisStanu(licz(s.rozne))}</small></h3>
          <button type="button" class="przejdz cichy" data-lac="do-saszetki" data-v="${s.id}">Ćwicz tę saszetkę</button></header>
        ${nazwy.length ? `<ul class="lac-wiersze">${nazwy.slice(0, wolne).map(it => wierszNazwy(it, slowa)).join('')}</ul>` : ''}</section>`;
    }
    const inne = CZESCI.filter(([id]) => id !== U.czesc).map(([id, n]) => [id, n, swiatyCzesci(id).flatMap(x => x.nazwy).filter(it => pasuje(it, slowa)).length]).filter(x => x[2]);
    const dalej = inne.map(([id, n, z]) => `<button type="button" class="przejdz" data-lac="czesc" data-v="${id}">${n}: ${z}</button>`).join('');
    const czysc = '<button type="button" class="przejdz cichy" data-lac="wyczysc">Wyczyść szukanie</button>';
    if (!h) return `<div class="tafla szklo lac-brak"><i class="szczelina" aria-hidden="true"></i><p>${inne.length ? 'W tej części nie ma takiej nazwy. Jest w innej:' : 'Nie ma takiej nazwy. Spróbuj krótszego słowa.'}</p>${dalej}${czysc}</div>`;
    return h + (ile > NAJWYZEJ ? `<p class="lac-wstep">Pokazane pierwsze ${NAJWYZEJ} z ${ile}. Dopisz drugie słowo, żeby zawęzić.</p>` : '');
  }

  /* ---------- dolna belka: tryb, ustawienia i start (zawsze pod ręką) ---------- */
  let ustawienia = false;                                      // czy otwarty jest panelik ustawień
  const segment = (co, opcje, etykieta) => `<div class="lac-opc"><span>${etykieta}</span><div class="lac-seg" role="group" aria-label="${etykieta}">${opcje.map(([v, n]) =>
    `<button type="button" data-lac="ust" data-co="${co}" data-v="${v}" aria-pressed="${U[co] === v}">${n}</button>`).join('')}</div></div>`;
  const przelacznik = (co, nazwa, opis) => `<button type="button" class="lac-przel" data-lac="przel" data-co="${co}" aria-pressed="${!!U[co]}">
    <span><b>${nazwa}</b><small>${opis}</small></span><i aria-hidden="true"></i></button>`;

  function dok() {
    const el = $('.lac-dok', panel), w = biezacy();
    el.hidden = !w || !!naSlowa(szukane).length; if (el.hidden) return;
    let napis = 'Zacznij', akcja = 'start', ile, stop = false, opis = '', linki = '';
    if (U.szuf) {
      const trwa = S.ses && S.ses.szuf && S.ses.sig === 'Z|' + U.kier;
      ile = szufladka().length; stop = !ile; akcja = 'szuf';
      if (trwa) { napis = 'Kontynuuj'; stop = false; }
      if (U.tryb === 'naucz') opis = 'szufladkę ćwiczysz, wpisując nazwy';
    } else {
      const { all, todo } = wybrane(), N = all.length, ses = S.ses && !S.ses.szuf ? S.ses : null, sel = U.sel[w.id].length;
      ile = todo.length; stop = !todo.length;
      opis = sel > 1 ? `${sel} ${odm(sel, 'saszetka', 'saszetki', 'saszetek')}` : '';
      if (!N) opis = 'zaznacz saszetkę';
      else if (!todo.length) opis = 'wszystko z tej saszetki już umiesz';
      if (N && U.tryb === 'naucz') {
        const L = S.learn[znakWyboru()];
        stop = false;
        if (L && L.rn > 0) {
          const c = stanNauki(L); ile = c.t - c.m;
          opis = `runda ${L.rn}, opanowane ${c.m} z ${c.t}`;
          if (ile) { napis = 'Kontynuuj'; linki = '<button type="button" data-lac="odnowa">zacznij od nowa</button>'; }
          else { napis = 'Ucz się od nowa'; akcja = 'odnowa'; }
        } else {
          ile = all.filter(it => stan(it.key) !== 'k').length;
          if (!ile) { napis = 'Ucz się od nowa'; akcja = 'odnowa'; }
        }
      } else if (N && ses && ses.sig === znakSesji()) {
        const zr = Object.keys(ses.done).length;
        napis = 'Kontynuuj'; stop = false; ile = Math.max(0, ses.total - zr); opis = `zrobione ${zr} z ${ses.total}`;
        linki = '<button type="button" data-lac="swieza">zacznij od nowa</button>';
      }
      if (ses && ses.sig !== znakSesji()) linki += '<button type="button" data-lac="wroc-sesja">wróć do przerwanej sesji</button>';
    }
    const tryby = `<div class="lac-seg lac-tryby" role="group" aria-label="Tryb ćwiczenia">${TRYBY.map(([v, n]) =>
      `<button type="button" data-lac="ust" data-co="tryb" data-v="${v}" aria-pressed="${U.tryb === v}">${IK[v]}${n}</button>`).join('')}</div>`;
    const kier = KIERUNKI.find(k => k[0] === U.kier)[2], kol = KOLEJNOSCI.find(k => k[0] === U.kol)[2];
    el.innerHTML = `
      ${ustawienia ? `<div class="lac-ustaw szklo mleko" role="group" aria-label="Ustawienia ćwiczenia">
        <div class="lac-opc lac-tylko-tel"><span>Tryb</span>${tryby}</div>
        ${segment('kier', KIERUNKI, 'Kierunek')}${segment('kol', KOLEJNOSCI, 'Kolejność')}
        ${U.tryb === 'naucz' && !U.szuf ? przelacznik('przepisuj', 'Przepisuj po błędzie', 'po złej odpowiedzi wpisujesz poprawną')
          : U.szuf ? '' : przelacznik('pomin', 'Pomiń opanowane', 'tylko nowe i te do powtórki')}
      </div>` : ''}
      <div class="lac-belka">
        ${tryby}
        <button type="button" class="lac-ust-guzik" data-lac="ustawienia" aria-expanded="${ustawienia}">${IK.suwaki}<span><b class="lac-tylko-tel">${TRYBY.find(t => t[0] === U.tryb)[1]}</b><span>${kier}<span class="lac-kol">, ${kol}</span></span></span></button>
        <div class="lac-info${linki ? ' z-linkiem' : ''}">${opis ? `<span>${opis}</span>` : ''}${linki}</div>
        <button type="button" class="przejdz lac-start" data-lac="${akcja}"${stop ? ' disabled' : ''}>${napis}${ile ? `<b>${ile}</b>` : ''}</button>
      </div>`;
  }

  // Przerysowanie z zachowaniem miejsca na stronie i fokusu klawiatury.
  function odswiez(selektor) {
    const y = scrollY; dom(); if (scrollY !== y) scrollTo(0, y);
    const el = selektor && $(selektor, panel); if (el) el.focus({ preventScroll: true });
  }
  // Nagłówek działu usuwa się z drogi, gdy saszetki nie mieszczą się na ekranie.
  const poczatek = () => $('.znacznik', panel).getBoundingClientRect().top + scrollY + 2;
  function odsunNaglowek(cel) {
    const el = $(cel, panel); if (!el) return;
    const r = el.getBoundingClientRect(), dol = innerHeight - $('.lac-dok', panel).offsetHeight, pasek = $('.gora', panel).offsetHeight;
    if (r.bottom <= dol && r.top >= pasek) return;
    let y = poczatek();                                        // pasek na górze ekranu, pod nim światy i saszetki…
    if (dol - (r.top + scrollY - y) < 300) y = r.top + scrollY - pasek;      // …a gdy zostałoby na nie za mało miejsca (mały telefon), od razu saszetki
    if (Math.abs(y - scrollY) > 4) scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  }

  /* ========== okno ćwiczenia (na całym ekranie, mieści się nad klawiaturą) ==========
     Szkielet jest jeden na całe ćwiczenie: pasek, środek, pole do pisania, dół. Widoki wymieniają tylko zawartość.
     Pole zostaje w miejscu przez całą sesję, więc klawiatura ekranowa nie chowa się między nazwami. */
  let okno = null, T = null, odp = null, widok = '', zegar = 0, przewiniecie = 0, plansza = null, zamrozMiare = false, wracam = false;

  function otworz(nowy) {
    if (!okno) {
      przewiniecie = scrollY; ustawienia = false;
      okno = document.createElement('div');
      okno.setAttribute('role', 'dialog'); okno.setAttribute('aria-modal', 'true'); okno.setAttribute('aria-label', 'Łacina – ćwiczenie');
      okno.innerHTML = `<div class="lac-gora"></div><div class="lac-srodek"></div>
        <form class="lac-form" autocomplete="off">
          <div class="lac-pole"><input type="text" id="lac-in" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Odpowiedź"><span class="st" aria-hidden="true"></span></div>
          <button type="submit" class="przejdz">Sprawdź</button>
        </form>
        <div class="lac-dol"></div>`;
      document.body.appendChild(okno);
      document.documentElement.classList.add('lac-cwiczy');
      $('.strona').inert = true;
      try { history.pushState({ lac: 1 }, ''); } catch (e) { /* podgląd bez historii */ }     // systemowe „wstecz” kończy ćwiczenie, nie wychodzi ze strony
    }
    const inny = widok !== nowy; widok = nowy; zamrozMiare = false;
    okno.className = `lac-okno lac-w-${nowy}` + (okno.classList.contains('lac-niski') ? ' lac-niski' : '');
    miara();
    return inny;
  }
  function zamknij() {
    clearTimeout(zegar); if (!okno) return;
    okno.remove(); okno = null; T = null; odp = null; widok = ''; plansza = null; ruszonaKarta = null;
    document.documentElement.classList.remove('lac-cwiczy');
    $('.strona').inert = false;
    dom(); scrollTo(0, przewiniecie);
    const g = $('.lac-start', panel); if (g) g.focus({ preventScroll: true });
  }
  function wyjdz() {
    const byla = T && (T.learn || T.rDone || T.ci || T.reps);
    zamknij(); if (byla) info('Postęp zapisany');
    if (history.state && history.state.lac) { wracam = true; history.back(); }
  }
  // Rama przy „wstecz” może przełączyć na Bazę (gdy jest w niej otwarte pytanie) – wtedy wracamy do Łaciny.
  addEventListener('popstate', () => {
    if (!okno && !wracam) return;
    wracam = false; zamknij();
    const z = $('#z-lacina'); if (z.getAttribute('aria-selected') !== 'true') z.click();
    scrollTo(0, przewiniecie);
  });
  // Okno ma wysokość tego, co naprawdę widać – klawiatura ekranowa nie zasłania pola ani przycisków.
  function miara() {
    if (!okno || zamrozMiare) return;
    const vv = window.visualViewport;
    if (vv && vv.scale > 1.01) return;                         // przybliżenie palcami – okna nie ruszamy
    const h = vv ? vv.height : innerHeight;
    okno.style.height = h + 'px';
    okno.style.top = (vv ? vv.offsetTop : 0) + 'px';
    okno.classList.toggle('lac-niski', h < 540);
    dopasuj();
  }
  // Nazwa jest tak duża, jak się da: za długa zmniejsza się, aż zmieści się na tafli.
  function dopasuj() {
    const p = okno && $('.lac-plyta', okno); if (!p) return;
    const q = $$('.lac-q', p).filter(x => x.offsetWidth); q.forEach(x => { x.style.fontSize = ''; });
    for (let i = 0; i < 14 && (p.scrollHeight > p.clientHeight + 1 || q.some(x => x.scrollWidth > x.clientWidth + 1)); i++)
      q.forEach(x => { x.style.fontSize = Math.max(19, parseFloat(getComputedStyle(x).fontSize) * .92) + 'px'; });
  }

  /* Sznur koralików: jeden na każdą nazwę zestawu. Dobre odpowiedzi z rzędu łączy nitka, więc widać serię. */
  function sznur(slad, ile, teraz = true) {
    let h = '';
    for (let i = 0; i < ile; i++) h += `<i class="${i < slad.length ? (slad[i] ? 't' : 'n') : ''}${teraz && i === slad.length ? ' teraz' : ''}"></i>`;
    return `<span class="lac-sznur" aria-hidden="true">${h}</span>`;
  }
  const prog = () => T.learn ? 5 : 3;                           // od tylu dobrych z rzędu pokazuje się licznik serii
  const pasekOkna = (tytul, srodek, licznik, seria = 0) => `<div class="pasek szklo">
      <button type="button" class="lac-wroc" data-lac="wyjdz">${IK.wstecz}<span>Saszetki</span></button>
      <b class="lac-tytul">${tytul}</b>${srodek}
      <span class="lac-seria${seria ? ' on' : ''}" role="status">${seria ? `<b>${seria}</b> z rzędu` : ''}</span>
      <span class="lac-licznik">${licznik}</span></div>`;
  function pasekSesji() {
    const n = T.chunks ? T.chunks.length : 1;
    const t = T.learn ? `Runda ${T.L.rn}` : T.phase === 'rep' ? 'Powtórka' : T.szuf && n < 2 ? 'Szufladka' : 'Zestaw' + (n > 1 ? ` ${T.ci + 1} z ${n}` : '');
    $('.lac-gora', okno).innerHTML = pasekOkna(t, sznur(T.slad, T.rTotal), `<b>${Math.min(T.rDone + 1, T.rTotal)}</b> z <b>${T.rTotal}</b>`, T.seria >= prog() ? T.seria : 0);
  }

  function info(tekst) {
    $$('.lac-komunikat').forEach(e => e.remove());
    const e = document.createElement('div'); e.className = 'lac-komunikat'; e.setAttribute('role', 'status'); e.innerHTML = tekst;
    document.body.appendChild(e); setTimeout(() => e.remove(), 2600);
  }
  // Skończona saszetka: płytka ametystu zjeżdża z góry i sama znika.
  function pieczec(s) {
    if (!T.pelne.includes(s.id)) T.pelne.push(s.id);
    info(`<i class="polysk" aria-hidden="true"></i>${ZNAKI.maly(ZNAKI.saszetka(s.id, s.swiat.id))}<span><b>${esc(s.krotka)}</b>umiesz całą saszetkę</span>`);
    $('.lac-komunikat').classList.add('komplet'); brzdek([14, 60, 14, 60, 30]);
  }

  /* ---------- plansze między zestawami ---------- */
  // Bez guzika plansza sama znika (albo po dotknięciu); z guzikiem czeka, bo to dobre miejsce na przerwę.
  function pokazPlansze({ tytul, opis, wynik = '', guzik = '' }) {
    zdejmijPlansze();
    plansza = document.createElement('div'); plansza.className = 'lac-plansza'; plansza.dataset.lac = 'plansza';
    plansza.innerHTML = `<div>${ZNAKI.duzy(T.szuf ? 'szuflada' : znakNazwy(NAZWA[(T.q[0] || {}).k]))}${wynik}<h2>${tytul}</h2>${opis ? `<p>${opis}</p>` : ''}${guzik ? `<div class="g"><button type="button" class="przejdz cichy" data-lac="wyjdz">Przerwa</button><button type="button" class="przejdz" data-lac="plansza">${guzik}</button></div>` : ''}</div>`;
    okno.appendChild(plansza); okno.classList.add('lac-zakryte');
    if (!guzik) { const p = plansza; setTimeout(() => { if (plansza === p) zdejmijPlansze(); }, 1500); }
    else if (widok !== 'pisanie') $('.g button:last-child', plansza).focus({ preventScroll: true });
  }
  function zdejmijPlansze() {
    if (!plansza) return false;
    plansza.remove(); plansza = null; if (okno) okno.classList.remove('lac-zakryte');
    if (widok === 'pisanie') $('#lac-in', okno).focus({ preventScroll: true });
    else if (widok === 'karta') $('.lac-karta', okno).focus({ preventScroll: true });
    return true;
  }

  /* ---------- sesja: fiszki i wpisywanie ---------- */
  // Zestawy po PO_ILE nazw. Po zestawie powtórka pomylonych, aż wszystkie będą dobrze.
  const kierunek = () => U.kier === 'mix' ? (T.dirn++ % 2 ? 'la' : 'pl') : U.kier;
  const rodzaj = () => T.mode === 'fiszki' ? 'card' : 'type';
  function zestaw(i) {
    T.ci = i; T.phase = 'new';
    T.q = T.chunks[i].map(k => ({ k, dir: kierunek(), kind: rodzaj(), hint: false }));
    T.rTotal = T.q.length; T.rDone = 0; T.slad = []; T.sladZestawu = [];
  }
  function powtorka(keys) {
    const a = keys.slice(); if (U.kol === 'los') tasuj(a);
    T.phase = 'rep'; T.reps++;
    T.q = a.map(k => ({ k, dir: kierunek(), kind: rodzaj(), hint: false }));
    T.rTotal = T.q.length; T.rDone = 0; T.slad = [];
    return { tytul: 'Powtórka', opis: `${nazw(a.length)} do poprawy` };
  }
  const skadKrotko = keys => {
    const s = [...new Set(keys.map(k => NAZWA[k].secs[0]))], n = s.length - 1;
    return `${esc(s[0].krotka)}${n ? ` oraz ${n} ${odm(n, 'inna saszetka', 'inne saszetki', 'innych saszetek')}` : ''}`;
  };

  function start(szuf, odPoczatku) {
    const sig = szuf ? 'Z|' + U.kier : znakSesji(), so = S.ses;
    if (!odPoczatku && so && so.sig === sig) return wznow(so);
    const items = szuf ? szufladka().map(k => NAZWA[k]) : wybrane().todo;
    if (!items.length) return;
    const keys = items.map(it => it.key); if (U.kol === 'los') tasuj(keys);
    const chunks = []; for (let i = 0; i < keys.length; i += PO_ILE) chunks.push(keys.slice(i, i + PO_ILE));
    // „naucz się” ma osobną drogę; szufladkę w tym trybie ćwiczy się wpisując
    T = { mode: U.tryb === 'fiszki' ? 'fiszki' : 'wpisz', szuf: !!szuf, sig, chunks, ci: 0, phase: 'new', q: [], wrong: [], carry: [],
          att: {}, done: {}, first: 0, missed: [], toZ: [], outZ: [], reps: 0, dirn: 0, total: keys.length, rTotal: 0, rDone: 0,
          slad: [], sladZestawu: [], seria: 0, naj: 0, pelne: [],
          wybor: szuf ? null : { czesc: U.czesc, w: biezacy().id, sel: U.sel[biezacy().id].slice(), tryb: U.tryb, kier: U.kier } };
    zestaw(0); nastepne({ tytul: szuf ? 'Szufladka' : chunks.length > 1 ? `Zestaw 1 z ${chunks.length}` : 'Zaczynamy', opis: `${skadKrotko(keys)}<br>${nazw(keys.length)}` });
  }
  function wznow(so) {
    T = Object.assign({ slad: [], sladZestawu: [], naj: 0, pelne: [] }, JSON.parse(JSON.stringify(so)), { seria: 0 });
    T.q = T.q.filter(c => NAZWA[c.k]); T.chunks = T.chunks.map(a => a.filter(k => NAZWA[k]));
    T.wrong = T.wrong.filter(k => NAZWA[k]); T.carry = T.carry.filter(k => NAZWA[k]);
    while (T.slad.length < T.rDone) T.slad.push(0);
    nastepne({ tytul: 'Wracasz', opis: `zrobione ${Object.keys(T.done).length} z ${T.total}` });
  }

  // Następna nazwa; po drodze plansza, jeśli zaczyna się powtórka albo nowy zestaw.
  function nastepne(plan) {
    if (!T) return;
    clearTimeout(zegar); odp = null;
    if (T.learn) return nastepneNauki(plan);
    const nowyZestaw = () => {
      const slad = T.sladZestawu, ok = slad.filter(Boolean).length, byl = T.ci + 1;
      zestaw(T.ci + 1);
      plan = { wynik: sznur(slad, slad.length, false), tytul: `Zestaw ${byl} za Tobą`, guzik: `Zestaw ${byl + 1} z ${T.chunks.length}`,
               opis: `Dobrze za pierwszym razem: <b>${ok}</b> z <b>${slad.length}</b>.${T.naj >= 3 ? ` Najdłuższa seria: <b>${T.naj}</b>.` : ''}` };
    };
    while (!T.q.length) {
      const dalej = T.ci + 1 < T.chunks.length;
      if (T.phase === 'new') {
        T.sladZestawu = T.slad.slice();
        const blok = T.wrong.concat(T.carry); T.wrong = []; T.carry = [];
        if (blok.length) plan = powtorka(blok);
        else if (dalej) nowyZestaw();
        else return wynik();
      } else if (dalej) nowyZestaw();
      else if (T.carry.length) { const b = T.carry; T.carry = []; plan = powtorka(b); }
      else return wynik();
    }
    S.ses = T; zapisz();
    pokaz(T.q[0]);
    if (plan) pokazPlansze(plan);
  }

  function licznikSerii(dobrze) {
    T.seria = dobrze ? T.seria + 1 : 0; T.naj = Math.max(T.naj, T.seria); T.slad.push(dobrze ? 1 : 0);
  }
  function rozstrzygnij(ok) {
    if (T.learn) return rozstrzygnijNauke(ok);
    const c = T.q.shift(), key = c.k; T.rDone++;
    const dobrze = ok && !c.hint, pierwszy = !T.att[key], byly = NAZWA[key].secs.filter(s => !cala(s));
    T.att[key] = (T.att[key] || 0) + 1; licznikSerii(dobrze);
    if (dobrze) {
      T.done[key] = 1;
      if (pierwszy) { T.first++; if (T.szuf && S.z[key]) { delete S.z[key]; T.outZ.push(key); } }
      oznacz(key, 'k', true); brzdek(12);
      byly.filter(cala).forEach(pieczec);
    } else {
      (T.phase === 'new' ? T.wrong : T.carry).push(key);
      if (!T.missed.includes(key)) T.missed.push(key);
      if (!S.z[key]) { S.z[key] = Date.now(); T.toZ.push(key); }
      oznacz(key, ok ? 'k' : 'm', true); brzdek([10, 40, 10]);
    }
    S.ses = T; zapisz();
  }

  /* ---------- tafla z nazwą: wspólna dla wszystkich trybów ---------- */
  const skad = it => esc(it.secs.map(s => s.name).join(', '));
  const znakNazwy = it => it ? ZNAKI.saszetka(it.secs[0].id, it.secs[0].swiat.id) : 'neuron';
  // na dole tafli: medalion saszetki na włóknie z osłonką
  const ozdoba = it => `<i class="lac-ozdoba" aria-hidden="true">${ZNAKI.duzy(znakNazwy(it))}</i>`;
  const kontekst = (it, lat) => it.ctx ? `<span class="lac-ctx">${lat ? `<i lang="la">${esc(it.ctx.la)}</i>` : 'część: ' + esc(it.ctx.pl)}</span>` : '';
  const klasaDl = s => s.length > 44 ? ' dl3' : s.length > 28 ? ' dl2' : s.length > 16 ? ' dl1' : '';
  const nazwaDuza = (t, lat, dod = '') => `<p class="lac-q${klasaDl(t)}"${lat ? ' lang="la"' : ''}>${esc(lat ? t : spojniki(t))}${dod}</p>`;
  const pytanieHtml = (c, etykieta) => {
    const it = NAZWA[c.k], lat = c.dir === 'la';
    return `<p class="lac-polecenie">${etykieta}${!lat && it.m && c.kind === 'type' ? ', w liczbie mnogiej' : ''}</p>${kontekst(it, lat)}
      ${nazwaDuza(lat ? it.la : it.pl, lat, lat ? znaczniki(it, true) : '')}`;
  };
  const pokaz = c => c.kind === 'card' ? widokKarty(c) : c.kind === 'mc' ? widokAbcd(c) : widokPisania(c);

  /* ---------- fiszki ---------- */
  let ruszonaKarta = null;                                     // w którą stronę odjechała poprzednia karta
  function widokKarty(c) {
    const it = NAZWA[c.k], pl = c.dir === 'pl', pyt = pl ? it.pl : it.la, od = cel(it, c.dir), inne = (pl ? it.sla : it.spl) || [];
    otworz('karta'); pasekSesji();
    const zostalo = Math.min(2, T.q.length - 1);
    $('.lac-srodek', okno).innerHTML = `<div class="lac-talia">
        ${'<div class="lac-pod tafla szklo" aria-hidden="true"></div>'.repeat(zostalo)}
        <div class="lac-karta lac-plyta tafla szklo${ruszonaKarta ? ' wchodzi' : ''}" role="button" tabindex="0" aria-label="Odwróć kartę">
          <div class="przod">${pytanieHtml(c, pl ? 'Jak to jest po łacinie?' : 'Jak to jest po polsku?')}</div>
          <div class="tyl" hidden>
            <p class="lac-bylo"${pl ? '' : ' lang="la"'}>${esc(pyt)}</p>${kontekst(it, pl)}
            ${nazwaDuza(od, pl, pl ? znaczniki(it, true) : '')}
            ${inne.length ? `<p class="lac-inne">także: <span${pl ? ' lang="la"' : ''}>${inne.map(esc).join('; ')}</span></p>` : ''}
          </div>
          ${ozdoba(it)}
          <p class="lac-skad"><span>${skad(it)}</span><span hidden>${esc(zrodlo(it.secs[0], it))}</span></p>
          <span class="lac-pieczec tak" aria-hidden="true">${koralik('umiem')}umiem</span><span class="lac-pieczec nie" aria-hidden="true">${koralik('powtorka')}jeszcze nie</span>
        </div></div>`;
    $('.lac-dol', okno).innerHTML = '<button type="button" class="przejdz" data-lac="odwroc">Odwróć</button>';
    dopasuj(); przeciaganie();
    if (!plansza) $('.lac-karta', okno).focus({ preventScroll: true });
  }
  function odwroc() {
    if (widok !== 'karta' || odp) return;
    odp = { odwrocona: true };
    const k = $('.lac-karta', okno), strona = () => {
      $('.przod', k).hidden = true; $('.tyl', k).hidden = false; $$('.lac-skad span', k).forEach(x => { x.hidden = !x.hidden; });
      k.classList.add('odwrocona'); k.setAttribute('aria-label', 'Karta odwrócona'); dopasuj();
    };
    k.classList.remove('wchodzi');
    if (RM || !k.animate) strona();
    else k.animate([{ transform: 'perspective(1600px) rotateX(0)' }, { transform: 'perspective(1600px) rotateX(88deg)' }], { duration: 120, easing: 'ease-in' }).onfinish = () => {
      strona(); k.animate([{ transform: 'perspective(1600px) rotateX(-88deg)' }, { transform: 'perspective(1600px) rotateX(0)' }], { duration: 200, easing: 'cubic-bezier(.2,.8,.3,1)' });
    };
    $('.lac-dol', okno).innerHTML = `<button type="button" class="przejdz cichy" data-lac="ocen" data-v="0">${koralik('powtorka')}jeszcze nie</button>
      <button type="button" class="przejdz" data-lac="ocen" data-v="1">${koralik('umiem')}umiem</button>`;
    brzdek(8);
  }
  function ocen(ok) {
    if (widok !== 'karta' || !odp || odp.ocenione) return;
    odp.ocenione = true; ruszonaKarta = true;
    const k = $('.lac-karta', okno);
    $$('.lac-pieczec', k).forEach(p => { p.style.opacity = p.classList.contains(ok ? 'tak' : 'nie') ? 1 : 0; });
    k.style.transform = ''; k.classList.add(ok ? 'w-prawo' : 'w-lewo');
    rozstrzygnij(ok);
    zegar = setTimeout(() => nastepne(), RM ? 0 : 220);
  }
  function przeciaganie() {
    const k = $('.lac-karta', okno), tak = $('.tak', k), nie = $('.nie', k);
    let x0 = 0, y0 = 0, dx = 0, trzyma = false, ciagnie = false;
    k.addEventListener('pointerdown', e => { if (!odp || odp.ocenione) return; trzyma = true; ciagnie = false; dx = 0; x0 = e.clientX; y0 = e.clientY; });
    k.addEventListener('pointermove', e => {
      if (!trzyma) return;
      dx = e.clientX - x0; const dy = e.clientY - y0;
      if (!ciagnie) { if (Math.abs(dx) < 10 || Math.abs(dy) > Math.abs(dx)) return; ciagnie = true; k.setPointerCapture(e.pointerId); k.classList.add('ciagnie'); }
      k.style.transform = `translateX(${dx}px) rotate(${dx / 40}deg)`;
      tak.style.opacity = dx > 0 ? Math.min(1, dx / 110) : 0; nie.style.opacity = dx < 0 ? Math.min(1, -dx / 110) : 0;
    });
    const wroc = () => { k.classList.remove('ciagnie'); k.style.transform = ''; tak.style.opacity = nie.style.opacity = 0; };
    k.addEventListener('pointerup', () => {
      if (!trzyma) return; trzyma = false;
      if (!ciagnie) return;
      k.classList.remove('ciagnie');
      if (Math.abs(dx) > 100) ocen(dx > 0); else wroc();
    });
    k.addEventListener('pointercancel', () => { trzyma = false; wroc(); });
    k.addEventListener('click', () => { if (ciagnie) { ciagnie = false; return; } odwroc(); });
  }

  /* ---------- wpisywanie ---------- */
  function widokPisania(c) {
    const it = NAZWA[c.k], pl = c.dir === 'pl';
    otworz('pisanie'); pasekSesji();
    $('.lac-srodek', okno).innerHTML = `<div class="lac-plyta tafla szklo"><div>${pytanieHtml(c, pl ? 'Napisz po łacinie' : 'Napisz po polsku')}<div class="lac-odp" aria-live="polite"></div></div>${ozdoba(it)}<p class="lac-skad">${skad(it)}</p></div>`;
    const p = $('#lac-in', okno);
    p.value = ''; p.placeholder = pl ? 'nazwa łacińska' : 'nazwa polska'; p.lang = pl ? 'la' : 'pl'; delete p.dataset.stale;
    $('.lac-pole', okno).className = 'lac-pole';
    $('.lac-pole .st', okno).innerHTML = '';
    $('.lac-form .przejdz', okno).textContent = 'Sprawdź';
    $('.lac-dol', okno).innerHTML = (T.learn ? '' : '<button type="button" class="przejdz cichy" data-lac="podpowiedz">Podpowiedz literę</button>')
      + '<button type="button" class="przejdz cichy" data-lac="niewiem">Nie wiem, pokaż</button>';
    dopasuj();
    p.focus({ preventScroll: true });
  }

  // Odpowiedź pojawia się na tej samej tafli, pod nazwą.
  function pokazOdpowiedz(ok, uwaga, wpisane) {
    const c = T.q[0], it = NAZWA[c.k], t = cel(it, c.dir), pl = c.dir === 'pl', pole = $('.lac-pole', okno), la = pl ? ' lang="la"' : '';
    pole.classList.add(ok ? 'dobrze' : 'zle');
    $('.st', pole).innerHTML = ok ? koralik('umiem') : IK.x;
    const o = $('.lac-odp', okno); o.className = `lac-odp ${ok ? 'dobrze' : 'zle'}`;
    o.innerHTML = `<p class="t"${la}>${esc(t)}${pl ? znaczniki(it, true) : ''}</p>
      ${uwaga ? `<p class="u">${esc(uwaga)}</p>` : ''}
      ${!ok && wpisane ? `<p class="u">Twoja odpowiedź: <span class="tw"${la}>${roznica(wpisane, t)}</span></p>` : ''}`;
    $('.lac-form .przejdz', okno).textContent = 'Dalej';
    dopasuj();
  }
  const zamrozPole = () => { const p = $('#lac-in', okno); p.dataset.stale = p.value; };

  function sprawdz() {
    if (zdejmijPlansze()) return;
    if (widok !== 'pisanie' || !T.q.length) return;
    if (odp && odp.przepisz) return sprawdzPrzepisane();
    if (odp) return dalej();
    const c = T.q[0], p = $('#lac-in', okno), v = p.value.trim();
    if (!v) return p.focus();
    const r = sprawdzNazwe(NAZWA[c.k], c.dir, v);
    odp = { ok: r.ok };
    zamrozPole();
    pokazOdpowiedz(r.ok, c.hint && r.ok ? 'Z podpowiedzią, więc ta nazwa jeszcze wróci.' : r.uwaga, v);
    if (r.ok) {
      $('.lac-dol', okno).innerHTML = '';
      zegar = setTimeout(dalej, r.uwaga || c.hint ? 1900 : 950);
    } else {
      $('.lac-dol', okno).innerHTML = '<button type="button" class="przejdz cichy" data-lac="zalicz">Mam dobrze, zalicz</button>';
      if (T.learn && U.przepisuj) przepisz();
    }
  }
  function przepisz() {
    odp.przepisz = true;
    const p = $('#lac-in', okno);
    delete p.dataset.stale; p.value = ''; p.placeholder = 'przepisz tutaj';
    $('.lac-pole', okno).className = 'lac-pole';
    $('.lac-pole .st', okno).innerHTML = '';
    p.focus({ preventScroll: true });
  }
  function sprawdzPrzepisane() {
    const c = T.q[0], p = $('#lac-in', okno), v = p.value.trim();
    if (v && sprawdzNazwe(NAZWA[c.k], c.dir, v).ok) return dalej();
    const pole = $('.lac-pole', okno); pole.classList.remove('zle'); void pole.offsetWidth; pole.classList.add('zle'); p.focus({ preventScroll: true });
  }
  function nieWiem() {
    if (odp) return;
    if (widok === 'abcd') return abcd(-1);
    odp = { ok: false };
    zamrozPole();
    pokazOdpowiedz(false);
    $('.lac-dol', okno).innerHTML = '';
    if (T.learn && U.przepisuj) przepisz();
  }
  function zalicz() {
    if (!odp || odp.ok) return;
    odp.ok = true; odp.przepisz = false; dalej();
  }
  function podpowiedz() {                                     // odsłania o jedną literę więcej; taka nazwa jeszcze wróci
    if (odp) return;
    const c = T.q[0], t = cel(NAZWA[c.k], c.dir), p = $('#lac-in', okno), v = p.value;
    let i = 0; while (i < v.length && i < t.length && bezZnakow(v[i]) === bezZnakow(t[i])) i++;
    p.value = t.slice(0, i + 1); c.hint = true;
    p.focus({ preventScroll: true }); p.setSelectionRange(p.value.length, p.value.length);
  }
  function dalej() {
    if (!T || !odp) return;
    const ok = odp.ok; odp = null; clearTimeout(zegar);
    rozstrzygnij(ok); nastepne();
  }

  /* ---------- naucz się ---------- */
  // Stan nazwy w tym trybie: 0 nowa, 1 rozpoznana (ABCD), 2 opanowana (wpisana dobrze).
  const stanNauki = L => {
    const c = { m: 0, f: 0, n: 0, t: 0 };
    for (const k of L.keys) { if (!NAZWA[k]) continue; c.t++; if ((L.st[k] || 0) >= 2) c.m++; else if (L.seen[k] != null) c.f++; else c.n++; }
    return c;
  };
  function naukaZapisz() {
    T.L.ts = Date.now(); S.learn[T.sig] = T.L;
    const ks = Object.keys(S.learn);                           // trzymamy sześć ostatnich wyborów
    if (ks.length > 6) delete S.learn[ks.sort((a, b) => S.learn[a].ts - S.learn[b].ts)[0]];
    zapisz();
  }
  function nauka(odNowa) {
    const all = wybrane().all; if (!all.length) return;
    const sig = znakWyboru();
    let L = !odNowa && S.learn[sig];
    L = L ? JSON.parse(JSON.stringify(L)) : { keys: [], st: {}, seen: {}, rn: 0, cur: null, dirn: 0, lastK: '' };
    const w = new Set(all.map(it => it.key));
    L.keys = L.keys.filter(k => w.has(k));
    const jest = new Set(L.keys), dodac = all.map(it => it.key).filter(k => !jest.has(k));
    if (U.kol === 'los') tasuj(dodac);
    for (const k of dodac) { L.keys.push(k); L.st[k] = !odNowa && stan(k) === 'k' ? 2 : 0; }
    T = { learn: true, sig, L, q: [], toZ: [], rTotal: 0, rDone: 0, slad: [], seria: 0, naj: L.naj || 0, pelne: [] };
    const wraca = !!L.cur;
    if (wraca) {                                               // przerwana runda
      L.cur.steps = L.cur.steps.filter(x => NAZWA[x.k] && w.has(x.k));
      L.cur.steps.forEach(x => { x.dir = U.kier === 'mix' ? (L.dirn++ % 2 ? 'la' : 'pl') : U.kier; });
      T.q = L.cur.steps.slice(L.cur.res.length).map(x => ({ ...x, hint: false }));
      T.rTotal = L.cur.steps.length; T.rDone = L.cur.res.length; T.slad = L.cur.res.map(x => x.ok);
    } else {
      const c = stanNauki(L);
      if (c.m >= c.t) { naukaZapisz(); return naukaKoniec(); }
      budujRunde();
    }
    naukaZapisz();
    const c = stanNauki(L);
    nastepneNauki({ tytul: wraca ? 'Wracasz' : `Runda ${L.rn}`, opis: L.rn > 1 || wraca ? `opanowane ${c.m} z ${c.t}` : 'najpierw wybierasz z czterech,<br>potem piszesz' });
  }
  function budujRunde() {
    const L = T.L, cand = L.keys.filter(k => (L.st[k] || 0) < 2 && NAZWA[k]);
    if (!cand.length) { L.cur = null; return false; }
    const zaczete = cand.filter(k => L.seen[k] != null).sort((a, b) => L.seen[a] - L.seen[b]);
    const pick = zaczete.concat(cand.filter(k => L.seen[k] == null)).slice(0, RUNDA);
    if (U.kol === 'los') tasuj(pick);
    if (pick.length > 1 && pick[0] === L.lastK) pick.push(pick.shift());
    // w rundzie najpierw wszystkie ABCD, potem wpisywanie: klawiatura ekranowa wysuwa się raz, a nie co drugą nazwę
    pick.sort((a, b) => (L.st[a] || 0) - (L.st[b] || 0));
    L.rn++;
    L.cur = { n: L.rn, res: [], steps: pick.map(k => ({ k, kind: (L.st[k] || 0) >= 1 ? 'type' : 'mc', dir: U.kier === 'mix' ? (L.dirn++ % 2 ? 'la' : 'pl') : U.kier })) };
    T.q = L.cur.steps.map(x => ({ ...x, hint: false }));
    T.rTotal = T.q.length; T.rDone = 0; T.slad = [];
    return true;
  }
  function nastepneNauki(plan) {
    clearTimeout(zegar); odp = null;
    if (!T.q.length) return przystanek();
    pokaz(T.q[0]);
    if (plan) pokazPlansze(plan);
  }
  function rozstrzygnijNauke(ok) {
    const c = T.q.shift(), k = c.k, L = T.L, bylo = L.st[k] || 0, byly = NAZWA[k].secs.filter(s => !cala(s));
    T.rDone++; L.seen[k] = L.rn; L.lastK = k; licznikSerii(ok); L.naj = T.naj;
    if (c.kind === 'mc') { if (ok) L.st[k] = Math.max(bylo, 1); }
    else if (ok) { L.st[k] = 2; oznacz(k, 'k', true); byly.filter(cala).forEach(pieczec); }
    else { oznacz(k, 'm', true); if (!S.z[k]) { S.z[k] = Date.now(); T.toZ.push(k); } }
    brzdek(ok ? 12 : [10, 40, 10]);
    L.cur.res.push({ k, ok: ok ? 1 : 0, kind: c.kind, to: L.st[k] || 0 });
    naukaZapisz();
  }

  // Cztery odpowiedzi: najpierw podobne z tej samej saszetki (to samo pierwsze słowo), potem z reszty świata.
  function odpowiedzi(c) {
    const it = NAZWA[c.k], pl = c.dir === 'pl', dobra = cel(it, c.dir), f = x => bezZnakow(x).trim();
    const zajete = new Set([f(dobra), ...((pl ? it.sla : it.spl) || []).map(f)]);
    const slowo = f(dobra).split(' ')[0], kosze = [[], [], [], []], sec = it.secs[0];
    const dodaj = (x, blisko) => {
      const t = cel(x, c.dir), k = f(t); if (zajete.has(k)) return;
      zajete.add(k); kosze[(blisko ? 0 : 2) + (k.split(' ')[0] === slowo ? 0 : 1)].push(t);
    };
    sec.nazwy.forEach(x => dodaj(x, true));
    sec.swiat.sections.forEach(s => { if (s !== sec) s.nazwy.forEach(x => dodaj(x, false)); });
    const zle = [];
    for (const kosz of kosze) for (const t of tasuj(kosz)) if (zle.length < 3) zle.push(t);
    const o = tasuj([dobra, ...zle]);
    return { o, ok: o.indexOf(dobra) };
  }
  function widokAbcd(c) {
    const pl = c.dir === 'pl', it = NAZWA[c.k];
    c.mc = c.mc || odpowiedzi(c);
    otworz('abcd'); pasekSesji();
    if (document.activeElement === $('#lac-in', okno)) document.activeElement.blur();      // tu się nie pisze, więc klawiatura nie zasłania odpowiedzi
    $('.lac-srodek', okno).innerHTML = `<div class="lac-plyta tafla szklo"><div>${pytanieHtml(c, pl ? 'Wybierz po łacinie' : 'Wybierz po polsku')}</div>${ozdoba(it)}<p class="lac-skad">${skad(it)}</p></div>
      <div class="lac-abcd">${c.mc.o.map((t, i) => `<button type="button" class="szklo mleko" data-lac="abcd" data-v="${i}"><i>${'ABCD'[i]}</i><span${pl ? ' lang="la"' : ''}>${esc(t)}</span></button>`).join('')}</div>`;
    $('.lac-dol', okno).innerHTML = '<button type="button" class="przejdz cichy" data-lac="niewiem">Nie wiem, pokaż</button>';
    dopasuj();
  }
  function abcd(i) {
    if (widok !== 'abcd' || odp || !T.q.length) return;
    const c = T.q[0], ok = i === c.mc.ok;
    odp = { ok };
    $$('.lac-abcd button', okno).forEach((b, j) => {
      b.disabled = true;
      if (j === c.mc.ok) { b.classList.add('dobrze'); $('i', b).innerHTML = IK.ptak; }
      else if (j === i) { b.classList.add('zle'); $('i', b).innerHTML = IK.x; }
    });
    $('.lac-dol', okno).innerHTML = '<button type="button" class="przejdz" data-lac="dalej">Dalej</button>';
    if (ok) {
      brzdek(10); zegar = setTimeout(dalej, 800);
      // Zaraz będzie pisanie: kursor ustawiamy już teraz, w trakcie dotknięcia, bo tylko wtedy tablet sam wysunie klawiaturę.
      if (T.q[1] && T.q[1].kind === 'type') { zamrozMiare = true; $('#lac-in', okno).value = ''; $('#lac-in', okno).focus({ preventScroll: true }); }
    } else $('.lac-dol button', okno).focus({ preventScroll: true });
  }

  const wierszWyniku = (k, st = stan(k), dod = '') => {
    const it = NAZWA[k];
    return `<li><div class="lac-nazwa" data-stan="${KORALIK[st]}">${koralik(KORALIK[st])}<span class="p">${it.ctx ? `<small>${esc(it.ctx.pl)}</small>` : ''}${esc(it.pl)}${dod}</span><span class="l"><i lang="la">${esc(it.la)}</i>${znaczniki(it, true)}</span></div></li>`;
  };
  const listaNazw = (tytul, keys) => keys.length ? `<section class="lac-blok tafla szklo"><header><h3>${tytul}<small>${nazw(keys.length)}</small></h3></header><ul class="lac-wiersze">${keys.map(k => wierszWyniku(k)).join('')}</ul></section>` : '';
  // Tafla z podsumowaniem: z lewej fiolka, z prawej zdanie i sznur koralików.
  const suma = (f, tytul, opis, dod = '', znak = '') => `<section class="lac-suma tafla szklo">${fiolka(f)}<div>${ZNAKI.duzy(znak)}<h2>${tytul}</h2><p>${opis}</p>${dod}</div></section>`;
  const pelneSaszetki = ids => ids.map(id => { const s = SWIATY.flatMap(w => w.sections).find(x => x.id === id); return s ? komplet(`${esc(s.krotka)}: umiesz wszystko`, `${s.rozne.length} z ${s.rozne.length} nazw w tej saszetce`) : ''; }).join('');
  const seriaNaj = n => n >= 3 ? ` Najdłuższa seria: <b>${n}</b>.` : '';
  function ekranWyniku(tytul, srodek, dol) {
    otworz('wynik');
    $$('.lac-komunikat.komplet').forEach(e => e.remove());     // płytka z tym samym jest niżej, w podsumowaniu
    $('.lac-gora', okno).innerHTML = pasekOkna(tytul, '', '');
    $('.lac-srodek', okno).innerHTML = srodek; $('.lac-srodek', okno).scrollTop = 0;
    $('.lac-dol', okno).innerHTML = dol;
    ($('.lac-dol .przejdz:last-child', okno)).focus({ preventScroll: true });
  }
  // Pierwsza nieopanowana saszetka za ostatnią zaznaczoną; po końcu świata – z następnego świata tej części.
  function nastepnaSaszetka() {
    const w = biezacy(), wsz = swiatyCzesci(U.czesc).flatMap(x => x.sections), sel = U.sel[w.id];
    const i = Math.max(-1, ...sel.map(id => wsz.findIndex(s => s.id === id)));
    return i < 0 ? null : wsz.slice(i + 1).find(s => !cala(s)) || null;
  }
  const guzikNastepna = () => { const s = nastepnaSaszetka(); return s ? `<button type="button" class="przejdz" data-lac="nastepna" data-v="${s.id}"><span>Następna: ${esc(s.krotka)}</span></button>` : ''; };

  // Po każdej rundzie: co poszło, ile już opanowane.
  function przystanek() {
    const L = T.L, r = L.cur;
    if (!r || !r.res.length) return nastepnaRunda();
    const c = stanNauki(L);
    if (c.m >= c.t) return naukaKoniec();
    const dobre = r.res.filter(x => x.ok).length;
    ekranWyniku(skadKrotko(L.keys.filter(k => NAZWA[k])), suma({ nad: 'opanowane', a: c.m, b: c.f, t: c.t }, `Runda ${r.n} za Tobą`,
        `Dobrze <b>${dobre}</b> z <b>${r.res.length}</b>.${seriaNaj(T.naj)} W trakcie <b>${c.f}</b>, nie zaczęte <b>${c.n}</b>.`, sznur(r.res.map(x => x.ok), r.res.length, false), znakNazwy(NAZWA[r.res[0].k]))
      + `<section class="lac-blok tafla szklo"><ul class="lac-wiersze">${r.res.map(x => wierszWyniku(x.k, x.to >= 2 ? 'k' : 'm', x.ok ? '' : '<small class="nie">tym razem źle</small>')).join('')}</ul></section>`,
      `<button type="button" class="przejdz cichy" data-lac="wyjdz">Przerwa</button><button type="button" class="przejdz" data-lac="runda">Runda ${r.n + 1}</button>`);
  }
  function nastepnaRunda() {
    if (!T || !T.learn || T.q.length) return;
    T.L.cur = null;
    if (!budujRunde()) { naukaZapisz(); return naukaKoniec(); }
    naukaZapisz(); nastepneNauki();
  }

  /* ---------- wyniki ---------- */
  function naukaKoniec() {
    const c = stanNauki(T.L);
    ekranWyniku(skadKrotko(T.L.keys.filter(k => NAZWA[k])), suma({ nad: 'opanowane', a: c.m, t: c.t }, 'Wszystko opanowane', `${nazw(c.t)}, ${T.L.rn} ${odm(T.L.rn, 'runda', 'rundy', 'rund')}.${seriaNaj(T.naj)}`, '', znakNazwy(NAZWA[T.L.keys.find(k => NAZWA[k])]))
      + pelneSaszetki(T.pelne) + listaNazw('Trafiło do szufladki', T.toZ),
      `<button type="button" class="przejdz cichy" data-lac="odnowa">Ucz się od nowa</button>${guzikNastepna() || '<button type="button" class="przejdz" data-lac="wyjdz">Wróć do saszetek</button>'}`);
  }
  function wynik() {
    const t = T, p = t.total ? t.first / t.total : 0, z = szufladka().length, nast = t.szuf ? '' : guzikNastepna();
    S.ses = null; zapisz(); T = null;
    const pierwsze = t.chunks.length === 1 && t.sladZestawu.length ? sznur(t.sladZestawu, t.sladZestawu.length, false) : '';
    ekranWyniku(t.szuf ? 'Szufladka' : skadKrotko(t.chunks.flat()), suma({ nad: 'dobrze', a: t.first, t: t.total }, p >= .9 ? 'Rewelacja' : p >= .7 ? 'Bardzo dobrze' : p >= .4 ? 'Dobry początek' : 'Ćwiczymy dalej',
        `Dobrze za pierwszym razem: <b>${t.first}</b> z <b>${t.total}</b>.${seriaNaj(t.naj)}${t.reps ? ` Powtórki: <b>${t.reps}</b>.` : ''}`, pierwsze, t.szuf ? 'szuflada' : znakNazwy(NAZWA[t.chunks.flat()[0]]))
      + pelneSaszetki(t.pelne)
      + listaNazw('Trafiło do szufladki', t.toZ) + listaNazw('Wyszło z szufladki', t.outZ)
      + listaNazw(t.szuf ? 'Zostają w szufladce' : 'Pomylone, już były w szufladce', t.missed.filter(k => !t.toZ.includes(k))),
      t.szuf ? (z ? '<button type="button" class="przejdz cichy" data-lac="wyjdz">Wróć do saszetek</button><button type="button" class="przejdz" data-lac="szuf">Szufladka jeszcze raz</button>' : '<button type="button" class="przejdz" data-lac="wyjdz">Szufladka pusta, wróć</button>')
        : `<button type="button" class="przejdz${nast ? ' cichy' : ''}" data-lac="jeszcze">Jeszcze raz</button>${nast}`);
  }

  /* ---------- lista nazw świata ---------- */
  let szukaneWSpisie = '';
  function spis() {
    szukaneWSpisie = ''; otworz('spis');
    $('.lac-gora', okno).innerHTML = `<div class="pasek szklo"><button type="button" class="lac-wroc" data-lac="wyjdz">${IK.wstecz}<span>Saszetki</span></button>
      <label class="szukaj">${IK.lupa}<input type="search" placeholder="Szukaj: ${esc(biezacy().name)}" aria-label="Szukaj nazwy w tym świecie" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="search"></label></div>`;
    spisWiersze();
  }
  function spisWiersze() {
    const w = biezacy(), slowa = naSlowa(szukaneWSpisie);
    const h = w.sections.map(s => {
      const rows = s.nazwy.filter(it => pasuje(it, slowa)); if (!rows.length) return '';
      return `<section class="lac-blok tafla szklo"><header>${ZNAKI.maly(ZNAKI.saszetka(s.id, w.id))}<h3>${esc(s.krotka)}<small>${slowa.length ? `${rows.length} z ${nazw(s.nazwy.length)}` : nazw(rows.length)}, ${esc(zrodlo(s))}</small></h3></header>
        <ul class="lac-wiersze">${rows.map(it => wierszNazwy(it, slowa)).join('')}</ul></section>`;
    }).join('');
    $('.lac-srodek', okno).innerHTML = (slowa.length ? '' : '<p class="lac-wstep">Dotknij nazwy, żeby zaznaczyć, że ją umiesz, albo to cofnąć.</p>')
      + (h || '<div class="tafla szklo lac-brak"><i class="szczelina" aria-hidden="true"></i><p>W tym świecie nie ma takiej nazwy.</p></div>');
  }

  /* ========== zdarzenia ========== */
  const uzbrojony = el => {                                    // ważne rzeczy wymagają drugiego dotknięcia
    if (el.dataset.uzbr) return false;
    const h = el.innerHTML; el.dataset.uzbr = '1'; el.textContent = 'Na pewno? Dotknij jeszcze raz';
    setTimeout(() => { if (el.isConnected) { delete el.dataset.uzbr; el.innerHTML = h; } }, 4000);
    return true;
  };
  const wyczyscSzukanie = () => { szukane = ''; $('.szukaj input', panel).value = ''; };
  const saszetkaWg = id => { for (const w of SWIATY) for (const s of w.sections) if (s.id === id) return s; };
  function wybierzSaszetke(s) {
    U.czesc = s.swiat.czesc; U.swiat[U.czesc] = s.swiat.id; U.sel[s.swiat.id] = [s.id]; delete U.sam[s.swiat.id]; U.szuf = false; zapisz();
  }

  const akcje = {
    czesc: v => {
      U.czesc = v; U.szuf = false; zapisz(); odswiez(`.czesci [data-v="${v}"]`);
      if (scrollY > poczatek()) scrollTo(0, poczatek());
    },
    swiat: v => { U.swiat[U.czesc] = v; U.szuf = false; zapisz(); odswiez(`[data-lac=swiat][data-v="${v}"]`); odsunNaglowek('.lac-swiat'); },
    szufladka: () => { U.szuf = true; odswiez('[data-lac=szufladka]'); odsunNaglowek('.lac-swiat'); },
    saszetka: v => {
      const w = biezacy();
      if (U.sam[w.id] && U.sel[w.id][0] !== v) U.sel[w.id] = [];
      delete U.sam[w.id];
      const sel = U.sel[w.id], i = sel.indexOf(v);
      if (i >= 0) sel.splice(i, 1); else sel.push(v);
      zapisz(); brzdek(6); odswiez(`[data-lac=saszetka][data-v="${v}"]`);
    },
    wszystkie: () => { const w = biezacy(); U.sel[w.id] = w.sections.map(s => s.id); delete U.sam[w.id]; zapisz(); odswiez('[data-lac=zadne]'); },
    zadne: () => { const w = biezacy(); U.sel[w.id] = []; delete U.sam[w.id]; zapisz(); odswiez('[data-lac=wszystkie]'); },
    'do-saszetki': v => {
      wybierzSaszetke(saszetkaWg(v)); wyczyscSzukanie(); odswiez();
      const el = $(`[data-lac=saszetka][data-v="${v}"]`, panel); el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'center' });
    },
    wyczysc: () => { wyczyscSzukanie(); odswiez(); },
    ustawienia: () => { ustawienia = !ustawienia; dok(); $('[data-lac=ustawienia]', panel).focus({ preventScroll: true }); },
    ust: (v, el) => {
      const co = el.dataset.co, gdzie = el.closest('.lac-ustaw') ? '.lac-ustaw' : '.lac-belka';
      U[co] = v; zapisz(); dok(); $(`${gdzie} [data-co="${co}"][data-v="${v}"]`, panel).focus({ preventScroll: true });
    },
    przel: (v, el) => { const co = el.dataset.co; U[co] = !U[co]; zapisz(); dok(); $(`[data-co="${co}"]`, panel).focus({ preventScroll: true }); },
    zeruj: (v, el) => { if (uzbrojony(el)) return; S = Object.assign(pusty(), { u: U }); poprzednio = {}; zapisz(); odswiez(); info('Postęp łaciny wyzerowany'); },

    start: () => U.tryb === 'naucz' ? nauka(false) : start(false),
    swieza: (v, el) => { if (uzbrojony(el)) return; S.ses = null; start(false, true); },
    odnowa: (v, el) => { if (el.closest('.lac-info') && uzbrojony(el)) return; nauka(true); },
    'wroc-sesja': () => {                                       // wraca też do świata i ustawień tamtej sesji
      const so = S.ses, w = so && so.wybor; if (!so) return;
      if (w && SWIAT[w.w]) { U.czesc = w.czesc; U.swiat[w.czesc] = w.w; U.sel[w.w] = w.sel.slice(); U.tryb = w.tryb; U.kier = w.kier; zapisz(); dom(); }
      wznow(so);
    },
    szuf: () => start(true),
    jeszcze: () => { if (wybrane().todo.length) start(false, true); else wyjdz(); },
    nastepna: v => { wybierzSaszetke(saszetkaWg(v)); przewiniecie = 0; akcje.start(); },
    lista: () => spis(),
    'umiem-nazwe': (v, el) => {
      const st = stan(v) === 'k' ? 'n' : 'k'; oznacz(v, st, false);
      el.setAttribute('aria-pressed', st === 'k'); el.dataset.stan = $('.koralik', el).dataset.stan = KORALIK[st];
      if (!okno) pokazPasek();
    },

    wyjdz: () => wyjdz(),
    plansza: () => zdejmijPlansze(),
    odwroc: () => odwroc(),
    ocen: v => ocen(v === '1'),
    podpowiedz: () => podpowiedz(),
    niewiem: () => nieWiem(),
    zalicz: () => zalicz(),
    abcd: v => abcd(+v),
    dalej: () => dalej(),
    runda: () => nastepnaRunda()
  };

  document.addEventListener('click', z => {
    const el = z.target.closest('[data-lac]');
    if (ustawienia && !z.target.closest('.lac-dok')) { ustawienia = false; dok(); }     // stuknięcie obok zamyka ustawienia
    if (el && !el.disabled && akcje[el.dataset.lac]) akcje[el.dataset.lac](el.dataset.v, el);
  });
  document.addEventListener('submit', z => { if (z.target.classList.contains('lac-form')) { z.preventDefault(); sprawdz(); } });
  document.addEventListener('input', z => {
    if (z.target.id === 'lac-in') {
      if (z.target.dataset.stale != null) z.target.value = z.target.dataset.stale;       // po sprawdzeniu pole stoi
      else if (plansza && !$('.przejdz', plansza)) zdejmijPlansze();                     // kto już pisze, nie musi czekać
    } else if (z.target.type === 'search') {
      if (widok === 'spis') { szukaneWSpisie = z.target.value; spisWiersze(); }
      else if (panel.contains(z.target)) {
        szukane = z.target.value; pokazPasek(); pokazTresc(); dok();
        if (scrollY > poczatek()) scrollTo(0, poczatek());
      }
    }
  });
  // Przyciski przy wpisywaniu nie zabierają kursora z pola, więc klawiatura ekranowa nie mruga.
  document.addEventListener('mousedown', z => { if (widok === 'pisanie' && okno && z.target.closest('.lac-okno')) { if (z.target.id !== 'lac-in') z.preventDefault(); } });
  document.addEventListener('keydown', z => {
    if (z.key === 'Escape' && ustawienia) { ustawienia = false; dok(); $('[data-lac=ustawienia]', panel).focus(); return; }
    if (z.key === 'Enter' && z.target.type === 'search' && (panel.contains(z.target) || widok === 'spis')) return z.target.blur();     // schowaj klawiaturę na tablecie
    if (!okno) return;
    if (z.key === 'Escape') { z.preventDefault(); return wyjdz(); }
    const naGuziku = z.target.closest('button');
    if (plansza) { if ((z.key === ' ' || z.key === 'Enter') && !naGuziku && widok !== 'pisanie') { z.preventDefault(); zdejmijPlansze(); } return; }
    if (widok === 'karta') {
      if (!odp && (z.key === ' ' || z.key === 'Enter') && !naGuziku) { z.preventDefault(); odwroc(); }
      else if (odp && (z.key === 'ArrowRight' || z.key === '1')) { z.preventDefault(); ocen(true); }
      else if (odp && (z.key === 'ArrowLeft' || z.key === '2')) { z.preventDefault(); ocen(false); }
    } else if (widok === 'abcd' && !odp) {
      let n = '1234'.indexOf(z.key); if (n < 0) n = 'abcd'.indexOf(z.key.toLowerCase());
      if (n >= 0 && n < T.q[0].mc.o.length) { z.preventDefault(); abcd(n); }
    }
  });
  if (window.visualViewport) { visualViewport.addEventListener('resize', miara); visualViewport.addEventListener('scroll', miara); }
  addEventListener('resize', miara);

  szkielet(); dom();
})();
