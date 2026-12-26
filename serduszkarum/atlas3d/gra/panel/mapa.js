// Mapa całego przewodu (ust do odbytu) z prawdziwych torów: w rogu i na pełnym ekranie. Pokazuje, gdzie jest maskotka, co odkryte, i pozwala przeskoczyć do krainy.
import { e, guzik, IKONY } from './pomoc.js';
import { odkryte } from './magazyn.js';
import { stanTematu, stanKrainy, tematy as listaTematow } from './tematy.js'; import { jestCoPytac, pytaniaWl, start } from './nauka-stan.js'; import { paskiRozdzialow } from './nauka-widok.js'; // [nauka]
import { BAZA, KRAINY, KR, naTorze, odcinekToru, TORY } from './dane.js';

// rzut od przodu (x, −z); jama ustna biegnie w głąb ciała, więc jej przednią część odchylamy w bok, żeby było ją widać
const rzut = ([x, y, z], tor) => [tor == 'p-jama-ustna' && y < -112 ? x - .62 * (-112 - y) : x, -z];
// grubość „rury” na mapie: [na początku, na końcu] w mm (w przybliżeniu jak w naturze, jelito cienkie zwężone, żeby pętle się nie zlewały)
const GR = { usta: [17, 15], gardlo: [13, 11], przelyk: [10, 10], wpust: [11, 14], 'dno-trzon': [46, 36], odzwiernik: [34, 14], dwunastnica: [14, 13], czcze: [8, 8], krete: [8, 7], katnica: [22, 20], wyrostek: [5, 4], okreznica: [15, 14], odbytnica: [17, 15], kanal: [10, 7] };
const KOL = ['kanal', 'odbytnica', 'krete', 'czcze', 'okreznica', 'katnica', 'wyrostek', 'dwunastnica', 'dno-trzon', 'odzwiernik', 'wpust', 'przelyk', 'gardlo', 'usta'];
const NS = 'viewBox="-122 -1512 244 772" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"';
const f = v => Math.round(v * 10) / 10;

function rysunek(kr, razy = 1, min = 0) { // ścieżki jednej krainy: obwódka i wypełnienie (w rogu grubsze, żeby było je widać)
  const kawalki = [];
  for (const [tor, a, b] of kr.tory) { if (kr.id == 'gardlo' && tor != 'p-gardlo') continue; const P = odcinekToru(tor, a, b).map(p => rzut(p, tor)); if (P.length > 1) kawalki.push(P) }
  const [w0, w1] = GR[kr.id].map(w => Math.max(min, w * razy)), rys = (kl, dod) => kawalki.map(P => {
    if (Math.abs(w0 - w1) < 2) return `<polyline class="${kl}" points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" stroke-width="${f((w0 + w1) / 2 + dod)}"/>`;
    return P.slice(1).map((p, i) => `<line class="${kl}" x1="${f(P[i][0])}" y1="${f(P[i][1])}" x2="${f(p[0])}" y2="${f(p[1])}" stroke-width="${f(w0 + (w1 - w0) * (i + .5) / (P.length - 1) + dod)}"/>`).join('');
  }).join('');
  return `<g data-mkr="${kr.id}" style="--k:${kr.k}">${rys('ob', 5)}${rys('wn', 0)}</g>`;
}
const SIEC = KOL.map(id => rysunek(KR[id])).join(''), SIEC_ROG = KOL.map(id => rysunek(KR[id], 1.45, 13)).join('');
const MASKA = r => `<g class="gra-tu"><circle class="puls" r="${r * 2.2}"/><g class="glowa"><ellipse cx="${-r * .95}" cy="${r * .2}" rx="${r * .48}" ry="${r * .95}" transform="rotate(28 ${-r * .95} ${r * .2})" class="ucho"/><ellipse cx="${r * .95}" cy="${r * .2}" rx="${r * .48}" ry="${r * .95}" transform="rotate(-28 ${r * .95} ${r * .2})" class="ucho"/><circle r="${r}" class="leb"/><circle cx="${-r * .34}" cy="${r * .02}" r="${r * .17}" class="oko"/><circle cx="${r * .34}" cy="${r * .02}" r="${r * .17}" class="oko"/></g></g>`;

