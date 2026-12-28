// Napisy na scenie: zawsze w wolnym miejscu po bokach, bez ramek; cienka linia prowadzi do kropki na strukturze.
// Limity (jedna i druga strona razem): telefon 4 / 5, tablet 7 / 8, komputer 10 / 14 – pierwsza liczba na wejściu do okolicy, druga po zbliżeniu.
const NS = 'http://www.w3.org/2000/svg';
export class Podpisy {
  constructor(S, host, { klik } = {}) { this.S = S; this.klik = klik; this.w = document.createElement('div'); this.w.className = 'podpisy'; this.svg = document.createElementNS(NS, 'svg'); this.w.append(this.svg); host.append(this.w); this.E = new Map(); this.lista = []; this.prawy = 0; S.sluch.push(() => this.ustaw()); }
  /** lista: [{id, t, la, p:[x,y,z] | fn, s: ±1 | 0, kl}] */
  pokaz(lista) { this.lista = lista; const zyje = new Set(lista.map(l => l.id)); for (const [id, e] of this.E) if (!zyje.has(id)) { e.b.classList.add('znika'); e.g.classList.add('znika'); this.E.delete(id); setTimeout(() => { e.b.remove(); e.g.remove(); }, 260); }
    for (const l of lista) { let e = this.E.get(l.id); if (!e) { const b = document.createElement('button'); b.className = 'podpis ' + (l.kl || ''); b.innerHTML = `<span>${l.t}</span>` + (l.la ? `<i lang="la">${l.la}</i>` : ''); b.addEventListener('click', () => this.klik && this.klik(l.id, l)); const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'odn ' + (l.kl || '')); g.innerHTML = '<path class="t"/><path/><circle r="4"/>'; this.svg.append(g); this.w.append(b); e = { b, g, y: null }; this.E.set(l.id, e); } e.l = l; e.szer = e.b.offsetWidth; e.wys = e.b.offsetHeight; }
    this.ustaw(true); }
  ustaw() {
    const S = this.S, W = S.w - this.prawy, L = [[], []], tel = S.w < 700, mar = tel ? 10 : 26; if (!this.lista.length) return; const sr = S.w * (.5 + S.prz.x);
    for (const l of this.lista) { const e = this.E.get(l.id); if (!e) continue; const p = S.rzut(...l.p); e.a = p; const poza = p[0] < 4 || p[0] > W - 4 || p[1] < 4 || p[1] > S.h - 4; e.b.classList.toggle('poza', poza); e.g.classList.toggle('poza', poza); if (poza) continue; const osx = l.s ? 0 : S.rzut(0, l.p[1], l.p[2])[0]; L[(l.s || 0) < 0 || !l.s && p[0] < osx - 4 ? 0 : 1].push(e); }
    // za dużo po jednej stronie: skrajne lewe przechodzą na lewą
    const lim = tel ? 5 : 7; if (L[1].length > lim && !this.lista[0].s) { L[1].sort((a, b) => a.a[0] - b.a[0]); L[0].push(...L[1].splice(0, L[1].length - lim)); }
    for (const k of [0, 1]) { const A = L[k].sort((a, b) => a.a[1] - b.a[1]), odst = tel ? 5 : 9; if (!A.length) continue; let y = 0; const T = A.map(e => Math.max(this.gora || 84, Math.min(S.h - 30, e.a[1])));
      for (let it = 0; it < 24; it++) for (let i = 1; i < A.length; i++) { const m = (A[i].wys + A[i - 1].wys) / 2 + odst, d = T[i] - T[i - 1]; if (d < m) { const q = (m - d) / 2; T[i - 1] -= q; T[i] += q; } if (T[0] < (this.gora || 84)) T[0] = this.gora || 84; }
      const mx = this.kol ? this.kol(k, W, A) : k ? W - mar : mar;
      A.forEach((e, i) => { const x = this.kol ? mx : k ? mx - e.szer : mx, yy = T[i]; e.b.style.transform = `translate(${Math.round(this.kol && !k ? x - e.szer : x)}px, ${Math.round(yy - e.wys / 2)}px)`; e.b.classList.toggle('lewy', !k && !!this.kol); const xe = this.kol ? (k ? x - 8 : x + 8) : k ? x - 8 : x + e.szer + 8, zl = xe + (k ? -16 : 16); const d = `M${xe} ${yy}H${zl}L${e.a[0].toFixed(1)} ${e.a[1].toFixed(1)}`; for (const q of e.g.children) if (q.tagName === 'path') q.setAttribute('d', d); else { q.setAttribute('cx', e.a[0].toFixed(1)); q.setAttribute('cy', e.a[1].toFixed(1)); } }); }
  }
}
