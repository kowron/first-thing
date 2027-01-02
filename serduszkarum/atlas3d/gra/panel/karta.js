// Karty: krótka (pojawia się sama i sama znika, jedna naraz, spokojna kolejka) i pełna po „Więcej”.
// Źródło widać od razu: Junqueira = fioletowa zakładka z komórką na zaokrąglonej karcie, Bochenek = zielona tabliczka z pinezką; zawsze w lewym górnym rogu, ze stroną.
import { e, guzik, esc, IKONY } from './pomoc.js';
import { jezyk, odkryte } from './magazyn.js';
import { BAZA, KR, dzis, preparatyKarty } from './dane.js';

export const strona = k => { const m = /^([IVX]+)\s+(.*)$/.exec(k.str || ''); return m ? `t. ${m[1]}, s. ${m[2]}` : (k.tom ? k.tom + (k.str ? ', ' : '') : '') + (k.str ? 's. ' + k.str : '') };
export const zrodlo = k => `<div class="zr">${IKONY[k.zr] || ''}${k.zr == 'J' ? 'Junqueira' : 'Bochenek'}<i>${esc(strona(k))}</i></div>`;
export const nazwa = k => { const la = jezyk() == 'la', v = (la ? k.la : k.en) || (la ? k.en : k.la), l = (la ? k.la : k.en) ? (la ? 'la' : 'en') : (la ? 'en' : 'la'); return v ? `<div class="ob"><span lang="${l}">${esc(v.replace(/^~/, ''))}</span></div>` : '' };

