/* Zakładka Notatki. Dane: katalog notatki/ obok strony (składa go ../../../notatki/zbuduj.py) – spis.js i po jednym pliku na rozdział, pobierane dopiero tutaj.
   Układy: bok – komputer i tablet poziomo (z lewej tematy i rycina, z prawej tekst), pion – tablet pionowo (rycina w pasie na dole), tel – telefon (ryciny w tekście).
   Rycina w panelu idzie za czytanym miejscem. Strzałki przełączają ręcznie: gdy wybrana rycina nie pasuje do czytanego podrozdziału, automat się wyłącza
   i włącza dopiero, gdy strzałkami wróci się na pasującą.   Zapis: nerwowy-notatki { r: rozdział, m: { rozdział: [podrozdział, ułamek] }, noc } */
(function () {
  'use strict';
  const $ = (s, w = document) => w.querySelector(s), $$ = (s, w = document) => [...w.querySelectorAll(s)], html = document.documentElement;
  const zakladka = $('#z-notatki'), panel = $('#p-notatki'), RY = window.NERWOWY_RYCINY; if (!zakladka || !panel) return;
  const czytaj = () => { try { return JSON.parse(localStorage.getItem('nerwowy-notatki')) || {}; } catch (e) { return {}; } }, zapis = Object.assign({ r: null, m: {}, noc: 0 }, czytaj());
  const zapisz = () => { try { localStorage.setItem('nerwowy-notatki', JSON.stringify(zapis)); } catch (e) { /* prywatne okno */ } };
  const PYT = {}; for (const c of window.NERWOWY || []) for (const p of c.pytania) PYT[p.id] = p;
  const razem = L => L.reduce((a, q) => a + ((PYT[q] || {}).ile || 0), 0), bezp = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const STRZ = '<svg viewBox="0 0 9 15" aria-hidden="true"><path d="M7.5 1.5l-6 6 6 6"/></svg>', STRZP = '<svg viewBox="0 0 9 15" aria-hidden="true"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const IK = { noc: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M18 13.2A7.6 7.6 0 1 1 9.2 3.9a6 6 0 0 0 8.800 9.300z"/></svg>', gora: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M11 17.500V5M5.500 10.200L11 4.700l5.500 5.500"/></svg>', lista: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M8 5.500h11M8 11h11M8 16.500h11M3.500 5.500h.01M3.500 11h.01M3.500 16.500h.01"/></svg>', x: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5.500 5.500l11 11M16.500 5.500l-11 11"/></svg>', wieksza: '<svg viewBox="0 0 22 22" aria-hidden="true"><path d="M13 4h5v5M9 18H4v-5M18 4l-6 6M4 18l6-6"/></svg>' };

  let SPIS = null, R = null, wToku = null, czynna = false, uklad = '', el = {}, O = null;      // R: otwarty rozdział { id, t, sek, ryc, kol }
  let miejsca = [], kotwice = [], sek = -1, wskazana = null, cel = null, auto = true, widac = null, tPokaz = 0, pelna = null;

  const skrypt = u => new Promise((ok, zle) => { const s = document.createElement('script'); s.src = u; s.onload = () => { s.remove(); ok(); }; s.onerror = () => { s.remove(); zle(Error('Nie udało się pobrać: ' + u)); }; document.head.append(s); });
  const poczatek = () => panel.getBoundingClientRect().top + scrollY;

  /* ==== wejście i wyjście ==== */
  const ktoryUklad = () => innerWidth < 700 || innerHeight < 430 ? 'tel' : innerWidth < 1000 && innerHeight > innerWidth ? 'pion' : 'bok';
  function noc() { html.classList.toggle('nt-noc', czynna && !!zapis.noc); html.classList.toggle('nt-jest', czynna); }
  const motyw = () => zapis.noc ? 'noc' : 'dzien';
  async function wejdz() {
    czynna = true; noc(); if (R) { mierz(); naMiejsce(); return; }
    panel.innerHTML = '<div class="nt-wstep tafla szklo"><svg class="atlas-czeka" viewBox="0 0 240 60" role="img" aria-label="Wczytuję"><path pathLength="1" d="M4 44C60 44 70 16 120 16S180 44 236 44"/></svg></div>';
    try { await (wToku ||= skrypt('notatki/spis.js?t=' + Date.now())); SPIS = self.NOTATKI_SPIS; } catch (e) { wToku = null; }
    if (!SPIS || !SPIS.r.length) { panel.innerHTML = '<div class="pusto tafla szklo"><div class="pusto-obraz" aria-hidden="true"><i class="kartka"></i></div><p>W Notatkach jeszcze nic nie ma.</p></div>'; return; }
    rama(); await rozdzial(SPIS.r.some(r => r.id === zapis.r) ? zapis.r : SPIS.r[0].id);
  }
  function wyjdz() { if (!czynna) return; zapamietaj(); if (pelna) zamknijPelna(); czynna = false; noc(); if (O) O.schowaj(); widac = null; okna.forEach(o => o.okno.schowaj()); RY.koniec(); }
  new MutationObserver(() => { const tak = zakladka.getAttribute('aria-selected') === 'true'; if (tak !== czynna) tak ? wejdz() : wyjdz(); }).observe(zakladka, { attributes: true, attributeFilter: ['aria-selected'] });

  /* ==== rama ==== */
  function rama() {
    panel.innerHTML = `<div class="nt">
      <div class="nt-lewa">
        <nav class="nt-tematy tafla szklo" aria-label="Tematy"><header><h2>Tematy</h2>
          <button type="button" class="nt-guzik" data-nt="gora" aria-label="Do zakładek">${IK.gora}</button><button type="button" class="nt-guzik" data-nt="noc" aria-label="Tryb nocny">${IK.noc}</button><button type="button" class="nt-guzik nt-zamknij" data-nt="tematy" aria-label="Zamknij tematy">${IK.x}</button></header><div class="nt-lista"></div></nav>
        <section class="nt-ryc tafla szklo" aria-label="Rycina do czytanego fragmentu" aria-live="off"><div class="nt-okno"><button type="button" class="nt-powieksz" data-nt="pelna" aria-label="Powiększ rycinę"></button></div>
          <footer><button type="button" class="nt-strz" data-ryc="-1" aria-label="Poprzednia rycina">${STRZ}</button><p class="nt-podpis"></p><button type="button" class="nt-strz" data-ryc="1" aria-label="Następna rycina">${STRZP}</button></footer>
          <button type="button" class="nt-guzik nt-x" data-nt="zamknij" aria-label="Zamknij powiększenie">${IK.x}</button></section>
      </div>
      <button type="button" class="nt-tematy-otworz szklo mleko" data-nt="tematy">${IK.lista}<span>Tematy</span><em aria-hidden="true"></em></button>
      <article class="nt-tekst tafla szklo" tabindex="-1"></article></div>`;
    el = { nt: $('.nt', panel), lewa: $('.nt-lewa', panel), tematy: $('.nt-tematy', panel), lista: $('.nt-lista', panel), ryc: $('.nt-ryc', panel), okno: $('.nt-okno', panel), podpis: $('.nt-podpis', panel), tekst: $('.nt-tekst', panel), teraz: $('.nt-tematy-otworz em', panel) }; new ResizeObserver(() => { if (czynna && R && sek >= 0) doTematu(); }).observe(el.lista);
    O = RY.okienko(el.okno, { motyw: motyw() }); new ResizeObserver(() => { if (!czynna || !R) return; mierz(); const o = otwarte; if (o && o.id === R.id && !ruszone && performance.now() - o.t < 2500) { if (o.z) zapis.m[o.id] = o.z; naMiejsce(o.doSek); } }).observe(el.tekst);      /* krój pisma bywa gotowy dopiero po ustawieniu miejsca */ ustawUklad();
  }
  function ustawUklad() {
    const u = ktoryUklad(); if (u === uklad || !el.nt) return; const byl = uklad; uklad = u; for (const k of ['bok', 'pion', 'tel']) el.nt.classList.toggle('nt-' + k, k === u); if (!byl) return;
    if (pelna) zamknijPelna(); if (u === 'tel') { O.schowaj(); widac = null; } naTelefon(); mierz(); naMiejsce();
  }

  /* ==== rozdział ==== */
  const DZIALY = { '08': 'Ośrodkowy układ nerwowy', '09': 'Obwodowy układ nerwowy', '10': 'Narządy zmysłów' };
  const plakietka = L => L && L.length ? `<button type="button" class="nt-baza" data-pyt="${L.join(' ')}">${razem(L)}× w bazie</button>` : '';
  async function rozdzial(id, doSek) {
    const S = SPIS.r.find(r => r.id === id); if (!S) return; if (R) zapamietaj();
    try { if (!(self.NOTATKI_R || {})[id]) await skrypt(`notatki/r-${id}.js?v=${SPIS.w}`); } catch (e) { el.tekst.innerHTML = '<p class="nt-brak">Nie udało się pobrać rozdziału. Sprawdź połączenie i spróbuj jeszcze raz.</p>'; return; }
    R = { ...S, ...self.NOTATKI_R[id] }; zapis.r = id; auto = true; cel = null; sek = -1; widac = null; okna.forEach(o => o.okno.zwolnij()); okna = []; const nast = SPIS.r[SPIS.r.indexOf(S) + 1];
    el.tekst.innerHTML = `<header class="nt-tytul"><p>${DZIALY[S.dzial] || ''}${S.probny ? '<b class="nt-proba">treść próbna</b>' : ''}</p><h2>${bezp(S.t)}</h2>${S.sub ? `<p class="nt-pod">${bezp(S.sub)}</p>` : ''}${S.zrodlo ? `<small>${bezp(S.zrodlo)}</small>` : ''}</header>` +
      R.sek.map(s => `<section class="nt-sek p${s.p}${s.male ? ' male' : ''}" data-sek="${s.id}"><div class="nt-nagl"><h${s.p + 1}>${s.t}${s.s ? ` <small>${s.s}</small>` : ''}</h${s.p + 1}>${plakietka(s.baza)}</div>${s.html || ''}</section>`).join('') +
      (nast ? `<button type="button" class="przejdz nt-dalej" data-rozdz="${nast.id}"><span>Następny rozdział: <b>${bezp(nast.t)}</b></span>${STRZP}</button>` : '');
    oprawTabele(); spis(); naTelefon(); mierz(); naMiejsce(doSek); ruszone = false; otwarte = { id, doSek, z: zapis.m[id] && zapis.m[id].slice(), t: performance.now() };
  }
  /** tabela: tytuł nad nią (nie przewija się z nią), sama tabela we własnym polu; szersza niż tekst przewija się w bok, węższa nie, więc jej nagłówek może się przyklejać do góry ekranu */
  let tabele = [];
  function oprawTabele() {
    tabele = $$('.nt-tab', el.tekst).map(t => {
      const tab = $('table', t), c = $('caption', t), ram = document.createElement('div'), pole = document.createElement('div'); ram.className = 'nt-tabr'; pole.className = 'nt-tabp'; t.classList.add('k' + $('thead tr', tab).cells.length);
      if (c) { const n = document.createElement('div'); n.className = 'nt-tabt'; n.innerHTML = c.innerHTML; tab.setAttribute('aria-label', c.textContent); c.remove(); t.append(n); }
      pole.append(tab); ram.append(pole); t.append(ram); const q = { t, pole, tab }; pole.addEventListener('scroll', () => brzeg(q), { passive: true }); return q;
    });
  }
  const brzeg = q => { const z = q.pole.scrollWidth - q.pole.clientWidth; q.t.classList.toggle('nt-wiecej', q.pole.scrollLeft < z - 3); q.t.classList.toggle('nt-wbok', q.pole.scrollLeft > 2); if (q.gl) q.gl.scrollLeft = q.pole.scrollLeft; };
  /** pole przewijane w bok nie pozwala nagłówkowi przykleić się do ekranu, więc nad polem leży jego kopia, która stoi u góry i jedzie w bok razem z tabelą */
  function naglowek(q) {
    const th = $$('thead th', q.tab), szer = th.map(e => e.getBoundingClientRect().width), wys = q.tab.tHead.getBoundingClientRect().height, g = q.gl = document.createElement('div'), t = document.createElement('table'); g.className = 'nt-tabg'; g.setAttribute('aria-hidden', 'true'); g.style.height = wys + 'px';
    t.append(q.tab.tHead.cloneNode(true)); t.style.width = q.tab.offsetWidth + 'px'; $$('th', t).forEach((e, i) => { e.style.cssText = `width:${szer[i]}px;min-width:${szer[i]}px;max-width:${szer[i]}px`; }); g.append(t); q.pole.before(g); q.pole.style.marginTop = -wys + 'px';
  }
  /** wąska rubryka: długie słowa dostają miękkie łączniki na granicach sylab (przed ostatnią spółgłoską przed samogłoską), bo przeglądarka nie zawsze dzieli polskie i łacińskie słowa */
  const SYL = /([aeiouyąęó](?:[^aeiouyąęó\W\d_]|[ćłńśźż])*?)(?=(?:sz|cz|rz|ch|dz|dź|dż|ph|th|qu|[bcdfghjklmnpqrstvwxzćłńśźż])[aeiouyąęó])/gi;
  function sylaby(e) {
    if (e.dataset.syl) return; e.dataset.syl = 1; const W = document.createTreeWalker(e, 4); while (W.nextNode()) W.currentNode.data = W.currentNode.data.replace(/[a-ząćęłńóśźż]{9,}/gi, s => { const K = s.replace(SYL, '$1\u00AD').split('\u00AD'); let w = K.shift(), dl = w.length; while (K.length) { const k = K.shift(), ok = dl >= 3 && K.join('').length + k.length >= 3; w += (ok ? '\u00AD' : '') + k; dl += k.length; } return w.replace(/(pod|nad)wz\u00ADg/gi, '$1\u00ADwzg').replace(/wew\u00ADn/gi, 'we\u00ADwn'); });
  }
  function miaryTabel() {
    for (const q of tabele) { q.t.classList.remove('wszerz', 'ciasna'); if (q.gl) { q.gl.remove(); q.gl = null; q.pole.style.marginTop = ''; } } const szer = q => q.tab.offsetWidth > q.pole.clientWidth + 1, L = tabele.filter(szer);
    for (const q of L) { sylaby(q.tab); q.t.classList.add(/\bk[23]\b/.test(q.t.className) ? 'ciasna' : 'wszerz'); }
    for (const q of L) { if (q.t.classList.contains('ciasna') && szer(q)) q.t.classList.replace('ciasna', 'wszerz'); if (q.t.classList.contains('wszerz')) naglowek(q); brzeg(q); } for (const q of tabele) if (!L.includes(q)) q.t.classList.remove('nt-wiecej', 'nt-wbok');
  }
  function spis() {
    let dz = ''; el.lista.innerHTML = SPIS.r.map(r => { const tu = r.id === R.id, n = dz !== r.dzial ? `<h3>${DZIALY[dz = r.dzial] || ''}</h3>` : ''; return `${n}<div class="nt-rozdz${tu ? ' tu' : ''}"><button type="button" data-rozdz="${r.id}"${tu ? ' aria-expanded="true"' : ''}>${bezp(r.t)}${r.sub ? `<small>${bezp(r.sub)}</small>` : ''}</button>${tu ? `<ol>${r.sek.map(s => `<li class="p${s.p}${s.male ? ' male' : ''}"><button type="button" data-do="#${s.id}"><span>${bezp(s.t)}</span>${s.baza ? `<i class="kropla">${razem(s.baza)}×</i>` : ''}</button></li>`).join('')}</ol>` : ''}</div>`; }).join('');
    el.pozycje = $$('.nt-rozdz.tu li', el.lista);
  }

  /* ==== gdzie się czyta ==== */
  /** położenia podrozdziałów i rycin w tekście; liczone raz po każdej zmianie rozmiaru, żeby przewijanie nic nie mierzyło */
  let szerTab = 0, tabR = null;
  function mierz() {
    if (!R || !el.tekst || panel.hidden) return; if (szerTab !== el.tekst.clientWidth || tabR !== R) { szerTab = el.tekst.clientWidth; tabR = R; miaryTabel(); } const y = e => e.getBoundingClientRect().top + scrollY; miejsca = $$('.nt-sek', el.tekst).map((e, i) => ({ id: R.sek[i].id, y: y(e), h: e.offsetHeight })); kotwice = $$('.nt-kot', el.tekst).map(e => ({ id: e.dataset.r, y: y(e), sek: e.closest('.nt-sek').dataset.sek }));
    krok();
  }
  /** wysokość, na której się czyta: kawałek pod górą ekranu; przy samym końcu rozdziału zjeżdża w dół, żeby ostatnie krótkie podrozdziały też miały swoją chwilę */
  function linia() { const H = innerHeight, zost = html.scrollHeight - H - scrollY, k = Math.max(0, 1 - zost / (H * .5)); return scrollY + Math.max(90, H * .22) + k * H * .6; }
  const tematSek = id => { const i = R.sek.findIndex(s => s.id === id); for (let j = i; j >= 0; j--) if (R.sek[j].p === 2) return R.sek[j].id; return id; };
  /** ryciny pasujące do podrozdziału: stoją w nim albo mają go na swojej liście; gdy nie ma żadnej – te z podrozdziału nadrzędnego */
  function pasujace(id) { const z = s => R.kol.filter(r => R.ryc[r].nalezy.includes(s) || kotwice.some(k => k.id === r && k.sek === s)), L = z(id); return L.length ? L : z(tematSek(id)); }
  /** rycina dla tego miejsca: ostatnia, którą się minęło w tym podrozdziale, a przed pierwszą – pierwsza w nim; gdy podrozdział nie ma własnej – najbliższa wyżej, która ma go na liście */
  function rycinaDla(id, y) { const K = kotwice.filter(k => k.sek === id); let r = null; for (const k of K) if (k.y <= y) r = k.id; if (r || K[0]) return r || K[0].id; const L = pasujace(id); for (const k of kotwice) if (k.y <= y && L.includes(k.id)) r = k.id; return r || L[0] || null; }

  let ruszone = false, otwarte = null; for (const n of ['touchmove', 'wheel', 'keydown', 'pointerdown']) addEventListener(n, () => { ruszone = true; }, { passive: true, capture: true });
  let raf = 0, tZap = 0; const naScroll = () => { if (czynna && R && !raf) raf = requestAnimationFrame(() => { raf = 0; krok(); }); };
  addEventListener('scroll', naScroll, { passive: true });
  function krok() {
    if (!R || !miejsca.length || !czynna || pelna) return; const gora = Math.max(12, poczatek() - scrollY + 8); el.nt.style.setProperty('--gora', Math.round(gora) + 'px'); el.nt.classList.toggle('nt-przy-gorze', gora > 60);
    const y = linia(); if (wskazana && Math.abs(scrollY - wskazana.y) > 48) wskazana = null; let i = 0; if (wskazana) i = Math.max(0, miejsca.findIndex(m => m.id === wskazana.id)); else for (let j = 0; j < miejsca.length; j++) if (miejsca[j].y <= y) i = j;
    if (i !== sek) { sek = i; zaznacz(); } const c = rycinaDla(miejsca[i].id, wskazana ? miejsca[i].y : y);
    if (c !== cel) { cel = c; if (auto && uklad !== 'tel') { clearTimeout(tPokaz); tPokaz = setTimeout(() => { if (auto && czynna && cel) pokaz(cel); }, widac ? 160 : 0); } else strzalki(); }
    clearTimeout(tZap); tZap = setTimeout(zapamietaj, 400);
  }
  function zaznacz() {
    (el.pozycje || []).forEach((p, i) => { p.classList.toggle('tu', i === sek); p.classList.toggle('za', i < sek); const b = p.firstElementChild; if (i === sek) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    if (el.teraz && R.sek[sek]) el.teraz.textContent = goly(R.sek[sek].t); doTematu();
  }
  /** lista staje tak, żeby bieżący temat był w środku, a u góry zaczynał się cały wiersz */
  function doTematu() {
    const p = el.pozycje && el.pozycje[sek], L = el.lista; if (!p || L.offsetHeight < 40) return; const g = L.getBoundingClientRect().top, a = p.getBoundingClientRect(), H = L.clientHeight; if (a.top >= g + 20 && a.bottom <= g + H - 20) return;
    const y = e => e.getBoundingClientRect().top - g + L.scrollTop, chce = y(p) - Math.max(0, H * .5 - a.height / 2); let ile = 0; for (const e of $$('.nt-rozdz > button, li', L)) { const t = y(e); if (t > y(p)) break; if (t >= chce - 2) { ile = t; break; } } L.scrollTop = chce <= 0 ? 0 : ile;
  }
  function zapamietaj() { clearTimeout(tZap); if (!R || sek < 0 || !miejsca[sek] || panel.hidden) return; const m = miejsca[sek], y = linia(); zapis.r = R.id; zapis.m[R.id] = scrollY < poczatek() - 40 && sek === 0 ? [m.id, 0] : [m.id, +Math.max(0, Math.min(1, (y - m.y) / Math.max(1, m.h))).toFixed(4)]; zapisz(); }
  /** ustawia stronę w podrozdziale albo w zapamiętanym miejscu */
  function naMiejsce(id) {
    if (!R || !miejsca.length) return; const z = id ? [id, null] : zapis.m[R.id] || [R.sek[0].id, 0], m = miejsca.find(x => x.id === z[0]) || miejsca[0], H = innerHeight; let y;
    if (z[1] == null) y = m.y - (uklad === 'bok' ? 20 : 12); else if (m === miejsca[0] && z[1] < .02) y = poczatek() - 8; else y = m.y + z[1] * m.h - Math.max(90, H * .22);
    scrollTo(0, Math.max(0, Math.round(y))); wskazana = z[1] == null ? { id: m.id, y: scrollY } : null; sek = -1; krok();
  }

  /* ==== panel ryciny ==== */
  function pokaz(id) { if (!R.ryc[id]) return; clearTimeout(tPokaz); const zmiana = widac !== id; widac = id; const r = R.ryc[id]; el.podpis.innerHTML = `<span>${r.podpis}</span>`; el.podpis.scrollTop = 0; strzalki(); if (zmiana) O.pokaz(r); }
  /** strzałka w stronę ryciny pasującej do tekstu jest wypełniona, gdy automat stoi */
  function strzalki() { const i = R.kol.indexOf(widac), c = R.kol.indexOf(cel); $$('[data-ryc]', el.ryc).forEach(b => { const d = +b.dataset.ryc; b.disabled = !R.kol[i + d]; b.classList.toggle('nt-powrot', !auto && c >= 0 && Math.sign(c - i) === d); }); el.ryc.dataset.nr = i >= 0 ? `${i + 1} z ${R.kol.length}` : ''; el.ryc.dataset.auto = auto ? 1 : 0; }
  /** ręczne przełączenie: automat zostaje tylko wtedy, gdy nowa rycina też pasuje do czytanego podrozdziału */
  function przelacz(d) { const id = R.kol[R.kol.indexOf(widac) + d]; if (!id) return; auto = pasujace(miejsca[sek].id).includes(id); pokaz(id); }

  /* ==== powiększenie ==== */
  function otworzPelna(ramka, okno) {
    if (pelna) return; pelna = { ramka, okno }; if (uklad === 'tel') ramka.parentNode.style.minHeight = ramka.offsetHeight + 'px'; ramka.classList.add('pelna'); html.classList.add('nt-pelno'); okno.pelna(true); try { history.pushState({ rycina: 1 }, ''); } catch (e) { /* podgląd bez historii */ } $('.nt-x', ramka).focus({ preventScroll: true });
  }
  function zamknijPelna(zHistorii) {
    if (!pelna) return; const { ramka, okno } = pelna; pelna = null; ramka.classList.remove('pelna'); html.classList.remove('nt-pelno'); okno.pelna(false); if (ramka.parentNode) ramka.parentNode.style.minHeight = ''; if (!zHistorii && history.state && history.state.rycina) { pomin = true; history.back(); } requestAnimationFrame(krok);
  }
  let pomin = false; addEventListener('popstate', e => { if (pomin) { pomin = false; e.stopImmediatePropagation(); return; } if (pelna) { e.stopImmediatePropagation(); zamknijPelna(true); } }, true);
  addEventListener('keydown', e => { if (!czynna) return; if (e.key === 'Escape' && pelna) { e.preventDefault(); zamknijPelna(); } else if (/^Arrow(Left|Right)$/.test(e.key) && uklad !== 'tel' && widac && !e.target.closest('input, [role=tab]') && !e.altKey && !e.ctrlKey && !e.metaKey) przelacz(e.key === 'ArrowLeft' ? -1 : 1); });

  /* ==== telefon: ryciny w tekście ==== */
  let okna = [], ogladane = null, stoi = null;
  function naTelefon() {
    okna.forEach(o => { o.okno.zwolnij(); o.kot.replaceChildren(); }); okna = []; if (ogladane) ogladane.disconnect(); ogladane = null; if (uklad !== 'tel' || !R) return;
    for (const kot of $$('.nt-kot', el.tekst)) {
      const id = kot.dataset.r, r = R.ryc[id]; if ('znow' in kot.dataset) { kot.innerHTML = `<button type="button" class="nt-znow" data-do-ryc="${id}">Zobacz rycinę wyżej: <span>${r.podpis.replace(/<\/?i[^>]*>/g, '')}</span></button>`; continue; }
      const w = r.wym ? r.wym[0] / r.wym[1] : r.r === 'schemat' ? (r.wieza ? .52 : .82) : 1.05; kot.innerHTML = `<div class="nt-ryc nt-wtek"><div class="nt-okno${r.r === 'plansza' ? '' : ' rys'}" style="--wsp:${w}"><button type="button" class="nt-powieksz" aria-label="Powiększ rycinę"></button></div><footer><p class="nt-podpis"><span>${r.podpis}</span></p></footer><button type="button" class="nt-guzik nt-x" data-nt="zamknij" aria-label="Zamknij powiększenie">${IK.x}</button></div>`;
      okna.push({ id, r, kot, okno: RY.okienko($('.nt-okno', kot), { motyw: motyw(), zostaw: 1 }) }); okna.at(-1).okno.przygotuj(r);
    }
    // rysunki wczytują się tuż przed wejściem na ekran; scena 3D jest jedna, więc dostaje ją plansza najbliżej środka ekranu, gdy przewijanie stanie
    ogladane = new IntersectionObserver(W => { for (const w of W) { const o = okna.find(x => x.kot === w.target); o.blisko = w.isIntersecting; if (o.r.r !== 'plansza') { if (o.blisko) o.okno.pokaz(o.r); else if (o.r.r === 'schemat') o.okno.schowaj(); } } plansze(); }, { rootMargin: '300px 0px' }); okna.forEach(o => ogladane.observe(o.kot));
  }
  function plansze() { clearTimeout(stoi); kolejka++; stoi = setTimeout(() => { if (uklad !== 'tel' || !czynna || pelna) return; const s = innerHeight / 2, d = o => { const b = o.kot.getBoundingClientRect(); return Math.abs(b.top + b.height / 2 - s); }, P = okna.filter(o => o.r.r === 'plansza'), W = P.filter(o => o.blisko).sort((a, b) => d(a) - d(b))[0]; for (const o of P) if (o !== W && o.okno.teraz) o.okno.schowaj(); if (W) { const moj = ++kolejka; W.okno.pokaz(W.r).then(jest => jest && druga(W, P, moj)); } }, 160); }
  /** dwie plansze na jednym ekranie: scena jest jedna, więc gdy pierwsza jest gotowa, zachodzi na chwilę do drugiej, zostawia w niej obraz i wraca. Przewinięcie albo powiększenie przerywa */
  let kolejka = 0;
  async function druga(W, P, moj, byly = [W]) {
    const wolno = () => moj === kolejka && uklad === 'tel' && czynna && !pelna, widac = o => { const b = o.kot.getBoundingClientRect(); return b.top < innerHeight - 110 && b.bottom > 110; }, D = wolno() && P.find(o => !byly.includes(o) && !o.okno.odbitka && widac(o)); if (!D || !widac(W)) return;
    W.okno.schowaj(); const jest = await D.okno.pokaz(D.r); if (jest) await new Promise(ok => setTimeout(ok, 500)); /* nazwy dochodzą na miejsca */ if (!wolno()) return; if (jest) D.okno.schowaj(); if (await W.okno.pokaz(W.r) && jest && wolno()) druga(W, P, moj, [...byly, D]);
  }
  addEventListener('scroll', () => { if (czynna && uklad === 'tel') plansze(); }, { passive: true });

  /* ==== dotknięcia ==== */
  /** lista pytań pod plakietką „N× w bazie”; pytanie otwiera się w Bazie */
  function pytania(b) { const n = b.closest('.nt-nagl'), jest = n.nextElementSibling; if (jest && jest.classList.contains('nt-pytania')) { jest.remove(); b.setAttribute('aria-expanded', 'false'); return; } b.setAttribute('aria-expanded', 'true'); const u = document.createElement('ul'); u.className = 'nt-pytania'; u.innerHTML = b.dataset.pyt.split(' ').filter(q => PYT[q]).map(q => `<li><button type="button" data-baza="${q}"><i class="kropla">${PYT[q].ile}×</i><span>${bezp(PYT[q].tresc)}</span></button></li>`).join(''); n.after(u); }
  function wBazie(id) { $('#z-baza').click(); const b = document.createElement('button'); b.dataset.pytanie = id; b.hidden = true; document.body.append(b); b.click(); b.remove(); }
  const goly = t => t.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  const tematy = tak => { el.nt.classList.toggle('nt-tematy-sa', tak); if (tak) zaznacz(); };
  panel.addEventListener('click', e => {
    const c = s => e.target.closest(s); let b;
    if (b = c('[data-nt]')) { const co = b.dataset.nt; if (co === 'gora') scrollTo({ top: 0, behavior: 'smooth' }); else if (co === 'noc') { zapis.noc = zapis.noc ? 0 : 1; zapisz(); noc(); O.motyw(motyw()); okna.forEach(o => o.okno.motyw(motyw())); } else if (co === 'tematy') tematy(!el.nt.classList.contains('nt-tematy-sa')); else if (co === 'pelna') pelna ? zamknijPelna() : otworzPelna(el.ryc, O); else if (co === 'zamknij') zamknijPelna(); }
    else if (b = c('.nt-powieksz')) { const o = okna.find(x => x.kot.contains(b)); if (pelna) zamknijPelna(); else if (o) { if (!o.okno.teraz) o.okno.pokaz(o.r); otworzPelna($('.nt-ryc', o.kot), o.okno); } }
    else if (b = c('[data-ryc]')) przelacz(+b.dataset.ryc);
    else if (b = c('[data-do-ryc]')) { const o = okna.find(x => x.id === b.dataset.doRyc); if (o) o.kot.scrollIntoView({ block: 'center' }); }
    else if (b = c('[data-pyt]')) pytania(b);
    else if (b = c('[data-baza]')) wBazie(b.dataset.baza);
    else if (b = c('[data-rozdz]')) { if (b.dataset.rozdz !== R.id) rozdzial(b.dataset.rozdz); else naMiejsce(R.sek[0].id); if (c('.nt-dalej')) naMiejsce(R.sek[0].id); }
    else if (b = c('[data-do]')) { e.preventDefault(); const [r, s] = b.dataset.do.split('#'); tematy(false); if (r && r !== R.id) rozdzial(r, s); else naMiejsce(s); }
  });
  let tRoz = 0; addEventListener('resize', () => { if (!czynna || !R) return; clearTimeout(tRoz); const b = zapis.m[R.id]; tRoz = setTimeout(() => { const u = uklad; ustawUklad(); if (u === uklad) { if (b && !pelna) zapis.m[R.id] = b; mierz(); if (!pelna && Math.abs(innerWidth - szer) > 2) naMiejsce(); szer = innerWidth; } }, 120); }); let szer = innerWidth;
  addEventListener('pagehide', zapamietaj); document.addEventListener('visibilitychange', () => { if (document.hidden && czynna) zapamietaj(); });
  if (zakladka.getAttribute('aria-selected') === 'true') wejdz(); else if (location.hash === '#notatki') zakladka.click();
  self.NotatkiDzialu = { otworz(r, s) { if (!czynna) zakladka.click(); return Promise.resolve(wToku).then(() => rozdzial(r, s)); }, stan: () => ({ auto, widac, cel, sek: R && miejsca[sek] && miejsca[sek].id, uklad, pelna: !!pelna, kol: R && R.kol }) };      // np. z odpowiedzi w Bazie: NotatkiDzialu.otworz('10-rdzen', 'stozek')
})();
