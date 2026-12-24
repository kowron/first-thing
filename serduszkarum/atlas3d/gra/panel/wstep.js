// Pierwsze wejście: jedno zdanie, o co chodzi, i sterowanie na obrazku (kciuki albo klawisze). Żadnych zadań ani punktów.
import { e, guzik, IKONY } from './pomoc.js';

const kciuk = (x, y, obrot) => `<g transform="translate(${x} ${y}) rotate(${obrot})"><path d="M-13 62C-15 34-13 6-10-6C-8-16 8-16 10-6C13 8 16 30 16 62Z" fill="#ffd9a8" stroke="#8a4a3a" stroke-width="2"/><path d="M-6-9C-4-13 4-13 6-9C6-3 4 1 0 1C-4 1-6-3-6-9Z" fill="#fff0dc"/></g>`;
const DOTYK = `<svg viewBox="0 0 320 196" role="img" aria-label="Lewy kciuk chodzi, prawy kciuk się rozgląda, przycisk Skok na dole po prawej">
<rect x="6" y="6" width="308" height="184" rx="22" fill="#3b0f2a" stroke="#ffd9c4" stroke-opacity=".5" stroke-width="2"/>
<path d="M160 22V176" stroke="#ffd9c4" stroke-opacity=".3" stroke-width="2" stroke-dasharray="5 7"/>
<circle cx="78" cy="112" r="34" fill="#fff0e6" fill-opacity=".12" stroke="#fff0e6" stroke-opacity=".6" stroke-width="2.5"/>
<g stroke="#ffd45e" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M78 68v-10m-6 5l6-6 6 6M78 156v10m-6-5l6 6 6-6M34 112H24m5-6l-6 6 6 6M122 112h10m-5-6l6 6-6 6"/></g>
${kciuk(80, 118, -18)}
<g stroke="#ffd45e" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M200 96c10-18 46-22 62-6m-62 6l1-12m-1 12l11 1M262 90l-12-1m12 1l-1-12"/></g>
${kciuk(234, 114, 20)}
<circle cx="284" cy="160" r="21" fill="#fff0e6" fill-opacity=".2" stroke="#fff0e6" stroke-opacity=".8" stroke-width="2.5"/>
<g fill="#fff" font-size="14" font-weight="800" text-anchor="middle" font-family="inherit"><text x="80" y="35">chodzisz</text><text x="238" y="35">rozglądasz się</text><text x="284" y="165" font-size="12">Skok</text></g></svg>`;
const klaw = (x, y, t, s = 34) => `<rect x="${x}" y="${y}" width="${s}" height="32" rx="7" fill="#fff0e6" fill-opacity=".14" stroke="#fff0e6" stroke-opacity=".75" stroke-width="2"/><text x="${x + s / 2}" y="${y + 21}">${t}</text>`;
const KLAWISZE = `<svg viewBox="0 0 420 190" role="img" aria-label="WASD lub strzałki chodzą, mysz się rozgląda, spacja skacze, E wchodzi, F pokazuje więcej">
<rect x="4" y="4" width="412" height="182" rx="18" fill="#3b0f2a" stroke="#ffd9c4" stroke-opacity=".5" stroke-width="2"/>
<g fill="#fff" font-size="15" font-weight="800" text-anchor="middle" font-family="inherit">
${klaw(78, 30, 'W')}${klaw(40, 66, 'A')}${klaw(78, 66, 'S')}${klaw(116, 66, 'D')}<text x="95" y="118" font-size="13">chodzisz (albo strzałki)</text>
<g transform="translate(308 30)"><rect x="0" y="0" width="46" height="68" rx="23" fill="#fff0e6" fill-opacity=".14" stroke="#fff0e6" stroke-opacity=".75" stroke-width="2"/><path d="M23 0v24M0 26h46" stroke="#fff0e6" stroke-opacity=".75" stroke-width="2"/></g>
<path d="M290 64h-18m6-6l-7 6 7 6M372 64h18m-6-6l7 6-7 6" stroke="#ffd45e" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="331" y="118" font-size="13">rozglądasz się myszą</text>
${klaw(36, 134, 'spacja', 118)}<text x="178" y="155" font-size="13" text-anchor="start">skok</text>${klaw(234, 134, 'E')}<text x="276" y="155" font-size="13" text-anchor="start">wejdź</text>${klaw(332, 134, 'F')}<text x="374" y="155" font-size="13" text-anchor="start">więcej</text>
</g></svg>`;

export function oknoWstepu(okna, { dotyk, poZamknieciu }) {
  const el = e('div', 'gra-menu gra-wstep'), pudlo = e('div', 'gra-pudlo', `<h2 id="gra-wstep-t">Jesteś w środku!</h2><p class="zdanie">Spaceruj, dokąd chcesz. W spokojnych, jasnych miejscach zbieraj fioletowe kuleczki z opisami. Świat zaliczasz kompletem kuleczek i 5 pytaniami na koniec.</p><div class="obraz">${dotyk ? DOTYK : KLAWISZE}</div><div class="dwa"><span class="J">${IKONY.J}<b>Kuleczki: Junqueira</b> budowa tkanek</span><span class="B">${IKONY.B}<b>Tabliczki: Bochenek</b> anatomia</span></div>`);
  const b = guzik('gra-glowny', 'Ruszam'); pudlo.append(e('p', 'uwaga', 'Uważaj na kwas i żarłoczne komórki. Chcesz tylko oglądać? Włącz w ustawieniach „Spokojny spacer”.'), b); el.append(pudlo); el.setAttribute('aria-labelledby', 'gra-wstep-t');
  const o = okna.otworz({ el, nazwa: 'wstep', fokus: b, poZamknieciu }); b.addEventListener('click', () => okna.zamknij(o)); return o;
}
