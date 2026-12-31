#!/usr/bin/env python3
"""Rdzeń w całości z korzeniami (→ ../bryly/rdzen_calosc.npz): 31 segmentów powierzchni z bruzdami, nici korzeni, zwoje, pnie, ogon koński, nić końcowa."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _rdzen_siatki import *
los = np.random.default_rng(4); W = {}
def smugi_(X, UV, los_, moc=1.):
    """rysunek podłużnych włókien i plamek pod oponą miękką: pole 0–1 w wierzchołkach (te same smugi ciągną się przez wiele segmentów)"""
    kat = np.arctan2(UV[..., 0]/np.maximum(np.abs(UV[..., 0]).max(1, keepdims=True), 1e-6), -UV[..., 1]/np.maximum(np.abs(UV[..., 1]).max(1, keepdims=True), 1e-6)); z = X[..., 2]; f = sum(a*np.sin(kat*k+p+.6*np.sin(z*w_+p*2)) for a, k, p, w_ in ((.30, 9, .4, .021), (.26, 17, 2.1, .034), (.2, 29, 4.4, .05), (.14, 43, 1.2, .08))); g = sum(a*np.sin(z*w_+p+kat*1.7) for a, w_, p in ((.12, .11, 0), (.10, .23, 2.), (.08, .41, 4.))); return np.clip(.26+.30*f+g, 0, 1)*moc
Zc = [np.r_[np.linspace(a, b, max(3, int(round((a-b)/2.4))+1))] for a, b in ZAK.values()]; Zc[-1] = np.r_[Zc[-1], 1038.4, 1037, 1035.6, 1034.6]
for (p, _), Z in zip(SEG, Zc):
    X, N, a, UV = powierzchnia(Z, 22, 4); w = smugi_(X, UV, los); v, t = plat_pol(X); n = N.reshape(-1, 3); W['rd-'+p.lower()] = dict(v=v, t=zwrot(v, t, n), n=n, a=a.ravel(), w=w.ravel())
for p in POZIOMY:
    g = gr(p); ile = 5 if NR[p] < 9 else 4 if NR[p] < 19 else 4 if NR[p] < 27 else 2; ra_ = .19+.15*g if NR[p] < 19 else .24+.17*g
    for co in 'bg':
        ilu = max(5, ile) if co == 'b' else ile+1; ra = ra_*np.sqrt(ile/ilu) if co == 'b' else ra_; S = sciezki(p, co, ilu); L = [(q, (ra*.62, ra*.9, ra*1.05, ra*1.1)) for q in S]          # korzeń brzuszny ma co najmniej pięć nici (t. IV, s. 64); więcej nici, ale cieńszych
        for j, (z_1, q) in enumerate([(None, q) for q in S]):                 # przy rdzeniu każda nić zaczyna się wachlarzykiem drobnych włókien
            if NR[p] > 27: continue
            zg, zd = ZAK[p]; k = (j+.5)/len(S)+(.42/len(S)); z, u, v = start(p, co, min(1., k)); A0 = q[0]; d = P(z, u, v if v is not None else 0) if co == 'g' else None
            if d is not None: i = min(len(q)-1, 5); L.append((np.array([d, (d+q[i])/2+(q[1]-q[0])*.5, q[i]]), (ra*.5, ra*.75, ra*.8)))
        W[f"k{co}-{p.lower()}"] = dict(zip('vtn', tubki(L, 5, .16)))
    o, r, k = zwoj(p, 15); v, t, n = tubki([(o, r)], 12, .04); W['zw-'+p.lower()] = dict(v=v, t=t, n=n); W['pn-'+p.lower()] = dict(zip('vtn', zloz(tubki([(krzywa(q, 1.), r_) for q, r_ in pien(p)], 10, .08), tubki([(krzywa(q, 1.), r_) for q, r_ in galezie(p)], 9, .08))))
W['nic-koncowa'] = dict(zip('vtn', tubki([(krzywa(NIC, 1.5), (.75, .55, .5, .5))], 8, .08))); W['nic-opony'] = dict(zip('vtn', tubki([(krzywa(NIC_O, 1.5), (.75, .6, .62, .8))], 8, .08)))
PN_ = []
for p in POZIOMY[:29]:                                                       # krótkie początki korzeni: na planszy z całym rdzeniem
    for co, ile in (('b', 5), ('g', 5)):
        for q in sciezki(p, co, ile): d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; PN_.append((q[d < np.interp(NR[p], [1, 19, 24, 29], [6.2, 6.5, 9, 6])], (.25, .29, .22)))
W['pniaki'] = dict(zip('vtn', tubki(PN_, 4, .3)))
# dolna część rdzenia przedłużonego: kształt z bryły mózgowia odczytany przekrój po przekroju (sama bryła ma tu szczeliny), na dole łagodnie zwężony do wymiarów rdzenia; pełna, u góry gładko ucięta
from nerwy import wczytaj_bryly; q = wczytaj_bryly('mozgowie_podstawa', pelne=True)['rdzen-przedluzony']; v, t = np.asarray(q['v'], float), np.asarray(q['t'], int); TR = v[t]
def profil(z, kat):
    """promień obrysu w kierunkach kat na wysokości z i środek przekroju"""
    s = TR[:, :, 2]-z
    # odcinki przecięcia trójkątów: gęsto próbkowane, z każdego kierunku najdalszy punkt
    m2 = ((s > 0).sum(1) > 0) & ((s > 0).sum(1) < 3); X = []
    for T_, w in zip(TR[m2], s[m2]): p_ = [T_[i, :2]+(w[i]/(w[i]-w[j]))*(T_[j, :2]-T_[i, :2]) for i, j in ((0, 1), (1, 2), (2, 0)) if (w[i] > 0) != (w[j] > 0)]; X.append(p_[0]+np.linspace(0, 1, 7)[:, None]*(p_[1]-p_[0]))
    X = np.concatenate(X); c = np.array([-.65, (X[:, 1].min()+X[:, 1].max())/2]); d = X-c; th = np.arctan2(d[:, 1], d[:, 0]); r = np.hypot(*d.T); n = len(kat); k = np.round((th-kat[0])/(2*np.pi)*n).astype(int) % n; R_ = np.zeros(n); np.maximum.at(R_, k, r); ok = R_ > 0; return np.interp(kat, kat[ok], R_[ok], period=2*np.pi), c
from scipy.ndimage import gaussian_filter
KAT = np.linspace(-np.pi, np.pi, 72, endpoint=False); Zo = np.r_[np.linspace(1500.5, 1477, 22), 1476.2]; RC = [profil(min(max(z, 1477), 1500), KAT) for z in Zo]; RR = np.array([r for r, _ in RC]); RR = (RR+RR[:, (36-np.arange(72)) % 72])/2; RR = gaussian_filter(RR, (1.1, 1.0), mode=('nearest', 'wrap')); CC = gaussian_filter(np.array([c for _, c in RC]), (1.1, 0), mode='nearest')
sg = np.clip((Zo-1476.5)/17, 0, 1); sg = sg*sg*(3-2*sg); X = np.empty((len(Zo), 72, 3))
for i, z in enumerate(Zo):
    a, b_ = ab(min(z, 1481.)); el = 1/np.sqrt((np.cos(KAT)/a)**2+(np.sin(KAT)/b_)**2); r = RR[i]*sg[i]+el*(1-sg[i]); y0 = CC[i, 1]*sg[i]+float(ys(min(z, 1482)))*(1-sg[i]); X[i] = np.c_[-.65+r*np.cos(KAT), y0+r*np.sin(KAT), np.full(72, z)]
v, t = plat_pol(np.concatenate([X, X[:, :1]], 1)); n = normalne(v, t); sr = np.stack([np.full(len(v), -.65), np.repeat(X[:, :, 1].mean(1), 73), v[:, 2]], 1); n = n if ((v-sr)*n).sum(1).mean() > 0 else -n; m_ = 73; n = n.reshape(len(Zo), m_, 3); n[:, 0] = n[:, -1] = (n[:, 0]+n[:, -1])/2; n /= np.linalg.norm(n, axis=2, keepdims=True); n = n.reshape(-1, 3); t = zwrot(v, t, n)
def dno(i, zn): c = X[i].mean(0); vv = np.r_[[c], X[i]]; nn = np.tile([0., 0, zn], (73, 1)); tt = np.stack([np.zeros(72, int), 1+np.arange(72), 1+(np.arange(72)+1) % 72], 1); return vv, zwrot(vv, tt, nn), nn
g_, d_ = dno(0, 1), dno(-1, -1); o1, o2 = len(v), len(v)+73; W['opuszka'] = dict(v=np.r_[v, g_[0], d_[0]], t=np.concatenate([t, g_[1]+o1, d_[1]+o2]), n=np.r_[n, g_[2], d_[2]])
zapisz_tk('rdzen_calosc', W, krok=.005)
for g_ in ('pniaki', 'rd-', 'kb-', 'kg-', 'zw-', 'pn-'): print(g_, sum(len(b['t']) for k, b in W.items() if k.startswith(g_)))