export function mapa(okna, { tematy, skocz, krainaTeraz, dostepna }) {
  const rog = `<svg ${NS.replace(/viewBox="[^"]*"/, 'viewBox="-112 -1505 224 764"')}>${SIEC_ROG}${MASKA(30)}</svg>`;
  let ost = null, teraz = null, znaczniki = [];
  const zaznacz = svg => { const o = odkryte(), ma = new Set(BAZA.karty.filter(k => o[k.id]).map(k => k.kraina)), tu = krainaTeraz(); for (const g of svg.querySelectorAll('[data-mkr]')) { g.classList.toggle('byl', ma.has(g.dataset.mkr)); g.classList.toggle('tu', g.dataset.mkr == tu) } };
  const ustawZnacznik = () => { if (!ost) return; for (const g of znaczniki) if (g.isConnected) g.setAttribute('transform', `translate(${f(ost[0])} ${f(ost[1])})`) };
  /** p – [x, −z] (mm atlasu) z gry, opcjonalnie trzecia liczba: y */
  function pozycja(p) {
    let [x, z] = [p[0], -p[1]], y = p[2], tor = null;
    const kr = KR[krainaTeraz()]; if (kr && (y == null || kr.id == 'usta')) { let bd = 1e9; for (const [t] of kr.tory) for (const q of TORY[t] || []) { const d = (q[0] - x) ** 2 + (q[2] - z) ** 2 + (y != null ? (q[1] - y) ** 2 : 0); if (d < bd) { bd = d; tor = t; if (p[2] == null) y = q[1] } } }
    const n = rzut([x, y ?? -100, z], tor);
    if (ost && Math.abs(n[0] - ost[0]) + Math.abs(n[1] - ost[1]) < 1.5) return; ost = n; ustawZnacznik();
  }
  function otworz() {
    const el = e('div', 'gra-mapad w'), pudlo = e('div', 'gra-pudlo'), x = guzik('gra-x', IKONY.x, 'Zamknij mapę'), nagl = e('header', 'gra-nagl', '<h2 id="gra-mapa-t">Mapa przewodu</h2>'); nagl.append(x); el.setAttribute('aria-labelledby', 'gra-mapa-t');
    const o = odkryte(), tu = krainaTeraz(), cialo = e('div', 'gra-mapcialo');
    const kropki = BAZA.karty.filter(k => o[k.id]).map(k => { const p = naTorze(k.miejsce.tor, k.miejsce.s); if (!p) return ''; const [a, b] = rzut(p, k.miejsce.tor); return `<circle class="kr ${k.zr}" cx="${f(a)}" cy="${f(b)}" r="4.3"/>` }).join('');
    const brakuje = BAZA.karty.filter(k => k.zr == 'J' && !o[k.id]).map(k => { const p = naTorze(k.miejsce?.tor, k.miejsce?.s); if (!p) return ''; const [a, b] = rzut(p, k.miejsce.tor); return `<circle class="brak" cx="${f(a)}" cy="${f(b)}" r="3.4"/>` }).join('');
    cialo.innerHTML = `<div class="gra-plan"><svg ${NS}>${SIEC}${brakuje}${kropki}${MASKA(10)}</svg></div>`;
    const ul = e('ul');
    for (const kr of KRAINY) { const w = BAZA.karty.filter(k => k.kraina == kr.id && k.zr == 'J'), n = w.filter(k => o[k.id]).length, li = e('li'), b = guzik(dostepna(kr.id) ? '' : 'niedostepna', `<i style="background:${kr.k}"></i><span class="n">${kr.n}${kr.id == tu ? '<em>tu jesteś</em>' : dostepna(kr.id) ? '' : '<em class="nd">wkrótce</em>'}</span><span class="c">${!w.length ? '' : stanKrainy(kr.id)?.ok ? '✓' : `${n} z ${w.length}`}</span>`); b.dataset.kr = kr.id; if (kr.id == tu) b.setAttribute('aria-current', 'location'); b.setAttribute('aria-label', `${kr.n}, kuleczki ${n} z ${w.length}${kr.id == tu ? ', tu jesteś' : ''}. Skocz tam`); li.append(b); ul.append(li) }
    const leg = e('p', 'gra-legenda', `Dotknij nazwy, żeby tam przeskoczyć. <span><i class="J"></i>odkryte: Junqueira</span> <span><i class="B"></i>Bochenek</span> <span><i class="N"></i>kuleczki do zebrania</span>`); const bok = e('div', 'gra-mapbok'); if (tematy) { const T = listaTematow(), t = guzik('gra-mapa-tem', `<span>Światy zaliczone: ${T.filter(q => stanTematu(q).ok).length} z ${T.length}. Czego brakuje?</span>`); t.addEventListener('click', () => { okna.zamknij(win); tematy() }); bok.append(t); const s = tu && stanKrainy(tu); if (s && pytaniaWl() && start.pytania && !s.pyt && !s.trzeba) { const p = guzik('gra-mapa-tem nau-zolty', `<span>5 pytań ${s.t.z || ''}</span>` /* bez ikony: każdy svg w tym oknie dostaje znacznik maskotki */); p.addEventListener('click', () => start.pytania(s.t)); bok.append(p) } } if (jestCoPytac()) bok.append(e('div', 'nau-rozdz', paskiRozdzialow())); bok.append(ul); cialo.append(bok); pudlo.append(nagl, cialo, leg); el.append(pudlo);
    const win = okna.otworz({ el, nazwa: 'mapa', fokus: ul.querySelector('[aria-current]') || x, poZamknieciu: () => { znaczniki = znaczniki.filter(g => g.isConnected) } });
    const svg = cialo.querySelector('svg'); zaznacz(svg); znaczniki.push(svg.querySelector('.gra-tu')); ustawZnacznik();
    x.addEventListener('click', () => okna.zamknij(win));
    ul.addEventListener('click', ev => { const b = ev.target.closest('[data-kr]'); if (b) skocz(b.dataset.kr) });
    // dotknięcie kształtu na mapie wskazuje nazwę na liście
    svg.addEventListener('click', ev => { const g = ev.target.closest('[data-mkr]'); if (!g) return; const b = ul.querySelector(`[data-kr="${g.dataset.mkr}"]`); b.focus(); b.scrollIntoView({ block: 'nearest' }) });
    return win;
  }
  return {
    otworz, pozycja,
    wRogu(btn) { btn.innerHTML = rog; const svg = btn.firstChild; znaczniki.push(svg.querySelector('.gra-tu')); zaznacz(svg); ustawZnacznik(); return () => zaznacz(svg) }
  };
}
