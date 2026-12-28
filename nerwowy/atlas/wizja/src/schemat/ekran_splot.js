// Ekran: schemat splotu ramiennego. Dotknięcie nerwu, korzenia albo nazwy odcinka zostawia złote tylko jego nici; „Przetnij” pokazuje, co gaśnie.
import { rysuj, NERWY, KORZENIE } from './splot_ramienny.js'; import { h, ik, ZNAK, gora, guzik, doWybranego, miejsceNaKarte } from '../ui.js'; import { el } from './nici.js';
const seg = s => s === 'Th1' ? 'Th₁' : 'C' + '₀₁₂₃₄₅₆₇₈₉'[s[1]], zk = l => l ? l.charAt(0).toUpperCase() + l.slice(1) : l, pelna = s => s.replace(/^nn\. /, 'Nerwy ').replace(/^n\. /, 'Nerw ');
const laPelna = s => s.replace(/^nn\. /, 'nervi ').replace(/^n\. /, 'nervus ');
const ODC = { pg: ['Pień górny', 'truncus superior', 'z korzeni C5 i C6'], ps: ['Pień środkowy', 'truncus medius', 'przedłużenie C7'], pd: ['Pień dolny', 'truncus inferior', 'z korzeni C8 i Th1'], pb_: ['Pęczek boczny', 'fasciculus lateralis', 'z części przednich pnia górnego i środkowego'], pt: ['Pęczek tylny', 'fasciculus posterior', 'z części tylnych wszystkich trzech pni'], pp_: ['Pęczek przyśrodkowy', 'fasciculus medialis', 'z części przedniej pnia dolnego'] };
// zespoły porażeń: Bochenek, obwodowy, s. 39–40
const ZESP = {
  pg: ['Zespół górny (Erba-Duchenne’a)', ['m. naramienny', 'przednia grupa mięśni ramienia', 'niekiedy m. nadgrzebieniowy, m. obły mniejszy i m. odwracacz'], 'boczna strona ramienia i przedramienia', 'Ręka zwisa przywiedziona i nawrócona.'],
  ps: ['Zespół środkowy', ['słabsze prostowanie w łokciu', 'słabsze prostowniki ręki i palców'], 'wąski pas na grzbiecie przedramienia i ręki', 'Sam zdarza się rzadko – zwykle razem z pniem górnym albo dolnym.'],
  pd: ['Zespół dolny (Klumpkego)', ['mięśnie przedramienia i palców, zginacze bardziej niż prostowniki'], 'przyśrodkowa strona ramienia, przedramienia i ręki', 'Podobny do porażenia n. pośrodkowego i n. łokciowego naraz; ręka zasiniona, zmiany paznokci.'],
};
export function ekranSplot(host, { naPostaci, wroc } = {}) {
  const w = h('div', { class: 'warstwa kartka' }), pl = h('div', { class: 'warstwa plansza' }); const { svg, S } = rysuj(pl);
  const karta = h('aside', { class: 'karta mleko', 'aria-live': 'polite' }); let tryb = 'ogladaj';
  const noz = guzik('nozyczki', 'Przetnij', () => ustTryb(tryb === 'tnij' ? 'ogladaj' : 'tnij'), { 'aria-pressed': 'false' });
  w.append(pl, gora({ tytul: 'Splot ramienny', la: 'plexus brachialis', wroc, prawe: [noz, guzik('postac', 'Na postaci', () => naPostaci && naPostaci(stan.cel))] }), karta); host.append(w);
  const stan = { cel: null }; const zamknij = () => pokaz(null);
  const wiersz = (z, t, L) => L && L.length ? h('section', { class: 'co', html: ZNAK[z] }, h('h3', {}, t), h('ul', {}, L.map(x => h('li', {}, x)))) : null;
  const segm = L => h('div', { class: 'segmenty' }, L.map(s => h('b', { class: 's-z' + (KORZENIE.indexOf(s) + 1) }, seg(s))));
  function ustTryb(t) { tryb = t; noz.setAttribute('aria-pressed', t === 'tnij'); svg.classList.toggle('tnie', t === 'tnij'); pokaz(null); }
  function pokaz(co, wart) {
    svg.querySelectorAll('.wyb').forEach(e => e.classList.remove('wyb')); S.przetnij(null); stan.cel = co === 'cel' ? wart : null;
    if (!co) { S.wybierz(null); karta.classList.remove('jest'); pl.classList.remove('z-karta'); return; }
    if (tryb === 'tnij' && co !== 'cel') { const id = wart; S.wybierz(null); const { cale: pelne, czesc: cz } = S.przetnij(id, co === 'korzen' ? .4 : .55), Z = ZESP[id];
      napelnij(Z ? Z[0] : 'Przecięcie: ' + (ODC[id] ? ODC[id][0].toLowerCase() : 'korzeń ' + seg(id)), null, [Z ? wiersz('ruch', 'Nie działają', Z[1]) : null, Z ? wiersz('czucie', 'Gorzej czuje', [Z[2]]) : null, Z ? wiersz('brak', 'Jak to widać', [Z[3]]) : null, !Z && pelne.length ? wiersz('brak', 'Zostają bez włókien', pelne.map(c => NERWY[c].pl)) : null, !Z && cz.length ? wiersz('galaz', 'Tracą część włókien', cz.map(c => NERWY[c].pl)) : null], Z ? 's. 39–40' : null); return; }
    const f = co === 'cel' ? n => n.cel === wart : co === 'korzen' ? n => n.korzen === wart : n => n.droga.includes(wart); S.wybierz(f);
    const cele = new Set(S.o.nici.filter(f).map(n => n.cel)); svg.querySelectorAll('.cel').forEach(e => { const d = e.dataset; if (d.cel ? cele.has(d.cel) : d.korzen ? S.o.nici.some(n => f(n) && n.korzen === d.korzen) : co !== 'cel' || S.o.nici.some(n => f(n) && n.droga.includes(d.odcinek))) e.classList.add('wyb'); });
    if (co === 'cel') { const N = NERWY[wart]; napelnij(pelna(N.pl), laPelna(N.la), [segm(N.seg), N.uw && h('p', { class: 'uwaga' }, N.uw), wiersz('ruch', 'Porusza', N.m), wiersz('czucie', 'Czuje', N.sk)], 's. ' + N.str + (N.m.length ? ', 83–84' : ''), true); }
    else if (co === 'korzen') napelnij('Korzeń ' + seg(wart), 'radix plexus brachialis', [segm([wart]), wiersz('galaz', 'Włókna biegną do', [...cele].map(c => NERWY[c].pl))], 's. 36–37, 83–84');
    else { const o = ODC[wart]; napelnij(o[0], o[1], [segm([...new Set(S.o.nici.filter(f).map(n => n.korzen))].sort((a, b) => KORZENIE.indexOf(a) - KORZENIE.indexOf(b))), h('p', { style: 'margin:8px 0 0;font-size:15.5px;color:#3A2A5A' }, zk(o[2]) + '.'), wiersz('galaz', 'Włókna biegną do', [...cele].map(c => NERWY[c].pl))], 's. 36–38'); }
  }
  function napelnij(t, la, cz, str, przejdz) { karta.replaceChildren(h('button', { class: 'zamknij', 'aria-label': 'Zamknij', onclick: zamknij }, ik('zamknij')), h('h2', {}, t), ...(la ? [h('p', { class: 'la', lang: 'la' }, la)] : []), h('div', { class: 'tresc' }, cz.filter(Boolean), str && h('p', { class: 'zrodlo' }, 'Bochenek, ' + str)), ...(przejdz ? [h('div', { class: 'przejscia' }, h('button', { class: 'przejscie', onclick: () => naPostaci && naPostaci(stan.cel) }, ik('postac'), 'Pokaż na postaci'))] : [])); karta.classList.add('jest'); pl.classList.add('z-karta'); miejsceNaKarte(pl); doWybranego(pl, svg); }
  svg.addEventListener('click', e => { const g = e.target.closest('[data-cel],[data-korzen],[data-odcinek]'); if (!g) { zamknij(); return; } const d = g.dataset; d.korzen ? pokaz('korzen', d.korzen) : d.odcinek ? pokaz('odcinek', d.odcinek) : pokaz('cel', d.cel); });
  return { el: w, svg, S, pokaz, ustTryb };
}
