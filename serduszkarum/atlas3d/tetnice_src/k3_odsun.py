"""KONTROLA-3: rozsuwanie naczyń, które się przenikają. odsun(R, (id, strona, cz), [(plik|None, id, strona, cz), …]) przesuwa oś pierwszego naczynia od przeszkód (None = ten sam region);
początek zostaje na rodzicu, koniec też, jeśli ma tam zespolenie (koniec=False: koniec może się przesunąć)."""
import json, numpy as np
from tetnice import T3, rowno
from scipy.ndimage import gaussian_filter1d
def _os(c): return np.array(c['os'], float).reshape(-1, 3), np.array(c['r'], float)
def odsun(R, kto, od, zapas=.35, sigma=5., ile=40, koniec=True, wol=0.):
    """wol = tyle mm od początku nie ruszać (wspólne odejście)"""
    c = next(c for c in R.n if (c['id'], c['str'], c['cz']) == kto); P, r = _os(c); P0 = P.copy(); PR = []
    for f, i, s, cz in od:
        N = R.n if f is None else json.load(open(f'{T3}/tetnice/{f}.json'))['nacz']; x = [n for n in N if n['id'] == i and n['cz'] == cz and (n['str'] == s or n['str'] == 'L' and s == 'P' and n.get('lustro', True))]
        if not x: print('odsun: brak', i, s, cz); continue
        Q, q = _os(x[0]); Q = Q*([-1, 1, 1] if x[0]['str'] != s else [1, 1, 1]); G = rowno(Q, .8); PR.append((G, np.interp(np.linspace(0, 1, len(G)), np.linspace(0, 1, len(q)), q)))
    d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; krok = d[-1]/max(len(P)-1, 1); w = np.clip((d-wol)/max(4., krok*2), 0, 1)*(np.clip((d[-1]-d)/6, 0, 1) if koniec else 1)
    for _ in range(ile):
        U = np.zeros_like(P)
        for G, g in PR:
            D = P[:, None]-G[None]; L = np.linalg.norm(D, axis=2); e = L-g[None]; j = e.argmin(1); a = np.arange(len(P)); br = r+g[j]+zapas-L[a, j]; m = (br > 0)&(w > .05)
            if m.any():
                k = int(np.argmax(np.where(m, br, -9))); n = D[k, j[k]]; t = P[min(k+1, len(P)-1)]-P[max(k-1, 0)]; n = n-t*(n@t)/max(t@t, 1e-9)                    # kierunek z miejsca największego zbliżenia, w poprzek osi
                if np.linalg.norm(n) < .15: n = np.cross(t, G[min(j[k]+1, len(G)-1)]-G[max(j[k]-1, 0)])
                n = n/max(np.linalg.norm(n), 1e-9); U[m] = np.maximum(br[m], 0)[:, None]*n
        if np.linalg.norm(U, axis=1).max() < .05: break
        V = gaussian_filter1d(U, max(.8, sigma/krok), axis=0, mode='nearest'); V *= np.linalg.norm(U, axis=1).max()/max(np.linalg.norm(V, axis=1).max(), 1e-9); P = P+V*w[:, None]*.7
    T = np.diff(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; k = np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1))).max() if len(P) > 2 else 0
    print('odsun', *kto, 'przesunięcie do %.1f mm, zgięcie %.0f°' % (np.linalg.norm(P-P0, axis=1).max(), k)); c['os'] = [round(float(x), 2) for x in P.ravel()]
def kikuty(R, r_min=.65, r_max=4.):
    """tępe końce: gdy pień wystaje grubym kikutem za ostatnie rozwidlenie, krótki kikut jest ucinany w miejscu rozwidlenia, a dłuższy (i koniec bez żadnych gałęzi) zwęża się jak zwykła gałązka"""
    A = [(c, *_os(c)) for c in R.n]; kon = np.array([q[i] for _, q, _ in A for i in (0, -1)])
    for n, (c, P, r) in enumerate(A):
        if not r_min < r[-1] < r_max: continue
        inne = np.concatenate([Q[::1] for m, (_, Q, _) in enumerate(A) if m != n and np.linalg.norm(Q-P[-1], axis=1).min() < 8] or [np.zeros((0, 3))])
        dz = [int(np.linalg.norm(P-Q[0], axis=1).argmin()) for m, (o, Q, q) in enumerate(A) if m != n and np.linalg.norm(P-Q[0], axis=1).min() < .06 and q[0] > .33*r[-1] and not (o.get('plec') and c.get('plec') and o['plec'] != c['plec'])]
        if dz and max(dz) >= len(P)-1: continue                                          # coś przedłuża koniec
        if len(inne) and np.linalg.norm(inne-P[-1], axis=1).min() < 1.6 and not (dz and max(dz) >= len(P)-3): continue            # zespolenie
        j = max(dz) if dz else 0; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; reszta = d[-1]-d[j]
        if dz and reszta < max(6., 3.2*r[-1]) and j > 2: P, r = P[:j+1], r[:j+1]; co = 'ucięty kikut %.1f mm' % reszta
        else:
            z = max(d[j], d[-1]*.45); f = np.clip((d-z)/max(d[-1]-z, 1e-6), 0, 1); cel = max(.36, .42*r[j if dz else int(len(r)*.45)]); r = np.minimum(r, r*(1-f)+cel*f); co = 'zwężony do %.2f' % r[-1]
        if co[0] == 'u' or c['r'][-1]-r[-1] > .15: print('kikuty', c['id'], c['str'], c['cz'], co)
        c['os'] = [round(float(x), 2) for x in P.ravel()]; c['r'] = [round(float(x), 2) for x in r]
