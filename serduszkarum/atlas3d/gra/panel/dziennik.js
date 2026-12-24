// Dziennik odkrytych miejsc: wszystkie karty wzdłuż drogi przez przewód. Odkryte można czytać i powtarzać, nieodkryte pokazują tylko miejsce.
import { e, guzik, esc, bez, IKONY } from './pomoc.js';
import { czytaj, zapisz, odkryte, jezyk } from './magazyn.js';
import { BAZA, KRAINY } from './dane.js';
import { otworzKarte, strona } from './karta.js';
import { tematy as listaTematow, stanTematu, stanKrainy } from './tematy.js';
import { stanKarty as umie, jestCoPytac } from './nauka-stan.js'; import { paskiRozdzialow } from './nauka-widok.js'; // [nauka]

const stan = { zr: '', tylko: false, q: '', otwarte: new Set() }; // filtry zostają między otwarciami
const tresc = k => bez([k.t, k.la, k.en, k.kr, k.wi, [].concat(k.punkty || []).join(' '), k.klin, k.tab?.flat().join(' ')].join(' '));

export function dziennik(okna, { idz, krainaTeraz, tematy, powtorka }) {
  const el = e('div', 'gra-dz'), pudlo = e('div', 'gra-pudlo'), ostatnio = czytaj('dziennik', 0); el.append(pudlo); el.setAttribute('aria-labelledby', 'gra-dz-t');
  const x = guzik('gra-x', IKONY.x, 'Zamknij dziennik'), nagl = e('header', 'gra-nagl', `<h2 id="gra-dz-t">Dziennik miejsc</h2><span class="gra-licz" aria-live="polite"></span>`); if (tematy) { const T = listaTematow(), b = guzik('gra-tl gra-tl-dz', `<i></i>Tematy: ${T.filter(t => stanTematu(t).ok).length} z ${T.length}`, 'Tematy: czego brakuje i gdzie'); b.addEventListener('click', () => { okna.zamknij(win); tematy() }); nagl.insertBefore(b, nagl.lastChild) } nagl.append(x);
  const narz = e('div', 'gra-narz', `<label class="gra-szukaj">${IKONY.lupa}<input type="search" placeholder="Szukaj, np. kosmki" aria-label="Szukaj w dzienniku" autocomplete="off" spellcheck="false" enterkeyhint="search"></label><div class="gra-seg" role="group" aria-label="Źródło"><button type="button" data-zr="">Wszystkie</button><button type="button" data-zr="J">${IKONY.J}Junqueira</button><button type="button" data-zr="B">${IKONY.B}Bochenek</button></div><div class="gra-narz2"><button type="button" class="gra-ptaszek" data-tylko aria-pressed="false">Tylko odkryte</button><button type="button" class="gra-powtorka">${IKONY.dziennik}Przeglądaj karty</button></div>`); if (powtorka && jestCoPytac()) { const ileP = Object.keys(odkryte()).filter(id => BAZA.po[id]?.zr == 'J').length, p = guzik('gra-glowny nau-pow', `${IKONY.graj}<span>Powtórka${ileP < 10 ? '' : ': 10 pytań'}</span>`); p.addEventListener('click', powtorka); const r = e('div', 'nau-rozdz', paskiRozdzialow()); r.append(p); narz.prepend(r) }
  const spisEl = e('div', 'gra-spis'); spisEl.tabIndex = -1; pudlo.append(nagl, narz, spisEl);
  const inp = narz.querySelector('input'), licz = nagl.querySelector('.gra-licz'), powt = narz.querySelector('.gra-powtorka');
  inp.value = stan.q;
  let o_ = odkryte();
  const slowa = () => bez(stan.q).split(/\s+/).filter(Boolean); // każde słowo osobno, w dowolnej kolejności
  const pasuje = k => { if (stan.zr && k.zr != stan.zr || stan.tylko && !o_[k.id]) return false; const l = slowa(); if (!l.length) return true; const h = o_[k.id] ? tresc(k) : bez(k.miejsce?.opis + ' ' + KRAINY.find(q => q.id == k.kraina)?.n); return l.every(w => h.includes(w)) };
  const kolejne = () => BAZA.karty.filter(k => o_[k.id] && pasuje(k)).map(k => k.id);

  function pozycja(k) {
    const jest = o_[k.id], b = guzik('gra-poz ' + (jest ? k.zr : 'nie'));
    b.dataset.id = k.id;
    if (jest) { const nowe = jest > ostatnio && ostatnio; b.innerHTML = `<span class="zn">${IKONY[k.zr]}</span><span class="tx"><b>${esc(k.t)}${nowe ? '<em>nowe</em>' : ''}</b><span>${esc(k.kr)}</span><small>${k.zr == 'J' ? 'Junqueira' : 'Bochenek'} · ${esc(strona(k))}${(s => s == 2 ? ' · <i class="nau-um">umiem</i>' : s == 1 ? ' · <i class="nau-pr">do powtórki</i>' : '')(k.zr == 'J' ? umie(k.id) : 0)}</small></span>` }
    else b.innerHTML = `<span class="zn">?</span><span class="tx"><span>${esc(k.miejsce?.opis || 'gdzieś na drodze')}</span><small>nieodkryte</small></span>`;
    return b;
  }
  function rysuj() {
    o_ = odkryte(); const szuka = !!stan.q.trim(), gora = spisEl.scrollTop; spisEl.textContent = '';
    const wZr = BAZA.karty.filter(k => !stan.zr || k.zr == stan.zr), ile = wZr.filter(k => o_[k.id]).length; licz.innerHTML = `<b>${ile}</b> z ${wZr.length} odkrytych`;
    let razem = 0;
    for (const kr of KRAINY) {
      const wszystkie = wZr.filter(k => k.kraina == kr.id), widac = wszystkie.filter(pasuje); if (!widac.length) continue; razem += widac.length;
      const wJ = wszystkie.filter(k => k.zr == 'J'), wB = wszystkie.filter(k => k.zr != 'J'), ma = L => `${L.filter(k => o_[k.id]).length} z ${L.length}`;
      const n = wszystkie.filter(k => o_[k.id]).length, otw = szuka || stan.otwarte.has(kr.id), sek = e('section', 'gra-kraina'), h = e('h3'), b = guzik('gra-krain', `<i style="background:${kr.k}"></i><span class="n">${kr.n}${kr.id == krainaTeraz() ? '<em>tu jesteś</em>' : ''}${(q => q?.ok && wJ.length ? '<em class="zal">temat zaliczony</em>' : '')(stanKrainy(kr.id))}</span><span class="c">${wJ.length ? `kuleczki ${ma(wJ)}` : `tabliczki ${ma(wB)}`}${wJ.length && wB.length ? `<small>tabliczki ${ma(wB)}</small>` : ''}</span>${IKONY.dol}<span class="pas"><span style="width:${100 * n / wszystkie.length}%;background:${kr.k}"></span></span>`);
      b.setAttribute('aria-expanded', otw); b.dataset.kr = kr.id; h.append(b); sek.append(h);
      if (otw) { const ul = e('ul'); for (const k of widac) { const li = e('li'); li.append(pozycja(k)); ul.append(li) } sek.append(ul) }
      spisEl.append(sek);
    }
    if (!razem) spisEl.append(e('p', 'gra-pusto', stan.tylko && !ile ? 'Jeszcze nic nie ma. Przespaceruj się – opisy zapisują się tu same.' : 'Nic nie pasuje. Spróbuj innego słowa.'));
    for (const b2 of narz.querySelectorAll('[data-zr]')) b2.setAttribute('aria-pressed', b2.dataset.zr == stan.zr);
    narz.querySelector('[data-tylko]').setAttribute('aria-pressed', stan.tylko); powt.disabled = !kolejne().length; spisEl.scrollTop = gora;
  }
  narz.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; if (b.dataset.zr != null) stan.zr = b.dataset.zr; else if (b.hasAttribute('data-tylko')) stan.tylko = !stan.tylko; else if (b == powt) { const s = kolejne(); if (s.length) pokazKarte(s[0], s); return } rysuj() });
  let czek = 0; inp.addEventListener('input', () => { clearTimeout(czek); czek = setTimeout(() => { stan.q = inp.value; spisEl.scrollTop = 0; rysuj() }, 120) });
  function pokazKarte(id, spis) { otworzKarte(okna, BAZA.po[id], { spis, idz, zDziennika: true }).poZamknieciu = () => { rysuj(); spisEl.querySelector(`[data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }) } }
  spisEl.addEventListener('click', ev => {
    const kr = ev.target.closest('[data-kr]'), p = ev.target.closest('[data-id]');
    if (kr) { const id = kr.dataset.kr; stan.otwarte.has(id) ? stan.otwarte.delete(id) : stan.otwarte.add(id); rysuj(); spisEl.querySelector(`[data-kr="${id}"]`)?.focus({ preventScroll: true }) }
    else if (p) pokazKarte(p.dataset.id, o_[p.dataset.id] ? kolejne() : null);
  });
  // pierwsze otwarcie: rozwinięta kraina, w której stoi maskotka
  const tu = krainaTeraz(); if (tu) stan.otwarte.add(tu); else if (!stan.otwarte.size) stan.otwarte.add(KRAINY[0].id);
  rysuj(); const win = okna.otworz({ el, nazwa: 'dziennik', fokus: x, poZamknieciu: () => zapisz('dziennik', Math.floor(Date.now() / 1000)) }); x.addEventListener('click', () => okna.zamknij(win)); zapisz('nowe', 0);
  const sek = spisEl.querySelector(`[data-kr="${tu}"]`)?.closest('section'); if (sek) spisEl.scrollTop = sek.offsetTop - spisEl.offsetTop;
  return win;
}
