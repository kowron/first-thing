/* Ryciny w Notatkach: trzy rodzaje w jednym okienku (opis pól: ../../../notatki/FORMAT.md, p. 5).
     obraz   – gotowy rysunek SVG albo WebP z pliku rozdziału,
     schemat – rysunek z atlasu (atlas/schematy/), bez silnika 3D,
     plansza – okolica atlasu: JEDNA scena 3D na całą stronę. Silnik (atlas/atlas.js) pobiera się przy pierwszej planszy, paczki okolicy – gdy jest potrzebna,
               a po przejściu dalej niepotrzebne są oddawane (atlas.oproznij). Scena nie reaguje na palec: widok ustawia rycina, zmienia go tylko suwak.
   NERWOWY_RYCINY.okienko(el, { motyw }) → { pokaz(rycina), pelna(tak), motyw(m), rozmiar(), zwolnij() };   NERWOWY_RYCINY.koniec() oddaje scenę. */
window.NERWOWY_RYCINY = (function () {
  'use strict';
  const BUDZET = 700e3, SEN = 40e3;          // ile trójkątów wolno trzymać po zmianie okolicy; po ilu ms bez planszy scena znika z pamięci
  const h = (t, k, html) => { const e = document.createElement(t); if (k) e.className = k; if (html != null) e.innerHTML = html; return e; };
  const klatka = () => new Promise(ok => setTimeout(ok, 50)), atlas = () => self.AtlasDzialu;
  const CZEKA = '<svg class="atlas-czeka" viewBox="0 0 240 60" role="img" aria-label="Wczytuję"><path pathLength="1" d="M4 44C60 44 70 16 120 16S180 44 236 44"/></svg>';
  const urz = (w, hh) => w < 700 ? 'telefon' : (w < 1400 && hh < 1000) || w < 1000 ? 'tablet' : 'komputer';

  /* ==== scena 3D ==== */
  const Scena = {
    el: null, A: null, wToku: null, czyja: null, tSen: 0, cofnij: null, teraz: null,
    async silnik(motyw) {
      if (this.A) return this.A; const nr = this.nr;
      return (this.wToku ||= (async () => {
        const wersja = await atlas().silnik(), A = await self.AtlasNerwowy.otworz(this.el, { baza: 'atlas/paczki/', wersja, powloka: false, wejscie: false, motyw, na: { rozmiar: () => queueMicrotask(() => this.kadr()), blad: e => console.warn(e) } });
        if (nr !== this.nr) { A.zwolnij(); throw Error('zamknięta'); } clearTimeout(A.tZap); return (this.A = A);      // tZap: atlas w wolnej chwili dociąga resztę nerwów – tu niepotrzebne
      })().finally(() => { this.wToku = null; }));
    },
    nr: 0, gotowa: null,      // gotowa: rycina, której okolica jest już cała na ekranie
    /** wstawia scenę do okienka i ustawia rycinę; false – w międzyczasie ktoś poprosił o inną */
    async ustaw(host, r, motyw) {
      clearTimeout(this.tSen); if (this.czyja && this.czyja !== host) this.zostawObraz();
      if (!this.el) { this.el = h('div', 'nt-scena'); this.el.inert = true; } this.czyja = host; if (this.el.parentNode !== host) host.prepend(this.el); const moja = this.moja = {};
      const A = await this.silnik(motyw); if (this.moja !== moja) return false; if (this.cofnij) { this.cofnij(); this.cofnij = null; }
      A.uspij(false); A.rozmiar(); A.motyw(motyw);      // rozmiar(): po przestawieniu scena wie od razu, że ma gdzie rysować
      A.ustTryb(r.tryb || 'uklad'); A.wybierz(null, { cicho: true }); const q = A.D.spis.okolice[r.ok], st = id => A.D.st.get(id) || A.D.grupy.get(id), bryly = id => A.gdzieBryla.has(id) ? [id] : (st(id) || {}).bryly || [];
      if (r.naz || (r.su && r.su.b && r.su.r === 'rozsun')) {          // własne nazwy i przesunięcia: dopisane do opisu okolicy tylko na czas tej ryciny
        const w = (q.widoki || []).find(x => x.id === (r.wid || (q.widoki[0] || {}).id)) || q, pod = w.pod, roz = q.rozsun, rs = q.rozsunStart; if (r.naz) w.pod = r.naz; if (r.su && r.su.r === 'rozsun' && r.su.b) { q.rozsun = {}; for (const k in r.su.b) for (const b of bryly(k)) q.rozsun[b] = r.su.b[k]; q.rozsunStart = 0; }
        this.cofnij = () => { w.pod = pod; q.rozsun = roz; q.rozsunStart = rs; };
      }
      // zdjęcia przekrojów bierzemy tylko dla widoków tej ryciny (atlas dociągnąłby w tle wszystkie z okolicy); zdjZle – lista, której silnik nie pobiera
      const widoki = [r.wid || ((q.widoki || [])[0] || {}).id, ...((r.su && r.su.k) || []).map(k => k.wid)], chce = new Set((q.widoki || []).filter(w => widoki.includes(w.id)).map(w => w.zdj).concat(q.obraz)); A.zdjZle = new Set(Object.keys(A.D.spis.paczki).filter(n => A.D.spis.paczki[n].typ === 'zdjecie' && !chce.has(n)));
      A.warstwy = {}; if (A.okol) A.ustOkolice(null); this.teraz = r; this.gotowa = null; this.war = null; this.wid = r.wid || null; A.napisy.ustJezyk && A.napisy.ustJezyk('pl'); this.kadr(); if (r.war) A.glebokosc(r.war); if (r.su) this.suwak(r, 0, true);
      if (!await this.cisza(A, moja)) return false; if (r.wyb) { await A.wybierz(r.wyb, { lot: false, cicho: true, skad: 'model' }); if (!await this.cisza(A, moja)) return false; }
      A.oproznij(BUDZET); this.gotowa = r; return true;
    },
    /** czeka, aż okolica ma wszystkie swoje paczki, a obraz stanie */
    async cisza(A, moja) { const t = performance.now(); let n = 0; while (n < 2 && performance.now() - t < 20000) { await klatka(); if (this.moja !== moja || A !== this.A) return false; n = A.wToku.size || (A.ukryty === false && !A.klatek) ? 0 : n + 1; } return true; },
    kadr() { const A = this.A, r = this.teraz; if (!A || !r || A.ukryty || !this.el.clientWidth) return; A.napisy.zajete = this.el.closest('.pelna') ? [{ x: A.K.W - 76, y: 0, w: 76, h: 76 }] : [{ x: A.K.W - 40, y: A.K.H - 40, w: 40, h: 40 }]; /* róg ze znakiem powiększenia albo krzyżykiem jest bez nazw */ A.lec(r.ok, { ...(r.kadr || {}), ...(this.wid || r.wid ? { widok: this.wid || r.wid } : {}), czas: 0 }); if (this.war || r.war) A.glebokosc(this.war || r.war); if (r.su && r.su.r === 'rozsun') A.rozsun(this.k || 0); },
    /** k: 0–1 (rozsuwanie, krycie) albo numer przystanku (warstwy) */
    suwak(r, k, start) {
      const A = this.A; this.k = k; if (!A || this.teraz !== r) return; const s = r.su;
      if (s.r === 'rozsun') A.rozsun(k);
      else if (s.r === 'krycie') { if (!start || k) { const z = {}; for (const b of s.b) z[b] = k < .02 ? null : k > .97 ? 'brak' : +(1 - k).toFixed(3); A.tloCiala(z); } }
      else { const p = s.k[k]; if (p.wid && A.widokTeraz() && A.widokTeraz().id !== p.wid) { this.wid = p.wid; if (start) this.kadr(); else A.ustWidok(p.wid, { czas: 700 }); } if (p.war) { this.war = p.war; A.glebokosc(p.war); } }
    },
    /** telefon: w opuszczanym okienku zostaje nieruchomy obraz tego, co w nim było; przewinięta w trakcie wczytywania nie zostawia niepełnego obrazu (ani nie zastępuje nim wcześniejszego, dobrego) */
    zostawObraz() {
      const A = this.A, host = this.czyja; if (!A || !host || !host.dataset.zostaw || A.ukryty || A.utrata || !this.teraz || this.gotowa !== this.teraz) return; host.querySelectorAll('.nt-odbitka').forEach(e => e.remove());
      try { A.rysuj(); const k = h('canvas'); const s = Math.min(1, 900 / A.plotno.width); k.width = Math.round(A.plotno.width * s); k.height = Math.round(A.plotno.height * s); k.getContext('2d').drawImage(A.plotno, 0, 0, k.width, k.height); const o = h('div', 'nt-odbitka an an-' + A.mot); for (const v of A.el.style) if (v.startsWith('--an-')) o.style.setProperty(v, A.el.style.getPropertyValue(v));      // wielkość i barwa nazw
        o.append(k, A.napisy.el.cloneNode(true)); host.append(o); } catch (e) { /* bez obrazka */ }
    },
    /** okienko przestało pokazywać planszę: scena zasypia, a po chwili znika z pamięci */
    odloz(host) { if (this.czyja !== host) return; this.zostawObraz(); this.moja = null; this.teraz = null; this.czyja = null; if (this.A) this.A.uspij(true); if (this.el) this.el.remove(); clearTimeout(this.tSen); this.tSen = setTimeout(() => this.zwolnij(), SEN); },
    zwolnij() { clearTimeout(this.tSen); this.nr++; this.moja = null; this.teraz = null; this.czyja = null; this.cofnij = null; if (this.A) this.A.zwolnij(); this.A = null; this.wToku = null; if (this.el) this.el.remove(); this.el = null; },
  };

  /* ==== schematy ==== */
  let podsystem = null;
  const schematy = () => (podsystem ||= (async () => {
    const A = atlas(); await A.skrypt('atlas/wersja.js?t=' + Date.now()); const v = '?v=' + self.WERSJA_ATLASU;
    await Promise.all([A.arkusz('atlas/atlas.css' + v), A.arkusz('atlas/schematy/schematy.css' + v), self.ATLAS_SCHEMATY ? null : A.skrypt('atlas/schematy/spis.js' + v), self.AtlasSchematy ? null : A.skrypt('atlas/schematy/schematy.js' + v)]); return self.AtlasSchematy;
  })().catch(e => { podsystem = null; throw e; }));
  /** ekran schematu (UMOWA_SCHEMATY.md, p. 5). V – ile razy większy jest rysunek przed pomniejszeniem do okienka. W panelu: układ na wąski tablet, lekko pomniejszony;
      droga (wieża przekrojów) nie ma takiego układu, więc jest cała i mniejsza */
  function ekran(w, hh, pelna, droga) {
    const u = urz(innerWidth, innerHeight), waski = pelna ? null : innerWidth < 700, g = pelna ? (u === 'telefon' ? 66 : 12) : 4, V = pelna || waski ? 1 : droga ? Math.max(1, 800 / w, 452 / (hh - 2 * g)) : Math.max(1.12, 640 / w);
    return { V, e: { urz: waski || (pelna && u === 'telefon') ? 'telefon' : pelna ? u : droga ? 'komputer' : 'tablet', w: w * V, h: hh * V, pion: !(droga && !pelna && !waski) && hh > w, karta: null, wolne: { x: 0, y: g, w: w * V, h: hh * V - g - (pelna ? 12 : 4) } } };
  }

  /* ==== okienko ==== */
  function okienko(el, o = {}) {
    let motyw = o.motyw || 'dzien', akt = null, stary = null, nr = 0, pelna = false, sch = null; const pole = h('div', 'nt-pole'), suw = h('div', 'nt-suwak'); suw.hidden = true; el.append(pole, suw); if (o.zostaw) pole.dataset.zostaw = 1;
    const sprzatnij = () => { if (sch) { try { sch.x.zwolnij(); } catch (e) { /* już nie ma */ } sch = null; } };
    function narysujSuwak(r) {
      const s = r.su; suw.hidden = !s; suw.replaceChildren(); if (!s) return; const war = s.r === 'warstwy', n = war ? s.k.length - 1 : 1, p = h('input'); Object.assign(p, { type: 'range', min: 0, max: n, step: war ? 1 : .01, value: 0 }); p.setAttribute('aria-label', war ? 'Warstwy' : s.n.join(' – '));
      const opis = () => { suw.style.setProperty('--k', p.value / n); if (war) { p.setAttribute('aria-valuetext', s.k[+p.value].n); suw.querySelectorAll('button').forEach((b, i) => b.toggleAttribute('aria-current', i === +p.value)); } else suw.querySelectorAll('button').forEach((b, i) => b.toggleAttribute('aria-current', i ? p.value > .97 : p.value < .03)); };
      let raf = 0; const zmien = () => { opis(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => Scena.suwak(r, +p.value)); }; p.addEventListener('input', zmien);
      let anim = 0; const doc = v => { cancelAnimationFrame(anim); if (war) { p.value = v; return zmien(); } const a = +p.value, t0 = performance.now(), T = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 620, krok = t => { const x = Math.min(1, (t - t0) / T); p.value = a + (v - a) * (x * x * (3 - 2 * x)); zmien(); if (x < 1) anim = requestAnimationFrame(krok); }; anim = requestAnimationFrame(krok); }; p.addEventListener('pointerdown', () => cancelAnimationFrame(anim));
      const napisy = h('div', 'nt-przystanki' + (war ? ' wiele' : '')); (war ? s.k.map(k => k.n) : s.n).forEach((t, i) => { const b = h('button', '', t); b.type = 'button'; b.addEventListener('click', () => doc(i)); napisy.append(b); }); suw.append(p, napisy); opis();
    }
    const czekaj = (tak, tekst) => { pole.querySelectorAll('.nt-czeka').forEach(e => e.remove()); if (tak) pole.append(h('div', 'nt-czeka', tekst ? `<p>${tekst}</p>` : CZEKA)); };
    let trwa = true; const pokaz = async r => (akt === r ? trwa : (trwa = wczytaj(r)));      // ta sama rycina jeszcze raz: czeka się na to samo wczytywanie
    async function wczytaj(r) {
      const moj = ++nr, byla = akt; akt = r; narysujSuwak(r); pole.dataset.rodzaj = r.r; el.classList.toggle('rys', r.r !== 'plansza'); pole.classList.toggle('jasna', !!r.jasna); const t = setTimeout(() => moj === nr && czekaj(true), 140);
      if (r.r !== 'plansza' && byla && byla.r === 'plansza') Scena.odloz(pole);
      try {
        if (r.r === 'plansza') { sprzatnij(); pole.querySelectorAll('.nt-obraz, .nt-sch').forEach(e => e.remove()); pole.classList.add('zmienia'); const jest = await Scena.ustaw(pole, r, motyw); if (!jest || moj !== nr) return false; pole.querySelectorAll('.nt-odbitka').forEach(e => e.remove()); }
        else {
          let e; if (r.r === 'obraz') { e = h('div', 'nt-obraz', r.brak ? '<p class="nt-nie-ma">Ta rycina jest jeszcze rysowana.</p>' : r.svg || ''); if (!r.svg && !r.brak) { const i = new Image(); i.alt = ''; i.src = 'notatki/' + r.plik; await i.decode(); e.append(i); } } else e = h('div', 'nt-sch an an-' + motyw);
          if (moj !== nr) return false; if (r.r === 'schemat') { const S = await schematy(); if (moj !== nr) return false; sprzatnij(); pole.querySelectorAll('.nt-obraz, .nt-sch').forEach(x => x.remove()); pole.append(e); const k = h('div', 'an-schemat'); e.append(k); const droga = !!r.wieza, E = ekran(pole.clientWidth, pole.clientHeight, pelna, droga); uloz(k, E); const x = await S.otworz(k, { id: r.id, wybrana: r.wyb || null, motyw, ekran: E.e, ruch: false, baza: 'atlas/schematy/', wersja: self.WERSJA_ATLASU, P: {} }); if (moj !== nr) { x.zwolnij(); e.remove(); return false; } sch = { x, k, droga }; }
          else { sprzatnij(); pole.querySelectorAll('.nt-obraz, .nt-sch').forEach(x => x.remove()); pole.append(e); }
        }
        return true;
      } catch (e) { if (moj !== nr) return false; console.warn(e); akt = null; clearTimeout(t); czekaj(true, e.kod === 'brak-webgl' ? 'Ta przeglądarka nie pokaże planszy trójwymiarowej.' : 'Nie udało się pobrać ryciny. Sprawdź połączenie.'); return false; }
      finally { clearTimeout(t); if (moj === nr) { if (akt) czekaj(false); pole.classList.remove('zmienia'); } }
    }
    const uloz = (k, { V, e }) => Object.assign(k.style, V > 1 ? { inset: 'auto', left: 0, top: 0, width: e.w + 'px', height: e.h + 'px', transform: `scale(${1 / V})`, transformOrigin: '0 0' } : { inset: 0, width: '', height: '', transform: '' });
    function rozmiar() { if (!sch || !pole.clientWidth) return; const E = ekran(pole.clientWidth, pole.clientHeight, pelna, sch.droga); uloz(sch.k, E); sch.x.rozmiar(E.e); }
    const ob = new ResizeObserver(rozmiar); ob.observe(pole);
    return {
      pokaz, rozmiar, przygotuj: narysujSuwak,      // przygotuj: suwak ma swoje miejsce, zanim rycina się wczyta
       get teraz() { return akt; }, get odbitka() { return !!pole.querySelector('.nt-odbitka'); }, pole,
      pelna(t) { pelna = t; rozmiar(); },
      motyw(m) { motyw = m; if (sch) { sch.x.motyw && sch.x.motyw(m); const e = pole.querySelector('.nt-sch'); e.classList.toggle('an-noc', m === 'noc'); e.classList.toggle('an-dzien', m !== 'noc'); } if (Scena.czyja === pole && Scena.A) Scena.A.motyw(m); },
      schowaj() { nr++; pole.classList.remove('zmienia'); /* przerwane wczytywanie już tego nie zrobi: jego numer jest nieaktualny */ if (akt && akt.r === 'plansza') Scena.odloz(pole); sprzatnij(); pole.querySelectorAll('.nt-obraz, .nt-sch, .nt-czeka').forEach(e => e.remove()); akt = null; },
      zwolnij() { nr++; ob.disconnect(); sprzatnij(); if (Scena.czyja === pole) Scena.odloz(pole); },
    };
  }
  return { okienko, Scena, koniec: () => Scena.zwolnij() };
})();
