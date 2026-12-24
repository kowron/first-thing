// Obsługa gry „Spacer po przewodzie pokarmowym”: ekran (karty, mapa, dziennik, pauza, ustawienia, wstęp) i sterowanie (dotyk, mysz, klawisze).
// Gra (gra.js) woła: panel(el, {na}) → {G, pl, we, dot, roz, gotowe, karta, zwin, otworz, zamknij, miejsce, akcja, plywa, klaw, mapka, zniszcz}
// oraz (nowe, do użycia przez silnik): dymek(t), koniec(dane, {od}), dane({karty, preparaty, baza}), ust, jakosc.
// na: pauza(v), skocz(s), rozwin(), wyjdz(); opcjonalne: idz({id,kraina,tor,s,typ}) → true, gdy przeniosła; odrysuj(); dostepne() → [kraina]; odnow().
import { e, guzik, esc, IKONY } from './panel/pomoc.js';
import { czytaj, zapisz, ustawienia, odkryte, odkryj } from './panel/magazyn.js';
import { BAZA, KR, krainaZNazwy, ustawDane } from './panel/dane.js';
import { okna as stosOkien } from './panel/okna.js';
import { kolejkaKart, otworzKarte, kartaHTML, zdjecie } from './panel/karta.js';
import { dziennik } from './panel/dziennik.js';
import { mapa } from './panel/mapa.js';
import { ekranTematow, oknoTematow, dokad, stanTematu, tematKarty } from './panel/tematy.js';
import { menuPauzy, oknoUstawien, oknoZrodel } from './panel/ustawienia.js';
import { oknoWstepu } from './panel/wstep.js';
import { mysz } from './panel/mysz.js';
import { obracanie, dotykowe } from './panel/obrot.js';
import { nauka } from './nauka.js'; // [nauka]
export { kartaHTML };

const JAKOSC = { telefon: { jak: .7, dpr: 1.25, maska: 'telefon' }, tablet: { jak: .85, dpr: 1.5, maska: 'tablet' }, komputer: { jak: 1, dpr: 1.75, maska: 'komputer' } };
const KLAW = { KeyW: 'g', ArrowUp: 'g', KeyS: 'd', ArrowDown: 'd', KeyA: 'l', ArrowLeft: 'l', KeyD: 'p', ArrowRight: 'p' };

