// PAMIĘĆ: oddawanie paczek brył, których bieżąca okolica już nie potrzebuje. Sam atlas tego nie robi (student wraca do okolic, a paczka ma być gotowa);
// korzystają z tego miejsca, w których scena jest tylko małą planszą i przechodzi przez wiele okolic z rzędu – np. panel ryciny w notatkach działu.
import { KOL_BRYL } from './bryly.js';

export const Pamiec = {
  /** pierwszy numer, od którego w teksturze stanu mieści się „ile” kolejnych brył; dopóki nic nie oddano, to po prostu liczba brył */
  wolnyNr(ile) { let n = 0; for (const p of this.pakiB.slice().sort((a, b) => a.nr0 - b.nr0)) { if (p.nr0 - n >= ile) return n; n = Math.max(n, p.nr0 + p.ob.length); } return n; },
  /** zwalnia paczki brył i zdjęcia niepotrzebne w bieżącej okolicy, od najdawniej wczytanych, aż zostanie najwyżej „trojkatow”. Paczki wejścia zostają zawsze. Zwraca nazwy zwolnionych */
  oproznij(trojkatow = 0) {
    const sp = this.D.spis; if (!sp || this.utrata) return []; const potrzebna = n => { const p = sp.paczki[n] || {}; return sp.wejscie.includes(n) || (!!this.sk && (p.wlasne ? (p.id || []).some(id => this.potrzebna(id, n)) : !!p.b && this.K.wKadrze(p.b))); }, precz = []; let suma = this.pakiB.reduce((a, p) => a + p.nt, 0);
    for (const P of this.pakiB.slice()) if (suma > trojkatow && !potrzebna(P.nazwa)) {
      for (const o of P.ob) { const B = o.B; if (B.lod[P.lod] === o) { delete B.lod[P.lod]; B.zmLod = true; if (!B.lod.some(Boolean)) this.bl.delete(B.k); } for (let k = 0; k < KOL_BRYL * 4; k++) this.sB.ust(o.nr, k, 0); }
      P.zwolnij(); this.pakiB.splice(this.pakiB.indexOf(P), 1); this.gotowe.delete(P.nazwa); this.paczki.ob.delete(P.nazwa); suma -= P.nt; precz.push(P.nazwa);
    }
    for (const [n, Z] of this.zdjecia) if ((sp.paczki[n] || {}).ok !== this.okol) { this.gl.deleteTexture(Z.tex); this.zdjecia.delete(n); this.gotowe.delete(n); this.paczki.ob.delete(n); precz.push(n); }
    for (const [k, q] of this.napisy.M) if (q.B && !this.lodDla(q.B)) { q.el.remove(); this.napisy.M.delete(k); }                          // gasnące nazwy brył, których już nie ma
    if (precz.length) { this.napisy.kolK = null; this.napisy.trzeba = true; this.przelicz(); this.glebia.nieaktualna(); this.brud = true; this.zadanie(); } return precz;
  },
};
