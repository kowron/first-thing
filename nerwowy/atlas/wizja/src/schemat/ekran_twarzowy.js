// Ekran: drzewko nerwu twarzowego. Dotknięcie gałęzi zostawia jej włókna; „Przetnij” w dowolnym miejscu pnia pokazuje, czego zabraknie.
import { rysuj, GALEZIE, SKUTKI } from './nerw_twarzowy.js'; import { h, ik, ZNAK, gora, guzik, doWybranego, miejsceNaKarte } from '../ui.js';
export function ekranTwarzowy(host, { naPostaci, wroc } = {}) {
  const w = h('div', { class: 'warstwa kartka' }), pl = h('div', { class: 'warstwa plansza' }); const { svg, S, dod } = rysuj(pl); let tryb = 'ogladaj';
  const karta = h('aside', { class: 'karta mleko', 'aria-live': 'polite' }), noz = guzik('nozyczki', 'Przetnij', () => ustTryb(tryb === 'tnij' ? 'ogladaj' : 'tnij'), { 'aria-pressed': 'false' });
  w.append(pl, gora({ tytul: 'Nerw twarzowy', la: 'nervus facialis (VII)', wroc, prawe: [noz, guzik('postac', 'Na postaci', () => naPostaci && naPostaci('n7'))] }), karta); host.append(w);
  const wiersz = (z, t, L) => L && L.length ? h('section', { class: 'co', html: ZNAK[z] }, h('h3', {}, t), h('ul', {}, L.map(x => h('li', {}, x)))) : null;
  const karte = (t, la, cz, str) => { karta.replaceChildren(h('button', { class: 'zamknij', 'aria-label': 'Zamknij', onclick: () => pokaz(null) }, ik('zamknij')), h('h2', {}, t), ...(la ? [h('p', { class: 'la', lang: 'la' }, la)] : []), h('div', { class: 'tresc' }, cz.filter(Boolean), str && h('p', { class: 'zrodlo' }, 'Bochenek, s. ' + str))); karta.classList.add('jest'); pl.classList.add('z-karta'); miejsceNaKarte(pl); doWybranego(pl, svg); };
  function ustTryb(t) { tryb = t; noz.setAttribute('aria-pressed', t === 'tnij'); svg.classList.toggle('tnie', t === 'tnij'); pokaz(null); }
  function czysc() { S.przetnij(null); S.wybierz(null); dod.forEach(e => e.classList.remove('cicha', 'zgaszona')); svg.querySelectorAll('.cel-n').forEach(e => e.classList.remove('cichy')); }
  function pokaz(cel) {
    czysc(); if (!cel) { karta.classList.remove('jest'); pl.classList.remove('z-karta'); return; }
    S.wybierz(n => n.cel === cel); dod.forEach(e => e.classList.toggle('cicha', e.dataset.cel !== cel)); svg.querySelectorAll('.cel-n').forEach(e => e.classList.toggle('cichy', e.dataset.cel !== cel));
    const G = GALEZIE[cel]; karte(G.pl[0].toUpperCase() + G.pl.slice(1), G.la, [G.opis && h('p', { class: 'opis' }, G.opis), wiersz('ruch', 'Porusza', G.ruch), wiersz('czucie', 'Czuje', G.czucie), wiersz('gruczol', 'Pobudza', G.przyw)], G.str);
  }
  function tnij(id, t) {
    czysc(); const r = S.przetnij(id, t), c = r.cale, twarz = ['skron', 'jarz', 'polic', 'brzez', 'szyi'].filter(x => c.includes(x)), L = [];
    if (twarz.length) L.push(['ruch', 'Mięśnie wyrazowe', twarz.length === 5 ? SKUTKI.twarz[1] : GALEZIE[twarz[0]].ruch.join(', ')]); if (c.includes('struna')) L.push(['czucie', 'Smak i ślina', SKUTKI.struna[1] + '; słabsze wydzielanie ślinianek']); if (c.includes('strzem')) L.push(['ruch', 'M. strzemiączkowy', SKUTKI.strzem[1]]); if (c.includes('skal')) L.push(['gruczol', 'Łzy i nos', 'bez pobudzenia gruczołu łzowego; ' + SKUTKI.skal[1]]);
    if (!L.length) L.push(['ruch', 'Nie działa', c.flatMap(x => GALEZIE[x].ruch || []).join(', ')]);
    dod.forEach(e => e.classList.toggle('zgaszona', c.includes(e.dataset.cel) && !e.classList.contains('ton-wspol'))); svg.querySelectorAll('.cel-n').forEach(e => e.classList.toggle('cichy', !c.includes(e.dataset.cel)));
    karte('Czego zabraknie', null, L.map(([z, a, b]) => h('section', { class: 'co', html: ZNAK[z] }, h('h3', {}, a), h('p', {}, b))), '219–220');
  }
  /** najbliższe miejsce na pniu lub gałęzi */
  function najblizej(x, y) { let naj = [1e9]; for (const id in S.o.odcinki) { const q = S.o.odcinki[id]; q.P.forEach((p, i) => { const d = Math.max(0, Math.hypot(p[0] - x, p[1] - y) - q.szer / 2); if (d < naj[0]) naj = [d, id, i / (q.P.length - 1)]; }); } return naj; }
  svg.addEventListener('click', e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); if (tryb === 'tnij') { const n = najblizej(p.x, p.y); n[0] < 22 ? tnij(n[1], Math.min(.9, Math.max(.1, n[2]))) : pokaz(null); return; } const g = e.target.closest('[data-cel]'); pokaz(g ? g.dataset.cel : null); });
  return { el: w, svg, S, pokaz, tnij, ustTryb };
}
