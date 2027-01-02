#!/usr/bin/env python3
"""Sploty naczyniówkowe wszystkich komór jako kosmki: kręta łodyga, od niej rozgałęzione kępki zakończone płatkami, zrośnięte w jedną miękką powierzchnię (t. IV, s. 227–228) → bryly/komory_sploty.npz
w – odległość od łodygi (0 głęboko, ciemniej; 1 na końcach kosmków, jaśniej), a – zacienienie.   python3 licz_splot.py"""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D.parents[1]/'narzedzia')]
import numpy as np, scipy.ndimage as nd; from scipy.spatial import cKDTree
from _bryly_wspolne import Siec, linia, cien, zapisz_tk; from nerwy import wczytaj_bryly; X0 = -.65
def kepki(P, szer, ile, r=.2, kier=None, los=None, kret=.3, plat=4, plasko=False):
    """kulki (środek, promień, odległość od łodygi). P – oś n×3, szer – długość kosmków w mm (liczba albo ciąg wzdłuż osi), ile – kępek na mm, kier – średni kierunek kosmków (albo funkcja punktu), kret – falowanie łodygi, plasko – kosmki rozkładają się głównie na boki (postrzępiona wstęga leżąca na ścianie)"""
    P = linia(P, .12); m = len(P); u = np.linspace(0, 1, m); sz = np.interp(u, np.linspace(0, 1, len(np.atleast_1d(szer))), np.atleast_1d(szer)) if np.ndim(szer) else np.full(m, szer); dl = np.linalg.norm(np.diff(P, axis=0), axis=1).sum()
    T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.array([kier(p) for p in P] if callable(kier) else [kier if kier is not None else (0, 0, 1.)]*m, float); N -= T*(N*T).sum(1)[:, None]; N /= np.linalg.norm(N, axis=1)[:, None]; Bi = np.cross(T, N)
    fa = u*dl*1.9; L = P+Bi*(np.sin(fa)*kret*sz)[:, None]+N*((.25*np.cos(fa*1.3+.6))*kret*sz)[:, None]; K = [np.c_[L, np.full(m, r*1.05), np.zeros(m)]]
    fr = nd.gaussian_filter1d(los.standard_normal(m), .55/.12); fr = np.clip(1+.38*fr/fr.std(), .35, 1.7)                                  # brzeg wstęgi raz szerszy, raz węższy
    for _ in range(int(dl*ile)):
        i = los.integers(m); roz = (los.choice([-1, 1])*los.normal(1.35, .3) if los.random() < .72 else los.normal(0, .5)) if plasko else los.normal(0, .55) if kier is not None else los.uniform(0, 6.28); d = N[i]*np.cos(roz)+Bi[i]*np.sin(roz)+T[i]*los.normal(0, .45); d /= np.linalg.norm(d); l = sz[i]*los.uniform(.4, .85)*fr[i]*(.7 if plasko and abs(roz) < .8 else 1); q = np.linspace(0, 1, 9); bok = np.cross(d, los.normal(size=3)); bok /= np.linalg.norm(bok); w = L[i]+d*(q*l)[:, None]+bok*(np.sin(q*los.uniform(1.5, 4))*.28*l)[:, None]; K.append(np.c_[w, r*(.8+.35*q), q*l/sz.max()])
        for _ in range(los.integers(2, plat+1)):                                     # płatki kosmka: krótkie odnogi zakończone zgrubieniem
            j = los.integers(3, 9); e = d*los.uniform(-.1, .9)+bok*los.normal(0, 1)+np.cross(d, bok)*los.normal(0, 1); e /= np.linalg.norm(e); l2 = l*los.uniform(.22, .5); g = np.linspace(0, 1, 5); K.append(np.c_[w[j]+e*(g*l2)[:, None], r*(.7+.55*g), (q[j]*l+.5*g*l2)/sz.max()])
    return np.concatenate(K)
