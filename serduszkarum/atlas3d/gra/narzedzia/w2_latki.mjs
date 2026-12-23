// Zmiany w silniku i panelu potrzebne wersji 2, nakładane przy budowaniu (dopóki pliki należą do GRA-WYKONCZENIE1). Każdy wpis: [stary tekst, nowy tekst]; brak starego tekstu = ostrzeżenie „BRAK”.
export const LATKI = {
  'gra.js': [
    // światy o własnej skali: punkty wejść z układu świata do milimetrów
    ["const d = vA.copy(G0.ramka(q).p).sub(poz).length() / g.k; if (d < bd)", "const d = vA.copy(swiatP(G0, G0.ramka(q).p)).sub(poz).length() / kw; if (d < bd)"],
    ["bl.position.copy(f.p).sub(poz).divideScalar(kw).addScaledVector(f.n, .16 * q); bl.quaternion.setFromUnitVectors(V(0, 0, 1), f.n);", "const fn = f.n.clone().applyQuaternion(G0.korzen.q); bl.position.copy(swiatP(G0, f.p)).sub(poz).divideScalar(kw).addScaledVector(fn, .16 * q); bl.quaternion.setFromUnitVectors(V(0, 0, 1), fn);"],
    ["const f = G0.ramka(e), kH = G0.ru.skala(e.s), q", "const f = G0.ramka(e), kH = G0.ru.skala(e.s) * G0.korzen.skala, q"],
    ["abs(q.s - g.s) > 60) continue;", "abs(q.s - g.s) > 60 * g.k && G0 == g.sw) continue;"],
    ["g.ru.gdzie(vA.copy(kX).multiplyScalar(kw).add(poz), g.s, wR); nurk", "g.ru.gdzie(vA.copy(kX).multiplyScalar(kw).add(poz).sub(g.sw.korzen.poz).applyQuaternion(Q1.copy(g.sw.korzen.q).invert()).divideScalar(g.sw.korzen.skala), g.s, wR); nurk"],
    // własny napis przy zamkniętym wejściu, przy „fali” i przy zeskakiwaniu; podpis skali i dymek z dużego świata
    ["P.dymek?.('Zastawka puszcza", "P.dymek?.(w.dymek || 'Zastawka puszcza"],
    ["t = 'Złap falę robaczkową'", "t = g.sw.naFali || 'Złap falę robaczkową'"], ["t = 'Zeskocz z fali'", "t = g.sw.naFali ? 'Zeskocz z prądu' : 'Zeskocz z fali'"],
    ["t = q.zamkniete && J.otwarte(q) ? 'Wślizgnij się, póki otwarta' : q.przycisk", "t = q.zamkniete && !q.dymek && J.otwarte(q) ? 'Wślizgnij się, póki otwarta' : q.przycisk"],
    ["g.sw.glowny ? '' : g.sw.m.podpis || ''", "g.sw.glowny ? g.sw.podpis?.(g.s) || '' : g.sw.m.podpis || '', krId(kr)"],
    ["function krok(dt) { S.t += dt;", "function krok(dt) { S.t += dt; if (S.dymek) { P.dymek?.(S.dymek); S.dymek = null }"],
    // atlas ↔ gra: narządy rozdziału 16
    ["const T = m.tor || '', id = /jama-ustna|gardlo|przelyk/.test(T) ? 'gora'", "const T = m.tor || '', N_ = TORY_SW[T]; if (N_) { const sw = J.swiat(N_[0]); if (!sw) return null; const q = m.mm || naTorze(T, m.s ?? .5), v = V(); let b = 0, bd = 1e9; if (q) for (let s = 0; s <= sw.ru.L; s += .5) { const d = swiatP(sw, sw.ru.v3(sw.ru.C, s, v)).distanceToSquared(vA0.set(...q)); if (d < bd) { bd = d; b = s } } const K_ = sw.K.filter(z => N_.includes(z.id)); if (K_.length) b = cl(b, K_[0].s0, K_[K_.length - 1].s1); const k = sw.ru.skala(b); return { sw, s: cl(b, 3 * k, sw.ru.L - 7 * k) } } const id = /jama-ustna|gardlo|przelyk/.test(T) ? 'gora'"],
    ["const s = g.sw.glowny ? g.s : G0.sKot, p = G0.ru.v3(G0.ru.C, s), kr", "const s = g.sw.glowny ? g.s : G0.sKot, p = swiatP(G0, G0.ru.v3(G0.ru.C, s)), kr"],
    ["return { ...r, kraina: kr, mm:", "return { ...r, kraina: kr, narzad: G0.czesc ? NARZAD[kr] : undefined, mm:"],
    ["for (const t in TORY) if (t != 'p-gardlo-czesc-nosowa')", "for (const t in TORY) if (t != 'p-gardlo-czesc-nosowa' && !!TORY_SW[t] == !!G0.czesc)"],
    ["import { TORY, naTorze } from './panel/dane.js';", "import { TORY, naTorze, TORY_SW, NARZAD, GRUPY } from './panel/dane.js'; const vA0 = new THREE.Vector3();"],
    ["return naKr[i] || i };", "return naKr[i] || GRUPY[i] || i };"],
  ],
  'panel.js': [
    ["miejsce(a, b) {", "miejsce(a, b, id) {"], ["const kr = krainaZNazwy(a); if (kr && kr != kraina)", "const kr = KR[id] ? id : krainaZNazwy(a); if (kr && kr != kraina)"],
  ],
  'wyzwania.js': [
    ["import blaszka from './wrogowie/blaszka.js';", "import blaszka from './wrogowie/blaszka.js'; import { DODATKOWE } from './wrogowie/rozdzial16.js';"],
    ["[kwas, sluz, zwieracz, komorkaM, makrofag, iga, panetha, cofka].map", "[kwas, sluz, zwieracz, komorkaM, makrofag, iga, panetha, cofka, ...DODATKOWE].map"],
  ],
  'panel.css': [
    [".gra svg .ob{stroke:#270617}", ".gra svg polygon.wn{fill:#7d5268;stroke:none}.gra svg .byl polygon.wn,.gra svg .tu polygon.wn{fill:var(--k)}.gra svg .ob{stroke:#270617}"],
  ],
  'panel/mapa.js': [
    ["import { BAZA, KRAINY, KR, naTorze, odcinekToru, TORY } from './dane.js';", "import { BAZA, KRAINY, KR, naTorze, odcinekToru, TORY, OBRYSY } from './dane.js';"],
    ["odbytnica: [17, 15], kanal: [10, 7] };", "odbytnica: [17, 15], kanal: [10, 7], 'przewody-slinianek': [5, 5], 'przewody-trzustki': [6, 6], 'drogi-zolciowe': [6, 6], 'pecherzyk-zolciowy': [5, 5] };"],
    ["const KOL = [", "const KOL = ['placik', 'hepatocyt-kr', 'trzustka', 'wyspy', 'przewody-trzustki', "],
    ["'gardlo', 'usta'];", "'gardlo', 'przyuszna', 'podszczekowa', 'usta', 'podjezykowa', 'przewody-slinianek', 'drogi-zolciowe', 'pecherzyk-zolciowy'].filter(i => KR[i]);"],
    ["  const [w0, w1] = GR[kr.id].map(", "  const obr = kl => (OBRYSY[kr.ks] || []).map(P => `<polygon class=\"${kl}\" points=\"${P.map(p => p.join(',')).join(' ')}\" ${kl == 'ob' ? 'stroke-width=\"5\"' : ''}/>`).join('');\n  const [w0, w1] = (GR[kr.id] || [6, 6]).map("],
    ["style=\"--k:${kr.k}\">${rys('ob', 5)}${rys('wn', 0)}</g>`", "style=\"--k:${kr.k}\" ${kr.narzad ? 'class=\"narz\"' : ''}>${obr('ob')}${obr('wn')}${rys('ob', kr.narzad ? 3 : 5)}${rys('wn', 0)}</g>`"],
  ],
  'panel/dane.js': [
    ["import { bez } from './pomoc.js';", "import { bez } from './pomoc.js'; import { KRAINY16, KARTY16, GRUPY, TORY16, TORY_SW, NARZAD, OBRYSY, wstaw } from './rozdzial16.js'; Object.assign(TORY, TORY16); export { GRUPY, TORY_SW, NARZAD, OBRYSY };"],
    ["export const KRAINY = [", "export const KRAINY = wstaw(["], ["tory: [['p-odbytnica', .84, 1]] },\n];", "tory: [['p-odbytnica', .84, 1]] },\n]);"],
    ["const kolejnosc = k => KRAINY.findIndex(q => q.id == k.kraina) * 1e4 +", "const kolejnosc = k => KRAINY.findIndex(q => q.id == k.kraina) * 1e4 + (k.kol ?? 0) +"],
    ["...D, ...M] });", "...D, ...M, ...KARTY16] });"],
  ],
};
