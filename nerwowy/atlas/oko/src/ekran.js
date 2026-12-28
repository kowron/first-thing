// Ekran „Oko”: gałka oczna rozkładana wzdłuż osi jak obiektyw. Suwak składa ją i rozkłada; dotknięta część zostaje, reszta cichnie. Układ, kadry i napisy są przeniesione ze wzorca wyglądu (wizja/src/ekran_oko.js).
// Atlas wczytuje ten plik dopiero po dotknięciu „Oko”. Górę ekranu, szukanie i schematy daje powłoka (silnik/powloka/oko.js), treść kart – wyłącznie rejestr (dane/oko-karty.json).
import { Raycaster, Vector2, Vector3 } from 'three';
import { Scena, kule } from './scena.js'; import { gesty } from './gesty.js'; import { oko, naDnie, A0, DA } from './oko.js'; import { czesci, nk } from './czesci.js'; import { NapisyCzesci } from './napisy.js'; import KARTY from '../dane/oko-karty.json'; import BUDOWA from '../dane/struktury.json';
const K = KARTY.karty, NS = 'http://www.w3.org/2000/svg', Wielka = t => t[0].toUpperCase() + t.slice(1), WARSTWY = ['rogowka', 'teczowka', 'cialo-rzeskowe', 'soczewka', 'cialo-szkliste', 'siatkowka', 'naczyniowka', 'twardowka', 'nerw-wzrokowy'];
// złożona gałka: trzy błony ściany, widoczne na krawędzi okna [struktura, klasa, napis, łacina, promień, kąt]
const BLONY = [['blona-wloknista-galki-ocznej', 'w', 'błona włóknista', 'tunica fibrosa', 11.62, 1.33], ['blona-naczyniowa-galki-ocznej', 'n', 'błona naczyniowa', 'tunica vasculosa', 11.0, 1.40], ['siatkowka', 's', 'błona wewnętrzna', 'tunica interna', 10.56, 1.47]];
/** opis karty (jak w całym atlasie); null – tej struktury nie ma w oku */
export function opisKarty(id) {
  const k = K[id]; if (!k) return null; const od = i => (K[i] ? { t: Wielka(K[i].pl), id: i } : Wielka(KARTY.nazwy[i] || i)), W = [];
  if (k.czyn) W.push({ znak: 'ruch', tytul: 'Czynność', zdanie: k.czyn }); if (k.zaop) W.push({ znak: 'galaz', tytul: 'Zaopatruje', zdanie: k.zaop.join(', ') });
  if (k.cz) W.push({ znak: 'czesci', tytul: 'Części', lista: k.cz.map(od), otwarte: k.cz.length < 6 }); if (k.r) W.push({ znak: 'nalezy', tytul: 'Należy do', lista: [od(k.r)], otwarte: true }); if (k.wym) W.push({ znak: 'nalezy', tytul: 'Wymiary', zdanie: k.wym });
  return { tytul: Wielka(k.pl), la: k.la || '', wiersze: W, zrodlo: 'Bochenek, ' + k.s };
}
/** o = { motyw, bez, jezyk: () => 'pl' | 'la', struktura, ui: { h, rysujKarte }, przyciski: id => [elementy], na: { wybor } } */
export async function otworz(el, o) {
  const { h, rysujKarte } = o.ui, pl = h('div', { class: 'an-oko-scena' }), nap = h('div', { class: 'an-oko-napisy' }), svg = document.createElementNS(NS, 'svg'), karta = h('aside', { class: 'an-karta an-mleko', 'aria-live': 'polite' }); nap.append(svg); el.append(pl, nap);
  const S = new Scena(pl, { mc: await kule(o.motyw), bez: o.bez }), O = oko(S), st = { k: 1, wyb: null, hist: [] }, E = {}, la = () => o.jezyk && o.jezyk() === 'la', pion = () => S.w < 700 || S.h > S.w * 1.15, KAT = { az: 31, el: 17 }; for (const w of O.W) w.g.traverse(s => { s.userData.w = w; });
  // ——— napisy ———
  const napis = (klucz, kl, na) => { const b = h('button', { type: 'button', class: 'an-oko-n ' + kl, onclick: na }, h('span'), h('i', { lang: 'la' })), g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'an-oko-o'); g.innerHTML = '<path class="t"/><path/><circle r="4"/>'; svg.append(g); nap.append(b); E[klucz] = { b, g }; };
  for (const id of WARSTWY) napis(id, 'an-oko-w', () => wybierz(st.wyb === id ? null : id)); for (const [id, kl] of BLONY) napis('b-' + kl, `an-oko-w an-oko-b an-oko-b-${kl}`, () => wybierz(id));
  const slowa = (e, t, l) => { const a = la() && l ? l : t, b = la() && l ? '' : l || ''; if (e.t !== a + b) { e.t = a + b; e.b.firstChild.textContent = a; e.b.lastChild.textContent = b; e.b.lastChild.hidden = !b; } }, pokaz = (e, t) => { e.b.classList.toggle('an-oko-poza', !t); e.g.classList.toggle('an-oko-poza', !t); return t; };
  const linia = (e, d, p) => { for (const q of e.g.children) if (q.tagName === 'path') q.setAttribute('d', d); else { q.setAttribute('cx', p[0].toFixed(1)); q.setAttribute('cy', p[1].toFixed(1)); } }, postaw = (e, x, y, wyr = '') => { e.b.style.textAlign = wyr; e.b.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`; };
  /** nazwy warstw na przemian: poziomo nad i pod osią, a gdy ekran stoi – po lewej i po prawej */
  function napisy() {
    const pi = O.pion, v = st.k > .45, wez = !!st.wyb, szer = S.w >= 700, G = wez && !jedna(st.wyb) ? BUD(st.wyb).w : []; WARSTWY.forEach((id, i) => {
      const e = E[id]; if (!pokaz(e, v && (!wez || G.includes(id) || (st.wyb === 'galka-oczna')))) return; slowa(e, K[id].pl, K[id].la); const pierw = i % 2 === 0, w = O.W.find(q => q.id === id), p = S.rzut(...O.miejsce(w, pi ? (pierw || wez && szer ? -1 : 1) : pierw ? 1 : -1)), sz = e.b.offsetWidth, wy = e.b.offsetHeight;
      if (pi) { const br = szer ? 60 : 10, lewa = pierw || wez && szer, x = lewa ? br : S.w - br - sz; postaw(e, x, p[1] - wy / 2, lewa ? 'left' : 'right'); linia(e, `M${lewa ? x + sz + 5 : x - 5} ${p[1].toFixed(1)}H${p[0].toFixed(1)}`, p); }
      else { const ly = S.h * (pierw ? .20 : .785), x = Math.max(10, Math.min(S.w - sz - 10 - (wez ? 340 : 0), p[0] - sz / 2)); postaw(e, x, pierw ? ly - wy : ly); linia(e, `M${p[0].toFixed(1)} ${pierw ? ly + 4 : ly - 3}V${p[1].toFixed(1)}`, p); }
    });
  }
  function blony() {
    const v = st.k < .12 && !st.wyb && !st.jedzie; BLONY.forEach(([, kl, t, l, r, a], i) => { const e = E['b-' + kl]; if (!pokaz(e, v)) return; slowa(e, t, l); const p = S.rzut(...O.krawedz(r, a)), wy = e.b.offsetHeight; if (O.pion) { postaw(e, S.w < 700 ? 22 : 84, S.h * (S.w < 700 ? .715 : .74) + i * (wy + 6), 'left'); e.g.classList.add('an-oko-poza'); return; } const x = S.w * .775, y = S.h * (.735 - .092 * i); postaw(e, x, y - wy / 2, 'left'); linia(e, `M${x - 7} ${y}H${x - 26}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`, p); });
  }
  S.sluch.push(napisy, blony);
  // ——— wybór i karta ———
  const dod = czesci(S, O, { noc: o.motyw === 'noc' }), BUD = id => BUDOWA[id] || { w: [] }, warstwaGrupa = id => WARSTWY.includes(id) || (BUD(id).w.length > 1 && !BUD(id).m && !BUD(id).tlo), jedna = id => (BUD(id).w.length === 1 ? BUD(id).w[0] : null);
  /** bryły, które świecą po wybraniu: własne albo swoich części */
  const bryly = id => { const W = new Set(), w = i => { if (W.has(i)) return; W.add(i); for (const x of BUD(i).m || []) w(x); }; w(id); return W; };
  /** jeden wspólny obraz wyboru: to, co wybrane, zostaje; reszta blednie; schowane części pokazują się tylko w swojej warstwie */
  function stan() {
    const id = st.wyb, B = BUD(id), M = id ? bryly(id) : new Set(), duch = B.tlo === 'duch', cale = !id || !B.w.length; O.Gw.traverse(s => {
      const m = s.material; if (!m) return; const u = s.userData, war = u.war || (u.w && u.w.id), jest = M.has(u.id) || (u.id === 'plamka-zolta' && M.has('dolek-srodkowy')); let zg = !cale && (!B.w.includes(war) && !(B.tez || []).includes(war) || (duch && !jest)); if (u.ukr) { s.visible = jest || (!!id && u.zWar && !duch && !B.z && B.w.includes(war) && B.w.length === 1); zg = false; if (u.akcent) return; } if (u.kryj) zg = false;
      if (!m.uniforms) { m.opacity = zg ? .15 : .8; return; } m.uniforms.zgas.value = zg ? 1 : 0; m.transparent = zg || !!m.userData.szklo; m.depthWrite = !zg && !m.userData.szklo; if (m.uniforms.akc) m.uniforms.akc.value = jest ? 1 : 0;
    }); S.odrysuj();
  }
  // ——— kamera: cała gałka albo przybliżona warstwa ———
  const SRODEK = { 'nerw-wzrokowy': [-18.6, 8.2], komory: [8.4, 6.6], 'cialo-rzeskowe': [6, 10.2], siatkowka: [-1.5, 10.8], naczyniowka: [-1.5, 11.2], twardowka: [-1, 12], 'cialo-szkliste': [-1.2, 10.3], rogowka: [11, 6], teczowka: [8.5, 6.2], soczewka: [6.9, 6.6] }, v0 = new Vector3();
  const swiat = (war, x, y, zz) => { O.G.updateMatrixWorld(true); return (war === 'komory' ? O.Gw : O.W.find(w => w.id === war).g).localToWorld(v0.set(x, y, zz)).clone(); };
  const przeglad = () => { const e = st.k * st.k * (3 - 2 * st.k), p = pion(), caly = p ? 1 : Math.max(1, 1.6 * S.h / S.w), mm = 24 * S.h / (.3527 * S.w * (S.w < 700 ? .74 : .58)); return p ? { d: mm + ((S.w < 700 ? 455 : 405) - mm) * e, cx: 0, cy: 0, cz: S.w < 700 ? -4 + 7.6 * e : -4.5 - .5 * e } : { d: (128 + 112 * e) * caly, cx: -3.2 - 1.2 * e, cy: 0, cz: -.4 }; };
  const zblizenie = war => { const [zz, r] = SRODEK[war], v = swiat(war, 0, 0, zz), szer = S.w >= 700, sc = szer && !O.pion ? S.w - 340 : S.w; return { cx: v.x, cy: -v.z, cz: v.y, d: 2 * r / (.3527 * Math.min(szer ? .50 : .26, sc * (szer ? .46 : .44) / S.h)) }; };
  /** lot do kadru; cel() liczy się na nowo w każdej klatce, więc suwak może w tym czasie jechać */
  function lec(cel, czas = 750, kat) { const a = { ...S.k }; S.anim.delete(st.aL); st.lot = true; const da = kat ? ((kat.az - a.az + 540) % 360) - 180 : 0; st.aL = S.plynnie(czas, q => { const c = cel(); for (const x of ['cx', 'cy', 'cz']) S.k[x] = a[x] + (c[x] - a[x]) * q; S.k.d = Math.exp(Math.log(a.d) + (Math.log(c.d) - Math.log(a.d)) * q); if (kat) { S.k.az = a.az + da * q; S.k.el = a.el + (kat.el - a.el) * q; } }, () => { st.lot = false; }); }
  function przesun(x, y) { const a = S.prz.x, b = S.prz.y; S.anim.delete(st.aP); st.aP = S.plynnie(600, q => { S.prz.x = a + (x - a) * q; S.prz.y = b + (y - b) * q; }); }
  function kadr(id) {
    const szer = S.w >= 700, war = id && jedna(id), bliz = war && (st.k >= .45 || war === 'komory') ? war : null; if (bliz) { if (!st.bliz) st.kat = { az: S.k.az, el: S.k.el }; const kk = BUD(id).k, k = kk && !O.pion ? { az: kk[0], el: kk[1] } : st.obr ? st.kat : null; st.obr = !!(kk && !O.pion); if (st.bliz !== bliz || k) lec(() => zblizenie(bliz), 750, k); st.bliz = bliz; przesun(szer && !O.pion ? -.13 : 0, szer ? (O.pion ? -.10 : 0) : .155); return; }
    if (st.bliz) { lec(przeglad, 750, st.obr ? st.kat : null); st.bliz = null; st.obr = false; } const w1 = id && O.W.find(q => q.id === BUD(id).w[0]), ay = S.prz.y; przesun(id && szer && !O.pion ? -.13 : 0, w1 && !szer ? Math.max(0, Math.min(.5, ay + (S.rzut(...O.miejsce(w1, 0))[1] - S.h * .36) / S.h)) : 0);
  }
  // ——— napisy części wybranej warstwy ———
  const kolo = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * 2 * Math.PI)), SCIANA = new Set(['siatkowka', 'naczyniowka', 'twardowka']);
  function punkty(id) {
    const a = BUD(id).a, war = BUD(id).w[0]; if (!a) return []; O.G.updateMatrixWorld(true); const g = war === 'komory' ? O.Gw : O.W.find(w => w.id === war).g, S_ = L => L.map(p => g.localToWorld(p)); if (a.pt) return S_([new Vector3(...a.pt)]); if (a.o) return S_(kolo(32, f => new Vector3(a.o[0] * Math.cos(f), a.o[0] * Math.sin(f), a.o[1])));
    if (a.k) return S_(kolo(32, f => f).filter(f => !SCIANA.has(war) || ((f - A0 + 4 * Math.PI) % (2 * Math.PI)) < DA).map(f => nk(a.k[0], a.k[1], f))); if (a.dno) return S_([naDnie(...a.dno, 10.24)]); if (a.ob) return S_([naDnie(...O.ob(...a.ob), 10.2)]); if (a.gn) return [O.gn.localToWorld(new Vector3(...a.gn))]; if (a.n) return kolo(16, f => O.gn.localToWorld(new Vector3(a.n[0] * Math.cos(f), a.n[0] * Math.sin(f), a.n[1]))); if (a.kan) { const k = dod.find(s => s.userData.id === 'kanal-twardowki').parent; return kolo(a.kan[0] ? 12 : 1, f => k.localToWorld(new Vector3(a.kan[0] * Math.cos(f), a.kan[0] * Math.sin(f), a.kan[1]))); } return [];
  }
  const cz = new NapisyCzesci(S, nap, svg, { h, klik: id => wybierz(id === st.wyb ? null : id, { skad: 'napis' }), slowa: id => { const k = K[id], t = k.skr || k.pl; return la() && k.la ? [k.la, ''] : [t, k.la || '']; }, punkty, odcisk: () => st.k.toFixed(3) + (la() ? 'l' : 'p'), prawy: () => (st.wyb && S.w >= 700 && !O.pion ? 336 : 0), gora: () => (S.w < 700 ? 142 : O.pion && st.wyb ? Math.max(100, karta.offsetHeight + 100) : 96), dol: () => (st.wyb && S.w < 700 ? S.h - karta.offsetHeight - 14 : S.h - 92),
    srodek: () => { const war = st.bliz || 'komory', [zz, r] = st.bliz ? SRODEK[war] : [0, 12.4], p = S.ekran(swiat(war, 0, 0, zz)); return { x: p[0], y: p[1], r: r / (S.mmPx || 1) }; } });
  /** nazwy na scenie: wybrana warstwa i jej części, najpierw z niższym poziomem; bez wyboru – nazwy warstw ze wzorca */
  function nazwyCzesci() { const id = st.wyb, war = id && jedna(id); if (!war || (S.w < 700 && !st.bliz)) return []; const L = Object.keys(BUDOWA).filter(i => i !== war && i !== id && K[i] && BUDOWA[i].a && BUDOWA[i].w[0] === war && !BUDOWA[i].cicho && !WARSTWY.includes(i)).sort((a, b) => K[a].poz - K[b].poz || K[a].nr - K[b].nr); return [id, ...(id !== war && war !== 'komory' ? [war] : []), ...L].slice(0, S.w < 700 ? 5 : 8); }
  function wybierz(id, { cofa, skad } = {}) {
    if (id && !K[id]) return false; if (!cofa) { if (id && st.wyb && st.wyb !== id) { st.hist.push(st.wyb); if (st.hist.length > 12) st.hist.shift(); } else if (!id) st.hist.length = 0; } st.wyb = id || null; const B = BUD(id);
    if (id && (B.z || id === 'galka-oczna') && st.k > .02) jedz(0); else if (id && !B.z && st.k < .45 && !['dotyk', 'suwak'].includes(skad) && id !== 'galka-oczna' && !(warstwaGrupa(id) && skad === 'karta')) jedz(1);
    el.classList.toggle('an-z-karta', !!id); karta.classList.toggle('an-jest', !!id); if (id) { rysujKarte(karta, opisKarty(id), { zamknij: () => wybierz(null), dalej: x => wybierz(x, { skad: 'karta' }), przyciski: o.przyciski ? o.przyciski(id) : [] }); const t = karta.querySelector('.an-tresc'); if (t) t.scrollTop = 0; } stan(); kadr(id); cz.ustaw(nazwyCzesci(), st.wyb); o.na && o.na.wybor && o.na.wybor(st.wyb); S.odrysuj(); return true;
  }
  /** co jest pod palcem: kolejne części od najbliższej. Gałka złożona – najpierw to, co nieprzezroczyste (przez rogówkę i ciało szkliste się patrzy), szkło na końcu. Po wybraniu warstwy dotyka się jej części */
  const ray = new Raycaster(), nd = new Vector2(); function podPalcem(x, y) {
    const war = st.wyb && jedna(st.wyb), szk = t => !!(t.object.material.userData.szklo || t.object.userData.szklany), wez = (x, y) => { nd.set(x / S.w * 2 - 1, 1 - y / S.h * 2); ray.setFromCamera(nd, S.kam); const T = ray.intersectObjects([O.Gw], true).filter(t => t.object.isMesh && t.object.visible && !t.object.userData.akcent), W = []; if (st.k < .45) T.sort((a, b) => szk(a) - szk(b) || a.distance - b.distance); for (const t of T) { const u = t.object.userData, w = u.war || u.w.id, id = u.id && K[u.id] && w === war ? u.id : w === 'komory' ? u.id : w; if (!W.includes(id)) W.push(id); if (!szk(t) && st.k >= .45) break; } return W; };
    for (const r of [0, 11, 22]) for (let i = 0; i < (r ? 8 : 1); i++) { const W = wez(x + r * Math.cos(i * Math.PI / 4), y + r * Math.sin(i * Math.PI / 4)); if (W.length) return W; } return [];
  }
  gesty(S, pl, { klik: (x, y) => { const W = podPalcem(x, y); if (!W.length) return wybierz(null); const i = W.indexOf(st.wyb); wybierz(i < 0 ? W[0] : W.length > 1 ? W[(i + 1) % W.length] : null, { skad: 'dotyk' }); } });
  // ——— składanie i rozkładanie ———
  const su = h('input', { type: 'range', min: 0, max: 1000, value: 1000, 'aria-label': 'Rozłóż gałkę oczną', oninput: () => { S.anim.delete(st.aJ); st.jedzie = false; rozloz(su.value / 1000); } }), suwak = h('div', { class: 'an-oko-suwak' }, h('span', {}, 'złożona'), su, h('span', {}, 'rozłożona'));
  /** od 0 (złożona) do 1 (rozłożona) */
  function rozloz(k) {
    st.k = k; su.value = k * 1000; su.style.setProperty('--k', k); const p = pion(); O.uloz(p); O.rozloz(k * k * (3 - 2 * k)); if (st.wyb && BUD(st.wyb).z && k > .02 && !st.jedzie) wybierz(null); if (st.bliz && !st.jedzie && !st.lot) { st.kat = { az: S.k.az, el: S.k.el }; kadr(null); } if (!st.lot && !st.bliz) Object.assign(S.k, przeglad()); S.odrysuj();
  }
  /** samo złożenie albo rozłożenie, gdy wybrana część jest widoczna tylko w jednym z tych ustawień */
  function jedz(k) { const a = st.k; S.anim.delete(st.aJ); st.jedzie = true; st.aJ = S.plynnie(900, q => rozloz(a + (k - a) * q), () => { st.jedzie = false; cz.zaraz(); }); }
  const ustaw0 = () => { S.anim.delete(st.aL); st.lot = false; Object.assign(S.k, pion() ? { az: 0, el: 24 } : KAT); st.obr = false; if (st.bliz) { const b = st.bliz; O.uloz(pion()); Object.assign(S.k, zblizenie(b)); } rozloz(st.k); if (st.wyb) kadr(st.wyb); }, ob = new ResizeObserver(() => { if (pl.offsetWidth) ustaw0(); }); ob.observe(pl);
  for (const e of [suwak, karta]) for (const z of ['pointerdown', 'wheel', 'touchstart']) e.addEventListener(z, x => x.stopPropagation(), { passive: true }); el.append(suwak, karta); ustaw0(); if (o.struktura) wybierz(o.struktura); S.rysuj();
  return {
    S, O, st, cz, BUDOWA, wybierz, rozloz, podPalcem, el, odswiez: () => S.odrysuj(), get wybrana() { return st.wyb; },
    /** jeden krok wstecz: poprzednia część, potem zamknięcie karty; false – nie ma już czego cofać */
    cofnij() { if (!st.wyb) return false; wybierz(st.hist.pop() || null, { cofa: true }); return true; },
    async motyw(m) { const n = await kule(m), T = new Map(Object.keys(n).map(x => [S.mc[x], n[x]])); O.G.traverse(s => { const u = s.material && s.material.uniforms; if (!u) return; if (u.mcap && T.has(u.mcap.value)) u.mcap.value = T.get(u.mcap.value); if (u.noc) u.noc.value = m === 'noc' ? 1 : 0; }); for (const t of Object.values(S.mc)) t.dispose(); S.mc = n; S.odrysuj(); },
    diag() { S.rysuj(); return { trojkaty: S.g.info.render.triangles, polecenia: S.g.info.render.calls }; }, zwolnij() { ob.disconnect(); cz.zwolnij(); S.zwolnij(); },
  };
}
