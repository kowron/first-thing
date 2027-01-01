/* Dział „Układ nerwowy”: zakładki i Baza (lista pytań, szukanie, otwarte pytanie, „umiem” i „do powtórki”).
   Dane: dane.js (window.NERWOWY), odpowiedzi: odpowiedzi.js (window.NERWOWY_ODPOWIEDZI), znaki tematów: znaki.js (window.NERWOWY_ZNAKI). */
(function () {
  'use strict';
  const CZESCI = window.NERWOWY, ODPOWIEDZI = window.NERWOWY_ODPOWIEDZI || {}, ZNAKI = window.NERWOWY_ZNAKI;
  const NAJWIECEJ = Math.max(...CZESCI.flatMap(c => c.pytania.map(p => p.ile)));
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)];
  const spokojnie = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const baza = $('#p-baza'), wLista = $('#w-lista'), wPytanie = $('#w-pytanie');
  const czesci = $('.czesci'), suwak = $('.suwak'), pole = $('.szukaj input'), nadLista = $('.nad-lista'), lista = $('.lista');
  const karta = $('.karta'), spis = $('.spis > div');

  /* ---- zapis w przeglądarce ----
     nerwowy-umiem    lista numerów pytań, np. ["08-1"]
     nerwowy-powtorz  tak samo, pytania „do powtórki”
     nerwowy-baza     { czesc: 0, ostatnie: { 0: "08-1" } } – gdzie student skończył */
  const czytaj = (klucz, domyslnie) => { try { return JSON.parse(localStorage.getItem(klucz)) || domyslnie; } catch (e) { return domyslnie; } };
  const zapisz = (klucz, co) => { try { localStorage.setItem(klucz, JSON.stringify(co)); } catch (e) { /* prywatne okno */ } };
  const umiem = new Set(czytaj('nerwowy-umiem', [])), powtorka = new Set(czytaj('nerwowy-powtorz', []));
  const miejsce = Object.assign({ czesc: 0, ostatnie: {} }, czytaj('nerwowy-baza', {}));
  const zapiszMiejsce = () => zapisz('nerwowy-baza', miejsce);

  const stan = id => umiem.has(id) ? 'umiem' : powtorka.has(id) ? 'powtorka' : 'nowe';
  function ustawStan(id, nowy) {
    umiem.delete(id); powtorka.delete(id);
    if (nowy === 'umiem') umiem.add(id); else if (nowy === 'powtorka') powtorka.add(id);
    zapisz('nerwowy-umiem', [...umiem]); zapisz('nerwowy-powtorz', [...powtorka]);
  }

  /* ---- tekst ---- */
  // Bez polskich znaków i wielkich liter; długość się nie zmienia, więc miejsca trafień pasują do oryginału.
  const uprosc = t => [...t].map(z => z === '\u00a0' ? ' ' : z === 'ł' || z === 'Ł' ? 'l' : z.normalize('NFD')[0].toLowerCase()).join('');
  const bezpieczny = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Spójniki nie zostają same na końcu wiersza, myślnik trzyma się słowa przed nim.
  const spojniki = t => t.replace(/(^|[\s(>])([aiouwz]) /gi, '$1$2\u00a0');
  const sklej = t => spojniki(spojniki(t.replace(/ – /g, '\u00a0– ')));       // dwa razy, bo bywa „i z”
  const sklejHtml = h => h.replace(/>[^<]+/g, sklej);
  const razy = n => n === 1 ? 'raz' : 'razy';

  // Temat pytania (do myślnika albo średnika poza nawiasem) jest grubszy – listę da się przelecieć wzrokiem.
  function koniecTematu(t) {
    let nawias = 0, koniec = t.length;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === '(') nawias++; else if (t[i] === ')') nawias--;
      else if (!nawias && (t[i] === ';' || (t[i] === '–' && i))) { koniec = t[i] === ';' ? i : i - 1; break; }
    }
    const otwarcie = t.indexOf(' (');
    return otwarcie > 0 && (koniec > 60 || koniec === t.length) ? otwarcie : koniec;
  }

  const PYTANIA = {};       // numer → pytanie
  CZESCI.forEach((c, i) => c.pytania.forEach(p => {
    p.czesc = i; p.tekst = sklej(p.tresc); p.prosty = uprosc(p.tekst); p.koniec = koniecTematu(p.tekst);
    p.temat = p.tekst.slice(0, p.koniec); p.reszta = p.tekst.slice(p.koniec).replace(/^[\s;–]+/, '');
    p.sila = ((p.ile - 1) / (NAJWIECEJ - 1)).toFixed(2); PYTANIA[p.id] = p;
  }));

  // Treść z pogrubionym tematem i zaznaczonymi trafieniami szukania.
  function tresc(p, slowa) {
    const traf = new Uint8Array(p.tekst.length);
    for (const s of slowa) for (let i = p.prosty.indexOf(s); i >= 0; i = p.prosty.indexOf(s, i + 1)) traf.fill(1, i, i + s.length);
    const kawalek = (od, d) => {
      let html = '';
      for (let i = od, j; i < d; i = j) {
        for (j = i + 1; j < d && traf[j] === traf[i];) j++;
        const t = bezpieczny(p.tekst.slice(i, j)); html += traf[i] ? `<mark>${t}</mark>` : t;
      }
      return html;
    };
    return `<b>${kawalek(0, p.koniec)}</b>${kawalek(p.koniec, p.tekst.length)}`;
  }

  /* ---- wspólne kawałki ---- */
  const PTASZEK = '<svg viewBox="0 0 22 22"><path d="M6.4 11.5l3.2 3.2 6-6.9"/></svg>', STRZALKA = '<svg class="dalej" viewBox="0 0 9 15" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const koralik = s => `<i class="koralik" data-stan="${s}" aria-hidden="true">${PTASZEK}</i>`;
  /* Plaster miodu: tyle komórek, ile razy pytanie padło. Kiść (tablet) i rządek (telefon) to te same komórki, inaczej ułożone; wybiera CSS. */
  const RZEDY = { 1: [1], 2: [2], 3: [1, 2], 4: [1, 2, 1], 5: [2, 3], 6: [1, 2, 3], 7: [2, 3, 2], 8: [3, 2, 3], 9: [2, 3, 4], 10: [3, 4, 3] };
  function plaster(n) {
    const rzedy = RZEDY[n] || Array.from({ length: Math.ceil(n / 4) }, (_, i) => Math.min(4, n - 4 * i)), szer = Math.max(...rzedy);
    const komorka = (x, y) => `<path d="M${x} ${y - 6.6}l5.7 3.3v6.6l-5.7 3.3-5.7-3.3v-6.6z"/><path d="M${x} ${y - 4.3}l3.5 2v2.2c-2 1.2-5 1.2-7 0v-2.2z"/>`;
    const rysunek = (klasa, rz, sz) => `<svg class="plaster ${klasa}" width="${sz * 12 + 2}" height="${rz.length * 10.3 + 5}" viewBox="0 0 ${sz * 12 + 2} ${rz.length * 10.3 + 5}">${rz.map((ile, r) => Array.from({ length: ile }, (_, i) => komorka(+((sz - ile) * 6 + i * 12 + 7).toFixed(1), +(r * 10.3 + 7.6).toFixed(1))).join('')).join('')}</svg>`;
    return rysunek('kisc', rzedy, szer) + rysunek('rzadek', [n], n);
  }
  const miodek = p => `<div class="miodek" style="--sila:${p.sila}"><p role="img" aria-label="Padło ${p.ile} ${razy(p.ile)}"><b>${p.ile}×</b><span>w bazie</span>${plaster(p.ile)}</p></div>`;
  const kropla = p => `<span class="kropla" style="--sila:${p.sila}">${p.ile}×</span>`;
  const opisStanu = { nowe: 'Zaznacz, że umiesz', powtorka: 'Do powtórki. Zaznacz, że umiesz', umiem: 'Umiesz. Cofnij' };
  const grupuj = pytania => { const g = new Map(); for (const p of pytania) g.set(p.ile, [...(g.get(p.ile) || []), p]); return [...g.values()]; };

  /* ---- lista ---- */
  let wybrana = CZESCI[miejsce.czesc] ? miejsce.czesc : 0, slowa = [], widoczne = [], swiezo = true;
  const pasuje = p => slowa.every(s => p.prosty.includes(s));
  const zapamietane = i => PYTANIA[miejsce.ostatnie[i]];

  czesci.insertAdjacentHTML('beforeend', CZESCI.map((c, i) =>
    `<button type="button" data-czesc="${i}">${ZNAKI.maly(ZNAKI.czesc(i))}${c.nazwa} <span></span></button>`).join(''));
  const guziki = $$('button', czesci);

  const wiersz = p => `<li class="pytanie" data-stan="${stan(p.id)}">
      <button type="button" class="umiem" data-umiem="${p.id}" aria-label="${opisStanu[stan(p.id)]}: ${bezpieczny(p.temat)}">${koralik(stan(p.id))}</button>
      <button type="button" class="otworz" data-pytanie="${p.id}"><span>${tresc(p, slowa)}</span>${ZNAKI.maly(ZNAKI.pytanie(p.id))}${STRZALKA}</button>
    </li>`;

  function pokazListe() {
    const trafienia = CZESCI.map(c => c.pytania.filter(pasuje));
    guziki.forEach((g, i) => {
      g.setAttribute('aria-pressed', i === wybrana);
      g.lastElementChild.textContent = trafienia[i].length;
      g.classList.toggle('puste', !trafienia[i].length);
    });
    widoczne = trafienia[wybrana];
    if (widoczne.length) {
      // jedna tafla szkła na każdą częstość; miód z liczbą jest wspólny dla całej tafli
      lista.innerHTML = grupuj(widoczne).map(g => `<section class="tafla szklo grupa">${miodek(g[0])}<ul>${g.map(wiersz).join('')}</ul></section>`).join('');
    } else {
      const inne = trafienia.map((t, i) => t.length ? `<button type="button" class="przejdz" data-czesc="${i}">${CZESCI[i].nazwa}: ${t.length}</button>` : '').join('');
      lista.innerHTML = `<div class="tafla szklo brak"><i class="szczelina" aria-hidden="true"></i><p>${inne ? 'W tej części nie ma takiego pytania. Jest w innej:' : 'Nie ma takiego pytania. Spróbuj krótszego słowa.'}</p>${inne}<button type="button" class="przejdz cichy" data-wyczysc>Wyczyść szukanie</button></div>`;
    }
    pokazPostep(); przesunSuwak();
  }

  function pokazPostep() {
    const p = CZESCI[wybrana].pytania, ile = p.filter(x => umiem.has(x.id)).length, pow = p.filter(x => powtorka.has(x.id)).length;
    $('.postep-umiem').innerHTML = `umiem <b>${ile}</b> z <b>${p.length}</b>`;
    $('.postep-powtorka').innerHTML = pow ? `do powtórki <b>${pow}</b>` : '';
    $('.rurka .umiane').style.transform = `scaleX(${ile / p.length})`;
    $('.rurka .powtorka').style.transform = `scaleX(${(ile + pow) / p.length})`;
    pokazNadLista(ile === p.length);
  }

  // Nad listą: „wszystko umiesz” albo – zaraz po wejściu na stronę – pytanie otwarte ostatnio.
  function pokazNadLista(wszystko) {
    const ost = zapamietane(wybrana);
    if (slowa.length) nadLista.innerHTML = '';
    else if (wszystko) {
      const inne = CZESCI.map((c, i) => [c.nazwa, i, c.pytania.filter(p => !umiem.has(p.id)).length]).filter(x => x[2]);
      const n = CZESCI[wybrana].pytania.length, razem = Object.keys(PYTANIA).length;
      nadLista.innerHTML = `<div class="komplet"><i class="polysk" aria-hidden="true"></i><i class="druza" aria-hidden="true"></i><p><b>${CZESCI[wybrana].nazwa}: umiesz wszystko</b><span>${inne.length ? `${n} z ${n} pytań w tej części` : `Cała baza opanowana: ${razem} z ${razem} pytań`}</span></p>
        ${inne.map(([nazwa, i, z]) => `<button type="button" class="przejdz jasny" data-czesc="${i}">${nazwa}: zostało ${z}</button>`).join('')}</div>`;
    } else if (swiezo && ost) nadLista.innerHTML = `<button type="button" class="ostatnie szklo mleko" data-pytanie="${ost.id}">${ZNAKI.maly(ZNAKI.pytanie(ost.id))}<span>Ostatnio otwarte: <b>${bezpieczny(ost.temat)}</b></span>${STRZALKA}</button>`;
    else nadLista.innerHTML = '';
  }

  function przesunSuwak() {
    const g = guziki[wybrana];
    suwak.style.width = g.offsetWidth + 'px'; suwak.style.transform = `translateX(${g.offsetLeft}px)`;
  }

  // Miejsce, w którym zaczyna się Baza: tu ustawia się strona po zmianie części i po otwarciu pytania.
  const poczatek = () => baza.getBoundingClientRect().top + scrollY + 2;
  function wybierzCzesc(i) {
    wybrana = miejsce.czesc = i; zapiszMiejsce(); pokazListe();
    if (scrollY > poczatek()) scrollTo(0, poczatek());
  }

  // Zmiana znaku na liście: sam wiersz, bez przerysowania całości.
  function odswiezWiersz(id) {
    const w = $(`[data-umiem="${id}"]`, lista); if (!w) return;
    const s = stan(id); w.closest('.pytanie').dataset.stan = s; $('.koralik', w).dataset.stan = s;
    w.setAttribute('aria-label', `${opisStanu[s]}: ${PYTANIA[id].temat}`);
  }

  /* ---- otwarte pytanie ---- */
  let otwarte = null, przewiniecie = 0;

  function pokazPytanie(id, skad) {
    const p = PYTANIA[id]; if (!p) return;
    if (p.czesc !== wybrana || !widoczne.includes(p)) { slowa = []; pole.value = ''; wybrana = p.czesc; pokazListe(); }
    otwarte = p; swiezo = false; miejsce.czesc = p.czesc; miejsce.ostatnie[p.czesc] = id; zapiszMiejsce();
    const odp = ODPOWIEDZI[id], nr = widoczne.indexOf(p);
    karta.innerHTML = `<header class="tytul">${miodek(p)}<div>${ZNAKI.duzy(ZNAKI.pytanie(id))}<h2>${bezpieczny(p.temat)}</h2>${p.reszta ? `<p>${bezpieczny(p.reszta)}</p>` : ''}</div></header>` +
      (odp ? `<div class="odpowiedz">${sklejHtml(odp)}</div>` : '<div class="bez-odpowiedzi"><i class="szczelina" aria-hidden="true"></i><p>Odpowiedź jeszcze nie jest napisana.</p></div>') + podobne(p);
    $('.ktore').innerHTML = `<b>${nr + 1}</b> z <b>${widoczne.length}</b>`;
    $$('[data-krok]').forEach(k => { k.disabled = !widoczne[nr + +k.dataset.krok]; });
    if (skad !== 'krok' || !spis.childElementCount) pokazSpis();
    wLista.hidden = true; wPytanie.hidden = false;
    zaznaczWSpisie(); pokazZnaki();
    scrollTo(0, poczatek());
  }

  // Najwyżej cztery pytania na ten sam temat, od najczęstszych; najpierw te, których jeszcze nie umiesz.
  function podobne(p) {
    const inne = ZNAKI.podobne(p.id).map(id => PYTANIA[id]).filter(Boolean).sort((a, b) => umiem.has(a.id) - umiem.has(b.id) || b.ile - a.ile).slice(0, 4);
    const dalej = widoczne.slice(widoczne.indexOf(p) + 1).filter(x => !inne.includes(x)).slice(0, 4);
    const blok = (klasa, tytul, lista) => lista.length ? `<nav class="podobne ${klasa}" aria-label="${tytul}"><h3>${tytul}</h3><ul>${lista.map(x =>
      `<li><button type="button" data-pytanie="${x.id}">${kropla(x)}<span>${tresc(x, [])}</span>${koralik(stan(x.id))}</button></li>`).join('')}</ul></nav>` : '';
    return blok('', 'Na ten sam temat', inne) + blok('nastepne', 'Następne w tej części', dalej);
  }

  function pokazSpis() {
    spis.innerHTML = grupuj(widoczne).map(g => `<h3>${kropla(g[0])}</h3><ul>${g.map(p =>
      `<li><button type="button" data-pytanie="${p.id}">${koralik(stan(p.id))}<span>${bezpieczny(p.temat)}</span></button></li>`).join('')}</ul>`).join('');
  }
  function zaznaczWSpisie() {
    $$('button', spis).forEach(b => b.toggleAttribute('aria-current', b.dataset.pytanie === otwarte.id));
    const b = $('[aria-current]', spis); if (b && spis.offsetHeight) spis.scrollTop = b.offsetTop - spis.clientHeight * .35;
  }
  function pokazZnaki() {
    $$('[data-znak]').forEach(z => z.setAttribute('aria-pressed', z.dataset.znak === stan(otwarte.id)));
    const k = $(`[data-pytanie="${otwarte.id}"] .koralik`, spis); if (k) k.dataset.stan = stan(otwarte.id);
  }

  // Pytanie rozwija się z wiersza, w który się stuknęło.
  function rozwin(skad) {
    if (spokojnie() || !karta.animate) return;
    const k = karta.getBoundingClientRect(), gora = Math.max(0, Math.min(skad.top - k.top, innerHeight * .8 - k.top)), dol = Math.max(0, k.height - gora - skad.height);
    karta.animate([{ clipPath: `inset(${gora}px 0 ${dol}px 0 round 24px)` }, { clipPath: 'inset(-30px -30px -70px -30px round 24px)' }], { duration: 340, easing: 'cubic-bezier(.25,.8,.25,1)' });
    karta.firstElementChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
  }

  /* Otwarte pytanie ma własny adres (#pytanie-08-1), więc systemowe „wstecz” na tablecie wraca do listy. */
  const historia = (jak, stanStrony, adres) => { try { history[jak](stanStrony, '', adres); } catch (e) { /* podgląd bez historii */ } };
  function otworz(id, wierszListy) {
    const zListy = !wLista.hidden, skad = wierszListy && wierszListy.getBoundingClientRect();
    if (zListy) przewiniecie = scrollY;
    historia(zListy ? 'pushState' : 'replaceState', { pytanie: id, zListy: zListy || !!(history.state && history.state.zListy) }, '#pytanie-' + id);
    pokazPytanie(id, zListy ? 'lista' : 'krok');
    if (skad) rozwin(skad);
    if (zListy) karta.focus({ preventScroll: true });
  }
  function zamknij() {
    if (history.state && history.state.zListy) history.back();
    else { historia('replaceState', null, location.pathname + location.search); wrocDoListy(); }
  }
  function wrocDoListy() {
    if (!otwarte) return;
    const id = otwarte.id; otwarte = null; wPytanie.hidden = true; wLista.hidden = false; pokazListe();
    const w = $(`[data-pytanie="${id}"]`, lista), r = w && w.closest('.pytanie');
    scrollTo(0, przewiniecie);
    if (!r) return;
    // jeśli po drodze przeszło się dalej, lista pokazuje to pytanie, z którego się wraca
    const m = r.getBoundingClientRect(); if (m.top < 150 || m.bottom > innerHeight - 20) scrollTo(0, scrollY + m.top - innerHeight * .4);
    r.classList.add('stad'); setTimeout(() => r.classList.remove('stad'), 1300); w.focus({ preventScroll: true });
  }
  const zAdresu = () => (location.hash.match(/^#pytanie-(.+)$/) || [])[1];
  addEventListener('popstate', () => { const id = zAdresu(); if (id && PYTANIA[id]) { wybierzZakladke($('#z-baza')); pokazPytanie(id, 'adres'); } else wrocDoListy(); });

  // „Umiem”: przez włókna w mózgu przebiega błysk (tylko gdy mózg widać).
  function impuls() {
    const i = $('.mozg-impuls'); if (spokojnie() || !i.animate || scrollY > 220) return;
    i.animate([{ opacity: 0, clipPath: 'circle(4% at 57% 62%)' }, { opacity: .8, clipPath: 'circle(34% at 55% 40%)', offset: .45 }, { opacity: 0, clipPath: 'circle(64% at 52% 32%)' }], { duration: 760, easing: 'ease-out' });
  }

  /* ---- stuknięcia ---- */
  document.addEventListener('click', z => {
    const cel = s => z.target.closest(s); let e;
    if (e = cel('[data-umiem]')) {
      const id = e.dataset.umiem; ustawStan(id, stan(id) === 'umiem' ? 'nowe' : 'umiem'); odswiezWiersz(id); pokazPostep();
      if (stan(id) === 'umiem') { const w = e.closest('.pytanie'); w.classList.add('zrasta'); setTimeout(() => w.classList.remove('zrasta'), 700); impuls(); }
    } else if (e = cel('[data-pytanie]')) otworz(e.dataset.pytanie, e.closest('.pytanie, .ostatnie'));
    else if (e = cel('[data-krok]')) { const p = widoczne[widoczne.indexOf(otwarte) + +e.dataset.krok]; if (p) otworz(p.id); }
    else if (e = cel('[data-znak]')) { ustawStan(otwarte.id, stan(otwarte.id) === e.dataset.znak ? 'nowe' : e.dataset.znak); pokazZnaki(); }
    else if (cel('.wroc')) zamknij();
    else if (e = cel('[data-czesc]')) wybierzCzesc(+e.dataset.czesc);
    else if (cel('[data-wyczysc]')) { pole.value = ''; slowa = []; pokazListe(); }
    else if (cel('.na-gore')) scrollTo({ top: 0, behavior: spokojnie() ? 'auto' : 'smooth' });
    else if (e = cel('[data-zakladka]')) { const c = $('#' + e.dataset.zakladka); wybierzZakladke(c); c.focus(); }
  });
  pole.addEventListener('input', () => { slowa = uprosc(pole.value).split(/\s+/).filter(Boolean); pokazListe(); });
  pole.addEventListener('keydown', z => { if (z.key === 'Enter') pole.blur(); });      // schowaj klawiaturę na tablecie
  addEventListener('resize', () => { przesunSuwak(); przesunKreske(); });
  if (document.fonts) document.fonts.ready.then(() => { przesunSuwak(); przesunKreske(); });

  // Gdy pasek przyklei się do góry, włącza się zasłona, pod którą wiersze miękko znikają.
  new IntersectionObserver(([w]) => baza.classList.toggle('stoi', !w.isIntersecting && w.boundingClientRect.top < 0))
    .observe($('.znacznik'));

  /* ---- zakładki ---- */
  /* W mózgu świeci się okolica, której używasz: Baza – kora przedczołowa, Wymienianka (mówisz na głos) – ośrodek Broki, Atlas – kora wzrokowa,
     Łacina – ośrodek Wernickego, Notatki (czytasz) – zakręt kątowy. Miejsca są w styl.css (.mysl). */
  const zakladki = $$('[role=tab]'), kreska = $('.kreska'), mozg = $('.mozg');
  function przesunKreske() {
    const z = $('[role=tab][aria-selected=true]'), o = parseFloat(getComputedStyle(z).paddingLeft);
    kreska.style.width = z.offsetWidth - 2 * o + 'px'; kreska.style.transform = `translate(${z.offsetLeft + o}px, ${z.offsetTop + z.offsetHeight}px)`;
  }
  function wybierzZakladke(z) {
    zakladki.forEach(x => { x.setAttribute('aria-selected', x === z); x.tabIndex = x === z ? 0 : -1; });
    const pusto = z.dataset.pusto, panel = $('#p-pusto');
    const atlas = z.id === 'z-atlas'; $('.wzor-atlasu', panel).hidden = $('[data-atlas]', panel).hidden = !atlas; $('[data-zakladka]', panel).hidden = atlas; $('.atlas-uwaga', panel).hidden = true;      // sam atlas: atlas.js
    baza.hidden = !!pusto; panel.hidden = !pusto;
    $('#p-lacina').hidden = z.id !== 'z-lacina'; $('#p-notatki').hidden = z.id !== 'z-notatki'; if (z.id === 'z-lacina' || z.id === 'z-notatki') baza.hidden = true;      // notatki: notatki.js
    if (pusto) {
      $('p', panel).textContent = pusto; panel.setAttribute('aria-labelledby', z.id);
      $('.pusto-obraz', panel).innerHTML = ['przysrodkowa', 'rdzen', 'oko'].map(n => ZNAKI.duzy(n)).join('');
    } else przesunSuwak();
    mozg.dataset.swieci = z.id;
    przesunKreske();
  }
  zakladki.forEach((z, i) => {
    z.addEventListener('click', () => { if (z.id === 'z-baza' && otwarte && !baza.hidden) zamknij(); else wybierzZakladke(z); });     // Baza stuknięta drugi raz wraca do listy
    z.addEventListener('keydown', k => {
      const krok = { ArrowRight: 1, ArrowLeft: -1 }[k.key];
      if (krok) { const n = zakladki[(i + krok + zakladki.length) % zakladki.length]; n.focus(); wybierzZakladke(n); }
    });
  });

  // „Na górę” tylko wtedy, gdy jest skąd wracać
  const naGore = $('.na-gore');
  new ResizeObserver(() => { naGore.hidden = document.documentElement.scrollHeight < innerHeight * 1.7; }).observe($('main'));

  pokazListe(); przesunKreske(); mozg.dataset.swieci = 'z-baza';
  if (PYTANIA[zAdresu()]) pokazPytanie(zAdresu(), 'adres');
  if (location.hash === '#atlas') { historia('replaceState', null, location.pathname + location.search); wybierzZakladke($('#z-atlas')); }     // powrót ze wzorca atlasu
  requestAnimationFrame(() => document.body.classList.add('gotowe'));     // pierwsze ustawienie suwaka i kreski bez animacji
})();