def siatka(K, ile, k=.16, zrost=.085, rng=1, zasl=()):
    """zrośnięta powierzchnia kulek: miękkie minimum odległości od najbliższych"""
    lo, hi = K[:, :3].min(0)-.9, K[:, :3].max(0)+.9; S = Siec(*[(a, b) for a, b in zip(lo, hi)], k); gr = np.zeros(S.ks, bool); gr[tuple(np.clip(np.rint((K[:, :3]-S.p0)/k).astype(int), 0, np.array(S.ks)-1).T)] = True; gr = nd.distance_transform_edt(~gr)*k < .75; I = np.argwhere(gr); X = I*k+S.p0; T = cKDTree(K[:, :3]); d = np.full(S.ks, .6, 'f4'); los = np.random.default_rng(rng); sz_ = nd.gaussian_filter(los.standard_normal(S.ks).astype('f4'), 1.6); sz_ /= sz_.std(); W = []
    for c in np.array_split(np.arange(len(X)), max(1, len(X)//200000)): q, i = T.query(X[c], k=14, workers=-1); f = q-K[i, 3]; W.append(-zrost*np.log(np.exp(-f/zrost).sum(1)))
    d[tuple(I.T)] = np.concatenate(W); d += .035*sz_; v, t, n = S.siatka(d, 0., ile, 'duze'); q, i = T.query(v, k=6); w = (K[i, 4]/(q+.05)).sum(1)/(1/(q+.05)).sum(1); w = np.clip(w*1.5-.15, 0, 1); a = cien(v, n, [(v, t), *zasl], 2.6, 40, .95, .05); return dict(v=v, t=t, n=n, a=np.clip(.25+.9*a, 0, 1), w=w)
if __name__ == '__main__':
    B = {}; los = np.random.default_rng(21); x = lambda *P: np.array(P, float)+[X0, 0, 0]; o = lambda P: [(a, b, c) for a, b, c in P]
    # ——— komora trzecia: dwa rzędy kosmków zwisających ze stropu ———
    B['trzecia'] = siatka(kepki(x((.75, -98.3, 1556.4), (.7, -96.6, 1558.4), (.65, -94, 1560.3), (.6, -89, 1561.5), (.6, -84, 1561.2), (.65, -79, 1558.9), (.7, -75.4, 1555.7), (.75, -72, 1553.0), (.7, -69, 1551.7)), [.8, 1.1, 1.3, 1.1, 1.2, .9], 11., .125, lambda p: (.25, 0, -1.), los), 15000, .10, .06)
    # ——— komora boczna: taśma od otworu międzykomorowego, kłębek w trójkącie, róg dolny ———
    OS = linia(x((3.2, -97, 1566.4), (5.4, -90, 1568), (6.6, -82, 1568.6), (9.6, -74, 1567.4), (14, -67.5, 1563.4), (19.5, -61, 1557), (25, -58, 1551.6), (28.6, -62, 1546), (30.6, -70, 1543), (31, -79, 1541.6), (29.4, -87, 1540.6), (27, -93.5, 1539.4)), .5); m = len(OS); gdz = np.linalg.norm(OS-[X0+25.5, -59, 1550.8], axis=1); kl_ = gdz < 7.2; i0, i1 = np.nonzero(kl_)[0][[0, -1]]
    K1 = np.concatenate([kepki(OS[:i0+5], [1.3, 2.0, 2.3, 2.6], 11., .23, (.3, 0, 1.), los, plasko=True), kepki(OS[i1-5:], [2.6, 2.2, 1.7, 1.2], 11., .23, (.3, 0, 1.), los, plasko=True)]); B['boczna'] = siatka(K1, 28000, .16, .15); B['klebek'] = siatka(kepki(OS[i0-3:i1+4], [2.2, 3.5, 3.5, 2.2], 22., .23, None, los, .45), 14000, .16, .15)
    # ten sam splot widziany z góry na wzgórzu (okolica komory trzeciej): oś z dawnej bryły
    v = np.asarray(wczytaj_bryly('miedzymozgowie', pelne=True)['splot-bocznej']['v'], float); g = np.linspace(v[:, 1].min()+.6, v[:, 1].max()-.6, 16); G = np.array([v[np.abs(v[:, 1]-y) < 1.3].mean(0) for y in g]); B['na-wzgorzu'] = siatka(kepki(G, [1.3, 1.9, 2.1, 1.9, 1.3], 13., .18, (.25, .2, 1.), los, plasko=True), 17000, .13, .12)
    # ——— komora czwarta: ramię poziome i pionowe litery T (połowa lewa), koszyczek wystający przez otwór boczny ———
    import trimesh; KW = wczytaj_bryly('mozgowie_podstawa', pelne=True)['komora-czwarta']; kv = np.asarray(KW['v'], float); kt = np.asarray(KW['t']); mm = trimesh.Trimesh(kv, kt, process=True); from trimesh.ray.ray_pyembree import RayMeshIntersector; R = RayMeshIntersector(mm)
    def na_scianie(P, w=.35):
        P = np.array(P, float)+[X0, 0, 0]; Y = []
        for p in P: l, *_ = R.intersects_location([[p[0], -40, p[2]]], [[0, -1., 0]], multiple_hits=False); Y.append(l[0][1]-w if len(l) else np.nan)
        Y = np.array(Y); ok = ~np.isnan(Y); P[:, 1] = np.interp(np.arange(len(P)), np.nonzero(ok)[0], Y[ok]); return P
    RAM = na_scianie([(1.1, 0, 1505.2), (3.4, 0, 1505), (6, 0, 1504.2), (8.6, 0, 1503.2), (11, 0, 1502), (12.8, 0, 1501.2)]); NOG = na_scianie([(1.5, 0, 1504.8), (1.5, 0, 1502.4), (1.35, 0, 1499.6), (1.1, 0, 1497.2), (.95, 0, 1495.6)]); 
    B['czwarta'] = siatka(np.concatenate([kepki(RAM, [1.0, 1.4, 1.3, 1.2], 14., .14, (0, 1., .1), los, plasko=True), kepki(NOG, [1.0, .9, .75, .6], 14., .125, (0, 1., .1), los, plasko=True)]), 18000, .10, .07)
    B['koszyczek'] = siatka(kepki(x((12.6, -66, 1501.1), (14.6, -67.3, 1500.3), (16.4, -68.4, 1499.9), (17.8, -69.2, 1499.9)), [1.1, 1.8, 2.3, 1.9], 18., .165, None, los), 9000, .12, .08)
    zapisz_tk('komory_sploty', B); [print(k, len(b['t']), b['v'].min(0).round(1), b['v'].max(0).round(1)) for k, b in B.items()]
