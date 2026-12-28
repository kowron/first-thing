// Ekran „Oko”: gałka oczna rozkładana wzdłuż osi jak obiektyw. Suwak składa ją i rozkłada; dotknięta część zostaje, reszta cichnie. Układ, kadry i napisy są przeniesione ze wzorca wyglądu (wizja/src/ekran_oko.js).
// Atlas wczytuje ten plik dopiero po dotknięciu „Oko”. Górę ekranu, szukanie i schematy daje powłoka (silnik/powloka/oko.js), treść kart – wyłącznie rejestr (dane/oko-karty.json).
import { Raycaster, Vector2, Vector3 } from 'three';
import { Scena, kule } from './scena.js'; import { gesty } from './gesty.js'; import { oko } from './oko.js'; import KARTY from '../dane/oko-karty.json'; import BUDOWA from '../dane/struktury.json';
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
    const pi = O.pion, v = st.k > .45, wez = !!st.wyb, szer = S.w >= 700; WARSTWY.forEach((id, i) => {
      const e = E[id]; if (!pokaz(e, v && (!wez || st.wyb === id))) return; slowa(e, K[id].pl, K[id].la); const pierw = i % 2 === 0, w = O.W.find(q => q.id === id), p = S.rzut(...O.miejsce(w, pi ? (pierw || wez && szer ? -1 : 1) : pierw ? 1 : -1)), sz = e.b.offsetWidth, wy = e.b.offsetHeight;
      if (pi) { const br = szer ? 60 : 10, lewa = pierw || wez && szer, x = lewa ? br : S.w - br - sz; postaw(e, x, p[1] - wy / 2, lewa ? 'left' : 'right'); linia(e, `M${lewa ? x + sz + 5 : x - 5} ${p[1].toFixed(1)}H${p[0].toFixed(1)}`, p); }
      else { const ly = S.h * (pierw ? .20 : .785), x = Math.max(10, Math.min(S.w - sz - 10 - (wez ? 340 : 0), p[0] - sz / 2)); postaw(e, x, pierw ? ly - wy : ly); linia(e, `M${p[0].toFixed(1)} ${pierw ? ly + 4 : ly - 3}V${p[1].toFixed(1)}`, p); }
    });
  }
  function blony() {
    const v = st.k < .12 && !st.wyb; BLONY.forEach(([, kl, t, l, r, a], i) => { const e = E['b-' + kl]; if (!pokaz(e, v)) return; slowa(e, t, l); const p = S.rzut(...O.krawedz(r, a)), wy = e.b.offsetHeight; if (O.pion) { postaw(e, S.w < 700 ? 22 : 84, S.h * (S.w < 700 ? .715 : .74) + i * (wy + 6), 'left'); e.g.classList.add('an-oko-poza'); return; } const x = S.w * .775, y = S.h * (.735 - .092 * i); postaw(e, x, y - wy / 2, 'left'); linia(e, `M${x - 7} ${y}H${x - 26}L${p[0].toFixed(1)} ${p[1].toFixed(1)}`, p); });
  }
  S.sluch.push(napisy, blony);
  // ——— wybór i karta ———
  const swieci = id => (BUDOWA[id] ? BUDOWA[id].w : []);
  /** jeden wspólny obraz wyboru: to, co wybrane, zostaje; reszta blednie */
  function wybierz(id, { cofa } = {}) {
    if (id && !K[id]) return false; if (!cofa) { if (id && st.wyb && st.wyb !== id) { st.hist.push(st.wyb); if (st.hist.length > 12) st.hist.shift(); } else if (!id) st.hist.length = 0; } st.wyb = id || null; const L = id ? swieci(id) : [], wsz = !L.length;
    for (const q of O.W) q.g.traverse(s => { const m = s.material; if (!m) return; const zg = !wsz && !L.includes(q.id); if (m.uniforms) { m.uniforms.zgas.value = zg ? 1 : 0; m.transparent = zg || m.userData.szklo; m.depthWrite = !zg && !m.userData.szklo; } else m.opacity = zg ? .15 : .8; });
    const c = id && S.w >= 700 && !O.pion ? -.13 : 0, a = S.prz.x, ay = S.prz.y, w1 = O.W.find(q => q.id === L[0]), cy = w1 && S.w < 700 ? Math.max(0, Math.min(.5, ay + (S.rzut(...O.miejsce(w1, 0))[1] - S.h * .36) / S.h)) : 0; S.anim.delete(st.aP); st.aP = S.plynnie(600, q => { S.prz.x = a + (c - a) * q; S.prz.y = ay + (cy - ay) * q; });
    el.classList.toggle('an-z-karta', !!id); karta.classList.toggle('an-jest', !!id); if (id) { rysujKarte(karta, opisKarty(id), { zamknij: () => wybierz(null), dalej: x => wybierz(x), przyciski: o.przyciski ? o.przyciski(id) : [] }); const t = karta.querySelector('.an-tresc'); if (t) t.scrollTop = 0; } o.na && o.na.wybor && o.na.wybor(st.wyb); S.odrysuj(); return true;
  }
  /** co jest pod palcem: kolejne części od najbliższej. Gałka złożona – najpierw to, co nieprzezroczyste (przez rogówkę i ciało szkliste się patrzy), szkło na końcu */
  const ray = new Raycaster(), nd = new Vector2(); function podPalcem(x, y) {
    const wez = (x, y) => { nd.set(x / S.w * 2 - 1, 1 - y / S.h * 2); ray.setFromCamera(nd, S.kam); const T = ray.intersectObjects(O.W.map(w => w.g), true).filter(t => t.object.isMesh), W = []; if (st.k < .45) T.sort((a, b) => !!a.object.material.userData.szklo - !!b.object.material.userData.szklo || a.distance - b.distance); for (const t of T) { const id = t.object.userData.w.id; if (!W.includes(id)) W.push(id); if (!t.object.material.userData.szklo && st.k >= .45) break; } return W; };
    for (const r of [0, 11, 22]) for (let i = 0; i < (r ? 8 : 1); i++) { const W = wez(x + r * Math.cos(i * Math.PI / 4), y + r * Math.sin(i * Math.PI / 4)); if (W.length) return W; } return [];
  }
  gesty(S, pl, { klik: (x, y) => { const W = podPalcem(x, y); if (!W.length) return wybierz(null); const i = W.indexOf(st.wyb); wybierz(i < 0 ? W[0] : W.length > 1 ? W[(i + 1) % W.length] : null); } });
  // ——— składanie i rozkładanie ———
  const su = h('input', { type: 'range', min: 0, max: 1000, value: 1000, 'aria-label': 'Rozłóż gałkę oczną', oninput: () => rozloz(su.value / 1000) }), suwak = h('div', { class: 'an-oko-suwak' }, h('span', {}, 'złożona'), su, h('span', {}, 'rozłożona'));
  function rozloz(k) {
    st.k = k; su.value = k * 1000; su.style.setProperty('--k', k); const e = k * k * (3 - 2 * k), p = pion(); O.uloz(p); O.rozloz(e); const caly = p ? 1 : Math.max(1, 1.6 * S.h / S.w), mm = 24 * S.h / (.3527 * S.w * (S.w < 700 ? .74 : .58)); S.k.d = p ? mm + ((S.w < 700 ? 455 : 405) - mm) * e : (128 + 112 * e) * caly;
    if (p) Object.assign(S.k, { cx: 0, cy: 0, cz: S.w < 700 ? -4 + 7.6 * e : -4.5 - .5 * e }); else Object.assign(S.k, { cx: -3.2 - 1.2 * e, cy: 0, cz: -.4 }); S.odrysuj();
  }
  const ustaw0 = () => { Object.assign(S.k, pion() ? { az: 0, el: 24 } : KAT); rozloz(st.k); }, ob = new ResizeObserver(() => { if (pl.offsetWidth) ustaw0(); }); ob.observe(pl);
  for (const e of [suwak, karta]) for (const z of ['pointerdown', 'wheel', 'touchstart']) e.addEventListener(z, x => x.stopPropagation(), { passive: true }); el.append(suwak, karta); ustaw0(); if (o.struktura) wybierz(o.struktura); S.rysuj();
  return {
    S, O, st, wybierz, rozloz, podPalcem, el, odswiez: () => S.odrysuj(), get wybrana() { return st.wyb; },
    /** jeden krok wstecz: poprzednia część, potem zamknięcie karty; false – nie ma już czego cofać */
    cofnij() { if (!st.wyb) return false; wybierz(st.hist.pop() || null, { cofa: true }); return true; },
    async motyw(m) { const n = await kule(m), T = new Map(Object.keys(n).map(x => [S.mc[x], n[x]])); O.G.traverse(s => { const u = s.material && s.material.uniforms; if (u && u.mcap && T.has(u.mcap.value)) u.mcap.value = T.get(u.mcap.value); }); for (const t of Object.values(S.mc)) t.dispose(); S.mc = n; S.odrysuj(); },
    diag() { S.rysuj(); return { trojkaty: S.g.info.render.triangles, polecenia: S.g.info.render.calls }; }, zwolnij() { ob.disconnect(); S.zwolnij(); },
  };
}
