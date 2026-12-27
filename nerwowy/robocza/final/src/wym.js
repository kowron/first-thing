/* Wymienianka działu „Układ nerwowy”: talie, karta „wymień na głos” z samooceną, przegląd kart, postęp.
   Dane: wym_dane.js (window.NERWOWY_WYM, format wym.json). Zasady nauki jak w Serduszkarum:
   karta bez błędu = „umiem”; pierwsza pomyłka = wraca po 4 kartach; druga w tej samej sesji = „Nie umiem”.

   Spis: 1. dane  2. zapis  3. tekst i drobne kawałki  4. szkielet  5. widoki i „wstecz”  6. lista talii
         7. przegląd kart  8. sesja  9. wynik  10. zdarzenia  11. włączanie zakładki */
(function () {
  'use strict';
  const DANE = window.NERWOWY_WYM || { secs: [] };
  const PRZYKLAD = !!window.NERWOWY_WYM_PRZYKLAD, ZNAKI = window.NERWOWY_ZNAKI;      // znaki tematów: znaki.js
  const KLUCZ = 'nerwowy-wym';
  const zakladka = document.getElementById('z-wymienianka'), panel = document.getElementById('p-wymienianka');
  if (!zakladka || !panel) return;

  /* ==== 1. dane ==== */
  const CZESCI = DANE.secs, KARTY = {}, TALIE = {}, WSZYSTKIE = [];
  for (const c of CZESCI) for (const t of c.decks) {
    t.czesc = c; TALIE[t.id] = t;
    for (const k of t.cards) {
      k.talia = t;
      k.stale = k.items.filter(p => !p[3]);      // czwarte pole = 1: pozycja niestała / zmienna
      k.zmienne = k.items.filter(p => p[3]);
      KARTY[k.id] = k; WSZYSTKIE.push(k);
    }
  }
  const kartyCzesci = c => c.decks.flatMap(t => t.cards);
  const znakTalii = t => ZNAKI.talia(t, CZESCI.indexOf(t.czesc)), znakKarty = k => ZNAKI.karta(k, k.talia, CZESCI.indexOf(k.talia.czesc));
  // ile razy padło (pole „ile”, jeśli jest w danych) – gęstość miodu liczona tak samo jak w Bazie
  const NAJWIECEJ = Math.max(2, ...(window.NERWOWY || []).flatMap(c => c.pytania.map(p => p.ile)), ...WSZYSTKIE.map(k => k.ile || 0));

  /* ==== 2. zapis w przeglądarce ==== */
  // s: stan karty ('k' umiem, 'm' do powtórki, brak = nowa); z: szuflada „Nie umiem”; ses: przerwana sesja;
  // rand: losowa kolejność; bz: tylko karty z bazy; cz: wybrana część
  let W = { v: 1, s: {}, z: {}, ses: null, rand: 0, bz: 0, cz: 0 };
  const obiekt = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {};
  try {
    const w = obiekt(JSON.parse(localStorage.getItem(KLUCZ)));
    W = { v: 1, s: obiekt(w.s), z: obiekt(w.z), ses: w.ses && typeof w.ses === 'object' ? w.ses : null, rand: w.rand ? 1 : 0, bz: w.bz ? 1 : 0, cz: CZESCI[w.cz] ? w.cz : 0 };
  } catch (e) { /* brak zapisu */ }
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(W)); } catch (e) { /* prywatne okno */ } };
  // po podmianie danych: wyrzuć z zapisu karty, których już nie ma
  for (const o of [W.s, W.z]) for (const id in o) if (!KARTY[id]) delete o[id];
  function porzadnaSesja(X) {
    if (!X || typeof X !== 'object') return null;
    const ida = a => Array.isArray(a) ? a.filter(id => KARTY[id]) : [];
    X.q = ida(X.q); X.toZ = ida(X.toZ); X.outZ = ida(X.outZ); X.miss = ida(X.miss);
    X.fails = obiekt(X.fails); X.att = obiekt(X.att);
    X.total = Math.max(+X.total || 0, X.q.length); X.done = Math.min(+X.done || 0, X.total); X.first = +X.first || 0;
    X.przedtem = porzadnaSesja(X.przedtem);
    return X.q.length ? X : X.przedtem;
  }
  W.ses = porzadnaSesja(W.ses);
  const stan = id => W.s[id] || 'n';
  const widoczne = karty => W.bz ? karty.filter(k => k.bz) : karty;
  const szuflada = () => WSZYSTKIE.filter(k => W.z[k.id]);
  const umiane = karty => karty.filter(k => stan(k.id) === 'k').length;
  const doPowtorki = karty => karty.filter(k => stan(k.id) === 'm').length;
  const zostalo = karty => karty.length - umiane(karty);

  /* ==== 3. tekst i drobne kawałki ==== */
  const h = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const spojniki = t => t.replace(/(^|[\s(>])([aiouwz]) /gi, '$1$2\u00a0');
  const sklej = t => spojniki(spojniki(h(t).replace(/ – /g, '\u00a0– ').replace(/→ /g, '→\u00a0')));
  const odmien = (n, jeden, kilka, wiele) => n === 1 ? jeden : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? kilka : wiele;
  const kartOdm = n => odmien(n, 'karta', 'karty', 'kart');
  const pozOdm = n => odmien(n, 'pozycja', 'pozycje', 'pozycji');
  const zmOdm = n => odmien(n, 'zmienna', 'zmienne', 'zmiennych');
  const ileKart = n => `${odmien(n, 'została', 'zostały', 'zostało')} ${n}\u00a0${kartOdm(n)}`;
  const slownie = k => `${k.stale.length} ${pozOdm(k.stale.length)}${k.zmienne.length ? ` i ${k.zmienne.length} ${zmOdm(k.zmienne.length)}` : ''}`;
  const NAZWA = { n: 'nowa', m: 'do powtórki', k: 'umiem' }, KORALIK = { n: 'nowe', m: 'powtorka', k: 'umiem' };

  const WSTECZ = '<svg viewBox="0 0 9 15" aria-hidden="true"><path d="M7.5 1.5l-6 6 6 6"/></svg>';
  const DALEJ = '<svg class="dalej" viewBox="0 0 9 15" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const KRATKI = '<svg class="wym-kratki" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="2" width="6.4" height="6.4" rx="1.8"/><rect x="11.6" y="2" width="6.4" height="6.4" rx="1.8"/><rect x="2" y="11.6" width="6.4" height="6.4" rx="1.8"/><rect x="11.6" y="11.6" width="6.4" height="6.4" rx="1.8"/></svg>';
  const PTASZEK = '<svg viewBox="0 0 22 22"><path d="M6.4 11.5l3.2 3.2 6-6.9"/></svg>';
  const koralik = s => `<i class="koralik" data-stan="${KORALIK[s]}" aria-hidden="true">${PTASZEK}</i>`;
  // miód: karta jest pytaniem z bazy. Gdy dane mają pole „ile”, widać też, ile razy padło.
  const wBazie = k => k.bz ? `<span class="wym-baza" style="--sila:${(k.ile ? (k.ile - 1) / (NAJWIECEJ - 1) : .25).toFixed(2)}">${k.ile ? `<b>${k.ile}×</b> ` : ''}w\u00a0bazie</span>` : '';
  const fakt = k => k.fk ? '<span class="wym-fakt">fakt</span>' : '';
  const liczba = k => `<span class="wym-liczba" aria-hidden="true"><b>${k.stale.length}</b>${k.zmienne.length ? `<small>+${k.zmienne.length}</small>` : ''}</span>`;
  const rurka = (gotowe, wracaja, razem) => `<span class="rurka" aria-hidden="true"><i class="powtorka" style="transform:scaleX(${razem ? (gotowe + wracaja) / razem : 0})"></i><i class="umiane" style="transform:scaleX(${razem ? gotowe / razem : 0})"></i></span>`;
  function ustawRurke(r, gotowe, wracaja, razem) {
    r.querySelector('.umiane').style.transform = `scaleX(${razem ? gotowe / razem : 0})`;
    r.querySelector('.powtorka').style.transform = `scaleX(${razem ? (gotowe + wracaja) / razem : 0})`;
  }
  /* Komora: naczynie w szkle, które napełnia się ametystem (na telefonie zamiast niego jest rurka obok napisu).
     Ametyst sięga najwyżej pod napis; całą komorę wypełnia dopiero wtedy, gdy umie się wszystko. */
  function komora(karty, klasa = '') {
    const n = karty.length, u = umiane(karty), m = doPowtorki(karty);
    const napis = u === n ? `<b class="wym-komplet">${PTASZEK}</b><span>umiesz</span>` : `<b>${u}</b><span>z ${n} umiem</span>`;
    return `<div class="wym-komora${u === n ? ' wym-pelna' : ''} ${klasa}" style="--u:${n ? u / n : 0};--m:${n ? (u + m) / n : 0};--n:${n}" role="img" aria-label="Umiem ${u} z ${n}"><i class="wym-m"></i><i class="wym-u"></i><p>${napis}</p>${u === n ? '' : rurka(u, m, n)}</div>`;
  }

  /* ==== 4. szkielet panelu ==== */
  panel.innerHTML = `
    <div class="wym-lista">
      <i class="znacznik" aria-hidden="true"></i>
      <div class="gora">
        <div class="pasek szklo">
          <div class="czesci" role="group" aria-label="Część działu"><i class="suwak" aria-hidden="true"></i>${CZESCI.map((c, i) =>
            `<button type="button" data-wym="czesc" data-v="${i}">${ZNAKI.maly(ZNAKI.czesc(i))}${h(c.name)} <span></span></button>`).join('')}</div>
          <button type="button" class="wym-do-planu" data-wym="plan">${KRATKI}Przegląd kart</button>
          <div class="postep"><p aria-live="polite"><span class="wym-postep"></span><span class="postep-powtorka wym-powt"></span></p>${rurka(0, 0, 1)}</div>
        </div>
      </div>
      <div class="wym-tresc"></div>
    </div>
    <div class="wym-plan" hidden><i class="znacznik" aria-hidden="true"></i><div class="wym-tresc"></div></div>
    <div class="wym-ses" hidden><i class="znacznik" aria-hidden="true"></i><div class="wym-tresc"></div></div>
    <p class="wym-dymek" role="status" aria-live="polite"></p>`;

  const $ = (s, w = panel) => w.querySelector(s);
  const WIDOKI = { lista: $('.wym-lista'), plan: $('.wym-plan'), ses: $('.wym-ses') };
  const tresc = w => $('.wym-tresc', WIDOKI[w]);
  const suwak = $('.suwak'), dymek = $('.wym-dymek'), guziki = [...panel.querySelectorAll('.czesci button')];
  let wybrana = W.cz;

  /* ==== 5. widoki i systemowe „wstecz” ====
     Sesja i przegląd mają własny adres, więc „wstecz” na tablecie zamyka je, a nie całą stronę. */
  const ADRES = { ses: '#wymienianka-sesja', plan: '#wymienianka-przeglad' };
  const widokZAdresu = () => Object.keys(ADRES).find(w => ADRES[w] === location.hash);
  const historia = (jak, stanStrony, adres) => { try { history[jak](stanStrony, '', adres); } catch (e) { /* podgląd bez historii */ } };
  const poczatek = () => panel.getBoundingClientRect().top + scrollY + 2;
  let widok = 'lista', przewiniecie = 0, wskazana = null;

  function pokazWidok(w) {
    const stary = widok; widok = w;
    for (const n in WIDOKI) WIDOKI[n].hidden = n !== w;
    document.body.classList.toggle('wym-sesja', w === 'ses');      // chowa nagłówek i mózg (wym.css)
    if (stary === 'ses' && w !== 'ses') {
      const X = W.ses;
      tresc('ses').innerHTML = ''; wynik = null;
      if (X && X.jedna) { W.ses = X.przedtem; zapisz(); }
      else if (X && (X.done || Object.keys(X.att).length)) powiedz('Sesja zapisana. Możesz do niej wrócić.');
      dispatchEvent(new Event('resize'));      // nagłówek był schowany; rama musi od nowa zmierzyć zakładki
    }
    if (w === 'lista') { pokazListe(); if (!panel.hidden) { scrollTo(0, przewiniecie); if (stary !== 'lista') zaznaczWiersz(); } }
    if (w === 'plan') { pokazPlan(); scrollTo(0, poczatek()); }
  }
  function wejdz(w) {
    if (widok === w) return;
    if (widok === 'lista') przewiniecie = scrollY;
    historia('pushState', { wym: 1 }, ADRES[w]);
    pokazWidok(w);
  }
  function wyjdz() {
    if (history.state && history.state.wym && widokZAdresu() === widok) history.back();
    else { historia('replaceState', null, location.pathname + location.search); pokazWidok('lista'); }
  }
  function wgAdresu() {
    const w = widokZAdresu();
    if (panel.hidden) { zakladka.click(); przelaczono(); }
    if (w === 'ses') { if (W.ses) { pokazWidok('ses'); nowaKarta(); } else { historia('replaceState', null, location.pathname + location.search); pokazWidok('lista'); } }
    else pokazWidok(w || 'lista');
  }
  // Baza (skrypt.js) też słucha „wstecz”, i to wcześniej. Jeśli pod sesją było otwarte pytanie, zdąży przełączyć zakładkę – wtedy ją przywracamy.
  let wlasnieSchowany = null;      // widok otwarty w chwili, gdy zakładkę przełączono; znika zaraz potem
  addEventListener('popstate', () => {
    const byl = panel.hidden ? wlasnieSchowany : widok;
    if (widokZAdresu() || (byl && byl !== 'lista')) wgAdresu();
  });

  /* ==== 6. lista talii ==== */
  const wiersz = k => {
    const s = stan(k.id);
    return `<li class="wym-wiersz" data-stan="${KORALIK[s]}"><button type="button" data-wym="start" data-v="card:${h(k.id)}" aria-label="${h(`${k.t}: ${k.w}. ${slownie(k)}. ${NAZWA[s]}${k.bz ? ', w bazie' : ''}`)}">
      ${koralik(s)}<span class="wym-opis"><b>${sklej(k.t)}</b>\u00a0– ${sklej(k.w)} ${wBazie(k)}${fakt(k)}</span>${liczba(k)}${DALEJ}</button></li>`;
  };

  const talia = t => {
    const karty = widoczne(t.cards);
    if (!karty.length) return '';
    const gotowa = !zostalo(karty);
    return `<section class="wym-talia tafla szklo">${komora(karty)}
      <div>
        <header>${ZNAKI.maly(znakTalii(t))}<h2>${sklej(t.name)}</h2>${t.la ? `<i lang="la">${h(t.la.replace(/^~/, ''))}</i>` : ''}
          <button type="button" class="przejdz jasny" data-wym="start" data-v="deck:${h(t.id)}">${gotowa ? 'Powtórz talię' : 'Ćwicz talię'}</button></header>
        <ul>${karty.map(wiersz).join('')}</ul>
      </div></section>`;
  };

  const start_ = (v, napis, karty, klasa, znak) => `<button type="button" class="wym-start ${klasa}" data-wym="start" data-v="${h(v)}"${karty.length ? '' : ' disabled'}>
      ${ZNAKI.maly(znak)}<span><b>${napis}</b><small>${!karty.length ? 'brak kart' : zostalo(karty) ? ileKart(zostalo(karty)) : 'umiesz wszystko, powtórka całości'}</small></span>${DALEJ}</button>`;

  const przelaczniki = () => `
      <button type="button" class="wym-przelacznik" data-wym="bz" aria-pressed="${!!W.bz}">Tylko karty z bazy<i aria-hidden="true"></i></button>
      <button type="button" class="wym-przelacznik" data-wym="rand" aria-pressed="${!!W.rand}">Losowa kolejność<i aria-hidden="true"></i></button>`;

  const krotkaLista = (karty, ile = 6) => `<ul class="wym-krotka">${karty.slice(0, ile).map(k => `<li><b>${sklej(k.t)}</b>\u00a0– ${sklej(k.w)}</li>`).join('')}${karty.length > ile ? `<li>i jeszcze ${karty.length - ile}</li>` : ''}</ul>`;

  function pokazListe() {
    const czesc = CZESCI[wybrana], miejsce = tresc('lista');
    if (!czesc) { miejsce.innerHTML = '<div class="tafla szklo brak"><p>W Wymieniance nie ma jeszcze kart.</p></div>'; return; }
    guziki.forEach((g, i) => { g.setAttribute('aria-pressed', i === wybrana); g.lastElementChild.textContent = widoczne(kartyCzesci(CZESCI[i])).length; });
    const tu = widoczne(kartyCzesci(czesc)), ile = umiane(tu), pow = doPowtorki(tu), X = W.ses, z = szuflada();
    $('.wym-postep').innerHTML = `umiem <b>${ile}</b> z <b>${tu.length}</b>`;
    $('.wym-powt').innerHTML = pow ? `do powtórki <b>${pow}</b>` : '';
    ustawRurke($('.rurka'), ile, pow, tu.length);

    miejsce.innerHTML = `
      ${X ? `<button type="button" class="ostatnie szklo mleko wym-przerwana" data-wym="wroc">${ZNAKI.maly(X.drawer ? 'szuflada' : znakKarty(KARTY[X.q[0]]))}<span>Przerwana sesja: <b>${h(X.label)}</b>, ${ileKart(X.q.length)}</span>${DALEJ}</button>` : ''}
      ${PRZYKLAD ? '<p class="wym-przyklad"><b>Karty przykładowe.</b> Pochodzą z Serduszkarum i pokazują tylko, jak działa Wymienianka. Kart z układu nerwowego jeszcze nie ma.</p>' : ''}
      <div class="wym-uklad">
        <div class="wym-akcje">
          ${start_('sec:' + czesc.id, 'Ćwicz tę część', tu, 'wym-glowny', ZNAKI.czesc(wybrana))}
          ${start_('all', 'Ćwicz cały dział', widoczne(WSZYSTKIE), 'tafla szklo', 'polkula')}
        </div>
        <div class="wym-talie">${czesc.decks.map(talia).join('') || `<div class="tafla szklo brak"><i class="szczelina" aria-hidden="true"></i><p>${W.bz ? 'W tej części nie ma kart z bazy.' : 'W tej części nie ma jeszcze kart.'}</p></div>`}</div>
        <div class="wym-reszta">
          <section class="wym-ramka tafla szklo"><h2>${ZNAKI.maly('szuflada')}Nie umiem <span>${z.length}</span></h2>
            ${z.length ? `${krotkaLista(z)}<button type="button" class="przejdz jasny" data-wym="start" data-v="Z">Ćwicz „Nie umiem”</button>` : '<p>Pusto. Trafiają tu karty, na których pomylisz się dwa razy w jednej sesji.</p>'}</section>
          <section class="wym-ramka tafla szklo" aria-label="Ustawienia">${przelaczniki()}</section>
        </div>
      </div>
      <section class="wym-zasady tafla szklo"><h2>Zasady</h2>
        <ul>
          <li>${koralik('k')}<p>Wymień wszystko na głos, pokaż listę i oceń się. Było wszystko: karta dostaje <b>umiem</b>.</p></li>
          <li>${koralik('m')}<p>Czegoś zabrakło: karta jest <b>do powtórki</b> i wraca po czterech następnych.</p></li>
          <li><i class="wym-obwodka" aria-hidden="true"></i><p>Druga pomyłka w tej samej sesji: karta trafia do <b>Nie umiem</b>. Wychodzi stamtąd, gdy w tym zestawie wymienisz ją od razu w całości.</p></li>
          <li><span class="wym-liczba"><b>5</b><small>+1</small></span><p>Tyle jest do wymienienia. Po plusie są <b>pozycje niestałe</b>: stoją na końcu listy i liczą się osobno.</p></li>
          <li class="wym-sam"><p><span class="wym-baza" style="--sila:.25">w\u00a0bazie</span> To pytanie jest w bazie.</p></li>
        </ul>
        <p class="wym-stopka">Postęp zapisuje się w tej przeglądarce. <button type="button" class="wym-zeruj" data-wym="zeruj">Wyzeruj postęp wymienianki</button></p>
      </section>`;
    przesunSuwak();
  }

  function przesunSuwak() {
    const g = guziki[wybrana];
    if (g && g.offsetWidth) { suwak.style.width = g.offsetWidth + 'px'; suwak.style.transform = `translateX(${g.offsetLeft}px)`; }
  }
  // Po ćwiczeniu pojedynczej karty jej wiersz na chwilę się rozświetla, jak w Bazie.
  let ostatniaKarta = null;
  function zaznaczWiersz() {
    const g = ostatniaKarta && $(`.wym-wiersz [data-v="card:${ostatniaKarta}"]`); ostatniaKarta = null;
    if (!g) return;
    g.parentNode.classList.add('stad'); setTimeout(() => g.parentNode.classList.remove('stad'), 1300); g.focus({ preventScroll: true });
  }

  /* ==== 7. przegląd kart: każda kratka to jedna karta ==== */
  const kratka = k => `<button type="button" class="wym-kratka" data-stan="${KORALIK[stan(k.id)]}"${W.z[k.id] ? ' data-nieumiem' : ''} data-wym="kratka" data-v="${h(k.id)}" aria-pressed="${wskazana === k.id}"
      aria-label="${h(`${k.t}: ${k.w}, ${W.z[k.id] ? 'nie umiem' : NAZWA[stan(k.id)]}`)}"><span>${k.stale.length}</span></button>`;

  function pokazPlan() {
    const w = widoczne(WSZYSTKIE), u = umiane(w), m = doPowtorki(w), z = szuflada().length;
    if (wskazana && !w.some(k => k.id === wskazana)) wskazana = null;
    const bilans = (znak, n, nazwa) => `<li>${znak}<b>${n}</b> ${nazwa}</li>`;
    tresc('plan').innerHTML = `
      <div class="gora"><div class="pasek szklo wym-belka">
        <button type="button" class="wym-powrot" data-wym="wyjdz">${WSTECZ}Talie</button>
        <h2 class="wym-belka-nazwa">Przegląd kart</h2>
        <div class="postep"><p><span>umiem <b>${u}</b> z <b>${w.length}</b></span></p>${rurka(u, m, w.length)}</div>
      </div></div>
      <div class="wym-plan-uklad">
        <div class="wym-plansze">${CZESCI.map(c => {
          const karty = widoczne(kartyCzesci(c)); if (!karty.length) return '';
          return `<section class="wym-plansza tafla szklo"><header><h2>${h(c.name)}</h2><p>umiem <b>${umiane(karty)}</b> z <b>${karty.length}</b></p>${rurka(umiane(karty), doPowtorki(karty), karty.length)}</header>
            ${c.decks.map(t => { const kt = widoczne(t.cards); return kt.length ? `<div class="wym-rzad"><h3>${ZNAKI.maly(znakTalii(t))}<span>${sklej(t.name)}</span></h3><div>${kt.map(kratka).join('')}</div></div>` : ''; }).join('')}</section>`;
        }).join('') || '<div class="tafla szklo brak"><i class="szczelina" aria-hidden="true"></i><p>Nie ma kart z bazy.</p></div>'}</div>
        <aside class="wym-bok">
          <section class="wym-ramka tafla szklo"><h2>Kratka to jedna karta</h2>
            <ul class="wym-bilans">${bilans(koralik('k'), u, 'umiem')}${bilans(koralik('m'), m, 'do powtórki')}${bilans(koralik('n'), w.length - u - m, odmien(w.length - u - m, 'nowa', 'nowe', 'nowych'))}${bilans('<i class="wym-obwodka" aria-hidden="true"></i>', z, 'w „Nie umiem”')}</ul>
            <button type="button" class="wym-przelacznik" data-wym="bz" aria-pressed="${!!W.bz}">Tylko karty z bazy<i aria-hidden="true"></i></button></section>
          <section class="wym-wskazana tafla szklo" aria-live="polite"></section>
        </aside>
      </div>`;
    pokazWskazana();
  }

  function pokazWskazana() {
    const k = KARTY[wskazana], m = $('.wym-wskazana');
    panel.querySelectorAll('.wym-kratka').forEach(g => g.setAttribute('aria-pressed', g.dataset.v === wskazana));
    m.classList.toggle('wym-pusta', !k);
    m.innerHTML = k ? `<div>${ZNAKI.duzy(znakKarty(k))}<h2>${sklej(k.t)}</h2><p>${sklej(k.w)} ${wBazie(k)}${fakt(k)}</p><p>${slownie(k)}</p><p class="wym-stan">${koralik(stan(k.id))}${W.z[k.id] ? 'w „Nie umiem”' : NAZWA[stan(k.id)]}</p></div>
        <button type="button" class="przejdz" data-wym="start" data-v="card:${h(k.id)}">Otwórz kartę</button>`
      : '<p>Stuknij w kratkę, żeby zobaczyć, co to za karta. Liczba w kratce mówi, ile jest do wymienienia.</p>';
  }

  /* ==== 8. sesja ==== */
  let odkryte = new Set();     // pozycje odsłonięte pojedynczo na bieżącej karcie
  let otwarta = false;         // cała lista odsłonięta (ocena możliwa)
  let wynik = null, ostatnie = 0, ostatniZnak = null;      // ostatniZnak: znak ostatnio ocenionej karty, do podsumowania
  const zaSzybko = () => performance.now() - ostatnie < 350;   // podwójne stuknięcie nie przeskakuje karty

  function start(zakres) {
    const [rodzaj, id] = zakres.split(/:(.*)/);
    let karty, nazwa;
    if (rodzaj === 'Z') { karty = szuflada(); nazwa = 'Nie umiem'; }
    else if (rodzaj === 'all') { karty = WSZYSTKIE; nazwa = 'Cały dział'; }
    else if (rodzaj === 'sec') { const c = CZESCI.find(x => x.id === id); if (!c) return; karty = kartyCzesci(c); nazwa = c.name; }
    else if (rodzaj === 'deck') { const t = TALIE[id]; if (!t) return; karty = t.cards; nazwa = t.name; }
    else { const k = KARTY[id]; if (!k) return; karty = [k]; nazwa = k.t; }
    const jedna = rodzaj === 'card', zSzuflady = rodzaj === 'Z';
    if (!zSzuflady && !jedna && W.bz) { karty = widoczne(karty); nazwa += ' (z bazy)'; }
    let doZrobienia = zSzuflady ? karty : karty.filter(k => stan(k.id) !== 'k');
    const powtorka = !doZrobienia.length;
    if (powtorka) doZrobienia = karty;
    if (!doZrobienia.length) return;
    const q = doZrobienia.map(k => k.id);
    if (W.rand) for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
    W.ses = { label: nazwa, q, fails: {}, att: {}, done: 0, total: q.length, first: 0, toZ: [], outZ: [], miss: [], drawer: zSzuflady ? 1 : 0,
      // zajrzenie do jednej karty nie kasuje przerwanej, dłuższej sesji: czeka w „przedtem”
      jedna: jedna ? 1 : 0, przedtem: jedna && W.ses ? (W.ses.jedna ? W.ses.przedtem : W.ses) : null };
    ostatniaKarta = jedna ? id : null;
    zapisz(); wejdz('ses'); nowaKarta();
    if (powtorka && !jedna) powiedz('Umiesz tu wszystko. To powtórka całości.');
  }

  function rysujSesje() {
    tresc('ses').innerHTML = `
      <div class="gora"><div class="pasek szklo wym-belka">
        <button type="button" class="wym-powrot" data-wym="wyjdz">${WSTECZ}Zakończ</button>
        <p class="wym-belka-nazwa">${W.ses.total > 1 ? h(W.ses.label) : ''}</p>
        <div class="postep"><p><span class="wym-ktora"></span><span class="postep-powtorka wym-wraca"></span></p>${rurka(0, 0, 1)}</div>
      </div></div>
      <article class="wym-karta" aria-labelledby="wym-tytul"></article>`;
  }

  function nowaKarta() {
    odkryte = new Set(); otwarta = false; wynik = null; ostatnie = performance.now();
    if (!$('.wym-karta')) rysujSesje();
    const X = W.ses, wraca = X.q.filter(id => X.fails[id]).length;
    $('.wym-ktora').innerHTML = `karta <b>${Math.min(X.done + 1, X.total)}</b> z <b>${X.total}</b>`;
    $('.wym-wraca').innerHTML = wraca ? `do powtórki <b>${wraca}</b>` : '';
    const r = $('.rurka', tresc('ses')); if (X.total >= 8 && X.total <= 26) r.style.setProperty('--odcinkow', X.total); else r.style.removeProperty('--odcinkow');      // jeden odcinek osłonki = jedna karta
    ustawRurke(r, X.done, wraca, X.total);
    pokazKarte(); scrollTo(0, 0); $('#wym-tytul').focus({ preventScroll: true });
  }

  // „część …” / „odcinek …” na początku uwagi = skąd odchodzi gałąź, pokazywane jako etykieta
  const uwaga = t => {
    const m = /^((?:część|odcinek) [^;]+)(?:;\s*)?/.exec(t);
    return m ? `<em>${h(m[1])}</em>${m[0].length < t.length ? ', ' + sklej(t.slice(m[0].length)) : ''}` : sklej(t);
  };

  // i: miejsce na karcie (stałe, potem zmienne), nr: miejsce w swojej grupie, rz: ile rzędów ma kolumna
  const pozycja = (p, i, nr, rz) => otwarta || odkryte.has(i)
    ? `<li class="wym-odkryta${nr === rz ? ' wym-od-gory' : ''}" style="--i:${otwarta && !odkryte.has(i) ? Math.min(i, 14) : 0}"><span class="wym-nr">${nr + 1}</span>
        <span class="wym-nazwa"><b>${sklej(p[0])}</b>${p[1] ? ` <i lang="la">${h(p[1].replace(/^~/, ''))}</i>` : ''}${p[2] ? `<small>${uwaga(p[2])}</small>` : ''}</span></li>`
    : `<li><button type="button" class="wym-szybka" data-wym="slot" data-v="${i}" aria-label="Odsłoń pozycję ${nr + 1}"><span class="wym-nr">${nr + 1}</span></button></li>`;

  // w danych bywa „wymienić, w dwóch grupach” – słowo „wymień” ma się nie powtarzać
  function polecenie(k) {
    const co = k.w.replace(/^wymienić,?\s*/i, '');
    return k.fk ? `<b>${sklej(k.w)}</b>` : co ? `Wymień: <b>${sklej(co)}</b>` : '<b>Wymień wszystko</b>';
  }

  function pokazKarte() {
    const X = W.ses, k = KARTY[X.q[0]], t = k.talia, n = k.stale.length, nz = k.zmienne.length, art = $('.wym-karta');
    // „o zmiennym ujściu” tylko wtedy, gdy któraś pozycja z tej grupy sama nie jest niestała
    const naglowekZm = k.zmienne.every(p => /^niestał|niestał[aey]\b/i.test(p[2] || '')) ? 'Niestałe' : 'Niestałe i zmienne';
    const dwie = n + nz > 7, rz = dwie ? Math.ceil(n / 2) : n;
    art.className = `wym-karta${otwarta ? ' wym-otwarta' : ''}${otwarta && art.classList.contains('wym-bez-medalu') ? ' wym-bez-medalu' : ''}${dwie ? ' wym-dwie' : n < 6 && n + nz < 8 ? ' wym-malo' : ''}`;
    art.innerHTML = `
      <div class="wym-przod tafla szklo">
        <div class="wym-pytanie">
          ${ZNAKI.duzy(znakKarty(k))}
          <p class="wym-skad">${ZNAKI.maly(znakKarty(k))}<span>${h(t.czesc.name)}, ${h(t.name)}${k.g && k.g !== t.name ? ', ' + h(k.g) : ''}</span></p>
          <h2 id="wym-tytul" tabindex="-1"${k.t.length > 26 ? ' class="wym-dlugi"' : ''}>${sklej(k.t)}</h2>
          <p class="wym-co">${polecenie(k)}</p>
          <p class="wym-znaczki">${wBazie(k)}${fakt(k)}${k.ko ? '<span>kolejność od początku</span>' : ''}${X.fails[k.id] ? `<span class="wym-wrocila">${koralik('m')}wraca, bo czegoś zabrakło</span>` : ''}</p>
        </div>
        <div class="wym-medal" aria-hidden="true">${ZNAKI.duzy(znakKarty(k))}</div>
        <p class="wym-ilosc" role="img" aria-label="Do wymienienia: ${slownie(k)}"><span><b>${n}</b> ${pozOdm(n)}<span class="sznur">${k.stale.map((p, i) => `<i${otwarta || odkryte.has(i) ? ' class="t"' : ''}></i>`).join('')}</span></span>${nz ? `<span><b>+${nz}</b> ${zmOdm(nz)}</span>` : ''}</p>
        <div class="wym-pod">${otwarta
          ? `${k.note ? `<p>${sklej(k.note)}</p>` : ''}${k.pg ? `<p>Bochenek, s. ${h(k.pg)}</p>` : ''}`
          : '<p class="wym-rada">Powiedz wszystko na głos, potem pokaż listę. Stuknięcie w numer odsłania jedną pozycję.</p>'}
          ${PRZYKLAD ? '<p>Karta przykładowa z Serduszkarum</p>' : ''}</div>
        <div class="wym-dok">${otwarta
          ? `<button type="button" class="wym-nie" data-wym="ocena" data-v="0">${koralik('m')}Jeszcze nie</button><button type="button" class="wym-tak" data-wym="ocena" data-v="1">${koralik('k')}Umiem</button>`
          : '<button type="button" class="wym-tak" data-wym="pokaz">Pokaż listę</button>'}</div>
      </div>
      <div class="wym-tyl tafla szklo" role="group" aria-label="Lista" tabindex="-1">
        <ol class="wym-poz" style="--rz:${rz}">${k.stale.map((p, i) => pozycja(p, i, i, rz)).join('')}</ol>
        ${nz ? `<section class="wym-zm"><h3>${naglowekZm}</h3><ol class="wym-poz">${k.zmienne.map((p, i) => pozycja(p, n + i, i, 0)).join('')}</ol></section>` : ''}
      </div>`;
    zmiesc();
  }

  /* Długa lista ma się zmieścić na ekranie bez przewijania. Gdy brakuje miejsca, najpierw maleją odstępy (.wym-ciasno), potem po trochu pismo (--sk, do 88%), na końcu
     są trzy kolumny (.wym-trzy; reguły w wym.css). Jeśli i to nie wystarcza, zostaje przewijanie. */
  const SKLADY = { dwie: [[1, 2, false], [1, 2, true], [.97, 2, true], [.94, 2, true], [.91, 2, true], [.88, 2, true], [.88, 3, true], [.84, 3, true]], jedna: [[1, 0, false], [1, 0, true]] };      // pismo, kolumny, ciaśniej
  function zmiesc() {
    const art = $('.wym-karta'), tyl = $('.wym-tyl'), ol = $('.wym-poz', tyl); if (!tyl) return;
    const n = ol.children.length, dwie = art.classList.contains('wym-dwie'), dlugaLista = innerWidth >= 700 && !art.classList.contains('wym-malo'), obok = matchMedia('(min-width: 1000px)').matches, sklady = dwie ? SKLADY.dwie : SKLADY.jedna;
    const sklad = ([sk, kolumn, ciasno]) => {
      art.style.setProperty('--sk', sk); art.classList.toggle('wym-ciasno', ciasno); art.classList.toggle('wym-trzy', kolumn === 3);
      const rz = kolumn ? Math.ceil(n / kolumn) : n; ol.style.setProperty('--rz', rz); [...ol.children].forEach((li, i) => li.classList.toggle('wym-od-gory', i > 0 && i % rz === 0));
    };
    const dol = () => Math.floor(tyl.getBoundingClientRect().bottom + scrollY) + (obok ? 18 : 116);      // dolny brzeg tafli i to, co jest pod nią
    // od czego zacząć: wiersz odsłoniętej listy ma zwykle ok. 118 px, wnęka ze zmiennymi ok. 130 px. Dobry początek oszczędza przeliczanie układu.
    let s = dwie && dlugaLista && otwarta && Math.ceil(n / 2)*118 + (tyl.children.length > 1 ? 130 : 0) > innerHeight - (obok ? 110 : 536) ? 1 : 0;
    sklad(sklady[s]);
    // najpierw wszystkie zapisy, potem odczyty – układ liczy się wtedy raz
    const bezMedalu = $('.wym-medal').offsetHeight < 80, miesci = !dlugaLista || dol() <= innerHeight;
    art.classList.toggle('wym-bez-medalu', bezMedalu);      // nad liczbą nie ma miejsca na medalion: mały znak staje przy nazwie talii
    if (miesci) return;
    while (++s < sklady.length) { sklad(sklady[s]); if (dol() <= innerHeight) return; }
    sklad(sklady[Math.min(3, sklady.length - 1)]);
  }

  function pokazListeKarty() {
    if (otwarta || zaSzybko()) return;
    otwarta = true; ostatnie = performance.now(); pokazKarte(); $('.wym-tyl').focus({ preventScroll: true });
  }

  function odslon(i, guzik) {
    odkryte.add(i);
    const k = KARTY[W.ses.q[0]], n = k.stale.length, kulka = $(`.wym-ilosc .sznur i:nth-child(${i + 1})`); if (i < n && kulka) kulka.className = 't';
    if (odkryte.size === k.items.length) { otwarta = true; ostatnie = performance.now(); pokazKarte(); $('.wym-tyl').focus({ preventScroll: true }); return; }
    const li = guzik.closest('li'), nr = i < n ? i : i - n, nastepny = li.nextElementSibling && $('button', li.nextElementSibling);
    li.outerHTML = pozycja(i < n ? k.stale[i] : k.zmienne[nr], i, nr, i < n ? parseInt(li.parentNode.style.getPropertyValue('--rz'), 10) : 0);
    if (nastepny) nastepny.focus({ preventScroll: true });
  }

  function ocen(dobrze) {
    const X = W.ses;
    if (!X || !otwarta || zaSzybko()) return;
    const id = X.q.shift(), pierwszy = !X.att[id]; ostatniZnak = znakKarty(KARTY[id]);
    X.att[id] = (X.att[id] || 0) + 1;
    if (dobrze) {
      const talia = widoczne(KARTY[id].talia.cards), brakowalo = stan(id) !== 'k';
      W.s[id] = 'k'; X.done++;
      if (pierwszy) X.first++;
      if (brakowalo && talia.length > 1 && talia.includes(KARTY[id]) && !zostalo(talia)) (X.pelne = X.pelne || []).push(KARTY[id].talia.id);     // tą kartą domknęła się talia
      if (X.drawer && pierwszy && W.z[id]) { delete W.z[id]; X.outZ.push(id); }
    } else {
      X.fails[id] = (X.fails[id] || 0) + 1; W.s[id] = 'm';
      if (X.fails[id] >= 2) {
        X.done++;
        if (!W.z[id]) { W.z[id] = Date.now(); X.toZ.push(id); }
        powiedz(X.drawer ? 'Zostaje w „Nie umiem”' : 'Druga pomyłka. Karta trafia do „Nie umiem”.');
      } else {
        if (!X.miss.includes(id)) X.miss.push(id);
        X.q.splice(Math.min(X.q.length, 4), 0, id);
        powiedz('Ta karta jeszcze wróci');
      }
    }
    zapisz();
    if (X.q.length) nowaKarta(); else pokazWynik();
  }

  /* ==== 9. wynik ==== */
  function pokazWynik() {
    const X = wynik = W.ses; W.ses = X.przedtem || null; zapisz();
    const poDrugim = X.miss.filter(id => !X.toZ.includes(id) && !(X.drawer && X.fails[id] >= 2));
    const zostaje = X.drawer ? Object.keys(X.fails).filter(id => W.z[id]) : [];
    const z = szuflada().length, caly = widoczne(WSZYSTKIE), brak = zostalo(caly);
    const pelne = (Array.isArray(X.pelne) ? X.pelne : []).filter((id, i, a) => TALIE[id] && a.indexOf(id) === i && !zostalo(widoczne(TALIE[id].cards)));
    const grupa = (s, tytul, idy) => idy.length ? `<section><h3>${s}${tytul}<b>${idy.length}</b></h3>${krotkaLista(idy.map(id => KARTY[id]), 8)}</section>` : '';
    // dwie części mogą mieć talię o tej samej nazwie – wtedy dopisana jest część
    const nazwaTalii = t => Object.values(TALIE).some(x => x !== t && x.name === t.name) ? `${t.name} (${t.czesc.name})` : t.name;
    const pelneNazwy = pelne.map(id => sklej(nazwaTalii(TALIE[id]))).join(', ');
    // najbliższa talia, w której coś zostało: najpierw w tej samej części
    const czesc = pelne.length ? TALIE[pelne[0]].czesc : null;
    const dalej = Object.values(TALIE).filter(t => zostalo(widoczne(t.cards))).sort((a, b) => (b.czesc === czesc) - (a.czesc === czesc))[0];
    tresc('ses').innerHTML = `
      <div class="wym-wynik">
        ${pelne.length ? `<div class="komplet wym-nagroda"><i class="polysk" aria-hidden="true"></i><i class="druza" aria-hidden="true"></i><p><b>${!brak ? 'Cała Wymienianka' : pelne.length > 1 ? `${pelne.length} ${odmien(pelne.length, 'talia', 'talie', 'talii')}` : pelneNazwy}: umiesz wszystko</b><span>${!brak ? `${caly.length} z ${caly.length} kart` : pelne.length > 1 ? pelneNazwy : `W całym dziale ${ileKart(brak)}`}</span></p>
          ${dalej ? `<button type="button" class="przejdz jasny" data-wym="start" data-v="deck:${h(dalej.id)}">${sklej(dalej.czesc === czesc ? dalej.name : nazwaTalii(dalej))}: ${ileKart(zostalo(widoczne(dalej.cards)))}</button>` : ''}</div>` : ''}
        <div class="wym-bilans-sesji tafla szklo">
          ${komora(caly, 'wym-duza')}
          <div>
            ${ZNAKI.duzy(X.drawer ? 'szuflada' : X.miss.length || !pelne.length ? (X.total === 1 && ostatniZnak) || 'polkula' : znakTalii(TALIE[pelne[0]]))}
            <p class="wym-skad">${h(X.label)}</p>
            <h2 tabindex="-1">${X.first === X.total ? (X.total === 1 ? 'Od razu w całości' : 'Wszystko od razu') : 'Koniec sesji'}</h2>
            ${X.total > 1 ? `<p class="wym-od-razu">W całości za pierwszym razem: <b>${X.first}</b> z <b>${X.total}</b></p>` : ''}
            ${grupa(koralik('k'), 'Udało się za drugim podejściem', poDrugim)}${grupa(koralik('k'), 'Wyszło z „Nie umiem”', X.outZ)}${grupa(koralik('m'), 'Trafiło do „Nie umiem”', X.toZ)}${grupa(koralik('m'), 'Zostaje w „Nie umiem”', zostaje)}
          </div>
        </div>
        <div class="wym-dok">
          <button type="button" class="wym-nie" data-wym="wyjdz">Wróć do talii</button>
          ${z ? `<button type="button" class="wym-tak" data-wym="start" data-v="Z">Ćwicz „Nie umiem” (${z})</button>`
            : brak ? `<button type="button" class="wym-tak" data-wym="start" data-v="all">Ćwicz, co zostało (${brak})</button>` : ''}
        </div>
      </div>`;
    scrollTo(0, 0); $('.wym-bilans-sesji h2').focus({ preventScroll: true });
  }

  let zegarDymka;
  function powiedz(tekst) {
    dymek.textContent = tekst; dymek.classList.add('wym-widac');
    clearTimeout(zegarDymka); zegarDymka = setTimeout(() => dymek.classList.remove('wym-widac'), 2400);
  }

  /* ==== 10. zdarzenia ==== */
  let zegarZerowania;
  panel.addEventListener('click', z => {
    const g = z.target.closest('[data-wym]');
    if (!g) return;
    const co = g.dataset.wym, v = g.dataset.v;
    if (co === 'czesc') { wybrana = W.cz = +v; zapisz(); pokazListe(); if (scrollY > poczatek()) scrollTo(0, poczatek()); }
    else if (co === 'start') start(v);
    else if (co === 'wroc') { if (W.ses) { wejdz('ses'); nowaKarta(); } }
    else if (co === 'plan') wejdz('plan');
    else if (co === 'kratka') { wskazana = wskazana === v ? null : v; pokazWskazana(); }
    else if (co === 'wyjdz') wyjdz();
    else if (co === 'pokaz') pokazListeKarty();
    else if (co === 'slot') odslon(+v, g);
    else if (co === 'ocena') ocen(v === '1');
    else if (co === 'rand' || co === 'bz') {
      W[co] = W[co] ? 0 : 1; zapisz(); if (widok === 'plan') pokazPlan(); else pokazListe();
      $(`[data-wym="${co}"]`, WIDOKI[widok]).focus({ preventScroll: true });
    }
    else if (co === 'zeruj') {
      if (!g.classList.contains('wym-pewny')) {              // dwa stuknięcia, żeby nie skasować przypadkiem
        g.classList.add('wym-pewny'); g.textContent = 'Na pewno? Stuknij jeszcze raz';
        clearTimeout(zegarZerowania);
        zegarZerowania = setTimeout(() => { g.classList.remove('wym-pewny'); g.textContent = 'Wyzeruj postęp wymienianki'; }, 3500);
        return;
      }
      clearTimeout(zegarZerowania);
      W = { v: 1, s: {}, z: {}, ses: null, rand: W.rand, bz: W.bz, cz: W.cz }; zapisz(); pokazListe();
      powiedz('Postęp wymienianki wyzerowany');
    }
  });

  document.addEventListener('keydown', z => {
    if (panel.hidden || widok === 'lista' || z.altKey || z.ctrlKey || z.metaKey) return;
    if (z.key === 'Escape') { z.preventDefault(); wyjdz(); return; }
    if (widok !== 'ses' || wynik || !W.ses) return;
    if ((z.key === ' ' || z.key === 'Enter') && !otwarta && !z.target.closest('button')) { z.preventDefault(); pokazListeKarty(); }
    else if (otwarta && (z.key === 'ArrowRight' || z.key === '1')) { z.preventDefault(); ocen(true); }
    else if (otwarta && (z.key === 'ArrowLeft' || z.key === '2')) { z.preventDefault(); ocen(false); }
  });

  /* ==== 11. włączanie zakładki ==== skrypt.js przełącza aria-selected, tu tylko to obserwujemy */
  function przelaczono() {
    const tak = zakladka.getAttribute('aria-selected') === 'true';
    if (panel.hidden === !tak) return;
    panel.hidden = !tak;
    if (tak) { document.getElementById('p-baza').hidden = true; if (widok === 'plan') pokazPlan(); else pokazListe(); }
    else { wlasnieSchowany = widok; setTimeout(() => { wlasnieSchowany = null; }); if (widok === 'ses') pokazWidok('lista'); }
  }
  new MutationObserver(() => { przelaczono(); if (!panel.hidden) document.getElementById('p-baza').hidden = true; })
    .observe(zakladka, { attributes: true, attributeFilter: ['aria-selected'] });
  zakladka.addEventListener('click', () => { if (!panel.hidden && widok === 'plan') wyjdz(); }, true);      // stuknięta drugi raz wraca do talii
  addEventListener('resize', () => { przesunSuwak(); if (widok === 'ses' && !wynik && !panel.hidden) zmiesc(); });
  if (document.fonts) document.fonts.ready.then(przesunSuwak);
  // pasek przyklejony do góry: zasłona pod nim (styl.css, .stoi .gora::before)
  for (const n in WIDOKI) new IntersectionObserver(([w]) => WIDOKI[n].classList.toggle('stoi', !w.isIntersecting && w.boundingClientRect.top < 0)).observe($('.znacznik', WIDOKI[n]));

  pokazListe();
  if (widokZAdresu()) wgAdresu();
})();
