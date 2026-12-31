#!/usr/bin/env python3
"""Kręgosłup do okolic rdzenia → ../bryly/rdzen_kosci.npz. Te same kręgi co w postaci (siatki źródłowe BodyParts3D 4.0), tylko w pełnej gęstości, z kanałem krzyżowym (w źródle go nie ma) i z oknami:
t-<kreg> okno od tyłu (zdjęte łuki między stawami), p-<kreg> okno od przodu (zdjęte trzony), s-<kreg> prawa połowa (cięcie pośrodkowe). w = 1: gąbczaste wnętrze kości na cięciu."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
from _bryly_wspolne import *; import trimesh; from scipy.spatial import cKDTree
import pickle; ROB = Path(__import__('os').environ.get('ATLAS_ROB') or __import__('tempfile').gettempdir())/'rdzen'; ROB.mkdir(parents=True, exist_ok=True)
FJ = dict(c1=3176, c2=3177, c3=3161, c4=3164, c5=3167, c6=3170, c7=3172, th1=3158, th2=3160, th3=3163, th4=3166, th5=3169, th6=3171, th7=3173, th8=3174, th9=3175, th10=3154, th11=3155, th12=3156, l1=3157, l2=3159, l3=3162, l4=3165, l5=3168, sac=3393)
KR = dict(zip([f'c{i}' for i in range(2, 8)]+[f'th{i}' for i in range(1, 13)]+[f'l{i}' for i in range(1, 6)], (3202, 3213, 3218, 3219, 3220, 3221, 3222, 3223, 3224, 3203, 3204, 3205, 3206, 3207, 3208, 3209, 3210, 3211, 3212, 3214, 3215, 3216, 3217)))
H = .5
def sdf(k, zapas=3.):
    """pole odległości ze znakiem (− w środku) na siatce co H mm: (Siec, pole)"""
    f = ROB/f'sdf_{k}.pkl'
    if f.exists(): return pickle.load(open(f, 'rb'))
    v, t = obj(f'FJ{k}'); m = trimesh.Trimesh(v, t, process=True); a, b = m.vertices.min(0)-zapas, m.vertices.max(0)+zapas; S = Siec(*[(a[i], b[i]) for i in range(3)], H); g = np.zeros(S.ks, bool); q = m.voxelized(H).fill(); p = np.rint((q.points-S.p0)/H).astype(int); ok = ((p >= 0) & (p < S.ks)).all(1); g[tuple(p[ok].T)] = True
    P, fi = trimesh.sample.sample_surface(m, int(m.area/.04), seed=1); N = m.face_normals[fi]; T = cKDTree(P); pas = nd.binary_dilation(g, iterations=5) & ~nd.binary_erosion(g, iterations=5); F = np.where(g, -2.5, 2.5).astype('f4'); X = S.p0+np.argwhere(pas)*H; d, j = T.query(X, k=6, workers=-1); w = 1/np.maximum(d, .05)**2; w /= w.sum(1)[:, None]; zn = ((X[:, None]-P[j])*N[j]).sum(-1); s = (zn*w).sum(1); F[pas] = np.clip(np.where(np.abs(s) > .35, np.sign(s), np.sign(s))*np.minimum(d[:, 0], np.abs(s)+.2), -2.5, 2.5)
    F = nd.gaussian_filter(F, .7); pickle.dump((S, F), open(f, 'wb')); return S, F
from _rdzen_osie import *; import _rdzen_osie as U
def siatka_xyz(S): return np.meshgrid(*S.o, indexing='ij', sparse=True)
def kanal_krzyzowy(S):
    """kanał krzyżowy z odgałęzieniami do otworów S1–S4 (rdzeń i worek kończą się w nim): pole odległości, − w kanale"""
    x, y, z = siatka_xyz(S); zz = z.ravel(); a, b = (np.interp(zz, U._K[:, 0], U._K[:, k]) for k in (2, 3)); c = ys(zz); t = np.gradient(c, zz); sk = 1/np.sqrt(1+t**2); r = np.sqrt(((x+0)/a[None, None])**2+((y-c[None, None])*sk[None, None]/b[None, None])**2); d = (r-1)*np.minimum(a, b)[None, None]; d = np.where((z < 818) | (z > 916), np.maximum(d, np.maximum(818-z, z-916)), d)
    X = np.stack(np.meshgrid(*S.o, indexing='ij'), -1)
    for p, rr in (('S1', 4.6), ('S2', 4.), ('S3', 3.3), ('S4', 2.6)):
        f = np.array(OTWOR[p]); zg = f[2]+{'S1': 9, 'S2': 7, 'S3': 5, 'S4': 4}[p]; g = np.array([a[np.abs(zz-zg).argmin()]*.7, float(ys(zg)), zg])
        for zn in (1, -1):
            A, B = g*[zn, 1, 1], f*[zn, 1, 1]; w = np.clip(((X-A)@(B-A))/((B-A)@(B-A)), 0, 1); d = smin(d, np.linalg.norm(X-A-w[..., None]*(B-A), axis=-1)-rr, 1.2)
    return d
def okno(S, rodz, sac):
    """pole zdjętej części kości (− tam, gdzie kość zdjęta)"""
    x, y, z = siatka_xyz(S); zz = z.ravel(); c = ys(zz)[None, None]; x_ = x-x0(zz)[None, None]; L = lambda *q: np.interp(zz, *np.array(q, float).T)[None, None]
    if rodz == 't':
        szer = L((810, 5), (832, 6.4), (856, 9), (880, 12), (905, 15), (930, 15.5), (960, 13.5), (1010, 12.3), (1050, 12.6), (1090, 12.6), (1130, 11), (1200, 10.4), (1300, 9.6), (1350, 11.4), (1380, 13.4), (1440, 14), (1470, 14.5)); gl = L((810, 0), (900, 0), (930, 1), (1000, 1.5), (1090, 2), (1140, 1.5), (1300, 1.5), (1350, -.5), (1380, -2.5), (1440, -3), (1470, -2))        # z prawej (x < 0) zdjęta sama blaszka łuku, z lewej cały łuk aż po nasadę: widać zwoje w otworach
        P_ = np.maximum(np.abs(x_)-szer, c+2.-y); lw = np.maximum(-x_, c+gl-y); lw = np.maximum(lw, x_-(L((810, 8), (840, 16), (870, 23), (905, 26), (930, 28)) if sac else 60.)); return smin(P_, lw, .8)
    if rodz == 'p': return y-(c-L((900, 2), (1130, 3), (1350, 3), (1440, 3.4), (1470, 4)))
    return x+.65 if False else -x_                                          # s: zdjęta lewa połowa
def przytnij_(q, f):
    v, t, n = przytnij(q[0], q[1], f, q[2], 0.)[:3]; return np.asarray(v, float), np.asarray(t, int).reshape(-1, 3), np.asarray(n, float)
def jedna(nz, k, rodz, ile):
    """kość z oknem: dict(v, t, n, w)"""
    S, F = sdf(k); sac = nz == 'sac'
    if sac: F = smax(F, -kanal_krzyzowy(S), .6)
    O_ = okno(S, rodz, sac); f = smax(F, -O_, .35); f = np.broadcast_to(f, S.ks).astype('f4').copy()
    if not (f < 0).any(): return None
    v, t, n = S.siatka(f, 0., ile, 'duze'); o = S.nad(np.broadcast_to(O_, S.ks), v)
    if rodz != 's' and nz != 'kr':                                            # płaskie cięcia dostają gęstszą siatkę, żeby brzeg kory kostnej był gładki
        c = (o[t] < .6).all(1); v2, t2 = trimesh.remesh.subdivide_to_size(v, t[c], 2.6, max_iter=8) if c.any() else (v[:0], t[:0]); v = np.r_[v, v2]; t = np.r_[t[~c], t2+len(n)]; G_ = np.stack([S.nad(q, v2) for q in np.gradient(nd.gaussian_filter(f, .8))], 1) if len(v2) else v2; n = np.r_[n, G_/np.maximum(np.linalg.norm(G_, axis=1), 1e-9)[:, None]]
    b = S.nad(F, v); o = S.nad(np.broadcast_to(O_, S.ks), v); g = np.where((o < .55) & (nz != 'kr'), -b-.75, -1.)      # głębiej niż ok. 0,7 mm pod dawną powierzchnią: gąbczaste wnętrze
    A = przytnij_((v, t, n), -g); W = [dict(v=v, t=t, n=n, w=np.zeros(len(v)))] if rodz == 's' else [dict(v=A[0], t=A[1], n=A[2], w=np.zeros(len(A[0])))]
    if rodz != 's' and (g > 0).any(): B = przytnij_((v, t, n), g); W.append(dict(v=B[0], t=B[1], n=B[2], w=np.ones(len(B[0])))) if len(B[1]) else 0
    o = np.cumsum([0]+[len(q['v']) for q in W]); return dict(v=np.concatenate([q['v'] for q in W]), t=np.concatenate([q['t']+o[i] for i, q in enumerate(W)]), n=np.concatenate([q['n'] for q in W]), w=np.concatenate([q['w'] for q in W]))
if __name__ == '__main__':
    W = {}; IL = lambda n: 2100 if n[0] == 'c' else 2300 if n[:2] == 'th' else 2600 if n[0] == 'l' else 7600
    for rodz, ul in (('t', 1.), ('p', .62), ('s', .62)):
        G = {}
        for n, k in FJ.items():
            q = jedna(n, k, rodz, int(IL(n)*ul)); 
            if q: G[f'{rodz}-{n}'] = q
        for n, k in KR.items():
            if rodz == 'p': continue
            q = jedna('kr', k, rodz, 320)
            if q: G[f'{rodz}-kr-{n}'] = q
        klucze = list(G); sr_ = {i: q['v'].mean(0) for i, q in G.items()}
        for i, q in G.items(): q['a'] = cien(q['v'], q['n'], [(G[j]['v'], G[j]['t']) for j in klucze if abs(sr_[j][2]-sr_[i][2]) < 75], zasieg=14., ile=40, moc=.95); kv = np.hypot(q['v'][:, 0]-x0(q['v'][:, 2]), q['v'][:, 1]-ys(q['v'][:, 2])-1); q['a'] = q['a']*(1-.42*np.clip((15.5-kv)/5, 0, 1)*np.clip(np.where(q['w'] > .5, 0, 1), 0, 1))             # w głębi kanału ciemniej: rdzeń się od niego odcina
        W |= G; print(rodz, len(G), sum(len(q['t']) for q in G.values()))
    zapisz_tk('rdzen_kosci', W, krok=.01)
