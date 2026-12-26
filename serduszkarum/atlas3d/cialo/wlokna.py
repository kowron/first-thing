"""Współrzędne włókien mięśnia na wierzchołkach: u (0–1 wzdłuż przebiegu od przyczepu do przyczepu), a, b (położenie w przekroju, stałe wzdłuż włókna), s (ścięgno 0–1)."""
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sl
from siatki import _cot, skladowe
def _odl(A, z):
    from scipy.sparse.csgraph import dijkstra; return dijkstra(A, directed=False, indices=z, min_only=True)
def _graf(v, t):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); s = np.unique(np.sort(e, 1), axis=0); w = np.linalg.norm(v[s[:, 0]]-v[s[:, 1]], axis=1)+1e-6; return sp.csr_matrix((w, (s[:, 0], s[:, 1])), shape=(len(v),)*2)
def wlokna(v, t, os_=None, sciegna=(1, 1), prog=.40, srodek=False, brz=None):
    """os_: kierunek ogólny (gdy najdłuższy wymiar bryły nie jest kierunkiem włókien) albo None"""
    n = len(v); A = _graf(v, t); c = v.mean(0); w, E = np.linalg.eigh(np.cov((v-c).T)); d = E[:, 2] if os_ is None else np.asarray(os_, float)/np.linalg.norm(os_); p = (v-c)@d
    if os_ is None:       # końce: najdalsze punkty po powierzchni
        i = int(np.argmax(p)); D = _odl(A, [i]); D[~np.isfinite(D)] = 0; j = int(np.argmax(D)); D2 = _odl(A, [j]); D2[~np.isfinite(D2)] = 0; i = int(np.argmax(D2)); L = D2[i]; a1 = D2 < .035*L; D1 = _odl(A, [i]); a0 = D1 < .035*L
    else: L = np.ptp(p); a0 = p < np.quantile(p, .04); a1 = p > np.quantile(p, .96); a0 |= p < p.min()+.03*L; a1 |= p > p.max()-.03*L
    C, M = _cot(v, t); k, l = skladowe(v, t); fix = a0 | a1; x = np.where(a1, 1., 0.); wol = ~fix; K = C.tocsr(); u = np.where(p > 0, 1., 0.)
    Kw = K[wol][:, wol]+sp.identity(int(wol.sum()))*1e-9; r = -K[wol][:, fix]@x[fix]; x0 = (p-p.min())/max(np.ptp(p), 1e-6); y, _ = sl.cg(Kw, r, x0=x0[wol], rtol=1e-5, maxiter=600, M=sp.diags(1/np.maximum(Kw.diagonal(), 1e-9))); u = x.copy(); u[wol] = y; u = np.clip(u, 0, 1)
    if brz is not None:      # długie ścięgna i rozgałęzienia: u = odległość po powierzchni od końca bliższego (wyższego)
        if os_ is None: q = i if v[i][2] > v[j][2] else j
        else: q = int(np.argmax(v[:, 2]))
        D = _odl(A, np.nonzero(_odl(A, [q]) < 8)[0]); D[~np.isfinite(D)] = 0; u = np.clip(D/np.quantile(D, .997), 0, 1); e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); B_ = sp.csr_matrix((np.ones(2*len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), shape=(n, n)); dg = np.asarray(B_.sum(1)).ravel()
        for _ in range(6): u = .5*u+.5*(B_@u)/dg
        u = np.clip((u-u.min())/np.ptp(u), 0, 1)
    # przeskalowanie u na długość (średnia odległość wzdłuż osi)
    m = 28; kr = np.linspace(0, 1, m+1); ko = np.clip((u*m).astype(int), 0, m-1); mas = np.maximum(M, 1e-6); cen = np.array([np.average(v[ko == q], axis=0, weights=mas[ko == q]) if (ko == q).any() else [np.nan]*3 for q in range(m)])
    ok = np.isfinite(cen[:, 0]); s = np.arange(m); cen = np.stack([np.interp(s, s[ok], cen[ok, j]) for j in range(3)], 1)
    for _ in range(3): cen[1:-1] = .25*cen[:-2]+.5*cen[1:-1]+.25*cen[2:]
    dl = np.r_[0, np.cumsum(np.linalg.norm(np.diff(cen, axis=0), axis=1))]; dlug = float(dl[-1])*m/(m-1); us = u.copy() if brz is not None else np.interp(u, (s+.5)/m, dl/max(dl[-1], 1e-6)); dlug = float(np.quantile(D, .997)) if brz is not None else dlug
    # przekroje: macierz rozrzutu w ramce przenoszonej równolegle, wygładzona wzdłuż osi; współrzędne = wybielenie (bez skoków)
    T = np.gradient(cen, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; e1 = E[:, 1]-T[0]*(E[:, 1]@T[0]); e1 /= np.linalg.norm(e1); R = np.zeros((m, 2, 3)); 
    for q in range(m): e1 = e1-T[q]*(e1@T[q]); e1 /= max(np.linalg.norm(e1), 1e-9); R[q] = e1, np.cross(T[q], e1)
    S = np.zeros((m, 2, 2)); pole = np.zeros(m)
    for q in range(m):
        z = ko == q
        if z.sum() < 3: S[q] = np.nan; continue
        y = (v[z]-cen[q])@R[q].T; S[q] = (y*mas[z][:, None]).T@y/mas[z].sum()+np.eye(2)*.05; pole[q] = np.sqrt(np.linalg.det(S[q]))
    ok = np.isfinite(S[:, 0, 0]); S = np.stack([np.interp(s, s[ok], S[ok, i, j]) for i in range(2) for j in range(2)], 1); pole = np.interp(s, s[ok], pole[ok])
    for _ in range(2): S[1:-1] = .25*S[:-2]+.5*S[1:-1]+.25*S[2:]; pole[1:-1] = .25*pole[:-2]+.5*pole[1:-1]+.25*pole[2:]
    S = S.reshape(m, 2, 2); W = np.zeros_like(S)
    for q in range(m): g, F = np.linalg.eigh(S[q]); W[q] = F@np.diag(1/np.sqrt(np.maximum(g, .05)))@F.T
    f = np.clip(u*m-.5, 0, m-1.001); i0 = f.astype(int); fr = (f-i0)[:, None]; ww = lambda X: X[i0]*(1-fr.reshape((-1,)+(1,)*(X.ndim-1)))+X[i0+1]*fr.reshape((-1,)+(1,)*(X.ndim-1)); RR = ww(R); CC = ww(cen); WW = ww(W); y = np.einsum('nij,nj->ni', RR, v-CC); ab = np.einsum('nij,nj->ni', WW, y)/2.6; g0, F0 = np.linalg.eigh(S[m//5:-m//5].mean(0)); ab = ab@F0[:, ::-1]; ab[:, 1] *= np.clip(np.sqrt(max(g0[0], .01)/g0[1])*1.15, .10, 1)      # a = szerokość, b = grubość (płaskie mięśnie: rysunek zależy prawie tylko od a)
    # ścięgno: tam, gdzie pojedyncza gałąź przekroju (np. jedno z czterech ścięgien) jest wyraźnie cieńsza od brzuśca, oraz sam przyczep
    t2 = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); m2 = int(np.clip(dlug/6, 8, 60)); kb = np.clip((us*m2).astype(int), 0, m2-1); z = kb[t2[:, 0]] == kb[t2[:, 1]]; G = sp.coo_matrix((np.ones(int(z.sum())), (t2[z, 0], t2[z, 1])), shape=(n, n)); k2, l2 = sp.csgraph.connected_components(G, directed=False)
    ile = np.bincount(l2, minlength=k2); gr = np.zeros(k2); po = np.zeros(k2); kol = np.argsort(l2, kind='stable'); gra = np.r_[0, np.cumsum(ile)]
    for q in range(k2):
        i = kol[gra[q]:gra[q+1]]
        if len(i) < 6: gr[q] = np.nan; continue
        y = v[i]-v[i].mean(0); g = np.linalg.lstsq(y.T@y+np.eye(3)*1e-3, y.T@(us[i]-us[i].mean()), rcond=None)[0]; g /= max(np.linalg.norm(g), 1e-12); y = y-(y@g)[:, None]*g; e = np.sqrt(np.maximum(np.linalg.eigvalsh(y.T@y/len(i)), 0)); gr[q] = e[1]; po[q] = np.sqrt(e[1]*e[2])
    ok2 = np.isfinite(gr); wag = np.where(ok2, po**2, 0); w_kw = lambda x, q: x[ok2][np.argsort(x[ok2])][min(int(ok2.sum())-1, np.searchsorted(np.cumsum(wag[ok2][np.argsort(x[ok2])]), q*wag.sum()))]
    mi = np.minimum(np.nan_to_num(gr, nan=1e3)/max(w_kw(gr, .5), .2)*1.12, np.where(ok2, po, 1e3)/max(w_kw(po, .5), .2)); sg = np.clip((prog+.10-mi)/.20, 0, 1); sg = np.where(ok2, sg, np.nan)[l2]; tyl = np.zeros(m2); np.maximum.at(tyl, kb, np.where(np.isfinite(mi), np.minimum(mi, 9), 0)[l2]*(ok2[l2])); br = np.nonzero(tyl > .72)[0]
    if len(br) and not srodek: sg[(kb >= br[0]) & (kb <= br[-1])] = 0        # brzusiec jest jeden: ścięgno tylko na końcach
    A1 = sp.csr_matrix((np.ones(2*len(t2)), (np.r_[t2[:, 0], t2[:, 1]], np.r_[t2[:, 1], t2[:, 0]])), shape=(n, n)); zn = np.isfinite(sg).astype(float); sg = np.nan_to_num(sg)
    for _ in range(9): lz = zn*1.+.6*(A1@zn); sg = (sg*zn+.6*(A1@(sg*zn)))/np.maximum(lz, 1e-9); zn = np.minimum(1, lz)
    kon = min(.045, 9/max(dlug, 1)); su = np.where(us < .5, sg*sciegna[0], sg*sciegna[1]); su = np.maximum(su, .85*np.clip(1-us/kon, 0, 1)*sciegna[0]); su = np.maximum(su, .85*np.clip(1-(1-us)/kon, 0, 1)*sciegna[1]); sz = float(np.quantile(np.sqrt(S.trace(axis1=1, axis2=2)), .8))*1.5
    if brz is not None: su = np.maximum(np.clip((brz[0]-us)/.05+.5, 0, 1), np.clip((us-brz[1])/.09+.5, 0, 1)); us = us
    return np.stack([us*255, np.clip(ab[:, 0]*.5+.5, 0, 1)*255, np.clip(ab[:, 1]*.5+.5, 0, 1)*255, np.clip(su, 0, 1)*255], 1), dict(sz=int(np.clip(round(sz), 3, 255)), dl=int(np.clip(round(dlug), 8, 1020)))
