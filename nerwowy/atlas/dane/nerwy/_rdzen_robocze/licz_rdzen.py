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
    g = gr(p); ile = 5 if NR[p] < 9 else 4 if NR[p] < 19 else 4 if NR[p] < 27 else 2; ra = .19+.15*g if NR[p] < 19 else .24+.17*g
    for co in 'bg':
        S = sciezki(p, co, ile+(1 if co == 'g' else 0)); L = [(q, (ra*.62, ra*.9, ra*1.05, ra*1.1)) for q in S]
        for j, (z_1, q) in enumerate([(None, q) for q in S]):                 # przy rdzeniu każda nić zaczyna się wachlarzykiem drobnych włókien
            if NR[p] > 27: continue
            zg, zd = ZAK[p]; k = (j+.5)/len(S)+(.42/len(S)); z, u, v = start(p, co, min(1., k)); A0 = q[0]; d = P(z, u, v if v is not None else 0) if co == 'g' else None
            if d is not None: i = min(len(q)-1, 5); L.append((np.array([d, (d+q[i])/2+(q[1]-q[0])*.5, q[i]]), (ra*.5, ra*.75, ra*.8)))
        W[f"k{co}-{p.lower()}"] = dict(zip('vtn', tubki(L, 5, .16)))
    o, r, k = zwoj(p, 15); v, t, n = tubki([(o, r)], 12, .04); W['zw-'+p.lower()] = dict(v=v, t=t, n=n); W['pn-'+p.lower()] = dict(zip('vtn', zloz(tubki([(krzywa(q, 1.), r_) for q, r_ in pien(p)], 10, .08), tubki([(krzywa(q, 1.), r_) for q, r_ in galezie(p)], 9, .08))))
W['nic-koncowa'] = dict(zip('vtn', tubki([(krzywa(NIC, 1.5), (.75, .55, .5, .5))], 8, .08))); W['nic-opony'] = dict(zip('vtn', tubki([(krzywa(NIC_O, 1.5), (.75, .6, .62, .8))], 8, .08)))
PN_ = []
for p in POZIOMY[:29]:                                                       # krótkie początki korzeni: na planszy z całym rdzeniem
    for co, ile in (('b', 3), ('g', 4)):
        for q in sciezki(p, co, ile): d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; PN_.append((q[d < np.interp(NR[p], [1, 19, 24, 29], [6.2, 6.5, 9, 6])], (.30, .34, .26)))
W['pniaki'] = dict(zip('vtn', tubki(PN_, 4, .3)))
# dolna część rdzenia przedłużonego: ta sama bryła, co w mózgowiu, na dole łagodnie zwężona do wymiarów rdzenia
import mozgowie as M; from nerwy import wczytaj_bryly; q = wczytaj_bryly('mozgowie_podstawa', pelne=True)['rdzen-przedluzony']; v, t = np.asarray(q['v'], float), np.asarray(q['t'], int); zz = v[:, 2]; s = np.clip((zz-1476.5)/17, 0, 1); s = s*s*(3-2*s); sr = np.array([-.65, 0]); yc = np.interp(zz, [1464, 1478, 1484, 1494], [-58.9, -61.8, -63.4, -68.6]); cel_x, cel_y = 5.98/8.25, 4.95/7.55; kx, ky = cel_x+(1-cel_x)*s, cel_y+(1-cel_y)*s; yr = np.array([float(ys(min(z, 1482))) for z in zz]); v[:, 0] = -.65+(v[:, 0]+.65)*kx; v[:, 1] = (yr*(1-s)+yc*s)+(v[:, 1]-yc)*ky
from _bryly_wspolne import przytnij; q = przytnij(v, t, zz-1476.2, None, 0.); v, t = np.asarray(q[0], float), np.asarray(q[1], int); dl = np.linalg.norm(v[t]-np.roll(v[t], 1, 1), axis=2).max(1); t = t[(dl < 3.4) | (v[t][:, :, 2].min(1) > 1500)]; n = normalne(v, t); v, t, n = M.uprosc(v, t, 4600, n)[:3]; W['opuszka'] = dict(v=v, t=t, n=n)
zapisz_tk('rdzen_calosc', W, krok=.005)
for g_ in ('pniaki', 'rd-', 'kb-', 'kg-', 'zw-', 'pn-'): print(g_, sum(len(b['t']) for k, b in W.items() if k.startswith(g_)))
