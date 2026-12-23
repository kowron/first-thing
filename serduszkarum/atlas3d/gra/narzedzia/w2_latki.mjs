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
    // sieć zatok (ru.trzymaj, ru.F = luz do ściany w planie): kolumna nie wystarcza, bo za cienką ścianą też jest korytarz
    ["if (wR.s <= .1 || wR.s >= r.L - .1) return 1; const k = r.skala(wR.s);", "if (wR.s <= .1 || wR.s >= r.L - .1) return 1; const k = r.skala(wR.s); if (r.trzymaj) return max(max(r.y(wR.s, wR.x) - wR.y, wR.y - r.y(wR.s, wR.x, true)) / k + marg, (.55 - r.F(wR.s, wR.x)) * .5 + marg * .5);"],
    ["const k = r.skala(wR.s); let ruszone = false;\n      if (r.sala && g.s < r.sP) {", "const k = r.skala(wR.s); let ruszone = false;\n      if (r.trzymaj) { c.tk = null; if (r.trzymaj(wR)) kam.position.copy(r.xy(wR.s, wR.x, wR.y, p).sub(kO).divideScalar(g.k).applyQuaternion(g.sw.korzen.q)) }\n      else if (r.sala && g.s < r.sP) {"],
    // z dwóch wejść w zasięgu wygrywa bliższe i to, ku któremu patrzy maskotka
    ["let t = null, w = null; for (const q of g.sw.wejscia)", "let t = null, w = null, dw = 1e9; const prz_ = g.ru.v3(g.ru.T, g.s, V()).multiplyScalar(cos(g.kier)).addScaledVector(g.ru.v3(g.ru.B, g.s, V()), sin(g.kier)); for (const q of g.sw.wejscia)"], ["if (d < (q.zasieg || 2.7)) { w = q;", "const oc = d / (q.zasieg || 2.7) - .3 * p.dot(prz_) / (p.length() || 1); if (d < (q.zasieg || 2.7) && oc < dw) { dw = oc; w = q;"],
    ["const kk = sw.ru.skala(k.s), s = max(1.5 * kk, k.s - 1.3 * kk); naMiejsce(sw, s,", "const kk = sw.ru.skala(k.s), s = max(1.5 * kk, k.s - 1.3 * kk); if (sw.ru.trzymaj) naMiejsce(sw, k.s, k.x, .5); else naMiejsce(sw, s,"],
    // „Popłyń z prądem / falą” nie staje już w spokojnym miejscu, z którego wszystko zebrano
    ["g.sw.przystanki.find(q => q > g.s + 26 * g.k)", "g.sw.przystanki.find(q => q > g.s + 26 * g.k && !g.sw.pusty?.(q))"],
    // światy niewidoczne od 25 s oddają siatki (pamięć jak w wersji 1, choć światów jest 26)
    ["for (const x of J.lista) x.g.visible = sas.has(x) && !wM;", "for (const x of J.lista) { x.g.visible = sas.has(x) && !wM; if (x.czesc || !G0.czesc) { if (sas.has(x) || x == G0) x.wid = S.t; else if (x.czesc && S.t - (x.wid ?? -99) > 25 && x.wid != null && !S.przej) { x.wid = null; x.zwolnij?.() } } }"],
    // narządy dołączają się bez zacięć w ruchu: krok, gdy maskotka stoi (co 0,16 s), a w ruchu najwyżej co 1,1 s; materiały na zapas tylko dla sąsiednich narządów
    ["if (!J.gotowe) { if (S.t > .3) J.krok(); return }", "if (!J.gotowe) { if (!J.trasaGotowa) { if (S.t > .3) J.krok(); return } if (S.t - krT > (g.ziemia && hypot(g.vs, g.vx) < .4 ? .16 : 1.1)) { krT = S.t; J.krok(); return } }"],
    ["} zapas(); } let grzT = 0;", "} zapas(); } let grzT = 0, krT = 0;"],
    ["for (const sw of [...J.lista].sort((a, b) => (b == G0) - (a == G0)))", "for (const sw of J.lista.filter(x => !x.czesc || x.czesc == G0.czesc || x.przy.includes(G0.id)).sort((a, b) => (b == G0) - (a == G0)))"],
    ["rysunek(.001); pierwszy = true } else doMikro(id, s, x, k) }, zamknij, stan:", "rysunek(.001); pierwszy = true } else doMikro(id, s, x, k) }, zamknij, tuJestem, stan:"],
    // atlas ↔ gra: narządy rozdziału 16
    ["const T = m.tor || '', id = /jama-ustna|gardlo|przelyk/.test(T) ? 'gora'", "const T = m.tor || '', N_ = TORY_SW[T]; if (N_) { const sw = J.swiat(N_[0]); if (!sw) return null; if (sw.korzen.skala != 1) { const w = o.dane.trasa.mapa.find(z => z.id == (N_[1] || N_[0]) && J.lista[Math.floor(z.s / 10000)] == sw); return { sw, s: w ? w.s % 10000 : 8 * sw.ru.skala(0) } } const q = m.mm || naTorze(T, m.s ?? .5), v = V(); let b = 0, bd = 1e9; if (q) for (let s = 0; s <= sw.ru.L; s += .5) { const d = sw.ru.v3(sw.ru.C, s, v).distanceToSquared(vA0.set(...q)); if (d < bd) { bd = d; b = s } } const K_ = sw.K.filter(z => N_.includes(z.id)); if (K_.length) b = cl(b, K_[0].s0, K_[K_.length - 1].s1); const k = sw.ru.skala(b); return { sw, s: cl(b, 3 * k, sw.ru.L - 7 * k) } } const id = /jama-ustna|gardlo|przelyk/.test(T) ? 'gora'"],
    ["const s = g.sw.glowny ? g.s : G0.sKot, p = G0.ru.v3(G0.ru.C, s), kr", "const s = g.sw.glowny ? g.s : G0.sKot, p = swiatP(G0, G0.ru.v3(G0.ru.C, s)), kr"],
    ["return { ...r, kraina: kr, mm:", "return { ...r, ...(G0.czesc && NARZAD[kr] && (G0.korzen.skala != 1 || !TORY_SW[r?.tor]) ? { tor: NARZAD[kr], s: .5 } : r?.tor == 'p-z-wewnatrzwatrobowe' ? { tor: 'p-watroba', s: .5 } : {}), kraina: kr, mm:"],
    ["for (const t in TORY) if (t != 'p-gardlo-czesc-nosowa')", "for (const t in TORY) if (t != 'p-gardlo-czesc-nosowa' && (G0.czesc ? TORY_SW[t] && (TORY_SW[t][0] == G0.id || !Object.values(TORY_SW).some(v => v[0] == G0.id)) : !TORY_SW[t]))"],
    ["import { TORY, naTorze } from './panel/dane.js';", "import { TORY, naTorze, TORY_SW, NARZAD, GRUPY } from './panel/dane.js'; const vA0 = new THREE.Vector3();"],
    ["return naKr[i] || i };", "return naKr[i] || GRUPY[i] || i };"],
  ],
  'tematy.js': [
    ["if (sw.przystanki && sw.K && sw.przystanki.length) { for (const m of sw.spok)", "sw.pusty = q => { const m = sw.spok.find(m => abs(q - (m.s - (m.r + .5) * m.k)) < 1e-3); return !!m && m.karty.every(k => odkryte()[k[0]]) }; if (sw.przystanki && sw.K && sw.przystanki.length) { for (const m of sw.spok)"],
  ],
  'panel.js': [
    ["miejsce(a, b) {", "miejsce(a, b, id) {"], ["const kr = krainaZNazwy(a); if (kr && kr != kraina)", "const kr = KR[id] ? id : krainaZNazwy(a); if (kr && kr != kraina)"],
  ],
  'wyzwania.js': [
    // sieć zatok (zrazik): zagrożenia i zapis opisane w świecie, z własnym x
    ["(sw.K ? q.k?.groza : sw.groza || q.k?.groza)", "(sw.K && !sw.ru.trzymaj ? q.k?.groza : sw.groza || q.k?.groza)"],
    ["for (const x of (sw.K ? q.k?.zapis : sw.zapis || q.k?.zapis) || R.zapis || []) pz.push({ s: gdzie(x), th: x.th || 0, n: x.n || q.n })", "for (const x of (sw.K && !sw.ru.trzymaj ? q.k?.zapis : sw.zapis || q.k?.zapis) || R.zapis || []) pz.push({ s: gdzie(x), th: x.th || 0, n: x.n || q.n, ...(x.x != null ? { x: x.x } : {}) })"],
    ["if (abs(ru.miarka(p.s) - m) < 1.6 && p.id != zapis.id)", "if (abs(ru.miarka(p.s) - m) < 1.6 && p.id != zapis.id && !(ru.trzymaj && abs(p.x - g.x) > 4 * g.k))"],
    ["import blaszka from './wrogowie/blaszka.js';", "import blaszka from './wrogowie/blaszka.js'; import { DODATKOWE } from './wrogowie/rozdzial16.js';"],
    ["[kwas, sluz, zwieracz, komorkaM, makrofag, iga, panetha, cofka].map", "[kwas, sluz, zwieracz, komorkaM, makrofag, iga, panetha, cofka, ...DODATKOWE].map"],
  ],
  'panel.css': [
    [".gra-mapbok{width:56%;", ".gra-plan3{display:flex;gap:8px;position:relative}.gra-plan3 .cala{flex:1;min-width:0}.gra-plan3 figure{margin:0;display:flex;flex-direction:column;min-width:0;min-height:0}.gra-plan3 figcaption{font-size:calc(12px * var(--lit));opacity:.72;text-align:center;padding-top:2px}.gra-plan3 .glowa-szyja .kr{r:2.3px;stroke-width:.7px}.gra-plan3 .glowa-szyja{flex:0 0 42%;align-self:flex-start;aspect-ratio:142/136}.gra-plan3 figure svg{flex:1;min-height:0}.gra-plan3 .brzuch{display:none}.gra-tel:not(.gra-niski) .gra-plan3 .glowa-szyja{flex-basis:40%}.gra-niski .gra-plan3 .cala{display:none}.gra-niski .gra-plan3 .glowa-szyja{flex:1.05;align-self:stretch;aspect-ratio:auto}.gra-niski .gra-plan3 .brzuch{display:flex;flex:1}.gra-plan3 .glowa-szyja .gra-tu .leb{stroke-width:1.6}.gra-plan3 .glowa-szyja .ob{stroke-width:.5px}.gra-mapbok{width:56%;"],
    [".gra svg .ob{stroke:#270617}", ".gra svg polygon.wn{fill:#7d5268;stroke:none}.gra svg .byl polygon.wn,.gra svg .tu polygon.wn{fill:var(--k)}.gra svg .ob{stroke:#270617}"],
  ],
  'panel/wstep.js': [["Spaceruj, dokąd chcesz.", "Spaceruj, dokąd chcesz, także do ślinianek, trzustki i wątroby."]],
  'panel/mapa.js': [
    ['<h2 id="gra-mapa-t">Mapa przewodu</h2>', '<h2 id="gra-mapa-t">Mapa przewodu i narządów</h2>'],
    // na szerokim ekranie obok całego przewodu powiększona głowa ze śliniankami; na niskim (telefon poziomo) głowa i brzuch obok siebie zamiast wąskiego słupka
    ["const p = naTorze(k.miejsce.tor, k.miejsce.s); if (!p) return ''; const [a, b] = rzut(p, k.miejsce.tor);", "const p = k.naMapie || naTorze(k.miejsce.tor, k.miejsce.s); if (!p) return ''; const [a, b] = k.naMapie || rzut(p, k.miejsce.tor);"],
    { albo: [
      ["cialo.innerHTML = `<div class=\"gra-plan\"><svg ${NS}>${SIEC}${kropki}${MASKA(10)}</svg></div>`;", "const wyc = (kl, vb, r) => `<svg class=\"${kl}\" ${NS.replace(/viewBox=\"[^\"]*\"/, `viewBox=\"${vb}\"`)}>${SIEC}${kropki}${MASKA(r)}</svg>`; cialo.innerHTML = `<div class=\"gra-plan gra-plan3\">${wyc('cala', '-122 -1512 244 772', 10)}<figure class=\"glowa-szyja\">${wyc('', '-64 -1516 142 122', 5)}<figcaption>Głowa</figcaption></figure><figure class=\"brzuch\">${wyc('', '-124 -1192 236 452', 9)}<figcaption>Brzuch</figcaption></figure></div>`;"],
      ["cialo.innerHTML = `<div class=\"gra-plan\"><svg ${NS}>${SIEC}${brakuje}${kropki}${MASKA(10)}</svg></div>`;", "const wyc = (kl, vb, r) => `<svg class=\"${kl}\" ${NS.replace(/viewBox=\"[^\"]*\"/, `viewBox=\"${vb}\"`)}>${SIEC}${brakuje}${kropki}${MASKA(r)}</svg>`; cialo.innerHTML = `<div class=\"gra-plan gra-plan3\">${wyc('cala', '-122 -1512 244 772', 10)}<figure class=\"glowa-szyja\">${wyc('', '-64 -1516 142 122', 5)}<figcaption>Głowa</figcaption></figure><figure class=\"brzuch\">${wyc('', '-124 -1192 236 452', 9)}<figcaption>Brzuch</figcaption></figure></div>`;"]] },
    { opcja: ["const p = naTorze(k.miejsce?.tor, k.miejsce?.s); if (!p) return ''; const [a, b] = rzut(p, k.miejsce.tor);", "const p = k.naMapie || naTorze(k.miejsce?.tor, k.miejsce?.s); if (!p) return ''; const [a, b] = k.naMapie || rzut(p, k.miejsce.tor);"] },
    ["const svg = cialo.querySelector('svg'); zaznacz(svg); znaczniki.push(svg.querySelector('.gra-tu')); ustawZnacznik();", "const svg = cialo.querySelector('.gra-plan'); for (const s of cialo.querySelectorAll('svg')) { zaznacz(s); znaczniki.push(s.querySelector('.gra-tu')) } ustawZnacznik();"],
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
    ["const kolejnosc = k => KRAINY.findIndex(q => q.id == k.kraina) * 1e4 +", "const kolejnosc = k => KRAINY.findIndex(q => q.id == k.kraina) * 1e4 + (k.kol != null) * k.kol || KRAINY.findIndex(q => q.id == k.kraina) * 1e4 +"],
    ["...D, ...M] });", "...D, ...M, ...KARTY16] });"],
  ],
};
