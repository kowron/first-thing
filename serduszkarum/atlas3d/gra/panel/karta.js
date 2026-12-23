// Karty: krótka (pojawia się sama i sama znika, jedna naraz, spokojna kolejka) i pełna po „Więcej”.
// Źródło widać od razu: Junqueira = fioletowa zakładka z komórką na zaokrąglonej karcie, Bochenek = zielona tabliczka z pinezką; zawsze w lewym górnym rogu, ze stroną.
import { e, guzik, esc, IKONY } from './pomoc.js';
import { jezyk, odkryte } from './magazyn.js';
import { BAZA, KR, preparatyKarty } from './dane.js';

export const strona = k => { const m = /^([IVX]+)\s+(.*)$/.exec(k.str || ''); return m ? `t. ${m[1]}, s. ${m[2]}` : (k.tom ? k.tom + (k.str ? ', ' : '') : '') + (k.str ? 's. ' + k.str : '') };
export const zrodlo = k => `<div class="zr">${IKONY[k.zr] || ''}${k.zr == 'J' ? 'Junqueira' : 'Bochenek'}<i>${esc(strona(k))}</i></div>`;
export const nazwa = k => { const la = jezyk() == 'la', v = (la ? k.la : k.en) || (la ? k.en : k.la), l = (la ? k.la : k.en) ? (la ? 'la' : 'en') : (la ? 'en' : 'la'); return v ? `<div class="ob"><span lang="${l}">${esc(v.replace(/^~/, ''))}</span></div>` : '' };

/** treść karty krótkiej */
export function kartaHTML(k, kol = null) { // kol = { nr, ile, reszta } – karta z kuleczki, z licznikiem kolejki
  const J = k.zr == 'J', c = `<button type="button" class="gra-zam" data-a="schowaj" aria-label="Schowaj kartę">${IKONY.x}</button><h3>${esc(k.t)}</h3>${nazwa(k)}<p>${esc(k.kr)}</p>${kol ? '<div class="gra-rzad">' : ''}${J && (k.wi || k.punkty || k.tab) ? '<button type="button" class="gra-wi" data-a="wiecej">Więcej<kbd>F</kbd></button>' : ''}${kol ? `<button type="button" class="gra-nast${kol.reszta ? ' ma' : ''}" data-a="dalej">${kol.reszta ? `Następna (${kol.reszta})` : 'Zamknij'}<kbd>Q</kbd></button></div>` : ''}`;
  return J ? `${zrodlo(k)}<div class="cialo">${c}</div>` : `<div class="cialo">${zrodlo(k)}${c}</div>`;
}
const chip = k => `<button type="button" class="gra-pasek" data-a="rozwin" aria-label="Rozwiń kartę: ${esc(k.t)}">${IKONY[k.zr] || ''}<span><b>${k.zr == 'J' ? 'Junqueira' : 'Bochenek'} · ${esc(strona(k))}</b>${esc(k.t)}</span></button>`;