/** długi tekst → akapity: najpierw podział autora (puste wiersze), potem co 2–3 zdania; skróty („np.”, „tzw.”, „m.in.”) nie kończą zdania */
const SKR = /(^|[\s(„])(np|tzw|ok|in|m\.in|tj|dr|prof|św|łac|ang|gr|ryc|tab|s|str|t|por|zob|zw|wg|lp|ww|jw|pt|ur|zm|n|v|a|r|m)\.$/i;
export function akapity(t) { const W = []; for (const a of String(t || '').split(/\n+/).map(x => x.trim()).filter(Boolean)) { if (a.length < 420) { W.push(a); continue } const Z = []; let b = 0; for (const m of a.matchAll(/[.!?]["”)]?\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ„])/g)) { const e_ = m.index + m[0].length; if (SKR.test(a.slice(0, m.index + 1))) continue; Z.push(a.slice(b, e_).trim()); b = e_ } Z.push(a.slice(b).trim()); let q = ''; const ile = Math.max(1, Math.round(a.length / 330)), cel = a.length / ile; for (const z of Z) { if (q && q.length + z.length * .5 > cel) { W.push(q); q = z } else q = q ? q + ' ' + z : z } if (q) W.push(q) } return W }
const P_ = (t, kl = '') => akapity(t).map(a => `<p${kl ? ` class="${kl}"` : ''}>${esc(a)}</p>`).join('');
/** punkt listy: „Nazwa – opis” ma pogrubioną nazwę */
const punkt = p => { const m = /^([^–:.]{2,44}?)( – |: )(.+)$/s.exec(p); return m && m[1].trim().split(/\s+/).length <= 5 ? `<b>${esc(m[1])}</b>${esc(m[2])}${esc(m[3])}` : esc(p) };

/** strzałka nad dolnym brzegiem przewijanego tekstu: „jest coś jeszcze”. Przy odpowiedziach mówi, ile ich zostało; przy karcie znika po pierwszym przewinięciu */
export const NIZEJ = `<div class="gra-nizej"><button type="button" data-a="nizej" tabindex="-1" aria-hidden="true"><span></span>${IKONY.dol}</button></div>`;
export function nizej(el, odp = false) { const t = el.querySelector('.tr'), b = el.querySelector('.gra-nizej'); if (!t || !b) return; const dno = t.scrollTop + t.clientHeight; let n = 0; if (odp) for (const q of t.querySelectorAll('.nau-o,.nau-w')) if (q.offsetTop - t.offsetTop + q.offsetHeight * .6 > dno) n++; b.classList.toggle('w', odp ? n > 0 : t.scrollTop < 8 && t.scrollHeight - dno > 24); b.querySelector('span').textContent = odp ? `jeszcze ${n}` : '' }
export const wDol = el => { const t = el.querySelector('.tr'); t?.scrollBy({ top: t.clientHeight * .8, behavior: 'smooth' }) };

/** wspólna treść pełnej karty: wstęp pogrubiony, akapity, punkty, tabela, ramka kliniczna, zdjęcia preparatów */
const tabela = t => t ? `<div class="gra-tab" tabindex="0" role="region" aria-label="Tabela"><table>${t.map((w, i) => `<tr>${w.map((c, j) => i ? `<td${w.length > 2 ? ` data-n="${esc(t[0][j])}: "` : ''}>${esc(c)}</td>` : `<th scope="col">${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>` : '';
/** akapity z nagłówkami: „## Nagłówek” w pierwszym wierszu akapitu [nauka] */
const W_ = t => String(t || '').split(/\n(?=##\s)/).map(c => { const m = /^\s*##\s*([^\n]+)\n?([\s\S]*)$/.exec(c); return m ? `<h4>${esc(m[1].trim())}</h4>${P_(m[2])}` : P_(c) }).join('');
const tresc = k => `${P_(k.kr, 'wstep')}${W_(k.wi)}${k.punkty ? `<ul>${lista(k.punkty).map(p => `<li>${punkt(p)}</li>`).join('')}</ul>` : ''}${tabela(k.tab)}${k.klin ? `<div class="gra-klin"><b>W klinice</b>${P_(k.klin)}</div>` : ''}${k.zr == 'J' ? preparatyKarty(k).slice(0, 2).map(figura).join('') : ''}`;
/** karta w świecie. Tabliczka Bochenka: krótka. Kuleczka (kol = { nowa, cofniete, wstecz, naprzod, licz }): od razu PEŁNA karta w prawie kwadratowym okienku z prawej (ok. 2/7 powierzchni ekranu; na telefonie tabela rozkłada się na wiersze „nagłówek: wartość”), przewijana palcem; świat stoi, dopóki gracz czyta (tematy.js), a obok dalej go widać i można się rozglądać */
export function kartaHTML(k, kol = null) {
  const zam = `<button type="button" class="gra-zam" data-a="schowaj" aria-label="Schowaj kartę">${IKONY.x}</button>`;
  if (kol?.powrot) return `${zrodlo(k)}<div class="cialo">${zam}<div class="gra-zn"><span>karta do pytania</span></div><div class="tr" tabindex="0" role="region" aria-label="Treść karty"><h2>${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}</div>${NIZEJ}<div class="gra-rzad"><button type="button" class="gra-glowny" data-a="schowaj">Wróć do pytania</button></div></div>`; // [nauka] karta oglądana z pytania
  if (!kol) { const c = `${zam}<h3>${esc(k.t)}</h3>${nazwa(k)}${P_(k.kr)}`; return k.zr == 'J' ? `${zrodlo(k)}<div class="cialo"><div class="tr">${c}</div>${k.wi || k.punkty || k.tab ? '<button type="button" class="gra-wi" data-a="wiecej">Więcej<kbd>F</kbd></button>' : ''}</div>` : `<div class="cialo">${zrodlo(k)}${c}</div>` }
  const zn = `<div class="gra-zn${kol.nowa ? ' nowa' : ''}">${kol.nowa ? '<b>+1</b>' : `<span>${kol.cofniete ? 'zebrana wcześniej' : 'już zebrana'}</span>`}${kol.licz ? `<i>${esc(kol.licz)}</i>` : ''}</div>`;
  return `${zrodlo(k)}<div class="cialo">${zam}${zn}<div class="tr" tabindex="0" role="region" aria-label="Treść karty"><h2>${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}</div>${NIZEJ}<div class="gra-rzad"><button type="button" class="gra-krok gra-cof" data-a="wstecz" aria-label="Poprzednio zebrana kuleczka"${kol.wstecz ? '' : ' disabled'}>${IKONY.lewo}</button><button type="button" class="gra-krok gra-cof" data-a="naprzod" aria-label="Następna zebrana kuleczka"${kol.naprzod ? '' : ' disabled'}>${IKONY.prawo}</button><button type="button" class="gra-glowny" data-a="schowaj">${kol.dalej == 'kolokwium' ? 'Dalej: kolokwium' : kol.dalej ? 'Dalej: pytanie' : 'Idę dalej'}<kbd>Q</kbd></button></div></div>`;
}
const chip = k => `<button type="button" class="gra-pasek" data-a="rozwin" aria-label="Rozwiń kartę: ${esc(k.t)}">${IKONY[k.zr] || ''}<span><b>${k.zr == 'J' ? 'Junqueira' : 'Bochenek'} · ${esc(strona(k))}</b>${esc(k.t)}</span></button>`;

/** kolejka kart w świecie. el = kontener; naRozwin() – gra liczy czas karty od nowa; wiecej(k) */
export function kolejkaKart(el, { zamrozone, szeroki, naRozwin, wiecej, foto, bedzie = () => '', dalej }) {
  const kl = () => k.zr + (spok ? ' cala' : ''); // cala = pełna karta z kuleczki, panel z prawej
  const MIN = 4; // s – tyle karta zostaje, zanim zastąpi ją następna
  // karty z kuleczek w kolejności zbierania (na początku: ostatnie z zapisu), nr = ta na ekranie; gracz cofa się do poprzednich
  let spok = false, zebr = null, nr = -1, nowa = false, licz = ''; const lista_ = () => zebr ||= Object.entries(odkryte()).filter(([id]) => BAZA.po[id]?.zr == 'J').sort((a, b) => a[1] - b[1]).slice(-30).map(([id]) => BAZA.po[id]);
  const kol = () => spok ? { nowa: nowa && nr == zebr.length - 1, cofniete: nr < zebr.length - 1, wstecz: nr > 0, naprzod: nr < zebr.length - 1, licz: nr == zebr.length - 1 ? licz : '', dalej: bedzie() } : null;
  let k = null, stan = 'brak', wiek = 0, czeka = null, trzyma = false, najechana = false;
  const czas = x => Math.min(20, Math.max(10, 6 + String(x.kr || '').split(/\s+/).length * .42)) * (szeroki() ? 1.4 : 1);
  function pelna() { stan = 'pelna'; wiek = 0; el.className = 'gra-karta w ' + kl(); el.innerHTML = kartaHTML(k, kol()); nizej(el) }
  function pokaz(x, z = false) { spok = z; k = x; czeka = null; najechana = false; el.className = 'gra-karta ' + kl(); void el.offsetWidth; pelna() }
  /** wymiana karty na oczach gracza: stara odjeżdża (kopia), nowa wjeżdża z drugiej strony i raz rozbłyska – widać, że to inna karta. kier: 1 = nowa, −1 = cofnięcie */
  function wymien(x, kier) { const byla = stan == 'pelna' && k && k.id != x.id; if (byla) { const d = el.cloneNode(true), w = el.scrollTop; d.removeAttribute('aria-live'); d.setAttribute('aria-hidden', 'true'); d.setAttribute('inert', ''); for (const b of d.querySelectorAll('[id]')) b.removeAttribute('id'); d.classList.add(kier > 0 ? 'odL' : 'odP'); el.after(d); d.scrollTop = w; setTimeout(() => d.remove(), 420) } pokaz(x, true); el.scrollTop = 0; el.classList.remove('wjP', 'wjL'); void el.offsetWidth; el.classList.add(kier > 0 ? 'wjP' : 'wjL') }
  function krok(d) { const n = nr + d; if (!spok || n < 0 || n >= zebr.length) return; nr = n; wymien(zebr[n], d); naRozwin() }
  function zwin() { if (stan != 'pelna') return; const fok = el.contains(document.activeElement); stan = 'pasek'; wiek = 0; el.className = 'gra-karta w zw ' + k.zr; el.innerHTML = chip(k); if (fok) el.firstChild.focus({ preventScroll: true }) }
  function schowaj() { stan = 'brak'; k = null; spok = false; czeka = null; el.classList.remove('w') }
  el.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a == 'nizej') wDol(el); else if (a == 'foto') foto?.(ev.target.closest('[data-id]').dataset.id); else if (a == 'rozwin' && k.zr == 'J') wiecej(k, zebr?.map(q => q.id)); else if (a == 'rozwin') { pelna(); naRozwin(); (el.querySelector('.gra-wi') || el.querySelector('.gra-zam'))?.focus({ preventScroll: true }) } else if (a == 'wiecej') wiecej(k); else if (a == 'wstecz' || a == 'naprzod') { krok(a == 'wstecz' ? -1 : 1); el.querySelector(`[data-a="${a}"]:not(:disabled)`)?.focus({ preventScroll: true }) } else if (a == 'schowaj') { const kul = spok; schowaj(); if (kul) dalej?.() } });
  el.addEventListener('scroll', () => nizej(el), true);
  el.addEventListener('pointerenter', ev => { if (ev.pointerType == 'mouse') najechana = true }); el.addEventListener('pointerleave', () => { najechana = false });
  el.addEventListener('focusin', ev => { if (ev.target.matches(':focus-visible')) najechana = true }); el.addEventListener('focusout', ev => { if (!el.contains(ev.relatedTarget)) najechana = false });
  let ost = performance.now();
  const zegar = setInterval(() => {
    const t = performance.now(), dt = Math.min(1, (t - ost) / 1000); ost = t; if (stan == 'brak' || zamrozone() || document.hidden) return; wiek += dt; if (spok) return; // karta z kuleczki czeka na gracza
    if (czeka && wiek >= MIN) pokaz(czeka);
    else if (stan == 'pelna' && !najechana && (wiek >= czas(k) || (!trzyma && wiek >= 6))) zwin();
    else if (stan == 'pasek' && !najechana && wiek >= (trzyma ? 30 : 9)) schowaj();
  }, 250);
  return {
    /** gra: x – karta w zasięgu, null – maskotka odeszła */
    ustaw(x) {
      if (!x) { trzyma = false; czeka = null; return } if (spok && stan == 'pelna') return; // zebranej kuleczki nie zastępuje tabliczka z drogi
      const puszczona = !trzyma; trzyma = true;
      if (!k) pokaz(x); else if (k.id == x.id) { czeka = null; if (puszczona && stan == 'pasek') pelna() } else if (puszczona || stan == 'pasek' || wiek >= MIN) pokaz(x); else czeka = x;
    },
    /** kuleczka zebrana: OD RAZU pokazuje swoją kartę (użytkownik 23.12: „zebrałem 5 kuleczek z tą samą rzeczą”); poprzednie zostają pod strzałką wstecz. o = { nowa, licz: „Gardło: 3 z 9” } */
    zbierz(x, o = {}) { const L = lista_(); nowa = !!o.nowa; licz = o.licz || ''; if (spok && stan == 'pelna' && k.id == x.id) return; const i = L.findIndex(q => q.id == x.id); if (i >= 0) L.splice(i, 1); L.push(x); nr = L.length - 1; wymien(x, 1) },
    wstecz: () => krok(-1), naprzod: () => krok(1),
    /** karta z kuleczki na ekranie → lista zebranych do przeglądania w pełnym oknie */
    spis: () => spok ? zebr.map(q => q.id) : null,
    /** odejście ze spokojnego miejsca: karta zwija się do paska; dotknięcie paska otwiera ją znowu w całości */
    odejdz() { if (!spok) return; if (stan == 'pelna') zwin(); spok = false; trzyma = false; wiek = 0 },
    /** kółko myszy przy schwytanym kursorze przewija otwartą kartę z kuleczki; false = nie ma czego przewijać */
    przewin(d) { const t = spok && stan == 'pelna' && el.querySelector('.tr'); if (!t) return false; t.scrollBy({ top: d, behavior: 'smooth' }); return true },
    obecna: () => k, schowaj, odswiez() { if (!k) return; el.innerHTML = stan == 'pasek' ? chip(k) : kartaHTML(k, kol()); nizej(el) }, zniszcz: () => clearInterval(zegar)
  };
}

const lista = v => [].concat(v || []);
function figura(p) {
  const src = /^(data:|https?:|\/)/.test(p.plik || '') ? p.plik : BAZA.baza + p.plik, podpis = p.podpis || 'M. Brzozowa-Zasada, M. Michalski, Ł. Mielańczyk, A. Piecuch, „Przewodnik do ćwiczeń z histologii. Semestr I”, ŚUM Katowice 2023, CC BY 4.0';
  const info = [p.narzad_na_zdjeciu && `Na zdjęciu: ${p.narzad_na_zdjeciu}`, p.barwienie && !/^nie podano/i.test(p.barwienie) && `Barwienie: ${p.barwienie}`, p.powiekszenie && !/^nie podano/i.test(p.powiekszenie) && `Powiększenie: ${p.powiekszenie}`].filter(Boolean);
  return `<figure class="gra-prep"><button type="button" class="gra-foto" data-a="foto" data-id="${esc(p.id)}" aria-label="Powiększ zdjęcie preparatu"><img src="${esc(src)}" alt="Preparat histologiczny: ${esc(p.t || p.id)}" loading="lazy"${p.szer && p.wys ? ` width="${+p.szer}" height="${+p.wys}"` : ''}></button><figcaption><b>${esc(p.t || 'Preparat')}</b>${info.map(x => `<span class="co">${esc(x)}</span>`).join('')}${p.co_widac ? `<p>${esc(p.co_widac)}</p>` : ''}<small>${p.ryc ? `ryc. ${esc(p.ryc)}${p.strona ? ', s. ' + esc(p.strona) : ''} · ` : ''}${esc(podpis)}</small></figcaption></figure>`;
}
/** wnętrze pełnej karty (źródło + przewijana treść). nieodkryta: tylko miejsce */
export function pelnaHTML(k, { nieodkryta = false } = {}) {
  const kr = KR[k.kraina]?.n || '', gdzie = k.miejsce?.opis ? `<div class="gra-gdzie">${IKONY.idz}<span>${esc(kr)}${kr ? ' · ' : ''}${esc(k.miejsce.opis)}</span></div>` : '';
  if (nieodkryta) return `<div class="zr nie">Nieodkryte miejsce</div><div class="cialo" tabindex="-1">${gdzie}<h2 id="gra-tyt">To miejsce czeka na odkrycie</h2><p>${k.zr == 'J' ? 'W spokojnym miejscu obok leży kuleczka z opisem. Zbierz ją, a karta się otworzy.' : 'Opis pojawi się sam, gdy maskotka tam dojdzie.'}</p></div>`;
  const o = odkryte(), linki = [...new Set(lista(k.polacz).map(dzis))].filter(id => id != k.id).map(id => BAZA.po[id]).filter(Boolean).map(x => o[x.id] ? `<button type="button" class="gra-link ${x.zr}" data-a="karta" data-id="${esc(x.id)}">${IKONY[x.zr]}<span>${esc(x.t)}</span></button>` : `<button type="button" class="gra-link nie" data-a="karta" data-id="${esc(x.id)}"><i>?</i><span>Nieodkryte: ${esc(x.miejsce?.opis || KR[x.kraina]?.n)}</span></button>`).join('');
  return `${zrodlo(k)}<div class="cialo" tabindex="-1">${gdzie}<h2 id="gra-tyt">${esc(k.t)}</h2>${nazwa(k)}${tresc(k)}${linki ? `<div class="gra-linki"><h3>Zobacz też</h3>${linki}</div>` : ''}</div>`;
}

/** powiększenie zdjęcia – podpis autorów i licencji zostaje widoczny */
export function zdjecie(okna, id) {
  const p = BAZA.preparaty.find(x => x.id == id); if (!p) return;
  const el = e('div', 'gra-lupa', figura(p)), x = guzik('gra-x', IKONY.x, 'Zamknij zdjęcie'); el.append(x); const img = el.querySelector('img'), pan = e('div', 'gra-pan'), zb = guzik('gra-zoom', '', 'Przybliż lub oddal zdjęcie'); zb.setAttribute('aria-pressed', 'false'); zb.append(img); pan.append(zb); el.querySelector('.gra-foto').replaceWith(pan);
  zb.addEventListener('click', () => { const d = zb.getAttribute('aria-pressed') != 'true'; zb.setAttribute('aria-pressed', d); pan.scrollLeft = d ? (pan.scrollWidth - pan.clientWidth) / 2 : 0; pan.scrollTop = d ? (pan.scrollHeight - pan.clientHeight) / 2 : 0 });
  const o = okna.otworz({ el, nazwa: 'zdjecie', fokus: x }); el.setAttribute('aria-label', p.t || 'Zdjęcie preparatu'); x.addEventListener('click', () => okna.zamknij(o));
}

/** okno pełnej karty. spis: lista id do przeglądania strzałkami; idz(k); zDziennika */
export function otworzKarte(okna, start, { spis = null, idz, zDziennika = false, wroc: nw = '' } = {}) {
  let k = start; const el = e('div', 'gra-arkusz w'), ar = e('article', 'gra-karta w'), x = guzik('gra-x', IKONY.x, 'Zamknij kartę'); el.setAttribute('aria-labelledby', 'gra-tyt'); el.append(ar);
  const stopka = e('div', 'gra-stopka'), poprz = guzik('gra-krok', IKONY.lewo, 'Poprzednie odkryte miejsce'), nast = guzik('gra-krok', IKONY.prawo, 'Następne odkryte miejsce');
  const tam = guzik('gra-druk', `${IKONY.idz}<span>Zabierz mnie tam</span>`), wroc = guzik('gra-glowny', nw || (zDziennika ? 'Wróć' : 'Wracam do spaceru')); wroc.dataset.a = 'zamknij';
  function rysuj() {
    const nie = !odkryte()[k.id] && !!BAZA.po[k.id]; ar.className = 'gra-karta w ' + (nie ? 'nie' : k.zr); ar.innerHTML = pelnaHTML(k, { nieodkryta: nie }); ar.append(x, stopka); stopka.textContent = '';
    const i = spis ? spis.indexOf(k.id) : -1; if (spis && spis.length > 1) { poprz.disabled = i <= 0; nast.disabled = i < 0 || i >= spis.length - 1; stopka.append(poprz) }
    // przy karcie, przy której właśnie stoimy, nie ma dokąd zabierać
    if (idz && BAZA.po[k.id] && (zDziennika || k.id != start.id)) stopka.append(tam);
    stopka.append(wroc); if (spis && spis.length > 1) stopka.append(nast);
    for (const img of ar.querySelectorAll('img')) img.addEventListener('error', () => img.closest('figure').classList.add('bez'), { once: true });
  }
  rysuj(); const o = okna.otworz({ el, nazwa: 'karta', fokus: wroc }); wroc.focus({ preventScroll: true });
  const przejdz = id => { const q = BAZA.po[id]; if (!q) return; const w = spis && spis.indexOf(q.id) < spis.indexOf(k.id); k = q; rysuj(); ar.classList.remove('wjP', 'wjL'); void ar.offsetWidth; ar.classList.add(w ? 'wjL' : 'wjP'); ar.querySelector('.cialo').focus({ preventScroll: true }) };
  x.addEventListener('click', () => okna.zamknij(o)); wroc.addEventListener('click', () => okna.zamknij(o)); tam.addEventListener('click', () => idz(k));
  poprz.addEventListener('click', () => { przejdz(spis[spis.indexOf(k.id) - 1]); (poprz.disabled ? nast : poprz).focus() }); nast.addEventListener('click', () => { przejdz(spis[spis.indexOf(k.id) + 1]); (nast.disabled ? poprz : nast).focus() });
  ar.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b) return; if (b.dataset.a == 'karta') przejdz(b.dataset.id); else if (b.dataset.a == 'foto') zdjecie(okna, b.dataset.id) });
  return o;
}
