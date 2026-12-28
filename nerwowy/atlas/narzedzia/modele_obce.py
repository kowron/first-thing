"""Otwarte modele nerwów (tylko jako wzór i do porównania; leżą poza repozytorium): BodyParts3D 4.3 [CC BY-SA 2.1 JP], Z-Anatomy i Open3DModel [CC BY-SA 4.0].

    from modele_obce import *
    bp43('Left median nerve')  →  (v, t);   szukaj43('vagus');   nazwy('za', 'facial')  →  lista nazw;   za('Facial nerve.l');   o3d(…)
Nerwy zbudowane z ich osi zapisuj z zr='bp43' / 'za' / 'o3d' – trafią do osobnych paczek z podpisem i licencją."""
import functools, json, re
import numpy as np
from cialo import SCRATCH, os_naczynia
ZM = SCRATCH/'nerw/atlas/zrodla_modeli'
@functools.lru_cache(None)
def lista43():
    W = {}
    for l in (ZM/'struktury_bodyparts3d43.txt').read_text().split('\n'):
        p = [x.strip() for x in l.split('|')]
        if len(p) > 3 and p[1].startswith('FJ') and p[1] != 'FJ': W.setdefault(p[0], []).append(p[1])
    return W
def szukaj43(wz): return [k for k in lista43() if re.search(wz, k, re.I)]
@functools.lru_cache(None)
def _obj(f):
    v, t = [], []
    for l in open(next((ZM/'pliki/bp3d43/objs').glob(f'{f}_*.obj'))):
        if l[:2] == 'v ': v.append(l.split()[1:4])
        elif l[:2] == 'f ':
            q = [int(a.split('/')[0])-1 for a in l.split()[1:]]
            for i in range(1, len(q)-1): t.append((q[0], q[i], q[i+1]))
    return np.array(v, 'f4').reshape(-1, 3), np.array(t, 'i4').reshape(-1, 3)
def bp43(*nazwy):
    V, T, o = [], [], 0
    for n in nazwy:
        for f in lista43()[n]: v, t = _obj(f); V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)
@functools.lru_cache(None)
def _npz(k): p = {'za': ZM/'pliki/z-anatomy/w_ukladzie_bp3d/za_bp3d', 'o3d': ZM/'pliki/open3d/o3d_bp3d'}[k]; J = json.loads(p.with_suffix('.json').read_text()); return np.load(str(p)+'.npz'), J
def _z(k, wz, dokl):
    z, J = _npz(k); V, T, o = [], [], 0
    for e in J:
        if (e['name'] == wz if dokl else re.search(wz, e['name'], re.I)): i = e['i']; v, t = z[f'v{i}'], z[f't{i}']; V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)
def _wiele(k, nazwy):
    """kilka siatek po dokładnej nazwie; gdy nazwy nie ma, podpowiada podobne"""
    V, T, o = [], [], 0
    for n in nazwy:
        if n not in nazwy_(k): raise KeyError(f'{k}: nie ma siatki {n!r}; podobne: '+', '.join(x for x in nazwy_(k) if any(w.lower() in x.lower() for w in re.findall(r'[A-Za-z]{5,}', n)))[:600])
        v, t = _z(k, n, True); V.append(v); T.append(t+o); o += len(v)
    return np.concatenate(V), np.concatenate(T)
def za(*nazwy): return _wiele('za', nazwy)
def o3d(*nazwy): return _wiele('o3d', nazwy)
@functools.lru_cache(None)
def nazwy_(k): return sorted({e['name'] for e in _npz(k)[1]})
def nazwy(k, wz='.'): return [n for n in nazwy_(k) if re.search(wz, n, re.I)]