export function panel(el, o) {
  const na = o.na || {}; if (o.dane) ustawDane(o.dane);
  const dot = dotykowe();
  const G = e('div', 'gra ' + (dot ? 'gra-tel' : 'gra-pc')); el.append(G); G.lang = 'pl';
  G.addEventListener('scroll', () => { G.scrollTop = G.scrollLeft = 0 }); // nic nie może przesunąć całego ekranu (starsze Safari nie zna overflow:clip)
  let ust = ustawienia(), zwiniety = false;

  // ——— elementy ekranu
  const pl = e('canvas'); pl.tabIndex = 0; pl.setAttribute('aria-label', 'Wnętrze przewodu pokarmowego. Strzałki lub WASD – chodzenie, spacja – skok, Escape – pauza.');
  const win = e('div', 'gra-win'), go = e('div', 'gra-gora'), mi = e('div', 'gra-miejsce', '<b></b><span></span>');
  const ma = guzik('gra-mapa', '', 'Mapa przewodu (M)'), dz = guzik('gra-kolo gra-dzb', `${IKONY.dziennik}<em hidden></em>`, 'Dziennik miejsc (J)'), pa = guzik('gra-kolo gra-pauzab', IKONY.pauza, 'Pauza i ustawienia (Esc)');
  go.append(ma, mi, dz, pa);
  const ka = e('section', 'gra-karta'); ka.setAttribute('aria-live', 'polite'); ka.setAttribute('aria-label', 'Opis miejsca');
  const sk = guzik('gra-skok', 'Skok'), nu = guzik('gra-nur', 'Nurkuj'), ak = guzik('gra-akcja', ''), ga = e('div', 'gra-galka', '<i></i>');
  const kl = e('div', 'gra-klaw'), KL = { wolny: '<b>kliknij</b>, żeby rozglądać się myszą', chwyt: 'mysz – rozglądanie · <b>klik</b> – wejście', ciagniecie: 'przeciągnij myszą – rozglądanie' }, opiszKlaw = t => { kl.innerHTML = `<kbd>WASD</kbd> ruch · ${KL[t]} · <kbd>spacja</kbd> skok · <kbd>Shift</kbd> bieg · <kbd>C</kbd> nurkowanie · <kbd>F</kbd> więcej · <kbd>J</kbd> dziennik · <kbd>M</kbd> mapa · <kbd>Esc</kbd> pauza` }; opiszKlaw('wolny');
  const st = e('div', 'gra-start', '<b>Zmniejszam się…</b>'), wsk = e('div', 'gra-wsk', '<span>Lewy kciuk: chodzenie</span><span>Prawy kciuk: rozglądanie</span>');
  const dym = e('div', 'gra-dymek'); dym.setAttribute('role', 'status');
  G.append(pl, win, go, ka, ga, sk, nu, ak, kl, wsk, dym, st); // kolejność = kolejność Tab: najpierw górny pasek i karta
  // dotyk i mysz nie zostawiają fokusu na guziku (spacja dalej skacze); z klawiatury fokus zostaje
  G.addEventListener('click', ev => { if (ev.detail > 0 && !okna.ile() && ev.target.closest('button') && !ev.target.closest('.gra-karta')) pl.focus({ preventScroll: true }) });

  // ——— stan sterowania (czyta go gra)
  let my = null; const we = { x: 0, y: 0, bieg: false, skok: false, nur: false, dx: 0, dy: 0, zoom: 0, akcja: false, /** palec na obrazie albo wciśnięty klawisz ruchu: gra nie robi wtedy w tle nic, co mogłoby zatrzymać klatkę */ get palec() { return !!(gal || kam || we.x || we.y) } }, K = {}; let gal = null, kam = null, akc = null;
  const os = () => { if (gal != null) return; we.x = (K.p ? 1 : 0) - (K.l ? 1 : 0); we.y = (K.g ? 1 : 0) - (K.d ? 1 : 0); const l = Math.hypot(we.x, we.y); if (l > 1) { we.x /= l; we.y /= l } };
  const pusc = () => { gal = null; kam = null; we.x = we.y = 0; we.biegG = false; ga.firstChild.style.transform = ''; ga.classList.remove('w'); ga.style.left = ga.style.bottom = '' };
  const zer = () => { for (const k in K) K[k] = 0; we.bieg = we.skok = we.nur = we.skokN = false; we.dx = we.dy = 0; pusc(); for (const b of [sk, nu]) b.classList.remove('w') };

  const okna = stosOkien(G, { pauza: v => { if (v) { zer(); dymek(''); my?.pusc() } else my?.wroc(); na.pauza?.(v) }, fokusGry: () => pl.focus({ preventScroll: true }) });

  // ——— komunikaty
  let dymCzas = 0; const dymek = t => { clearTimeout(dymCzas); dym.textContent = t || ''; dym.classList.toggle('w', !!t); if (t) dymCzas = setTimeout(() => dym.classList.remove('w'), Math.min(8000, Math.max(3600, 2400 + t.length * 55))) };

  // ——— przenoszenie: do karty albo do krainy
  let lista = []; const wpis = kr => lista.find(l => (l.kraina || krainaZNazwy(l.n)) == kr) || (kr == 'wpust' ? lista.find(l => (l.kraina || krainaZNazwy(l.n)) == 'dno-trzon') : null);
  const gdzie = k => ({ id: k.id, kraina: k.kraina, tor: k.miejsce.tor, s: k.miejsce.s, typ: k.miejsce.typ });
  const dostepna = kr => { const d = na.dostepne?.(); if (d) return d.includes(kr); return !lista.length || !!wpis(kr) };
  const NIE_MA = 'Tej części jeszcze nie można odwiedzić w tej wersji gry';
  const pokazTu = k => { kolejka.schowaj(); if (k.zr == 'J' && dokad(k.id)) { if (odkryte()[k.id]) kolejka.zbierz(k, { licz: stanKarty(k) }); else if (ust.podpowiedzi) dymek('Kuleczka jest tuż przed Tobą. Podejdź i ją zbierz.'); return } if (odkryj(k.id)) { licznik(); odswiezRog() } kolejka.ustaw(k) }; // na miejscu karta od razu się pokazuje
  function przenies(k) {
    dymek(''); nau.pomin();
    if (na.idz?.(gdzie(k)) === true) { okna.zamknijWszystkie(); pokazTu(k); return true }
    const w = wpis(k.kraina); if (w && na.skocz) { okna.zamknijWszystkie(); na.skocz(w.s); dymek(`Jesteś w części: ${KR[k.kraina].n}`); return true }
    dymek(NIE_MA); return false;
  }
  function doKrainy(id) {
    dymek(''); nau.pomin();
    const w = wpis(id); if (w && na.skocz && id != 'wpust') { okna.zamknijWszystkie(); na.skocz(w.s); return }
    const k = BAZA.karty.find(k => k.kraina == id); if (k && na.idz?.(gdzie(k)) === true) { okna.zamknijWszystkie(); return }
    if (w && na.skocz) { okna.zamknijWszystkie(); na.skocz(w.s); return }
    dymek(NIE_MA);
  }

  // ——— karty
  let kraina = null;
  const wiecej = (k, spis = null) => { if (k) otworzKarte(okna, k, { idz: przenies, spis }) }; // okno zatrzymuje świat (okna → na.pauza)
  const stanKarty = k => { const s = stanTematu(tematKarty(k)); return s ? `${s.ile} z ${s.n}, ${s.t.n}` : '' };
  const kolejka = kolejkaKart(ka, { zamrozone: () => okna.ile() > 0, szeroki: () => G.clientWidth > 700 || !dot, bedzie: () => nau?.bedzie() || '', dalej: () => nau?.dalej(), naRozwin: () => na.rozwin?.(), wiecej, foto: id => zdjecie(okna, id) });

  // ——— dziennik, mapa, ustawienia, pauza
  let nau = null; // [nauka] pytania, powtórki, kolokwium z odcinka
  const licznik = () => { const n = czytaj('nowe', 0), em = dz.querySelector('em'); em.hidden = !n; em.textContent = n > 99 ? '99+' : n; dz.setAttribute('aria-label', `Dziennik miejsc (J)${n ? ', nowe: ' + n : ''}`) };
  const otworzDziennik = () => { if (okna.znajdz('dziennik')) return; dziennik(okna, { idz: przenies, krainaTeraz: () => kraina, tematy: otworzTematy, powtorka: () => { okna.zamknijWszystkie(); if (!nau.powtorka()) dymek('Zbierz najpierw kilka kuleczek: powtórka pyta tylko o to, co już masz.') } }); licznik() };
  const M = mapa(okna, { tematy: () => otworzTematy(), skocz: doKrainy, krainaTeraz: () => kraina, dostepna });
  const otworzTematy = () => { if (!okna.znajdz('tematy')) oknoTematow(okna, { idz: przenies, krainaTeraz: () => kraina, kolokwium: t => { okna.zamknijWszystkie(); nau.kolokwium(t) }, dziennik: okna.znajdz('dziennik') ? null : otworzDziennik }) }, TEM = ekranTematow({ G, mi, otworz: otworzTematy });
  const odswiezRog = (f => () => { f(); TEM.odswiez(kraina) })(M.wRogu(ma));
  const otworzMape = () => { if (!okna.znajdz('mapa')) M.otworz() };
  function zastosuj(u, co) {
    ust = u; G.style.setProperty('--lit', u.litery); G.classList.toggle('gra-spok', u.spokoj); G.classList.toggle('gra-bezpodp', !u.podpowiedzi);
    if (co == 'jezyk') kolejka.odswiez(); if (co == 'jakosc') na.jakosc?.(u.jakosc); if (co == 'spokojny') na.spokojny?.(czytaj('spokojny', false));
  }
  zastosuj(ust);
  const wstep = () => oknoWstepu(okna, { dotyk: dot, poZamknieciu: () => { zapisz('wstep', 1); Ob.pelny() } });
  const otworzUstawienia = () => oknoUstawien(okna, { zmiana: zastosuj, wstep, restart: na.odnow && (() => { okna.zamknijWszystkie(); na.odnow() }) });
  const pauzaMenu = () => { if (okna.ile()) return; menuPauzy(okna, { dziennik: otworzDziennik, mapa: otworzMape, ust: otworzUstawienia, zrodla: () => oknoZrodel(okna), wyjdz: () => { okna.zamknijWszystkie(); na.wyjdz?.() }, plyn: () => na.plyn?.() }) };
  ma.addEventListener('click', otworzMape); dz.addEventListener('click', otworzDziennik); pa.addEventListener('click', pauzaMenu);

  // ——— klawiatura
  const klawisz = v => ev => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (okna.ile()) { if (v) okna.klawisz(ev); return }
    if (nau.klawisz(ev, v)) return; // [nauka] pytanie ma pierwszeństwo
    const t = ev.target; if (t.closest?.('input,textarea,select')) return;
    if (t != pl && t.closest?.('button,a,[tabindex]') && (ev.code == 'Space' || ev.key == 'Enter')) return; // guzik z fokusem działa sam
    if (KLAW[ev.code]) { K[KLAW[ev.code]] = v; os() }
    else if (ev.code == 'Space') { we.skok = v; if (v && !ev.repeat) we.skokN = true }
    else if (ev.code == 'KeyC') we.nur = v;
    else if (ev.key == 'Shift') we.bieg = v;
    else if ((ev.code == 'KeyE' || ev.key == 'Enter') && v && !ev.repeat && akc) we.akcja = true;
    else if (v && !ev.repeat && (ev.key == 'Escape' || ev.code == 'KeyP')) pauzaMenu();
    else if (v && !ev.repeat && ev.code == 'KeyJ') otworzDziennik();
    else if (v && !ev.repeat && ev.code == 'KeyM') otworzMape();
    else if (v && !ev.repeat && ev.code == 'KeyQ' && kolejka.obecna()) { const kul = kolejka.spis(); kolejka.schowaj(); if (kul) nau.dalej() }
    else if (v && !ev.repeat && ev.code == 'KeyT') otworzTematy();
    else if (v && !ev.repeat && ev.code == 'KeyF' && kolejka.obecna()?.zr == 'J') wiecej(kolejka.obecna(), kolejka.spis());
    else if (v && ev.code == 'KeyZ' && kolejka.spis()) ev.shiftKey ? kolejka.naprzod() : kolejka.wstecz();
    else return;
    ev.preventDefault();
  };
  const a1 = klawisz(true), a2 = klawisz(false); addEventListener('keydown', a1); addEventListener('keyup', a2); addEventListener('blur', zer);

  if (!dot) my = mysz({ pl, we, ust: () => ust, okien: () => okna.ile() + (nau?.otwarte ? 1 : 0), pauza: () => pauzaMenu(), akcja: () => !!akc, podpowiedz: opiszKlaw });
  // ——— mysz i palce na obrazie: lewa połowa = gałka pod kciukiem, reszta = rozglądanie
  const R = 46;
  pl.addEventListener('pointerdown', ev => {
    pl.focus({ preventScroll: true }); try { pl.setPointerCapture(ev.pointerId) } catch { }
    const q = lok(ev);
    if (ev.pointerType != 'mouse' && gal == null && !nau.otwarte && q.x < G.clientWidth * .46) { gal = { id: ev.pointerId, x: q.x, y: q.y }; ga.style.left = q.x + 'px'; ga.style.bottom = G.clientHeight - q.y + 'px'; ga.classList.add('w') }
    else if (kam == null) kam = { id: ev.pointerId, x: q.x, y: q.y };
  });
  pl.addEventListener('pointermove', ev => {
    if (my?.jest()) { kam = null; return }
    const p = lok(ev);
    if (gal && ev.pointerId == gal.id) { let x = (p.x - gal.x) / R, y = (p.y - gal.y) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l } ga.firstChild.style.transform = `translate(${x * R}px,${y * R}px)`; const m = Math.max(0, Math.min(1, (Math.min(l, 1) - .12) / .8)); we.x = l ? x / Math.min(1, l) * m : 0; we.y = l ? -y / Math.min(1, l) * m : 0; we.biegG = l > 1.25 }
    else if (kam && ev.pointerId == kam.id) { const q = (ev.pointerType == 'mouse' ? 1 : 1.5) * ust.czulosc; we.dx += (p.x - kam.x) * q * (ust.odwrocX ? -1 : 1); we.dy += (p.y - kam.y) * q * (ust.odwrocY ? -1 : 1); kam.x = p.x; kam.y = p.y }
  });
  const koniecDotyku = ev => { if (gal && ev.pointerId == gal.id) { gal = null; we.x = we.y = 0; we.biegG = false; ga.firstChild.style.transform = ''; ga.classList.remove('w'); ga.style.left = ga.style.bottom = '' } if (kam && ev.pointerId == kam.id) kam = null };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) pl.addEventListener(t, koniecDotyku);
  pl.addEventListener('wheel', ev => { if (!kolejka.przewin(ev.deltaY)) we.zoom += Math.sign(ev.deltaY); ev.preventDefault() }, { passive: false }); pl.addEventListener('contextmenu', ev => ev.preventDefault());
  // guziki trzymane: dotyk i klawiatura
  const trzymany = (b, f) => {
    const wl = v => { b.classList.toggle('w', v); f(v) };
    b.addEventListener('pointerdown', ev => { ev.preventDefault(); try { b.setPointerCapture(ev.pointerId) } catch { } wl(true) });
    for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, () => wl(false));
    b.addEventListener('keydown', ev => { if ((ev.code == 'Space' || ev.key == 'Enter') && !ev.repeat) { ev.preventDefault(); ev.stopPropagation(); wl(true) } });
    b.addEventListener('keyup', ev => { if (ev.code == 'Space' || ev.key == 'Enter') wl(false) }); b.addEventListener('blur', () => wl(false));
  };
  trzymany(sk, v => { we.skok = v; if (v) we.skokN = true }); trzymany(nu, v => we.nur = v); ak.addEventListener('click', () => { we.akcja = true });

  // gra-niski = poziomy telefon (szerokość warunkiem, żeby pionowy z otwartą klawiaturą ekranową nie zmieniał układu)
  const Ob = obracanie({ el, G, zmiana: () => roz() }), lok = ev => Ob.punkt(ev);
  nau = nauka({ G, okna, kolejka, we, dot, ust: () => ust, my: () => my, zer, lok, foto: id => zdjecie(okna, id), odswiez: () => { odswiezRog(); licznik() } });
  function roz() { G.classList.toggle('gra-szer', G.clientWidth > 700); G.style.setProperty('--gh', G.clientHeight + 'px'); G.classList.toggle('gra-niski', G.clientHeight < 500 && G.clientWidth > 600); if (okna.ile()) na.odrysuj?.() }
  roz();

  return {
    G, pl, we, dot, tablet: dot && Math.min(el.clientWidth || innerWidth, el.clientHeight || innerHeight) > 600, get obrot() { return Ob.stopnie }, /** o ile (w połowach szerokości) przesunąć obraz, żeby otwarta karta nie zasłaniała maskotki: panel kuleczki leży z prawej, tabliczka na niskim ekranie z lewej */ get zKarta() { const ka = nau.otwarte ? nau.el : G.querySelector(':scope>.gra-karta:not(.gra-nau)'), C = ka.classList; return !C.contains('w') || C.contains('zw') || okna.ile() ? 0 : C.contains('cala') ? -Math.min(.6, (ka.offsetWidth + 12) / G.clientWidth) : G.classList.contains('gra-niski') ? .17 : 0 }, roz, dymek, dane(d) { ustawDane(d); odswiezRog() },
    get ust() { return ust }, get jakosc() { return JAKOSC[ust.jakosc] || null },
    /** [nauka] otwarte pytanie: świat stoi */ get pyta() { return nau.otwarte }, nau,
    gotowe() {
      nau.start();
      st.classList.add('z'); setTimeout(() => st.remove(), 900); licznik(); odswiezRog();
      const podpowiedz = () => { if (!dot || !ust.podpowiedzi) return; wsk.classList.add('w'); const z = () => setTimeout(() => wsk.classList.remove('w'), 1200); pl.addEventListener('pointerdown', z, { once: true }); setTimeout(z, 9000) };
      // wstęp tylko przy pierwszym wejściu; zautomatyzowane przeglądarki (testy) pomijają go, chyba że adres ma ?wstep
      const chce = /[?&]wstep\b/.test(location.search) || !navigator.webdriver && !czytaj('wstep', 0);
      if (chce) Ob.podpowiedz(() => setTimeout(() => wstep(), 0)); else { podpowiedz(); Ob.podpowiedz(); pl.addEventListener('pointerup', () => Ob.pelny(), { once: true }) } // po wstępie podpowiedź byłaby powtórką // setTimeout: gra po gotowe() sama ustawia fokus na obrazie
    },
    /** karta w zasięgu (dane) albo null */
    karta(k) { if (k?.id && odkryj(k.id)) { licznik(); odswiezRog(); dz.classList.remove('nowe'); void dz.offsetWidth; dz.classList.add('nowe') } kolejka.ustaw(k) },
    zwin() { }, // czas karty liczy sam panel
    /** kuleczka zebrana w spokojnym miejscu: jej karta pokazuje się od razu i zostaje, aż gracz ją zamknie, odejdzie albo zbierze następną; do poprzednich wraca strzałka. Zwraca temat, jeśli właśnie został zaliczony */
    zbierz(k) { const nowa = odkryj(k.id); if (nowa) { licznik(); odswiezRog(); dz.classList.remove('nowe'); void dz.offsetWidth; dz.classList.add('nowe') } kolejka.zbierz(k, { nowa, licz: stanKarty(k) }); if (nowa) nau.zebrana(k); if (nowa) kolejka.odswiez(); return nowa ? TEM.zebrana(k) : null },
    /** kraina, z której się zeszło w głąb ściany (nazwa mikroświata jej nie mówi) */
    gdzie(kr) { if (KR[kr] && kr != kraina) { kraina = kr; odswiezRog() } },
    /** maskotka odeszła ze spokojnego miejsca */
    odejdz() { kolejka.odejdz(); nau.dalej() },
    /** id karty otwartej na ekranie (zagrożenia i fale wtedy stoją) */
    get czytana() { return ka.classList.contains('w') && !ka.classList.contains('zw') ? kolejka.obecna()?.id : null },
    otworz: wiecej, zamknij: () => okna.zamknij(),
    /** przeniesienie w inne miejsce: wiadomość i tabliczka z poprzedniego znikają */ skok() { dymek(''); if (kolejka.obecna()?.zr == 'B') kolejka.schowaj() },
    miejsce(a, b) { mi.children[0].textContent = a; mi.children[1].textContent = b || ''; const kr = krainaZNazwy(a); if (kr && kr != kraina) { kraina = kr; odswiezRog() } },
    akcja(t) { if (t == akc) return; akc = t; ak.classList.toggle('w', !!t); ak.tabIndex = t ? 0 : -1; if (t) ak.innerHTML = esc(t) + '<kbd>E</kbd>' },
    plywa(v) { nu.style.display = v ? 'block' : '' },
    klaw(v) { if (!v && !zwiniety) { zwiniety = true; kl.classList.add('z') } },
    /** rzut osi z gry i spis krain do skoków [{n, s}] → funkcja ustawiająca znacznik */
    mapka(_P, l) { lista = l || []; return M.pozycja },
    /** koniec spaceru (bez punktów): {t, kr, wi} */
    koniec(d, { od } = {}) {
      const c = e('div', 'gra-przyciski'), b = (kl_, t, f) => { const g = guzik(kl_, t); g.addEventListener('click', f); c.append(g); return g };
      const el_ = e('div', 'gra-menu'), pudlo = e('div', 'gra-pudlo waskie', `<h2 id="gra-koniec-t">${esc(d.t)}</h2><p>${esc(d.kr)}</p><p>${esc(d.wi || '')}</p>`); el_.setAttribute('aria-labelledby', 'gra-koniec-t'); pudlo.append(c); el_.append(pudlo);
      const z = b('gra-glowny', 'Zostaję tu', () => okna.zamknij(w)); b('', 'Przejrzyj dziennik', () => { okna.zamknij(w); otworzDziennik() }); if (od) b('', 'Od początku', () => { okna.zamknij(w); od() });
      const w = okna.otworz({ el: el_, nazwa: 'koniec', fokus: z });
    },
    zniszcz() { removeEventListener('keydown', a1); removeEventListener('keyup', a2); removeEventListener('blur', zer); clearTimeout(dymCzas); my?.zniszcz(); TEM.zniszcz(); Ob.zniszcz(); kolejka.zniszcz(); nau.zniszcz(); G.remove() }
  };
}