/** kolejka kart w świecie. el = kontener; naRozwin() – gra liczy czas karty od nowa; wiecej(k) */
export function kolejkaKart(el, { zamrozone, szeroki, naRozwin, wiecej }) {
  const MIN = 4; // s – tyle karta zostaje, zanim zastąpi ją następna
  let zeb = [], spok = false, nr = 0; const kol = () => spok ? { nr, ile: nr + zeb.length, reszta: zeb.length } : null; // zebrane kuleczki czekające w kolejce
  let k = null, stan = 'brak', wiek = 0, czeka = null, trzyma = false, najechana = false;
  const czas = x => Math.min(20, Math.max(10, 6 + String(x.kr || '').split(/\s+/).length * .42)) * (szeroki() ? 1.4 : 1);
  function pelna() { stan = 'pelna'; wiek = 0; el.className = 'gra-karta w ' + k.zr; el.innerHTML = kartaHTML(k, kol()) }
  function pokaz(x, z = false) { spok = z; if (!z) { zeb = []; nr = 0 } k = x; czeka = null; najechana = false; el.className = 'gra-karta ' + k.zr; el.innerHTML = kartaHTML(k, kol()); void el.offsetWidth; pelna() }
  function dalej() { if (!zeb.length) return schowaj(); nr++; pokaz(zeb.shift(), true) }
  function zwin() { if (stan != 'pelna') return; const fok = el.contains(document.activeElement); stan = 'pasek'; wiek = 0; el.className = 'gra-karta w zw ' + k.zr; el.innerHTML = chip(k); if (fok) el.firstChild.focus({ preventScroll: true }) }
  function schowaj() { stan = 'brak'; k = null; zeb = []; spok = false; nr = 0; czeka = null; el.classList.remove('w') }
  el.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a == 'rozwin') { pelna(); naRozwin(); (el.querySelector('.gra-wi') || el.querySelector('.gra-zam'))?.focus({ preventScroll: true }) } else if (a == 'wiecej') wiecej(k); else if (a == 'dalej' || a == 'schowaj' && spok) dalej(); else if (a == 'schowaj') schowaj() });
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
    /** kuleczka zebrana: OD RAZU pokazuje swoją kartę (poprzednia jest w dzienniku) – użytkownik 23.12: „zebrałem 5 kuleczek z tą samą rzeczą” */
    zbierz(x) { if (spok && stan == 'pelna' && k.id == x.id) return; nr = spok && stan == 'pelna' ? nr + 1 : 1; zeb = []; pokaz(x, true) },
    dalej: () => { spok ? dalej() : schowaj() },
    /** odejście ze spokojnego miejsca: karta zwija się sama jak każda inna */
    odejdz() { if (!spok) return; spok = false; zeb = []; nr = 0; trzyma = false; wiek = 3; if (stan == 'pelna') el.innerHTML = kartaHTML(k) },
    obecna: () => k, schowaj, odswiez() { if (!k) return; el.innerHTML = stan == 'pasek' ? chip(k) : kartaHTML(k, kol()) }, zniszcz: () => clearInterval(zegar)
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
  const tab = k.tab ? `<div class="gra-tab" tabindex="0" role="region" aria-label="Tabela"><table>${k.tab.map((w, i) => `<tr>${w.map(c => i ? `<td>${esc(c)}</td>` : `<th scope="col">${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>` : '';
  const prep = k.zr == 'J' ? preparatyKarty(k).slice(0, 2).map(figura).join('') : '';
  const o = odkryte(), linki = lista(k.polacz).map(id => BAZA.po[id]).filter(Boolean).map(x => o[x.id] ? `<button type="button" class="gra-link ${x.zr}" data-a="karta" data-id="${esc(x.id)}">${IKONY[x.zr]}<span>${esc(x.t)}</span></button>` : `<button type="button" class="gra-link nie" data-a="karta" data-id="${esc(x.id)}"><i>?</i><span>Nieodkryte: ${esc(x.miejsce?.opis || KR[x.kraina]?.n)}</span></button>`).join('');
  return `${zrodlo(k)}<div class="cialo" tabindex="-1">${gdzie}<h2 id="gra-tyt">${esc(k.t)}</h2>${nazwa(k)}<p class="wstep">${esc(k.kr)}</p>${k.wi ? `<p>${esc(k.wi)}</p>` : ''}${k.punkty ? `<ul>${lista(k.punkty).map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${tab}${k.klin ? `<div class="gra-klin"><b>W klinice</b><p>${esc(k.klin)}</p></div>` : ''}${prep}${linki ? `<div class="gra-linki"><h3>Zobacz też</h3>${linki}</div>` : ''}</div>`;
}

/** powiększenie zdjęcia – podpis autorów i licencji zostaje widoczny */
export function zdjecie(okna, id) {
  const p = BAZA.preparaty.find(x => x.id == id); if (!p) return;
  const el = e('div', 'gra-lupa', figura(p)), x = guzik('gra-x', IKONY.x, 'Zamknij zdjęcie'); el.append(x); const img = el.querySelector('img'), pan = e('div', 'gra-pan'), zb = guzik('gra-zoom', '', 'Przybliż lub oddal zdjęcie'); zb.setAttribute('aria-pressed', 'false'); zb.append(img); pan.append(zb); el.querySelector('.gra-foto').replaceWith(pan);
  zb.addEventListener('click', () => { const d = zb.getAttribute('aria-pressed') != 'true'; zb.setAttribute('aria-pressed', d); pan.scrollLeft = d ? (pan.scrollWidth - pan.clientWidth) / 2 : 0; pan.scrollTop = d ? (pan.scrollHeight - pan.clientHeight) / 2 : 0 });
  const o = okna.otworz({ el, nazwa: 'zdjecie', fokus: x }); el.setAttribute('aria-label', p.t || 'Zdjęcie preparatu'); x.addEventListener('click', () => okna.zamknij(o));
}

/** okno pełnej karty. spis: lista id do przeglądania strzałkami; idz(k); zDziennika */
export function otworzKarte(okna, start, { spis = null, idz, zDziennika = false } = {}) {
  let k = start; const el = e('div', 'gra-arkusz w'), ar = e('article', 'gra-karta w'), x = guzik('gra-x', IKONY.x, 'Zamknij kartę'); el.setAttribute('aria-labelledby', 'gra-tyt'); el.append(ar);
  const stopka = e('div', 'gra-stopka'), poprz = guzik('gra-krok', IKONY.lewo, 'Poprzednie odkryte miejsce'), nast = guzik('gra-krok', IKONY.prawo, 'Następne odkryte miejsce');
  const tam = guzik('gra-druk', `${IKONY.idz}<span>Zabierz mnie tam</span>`), wroc = guzik('gra-glowny', zDziennika ? 'Wróć' : 'Wracam do spaceru'); wroc.dataset.a = 'zamknij';
  function rysuj() {
    const nie = !odkryte()[k.id] && !!BAZA.po[k.id]; ar.className = 'gra-karta w ' + (nie ? 'nie' : k.zr); ar.innerHTML = pelnaHTML(k, { nieodkryta: nie }); ar.append(x, stopka); stopka.textContent = '';
    const i = spis ? spis.indexOf(k.id) : -1; if (spis && spis.length > 1) { poprz.disabled = i <= 0; nast.disabled = i < 0 || i >= spis.length - 1; stopka.append(poprz) }
    // przy karcie, przy której właśnie stoimy, nie ma dokąd zabierać
    if (idz && BAZA.po[k.id] && (zDziennika || k.id != start.id)) stopka.append(tam);
    stopka.append(wroc); if (spis && spis.length > 1) stopka.append(nast);
    for (const img of ar.querySelectorAll('img')) img.addEventListener('error', () => img.closest('figure').classList.add('bez'), { once: true });
  }
  rysuj(); const o = okna.otworz({ el, nazwa: 'karta', fokus: wroc }); wroc.focus({ preventScroll: true });
  const przejdz = id => { k = BAZA.po[id]; if (!k) return; rysuj(); ar.querySelector('.cialo').focus({ preventScroll: true }) };
  x.addEventListener('click', () => okna.zamknij(o)); wroc.addEventListener('click', () => okna.zamknij(o)); tam.addEventListener('click', () => idz(k));
  poprz.addEventListener('click', () => { przejdz(spis[spis.indexOf(k.id) - 1]); (poprz.disabled ? nast : poprz).focus() }); nast.addEventListener('click', () => { przejdz(spis[spis.indexOf(k.id) + 1]); (nast.disabled ? poprz : nast).focus() });
  ar.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b) return; if (b.dataset.a == 'karta') przejdz(b.dataset.id); else if (b.dataset.a == 'foto') zdjecie(okna, b.dataset.id) });
  return o;
}