def osie(v, t, start=None, krok=2.5, min_gal=6., koniec=None):
    """osie rur z siatki (najdłuższa droga i odgałęzienia): [{os, r, od: (nr, indeks) | None}]"""
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import dijkstra, connected_components; from scipy.spatial import cKDTree; from scipy.ndimage import gaussian_filter1d as gf
    a, b, c = (v[t[:, k]].astype(float) for k in range(3)); pole = np.linalg.norm(np.cross(b-a, c-a), axis=1)/2; rng = np.random.default_rng(1); N = int(np.clip(pole.sum()/.25, 1500, 26000)); q = rng.choice(len(t), N, p=pole/pole.sum()); x, y = rng.random((2, N)); f = x+y > 1; x[f], y[f] = 1-x[f], 1-y[f]; p = a[q]+(b[q]-a[q])*x[:, None]+(c[q]-a[q])*y[:, None]; roz = np.sqrt(pole.sum()/N); krok = max(krok, roz*2.2)
    dk, ik = cKDTree(p).query(p, k=9); E = np.c_[np.repeat(np.arange(N), 8), ik[:, 1:].ravel()]; w = dk[:, 1:].ravel(); m = w < roz*3.2; E, w = np.sort(E[m], 1), w[m]+1e-6; _, ix = np.unique(E, axis=0, return_index=True); E, w = E[ix], w[ix]; G = coo_matrix((np.r_[w, w], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N)).tocsr(); _, lab = connected_components(G); wyn = []
    for k in np.argsort(-np.bincount(lab)):
        I = np.where(lab == k)[0]
        if len(I) < 25: continue
        g = G[I][:, I]; s = p[I]
        if start is not None: a0 = int(np.argmin(np.linalg.norm(s-np.array(start, float), axis=1)))
        else: d = dijkstra(g, indices=0); a0 = int(np.argmax(np.where(np.isfinite(d), d, -1)))
        d = dijkstra(g, indices=a0); bb = np.floor(d/krok).astype(int); C = g.tocoo(); m = bb[C.row] == bb[C.col]; nw, wz = connected_components(coo_matrix((np.ones(m.sum()), (C.row[m], C.col[m])), shape=g.shape)); n = np.bincount(wz, minlength=nw); c_ = np.stack([np.bincount(wz, s[:, j], nw)/n for j in range(3)], 1); r = np.bincount(wz, np.linalg.norm(s-c_[wz], axis=1), nw)/n; db = np.bincount(wz, d, nw)/n
        S = [set() for _ in range(nw)]
        for x_, y_ in zip(wz[C.row[~m]], wz[C.col[~m]]): S[x_].add(int(y_)); S[y_].add(int(x_))
        kor = int(wz[a0]); od = {kor: None}; kol = [kor]
        for x_ in kol:
            for y_ in sorted(S[x_], key=lambda y_: db[y_]):
                if y_ not in od and n[y_] >= 3: od[y_] = x_; kol.append(y_)
        dl = {kor: 0.}
        for x_ in kol[1:]: dl[x_] = dl[od[x_]]+np.linalg.norm(c_[x_]-c_[od[x_]])
        uz = {}; kol2 = sorted(dl, key=lambda x_: -dl[x_])
        if koniec is not None and not wyn: q0 = min(dl, key=lambda x_: np.linalg.norm(c_[x_]-np.array(koniec, float))); kol2 = [q0]+kol2
        baza = len(wyn)
        for l in kol2:
            if l in uz: continue
            z = [l]
            while od[z[-1]] is not None and od[z[-1]] not in uz: z.append(od[z[-1]])
            rod = od[z[-1]]; z = z[::-1]
            if dl[z[-1]]-dl[z[0]]+(krok if rod is not None else 0) < min_gal and rod is not None: continue
            nr = len(wyn)
            for j, x_ in enumerate(z): uz[x_] = (nr, j)
            P = c_[z]; rr = np.maximum(r[z], .12)
            if len(P) > 3: rr[0], rr[-1] = rr[1], rr[-2]
            if rod is not None: P = np.vstack([c_[rod], P]); rr = np.r_[rr[0], rr]
            if len(P) < 2: continue
            if len(P) > 4: q0, q1 = P[0].copy(), P[-1].copy(); P = gf(P, 1.1, axis=0, mode='nearest'); P[0], P[-1] = q0, q1; rr = gf(rr, 1.8, mode='nearest')
            wyn.append(dict(os=P, r=rr, od=uz.get(rod) if rod is not None else None, kaw=baza, dl=float(np.linalg.norm(np.diff(P, axis=0), axis=1).sum())))
    return wyn
