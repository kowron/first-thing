// WZORNIKI – przejścia barw i cienie wspólne dla wszystkich schematów. Rysowane raz, w niewidocznym SVG na stronie, więc otwarcie kolejnego schematu ich nie powiela.
// Odwołanie: fill="url(#sch-g-zwoj)". Własny wzornik schematu (maska, przycięcie) powstaje w jego rysunku, z identyfikatorem z R.id('nazwa').
import { el } from './nici.js';
const kula = (id, ...c) => `<radialGradient id="sch-g-${id}" cx=".36" cy=".28" r=".82">${c.map(([o, b]) => `<stop offset="${o}" stop-color="${b}"/>`).join('')}</radialGradient>`;
const pas = (id, x1, y1, x2, y2, ...c) => `<linearGradient id="sch-${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${c.map(([o, b]) => `<stop offset="${o}" stop-color="${b}"/>`).join('')}</linearGradient>`;
const pole = (id, a, b, c) => pas('p-' + id, 0, 0, .3, 1, [0, a], [c ? .5 : 1, b], ...(c ? [[1, c]] : []));
const cien = (id, dy, st, kr, zap) => `<filter id="sch-f-${id}" x="-${zap}%" y="-${zap}%" width="${100 + 2 * zap}%" height="${110 + 2 * zap}%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${st}" flood-color="#4A2E88" flood-opacity="${kr}"/></filter>`;
const TRESC = [
  // kule: zwój i jądro (ametyst) albo jądro w barwie czynności
  kula('zwoj', [0, '#F4EEFC'], [.28, '#C5B0EA'], [.7, '#8F72C9'], [1, '#5F4296']), kula('ruch', [0, '#FCE6EA'], [.3, '#EE8FA4'], [.72, '#C42B55'], [1, '#861437']), kula('czucie', [0, '#E6F0FC'], [.3, '#8FB8EE'], [.72, '#2C6BC9'], [1, '#163F86']),
  kula('pw', [0, '#FFF0DF'], [.3, '#F9BE86'], [.72, '#E57A18'], [1, '#A24E07']), kula('ws', [0, '#E2F6EF'], [.3, '#83D0B7'], [.72, '#1F9470'], [1, '#0D5A43']),
  // porcelana, kość, rdzeń, tętnica
  pas('g-porc', 0, 0, .35, 1, [0, '#FFFFFF'], [.5, '#F3EEFA'], [1, '#D5C8EA']), pas('g-kosc', 0, 0, .5, 1, [0, '#FDFBFF'], [.55, '#EFE8F8'], [1, '#D9CCEC']), pas('g-ametyst', 0, 0, 1, .25, [0, '#7A5CB8'], [.35, '#B49CE2'], [.55, '#A58AD9'], [1, '#5E4196']), pas('g-tetnica', 0, 0, 0, 1, [0, '#F6D3D6'], [.3, '#FBE9EA'], [1, '#DDA0A8']),
  // znaki na końcu nici: wrzecionko, kropla, płatek
  pas('g-miesien', 0, 0, 1, 0, [0, '#F08CA4'], [.4, '#DC4B71'], [1, '#A8234A']), pas('g-gruczol', 0, 0, 1, 1, [0, '#FFC287'], [.5, '#F08C2E'], [1, '#C45F08']), pas('g-skora', 0, 0, 0, 1, [0, '#86B3F0'], [.5, '#4384DC'], [1, '#245BB0']),
  // pola na płytkach przekrojów
  pole('plyta', '#FFFFFF', '#F8F4FC', '#E9E0F5'), pole('sz', '#D3C3EE', '#B49FDD'), pole('sz2', '#E4DAF5', '#CDBCEA'), pole('szH', '#CDBBEC', '#A98FD8'), pole('cz', '#9CC1F3', '#5E95E2'), pole('ru', '#EE8BA3', '#D04A70'), pole('pw', '#FAC08A', '#EE8F37'), pole('ws', '#A9DECB', '#4DB595'), pole('pl', '#C9ECF5', '#86CADF'), pole('ci', '#6F5798', '#3F2A63'), pole('wl', '#FBEBC4', '#EFCB7C'), pole('rubin', '#E2BBD3', '#B987B4'),
  pas('p-bok', 0, 0, 1, 0, [0, '#C3B1E0'], [.35, '#EDE5F7'], [.6, '#DDD0EF'], [1, '#B29DD6']),
  ...[['ruch', '#E0456D', '#C42B55'], ['czucie', '#5B97E6', '#2C6BC9'], ['wspol', '#3DB994', '#1F9470'], ['przyw', '#F59B45', '#D96A0B'], ['z2', '#F8D37C', '#E9A92B']].map(([n, a, b]) => `<radialGradient id="sch-d-${n}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`),
  cien('cien', 3, 3.2, .28, 60), cien('cien2', 7, 9, .22, 20),     // zapas wokół kształtu: przy małych kulach cień nie może się urywać na brzegu prostokąta
  // wgłębienie: cień wewnątrz kształtu (kanał kostny, jama)
  '<filter id="sch-f-wglab" filterUnits="userSpaceOnUse" x="0" y="0" width="1280" height="800"><feOffset dx="0" dy="3" in="SourceAlpha" result="o"/><feGaussianBlur stdDeviation="3" in="o" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="c"/><feFlood flood-color="#4A2E88" flood-opacity=".5"/><feComposite in2="c" operator="in" result="d"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="d"/></feMerge></filter>',
].join('');
/** dba o to, żeby wspólne wzorniki były na stronie (raz, także po zamknięciu i ponownym otwarciu atlasu) */
export function wzorniki() {
  if (document.getElementById('sch-wzorniki')) return;
  const s = el('svg', { id: 'sch-wzorniki', width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false', style: 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none' }); el('defs', {}, s).innerHTML = TRESC; document.body.appendChild(s);
}
