// Napisy i znaki na ekranie: wskaźnik osłonki, „syczenie” przy brzegach, kierunek zagrożenia, znak zapisu, zdanie po przegranej, pytanie „dalej czy od początku”.
// Czas liczy gra (krok), więc pauza zatrzymuje wszystko.
import { e, guzik, esc, IKONY } from '../panel/pomoc.js'; import css from '../wyzwania.css'; const { max, min, abs, sin, cos } = Math;
const KROPLA = '<svg viewBox="0 0 24 28" aria-hidden="true" focusable="false"><path d="M12 1.5C15.500 7.500 21 12 21 17.800a9 9 0 0 1-18 0C3 12 8.500 7.500 12 1.500z" fill="#f2fffa" stroke="#0f5c55" stroke-width="1.6"/><path d="M7.200 18.500a5 5 0 0 0 3.600 4.600" fill="none" stroke="#5cc7b2" stroke-width="2.2" stroke-linecap="round"/></svg>';
export function ekran(G, { tel }) {
  const st = document.createElement('style'); st.textContent = css; G.append(st); const syk = e('div', 'wyz-syk'), mg = e('div', 'wyz-mgla'), czuj = e('div', 'wyz-czuj'), osl = e('div', 'wyz-osl', `${KROPLA}<div class="tor"><i></i></div>`), zap = e('div', 'wyz-zapis', '<i></i>zapisane'), ka = e('section', 'gra-karta wyz-karta J'), pod = e('div', 'wyz-podp'); pod.setAttribute('role', 'status'); let podT = 0; osl.setAttribute('role', 'meter'); osl.setAttribute('aria-label', 'Osłonka śluzowa'); osl.setAttribute('aria-valuemin', 0); osl.setAttribute('aria-valuemax', 100); ka.setAttribute('role', 'status');
  const win = G.querySelector('.gra-win'); (win || G.firstChild).after(syk, czuj, mg); const pas = e('div', 'wyz-pasek'); pas.append(osl, zap); (G.querySelector('.gra-gora') || G).after(pas); G.append(ka, pod); const wyp = osl.querySelector('i'); let zapT = 0, karT = 0, vO = 1, ostA = -1, sO = 0, cO = 0, mO = 0;
  const zgas = () => { karT = 0; ka.classList.remove('w'); G.classList.remove('wyz-mowi') }; ka.addEventListener('click', zgas);
  let zdejmij = null;
  return {
    wskaznik(v, widac, zle) { osl.classList.toggle('w', widac); osl.classList.toggle('zle', zle); vO += (v - vO) * .2; if (abs(v - vO) < .004) vO = v; wyp.style.transform = `scaleX(${max(.0, vO).toFixed(3)})`; const a = Math.round(v * 10) * 10; if (a != ostA) { ostA = a; osl.setAttribute('aria-valuenow', a) } },
    /** kłąb pary dookoła bąbelka; x, y = miejsce maskotki na ekranie (0–1), wlocie: chowa przyciski */
    mgla(m, x, y, r, wLocie) { m = m < .01 ? 0 : +m.toFixed(3); if (m != mO) { mO = m; mg.style.opacity = m; G.classList.toggle('wyz-w-locie', wLocie) } if (m) { mg.style.setProperty('--x', (x * 100).toFixed(1) + '%'); mg.style.setProperty('--y', (y * 100).toFixed(1) + '%'); mg.style.setProperty('--r', r.toFixed(0) + 'px') } else if (G.classList.contains('wyz-w-locie') != wLocie) G.classList.toggle('wyz-w-locie', wLocie) },
    syk(a) { a = a < .01 ? 0 : +a.toFixed(2); if (a != sO) { sO = a; syk.style.opacity = a } },
    /** kier: kąt względem widoku (0 = przed kamerą, + w prawo) */
    czuj(s, kier) { s = s < .02 ? 0 : +s.toFixed(2); if (s) czuj.style.transform = `translate(${(sin(kier) * 50).toFixed(1)}%,${(-cos(kier) * 50).toFixed(1)}%)`; if (s != cO) { cO = s; czuj.style.opacity = s } },
    podpowiedz(t) { pod.textContent = t; pod.classList.add('w'); podT = 5.5 },
    znakZapisu() { zapT = 1.9; zap.classList.add('w') },
    karta(z) { ka.className = 'gra-karta wyz-karta ' + (z.zr || 'J'); ka.innerHTML = `<div class="zr">${IKONY[z.zr] || IKONY.J}${z.zr == 'B' ? 'Bochenek' : 'Junqueira'}<i>s. ${esc(z.str)}</i></div><div class="cialo"><button type="button" class="gra-zam" aria-label="Schowaj">${IKONY.x}</button><h3>${esc(z.t)}</h3><p>${esc(z.kr)}</p></div>`; void ka.offsetWidth; ka.classList.add('w'); G.classList.add('wyz-mowi'); podT = 0; pod.classList.remove('w'); karT = 30 },
    kartaCzas(t) { karT = t },
    krok(dt) { if (podT > 0 && (podT -= dt) <= 0) pod.classList.remove('w'); if (zapT > 0 && (zapT -= dt) <= 0) zap.classList.remove('w'); if (karT > 0 && (karT -= dt) <= 0) zgas() },
    /** wybrane: maskotkę upuszczono w konkretnym miejscu (z atlasu) */
    pytanie(gdzie, wybrane, f) {
      const o = e('div', 'gra-okno gra-menu wyz-pyt'), p = e('div', 'gra-pudlo waskie', `<h2 id="wyz-pyt-t">Wracamy do spaceru?</h2><p>Ostatni punkt zapisu${gdzie ? ': <b>' + esc(gdzie) + '</b>' : ''}. Odkryte karty czekają w dzienniku.</p>`), c = e('div', 'gra-przyciski'), a = guzik('gra-glowny', 'Dalej od punktu zapisu'), b = guzik('', wybrane ? 'Tutaj, gdzie jestem' : 'Od początku'); c.append(a, b); p.append(c); o.append(p); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-labelledby', 'wyz-pyt-t'); G.append(o);
      const kl = ev => { if (ev.key == 'Tab') { ev.preventDefault(); (document.activeElement == a ? b : a).focus() } else if (ev.key == 'Escape') { ev.preventDefault(); wyb(true) } else if (ev.key == 'Enter' || ev.code == 'Space') { ev.stopPropagation(); return } ev.stopPropagation() }, wyb = d => { removeEventListener('keydown', kl, true); o.remove(); f(d) }; addEventListener('keydown', kl, true); zdejmij = () => removeEventListener('keydown', kl, true); a.addEventListener('click', () => wyb(true)); b.addEventListener('click', () => wyb(false)); setTimeout(() => a.focus({ preventScroll: true }), 0);
    },
    zniszcz() { zdejmij?.(); /* gra zamknięta przy otwartym pytaniu: klawisze wracają do atlasu */ for (const x of [st, syk, mg, czuj, pas, ka, pod]) x.remove() },
  };
}
