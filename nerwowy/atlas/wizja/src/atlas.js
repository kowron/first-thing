// WZORZEC ATLASU: jedna strona, na której da się przejść całą drogę: postać → okolica → nerw → schemat → z powrotem.
import { ekranPostac } from './ekran_postac.js'; import { ekranSplot } from './schemat/ekran_splot.js'; import { ekranTwarzowy } from './schemat/ekran_twarzowy.js'; import { ekranDroga } from './schemat/ekran_droga.js'; import { ekranSpis } from './ekran_spis.js'; import { ekranMozgowie } from './ekran_mozgowie.js'; import { ekranOko } from './ekran_oko.js'; import { przygotuj } from './przejscie.js'; import { h } from './ui.js';
export async function atlas(host, { dane = 'dane/', motyw = 'dzien' } = {}) {
  const E = {}, A = { E }; let akt = null, zajety = false; const krotko = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const widoczny = (id, t = true) => { const e = E[id]; if (e) e.el.style.visibility = t ? '' : 'hidden'; };
  /** zwykła zmiana ekranu: krótkie przenikanie */
  async function pokaz(id, po) { if (akt === id) { po && po(E[id]); return; } const stary = akt; akt = id; if (!E[id]) await zrob(id); const n = E[id].el; host.append(n); widoczny(id); n.style.transition = 'none'; n.style.opacity = 0; po && po(E[id]); n.getBoundingClientRect(); n.style.transition = 'opacity .32s'; n.style.opacity = 1; setTimeout(() => { if (stary && akt === id) widoczny(stary, false); }, 340); location.hash = id; }
  async function zrob(id) {
    const wroc = () => pokaz('postac'), op = { dane, motyw, wroc, naPostaci: c => naPostac(id, c) };
    if (id === 'postac') E.postac = await ekranPostac(host, { dane, motyw, schemat: naSchemat, zmysly: () => pokaz('oko'), mozg: () => pokaz('mozgowie'), wroc: () => {} });
    if (id === 'splot') E.splot = ekranSplot(host, op); if (id === 'vii') E.vii = ekranTwarzowy(host, op); if (id === 'droga') E.droga = ekranDroga(host, op); if (id === 'spis') E.spis = ekranSpis(host, { ...op, otworz: x => pokaz(x) });
    if (id === 'mozgowie') E.mozgowie = await ekranMozgowie(host, { ...op, droga: () => pokaz('droga') }); if (id === 'oko') E.oko = await ekranOko(host, { ...op, uklad: () => pokaz('postac') });
  }
  const czekaj = ms => new Promise(r => setTimeout(r, ms)), CEL = { ms: 'n-mskorny', pach: 'n-pachowy', prom: 'n-promieniowy', po: 'n-posrodkowy', lok: 'n-lokciowy', skp: 'n-sk-prz-przed', skr: 'n-sk-prz-ram', grzb: 'n-grzb-lop', podob: 'n-podobojcz', nadl: 'n-nadlop', dlugi: 'n-piers-dl', pb: 'n-piers-b', pp: 'n-piers-p', podl: 'n-podlop-g', pgrz: 'n-piers-grzb' };
  const plynnie = (S, czas, f) => new Promise(r => { const t0 = performance.now(), g = t => { const k = Math.min(1, (t - t0) / czas); f(k); if (k >= 1) r(); return k < 1; }; S.anim.add(g); S.odrysuj(); });
  /** ROZWINIĘCIE: nerw odkleja się od ciała, rozplata na nici i kładzie jako schemat */
  async function naSchemat(id, cel) {
    if (id !== 'splot' || krotko) { const co = id === 'splot' ? 'splot' : id; await pokaz(co, e => id === 'splot' && cel && setTimeout(() => e.pokaz('cel', cel), 60)); return; } if (zajety) return; zajety = true;
    const P = E.postac, S = P.S; if (!E.splot) { await zrob('splot'); } widoczny('splot', false); await P.doRozwiniecia(); const Z = przygotuj(S, P.D); Z.ustaw(0); P.znikaj(true); await plynnie(S, 2100, k => { P.cialo(1 - Math.min(1, k * 2.2)); Z.ustaw(k); }); const e = E.splot.el; host.append(e); E.splot.pokaz(null); e.style.transition = 'none'; e.style.opacity = 0; widoczny('splot'); e.getBoundingClientRect(); e.style.transition = 'opacity .3s'; e.style.opacity = 1; await czekaj(330); widoczny('postac', false); Z.usun(); akt = 'splot'; location.hash = 'splot'; zajety = false; if (cel) E.splot.pokaz('cel', cel);
  }
  async function naPostac(skad, cel) {
    if (skad !== 'splot' || krotko || !E.postac) { await pokaz('postac', e => { if (skad === 'vii') { e.okolica('glowa', 0); e.wybierz('n7', { lot: false }); } else if (cel && CEL[cel]) { e.okolica('splot-ramienny', 0); e.wybierz(CEL[cel], { lot: false }); } }); return; } if (zajety) return; zajety = true;
    const P = E.postac, S = P.S; E.splot.pokaz(null); await czekaj(360); widoczny('postac'); await P.doRozwiniecia(true); const Z = przygotuj(S, P.D); P.znikaj(true); P.cialo(0); Z.ustaw(1); await czekaj(60); const e = E.splot.el; host.insertBefore(P.el, e); e.style.transition = 'opacity .25s'; e.style.opacity = 0; await czekaj(260); widoczny('splot', false); await plynnie(S, 1900, k => { Z.ustaw(1 - k); P.cialo(Math.max(0, k * 2 - 1)); }); Z.usun(); P.znikaj(false); akt = 'postac'; location.hash = 'postac'; zajety = false; if (cel && CEL[cel]) P.wybierz(CEL[cel], { lot: false }); else P.napisy();
  }
  Object.assign(A, { pokaz, naSchemat, naPostac, get akt() { return akt; } }); const start = location.hash.slice(1); await pokaz(['splot', 'vii', 'droga', 'spis', 'mozgowie', 'oko'].includes(start) ? start : 'postac'); if (akt === 'postac' && !krotko && !new URLSearchParams(location.search).has('bez')) E.postac.wzrost(); return A;
}
