"""Język z brodawkami (rzeźba własna, wymiary języka postaci): grzbiet z czterema rodzajami brodawek, bruzda graniczna, nasada z grudkami, nagłośnia, nerwy czuciowo-smakowe; osobno wycinek z jedną brodawką okoloną i jego przekrój → ../bryly/jezyk.npz, ../bryly/jezyk_przekroj.npz"""
import sys, io; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1])]
from _bryly_wspolne import *; from scipy.spatial import cKDTree; from PIL import Image
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(12); B = {}; edt = nd.distance_transform_edt; SZYBKO = 'szybko' in sys.argv
# ——— kształt: linia środkowa grzbietu (y, z), półszerokość i grubość wzdłuż niej ———
GRZ = linia([(0, -169.5, 1454.2), (0, -167.0, 1457.0), (0, -160, 1460.6), (0, -150, 1464.6), (0, -140, 1466.8), (0, -130, 1466.2), (0, -121.5, 1462.0), (0, -115, 1454.6), (0, -111.4, 1446.5), (0, -109.6, 1438.5)], .1)[:, 1:]; SK = np.r_[0, np.cumsum(np.linalg.norm(np.diff(GRZ, axis=0), axis=1))]; LS = SK[-1]
pol = lambda s: np.interp(s, [0, 1, 3, 7, 13, 21, 30, 40, 48, 56, 66, 80], [3.5, 6.2, 9.6, 13.6, 17.0, 19.3, 20.2, 20.4, 19.6, 17.6, 15.0, 13.4])
S0, NACH = 49.5, .74; bruz = lambda x: S0-NACH*np.sqrt(x*x+1.2)+NACH*1.1                                                        # bruzda graniczna: litera V z wierzchołkiem ku gardłu
OKO = [(x_, bruz(np.array(x_))-3.9-.35*(abs(x_) < 1)+rng.uniform(-.25, .25), r) for x_, r in ((0, 1.35), (4.1, 1.45), (-4.3, 1.55), (8.1, 1.5), (-8.0, 1.35), (11.7, 1.3), (-11.9, 1.4), (15.0, 1.1), (-14.8, 1.05))]
def rozrzut(n, d, wolno, prob=60000):
    """punkty (x, s) nie bliżej niż d, tam gdzie wolno()"""
    X = np.c_[rng.uniform(-21, 21, prob), rng.uniform(0, LS, prob)]; X = X[wolno(X[:, 0], X[:, 1])]; W = []; siat = {}
    for p in X:
        k = (int(p[0]//d), int(p[1]//d))
        if any((abs(q[0]-p[0])**2+(q[1]-p[1])**2) < d*d for i in (-1, 0, 1) for j in (-1, 0, 1) for q in siat.get((k[0]+i, k[1]+j), [])): continue
        siat.setdefault(k, []).append(p); W.append(p)
        if len(W) >= n: break
    return np.array(W)
przod = lambda x, s: (s < bruz(x)-7.6) & (np.abs(x) < pol(s)*.88) & (s > 2.6)
GRZYB = rozrzut(150, 1.9, lambda x, s: przod(x, s) & (rng.uniform(size=len(x)) < np.clip(.10+1.1*np.exp(-s/9)+.9*np.clip(np.abs(x)/pol(s)-.62, 0, 1)*2.2, 0, 1))); RG = rng.uniform(.36, .56, len(GRZYB)); print(len(GRZYB), 'grzybowatych')
NIT = rozrzut(9999, .78, lambda x, s: (s < bruz(x)-1.0) & (np.abs(x) < pol(s)*1.0) & (s > .6)); GRU = rozrzut(400, 3.1, lambda x, s: (s > bruz(x)+2.6) & (np.abs(x) < pol(s)*.92)); print(len(NIT), 'nitkowatych', len(GRU), 'grudek')
def relief(x, s):
    """wysokość rzeźby grzbietu w mm i udział czerwieni (0 – blady nabłonek brodawek nitkowatych, 1 – brodawka grzybowata)"""
    P = np.c_[x, s]; h = np.zeros(len(x)); w = np.where(s > bruz(x), .56, .46); pr = np.clip((bruz(x)-s)/.8, 0, 1)*np.clip((s-.2)/1.5, 0, 1); d, i = cKDTree(NIT).query(P); pr2 = pr*np.clip((pol(s)*1.04-np.abs(x))/1.5, 0, 1); t = np.clip(1-d/.42, 0, 1); h += pr2*(.42*t**1.3); w += -.44*pr2*t
    d, i = cKDTree(GRZYB).query(P); r = RG[i]; k = np.clip(1-(d/r)**4, 0, 1)**.5; ok = d < r*1.25; h = np.where(ok, np.where(d < r, .20+.36*k, .02), h); w = np.where(d < r*1.08, .98, w); w = np.where(ok & (d >= r*1.08), .5, w)
    for x0, s0, r in OKO:
        d = np.hypot(x-x0, (s-s0)); wal = d < r+2.2; h_ = np.where(d < r, .34-.10*np.clip((d-r+.35)/.35, 0, 1)**2*1.6, np.where(d < r+.42, -1.25, .30*np.exp(-((d-r-.95)/.55)**2)+h*np.clip((d-r-1.1)/1., 0, 1))); h = np.where(wal, h_, h); w = np.where(d < r, .50, np.where(d < r+.42, .92, np.where(wal, .5+(w-.5)*np.clip((d-r-1.1)/1., 0, 1), w)))
    e = s-bruz(x); h -= .75*np.exp(-(e/.62)**2)*(np.abs(x) < pol(s)*.95); w += .2*np.exp(-(e/.7)**2); h -= 1.9*np.exp(-((x/1.0)**2+((s-bruz(np.zeros(1))[0]-.2)/1.1)**2))                          # bruzda i otwór ślepy
    ty = np.clip(e/1.8, 0, 1); d, i = cKDTree(GRU).query(P); h += ty*(.95*np.clip(1-(d/1.55)**2, 0, 1)**.7-.85*np.exp(-(d/.30)**2)); w += ty*(.12*np.exp(-(d/.5)**2)-.10); h -= .85*np.exp(-(x/1.15)**2)*np.clip((s-6)/8, 0, 1)*np.clip((bruz(x)-6-s)/5, 0, 1)                    # grudki migdałka językowego, bruzda pośrodkowa
    return h, np.clip(w, 0, 1)
def kształt(P):
    """pole odległości języka (bez rzeźby), położenie na grzbiecie (x, s) i jak bardzo punkt należy do grzbietu"""
    x, yz = P[:, 0], P[:, 1:]; dg, i = cKDTree(GRZ).query(yz); T = np.gradient(GRZ, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; nn = np.c_[-T[:, 1], T[:, 0]]; b = ((yz-GRZ[i])*nn[i]).sum(1); s = SK[i]; w = pol(s); gl = np.interp(s, [0, 4, 12, 25, 45, 80], [4.2, 7.0, 11, 15, 17, 16]); u = np.abs(x)/w; opad = 1.0*u**2+3.6*np.clip(u-.55, 0, 2)**2*2.1+w*.16*np.clip(u, 0, 1.4)**6                            # sklepienie grzbietu i zaokrąglony brzeg
    gora = b+opad; bok = (np.abs(x)-w*(1-.16*np.clip((-b-6)/9, 0, 1.5)))*.96; dol = -b-gl; d = smax(smax(gora*.93, bok, 3.4), dol, 3.0); d = np.where(i == 0, smax(d, np.hypot(dg, 0)-1.2, 1.5), d); return d, s, np.clip((-b-3.2-opad*.4)/2.4, 0, 1)
def lisciaste(P, s):
    e = (P[:, 1]+138.6)/1.0; ob = np.clip(1-np.abs((P[:, 1]+133.0)/6.6)**6, 0, 1)*np.clip((np.abs(P[:, 0])-14.6)/2.2, 0, 1); zz = np.clip(1-np.abs((P[:, 2]-1454.2)/5.4)**4, 0, 1); f = P[:, 1]+.22*(P[:, 2]-1454)*np.sign(1)+.5*np.sin(P[:, 2]*.8); return ob*zz, f
K = .55 if SZYBKO else .255; S = Siec((-23, 23), (-173, -101), (1434, 1470.5), K); P = S.punkty(); ks = S.ks; d, s, spod = kształt(P); x = P[:, 0]; blisko = np.abs(d) < 3.2; h, w = np.zeros(len(P), 'f4'), np.full(len(P), .5, 'f4'); h[blisko], w[blisko] = relief(x[blisko], s[blisko]); m = 1-spod; h *= m; w = w*m+(1-m)*.42
ob, f = lisciaste(P, s); li = ob*(1-np.clip((P[:, 2]-1459.5)/2, 0, 1)); fald = np.abs(np.sin(np.pi*f/1.9)); h += (li*(.62*fald**.55-.55)).astype('f4'); w = np.where(li > .3, np.clip(.62+.3*(1-fald), 0, 1), w); d = (d-h).reshape(ks); y, z = P[:, 1].reshape(ks), P[:, 2].reshape(ks); X_ = x.reshape(ks)
wed = np.exp(-(X_/1.6)**2)*np.clip((1450-z)/4, 0, 1)*np.clip((-158-y)/4, 0, 1)*0; pod = 1441.4; d_ = smax(d, pod-z, .5)                                                # od spodu język odcięty: widać mięśnie
# ——— nagłośnia za nasadą ———
nz = 1437+np.linspace(0, 29, 120); ny = -104.6+.9*np.sin((nz-1437)/29*np.pi)+3.6*np.clip((nz-1454)/14, 0, 1)**2*1.0; dn, i = cKDTree(np.c_[ny, nz]).query(P[:, 1:]); hn = (nz[i]-1437)/29; pw = linia([(0, 0, 5.4), (0, .3, 9.0), (0, .62, 10.9), (0, .86, 9.6), (0, 1, 6.6)], .01)[:, 1:]; pw = np.interp(hn, pw[:, 0], pw[:, 1]); yn = np.interp(np.clip(z, 1437, 1466), nz, ny); kr = .030*X_**2; nag = np.maximum(np.abs(y-yn-kr+0)-(1.35-.45*np.clip((z-1452)/14, 0, 1)), 0); nag = np.sqrt(np.maximum(np.abs(X_)-pw.reshape(ks), 0)**2+np.maximum(np.abs(y-yn-kr)-1.0, 0)**2+np.maximum(z-1465.2, 0)**2)-.55
fa = np.maximum(np.abs(X_)-.7, np.maximum(-(y+113), y+103.5)); fa = smax(fa, z-1451.6, .6)                                                                 # fałd językowo-nagłośniowy pośrodkowy
kol = smax(np.minimum(nag, fa), pod-z, .4); tr = 1.0
v, t, n = S.siatka(d_, ile=60000 if SZYBKO else 180000); print('język', len(t), flush=True); W = lambda F, v: S.nad(np.asarray(F, 'f4').reshape(ks), v); a = cien(v, n, [(v, t)], 5, 40, 1.05); wv = W(w, v); wv = np.where(v[:, 2] < pod+.35, .5+.3*np.sin(v[:, 0]*3.1+np.sin(v[:, 1]*.8)), wv)
kd, ks_, _ = kształt(v); x_, s_ = v[:, 0], ks_; gr = 1-np.clip(_, 0, 1); e = bruz(x_)-s_; P2 = np.c_[x_, s_]; do = np.min([np.hypot(x_-a_, s_-b_)-r-1.35 for a_, b_, r in OKO], 0); dg, ig = cKDTree(GRZYB).query(P2); lb, _f = lisciaste(v, s_); lb = lb*(1-np.clip((v[:, 2]-1459.5)/2, 0, 1)); spodF = np.clip((pod+.3-v[:, 2])*6, -9, 9)
q = czesci(v, t, n, {'okolone': np.where(gr > .5, -do, -9), 'grzybowate': np.where(gr > .4, (RG[ig]*1.15-dg)*3, -9), 'lisciaste': (lb-.35)*4, 'nitkowate': np.minimum(np.minimum((e-7.1), 1.0), (gr-.45)*2), 'reszta': np.zeros(len(v)), 'spod': spodF}, a=a, w=wv); B.update(q)
v, t, n = S.siatka(nd.gaussian_filter(kol.astype('f4'), .7), ile=9000); B['naglosnia'] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t), (q['reszta']['v'], q['reszta']['t'])], 7, 40, 1.), w=np.clip(.35+.25*np.clip((1452-v[:, 2])/8, 0, 1), 0, 1))
# ——— nerwy w głębi języka: językowy ze struną do przednich dwóch trzecich, językowo-gardłowy do nasady i brodawek okolonych ———
def na(x0, s0, gl): i = int(np.clip(np.searchsorted(SK, s0), 0, len(SK)-1)); T = GRZ[min(i+5, len(GRZ)-1)]-GRZ[max(i-5, 0)]; T = T/np.linalg.norm(T); g = gl+1.0*(abs(x0)/pol(s0))**2+w_o(abs(x0)/pol(s0), pol(s0)); return np.array([x0, GRZ[i][0]+T[1]*g, GRZ[i][1]-T[0]*g])
w_o = lambda u, w: 3.6*np.clip(u-.55, 0, 2)**2*2.1+w*.16*np.clip(u, 0, 1.4)**6
def galazki(id, PN, cele, r0, r1, gl=.35):
    H = [rura(linia(np.c_[np.array(PN, float), np.linspace(r0, r0*.62, len(PN))], .5)[:, :3], np.linspace(r0, r0*.62, len(linia(np.c_[np.array(PN, float), np.linspace(r0, r0*.62, len(PN))], .5))), 14)]; pien = linia(np.c_[np.array(PN, float), np.linspace(r0, r0*.62, len(PN))], .5)
    for (x0, s0) in cele: c = na(x0, s0, gl); j = np.argmin(np.linalg.norm(pien[:, :3]-c, axis=1)*1.0+np.abs(np.arange(len(pien))/len(pien)-.12)*0); j = max(2, j-int(9+rng.uniform(0, 7))); p = pien[j]; sr = (p[:3]+c)/2; sr[2] -= .16*np.linalg.norm(c-p[:3]); sr += rng.normal(size=3)*.35; q_ = linia([p[:3], p[:3]*.55+sr*.45+(pien[min(j+6, len(pien)-1), :3]-p[:3])*.6, sr, c*.8+sr*.2, c], .5); H.append(rura(q_, np.linspace(p[3]*.5, r1, len(q_)), 8))
    return zloz(*H)
def dod(id, q): v, t, n = q; B[id] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)], 3, 24, .7), w=np.zeros(len(v)))
wyb = lambda L, n: [tuple(p) for p in np.array(L)[rng.permutation(len(L))[:n]]]
GL = GRZYB[(GRZYB[:, 0] > .8)]; dod('n-jezykowy', galazki('j', [(22.5, -118.5, 1446.5), (19.4, -125, 1446.6), (15.4, -134, 1447.4), (12.0, -144, 1449.6), (9.0, -153, 1451.0), (5.6, -161, 1452.8), (3.0, -165.4, 1454.6)], wyb(GL, 44)+[(17.0, 24.0), (18.2, 30), (18.4, 35.2)], 1.05, .10))
OKL = [(a_, b_) for a_, b_, r in OKO if a_ > -1]; GP = GRU[GRU[:, 0] > .4]; dod('n-ix', galazki('ix', [(20.6, -106.0, 1444.0), (16.6, -110.4, 1445.8), (12.6, -114.2, 1449.0), (9.2, -118.2, 1453.2), (6.6, -122.0, 1456.4)], OKL+[(a_+.9, b_-.6) for a_, b_ in OKL]+wyb(GP, 22)+[(17.9, 37.4)], .95, .10))
zapisz_tk('jezyk', {'je-'+k: b for k, b in B.items()}); [print(k, len(b['t']), b['v'].min(0).round(1), b['v'].max(0).round(1)) for k, b in B.items()]; np.savez(ROB/'jezyk_oko.npz', oko=np.array(OKO), GRZ=GRZ, SK=SK)
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; KO = {'okolone': '#D0645C', 'grzybowate': '#C2463E', 'lisciaste': '#D98070', 'nitkowate': '#E0ABA2', 'reszta': '#D28F86', 'spod': '#A8483E', 'naglosnia': '#DDA093', 'n-jezykowy': '#E8CF7A', 'n-ix': '#C98C30'}; L = lambda *a: [(B[k]['v'], B[k]['t'], KO[k]) for k in a]
    ren(ROB/'je0.png', L('okolone', 'grzybowate', 'lisciaste', 'nitkowate', 'reszta', 'spod', 'naglosnia'), 150, 48, (0, -136, 1456), 82, W=1000, H=800, ao=8); ren(ROB/'je1.png', L('okolone', 'grzybowate', 'lisciaste', 'nitkowate', 'reszta', 'spod', 'naglosnia'), 95, 14, (14, -132, 1454), 34, W=1000, H=800, ao=8); ren(ROB/'je2.png', L('okolone', 'grzybowate', 'lisciaste', 'nitkowate', 'reszta', 'spod', 'naglosnia'), 170, 62, (0, -122, 1462), 34, W=1000, H=800, ao=8); ren(ROB/'je3.png', L('n-jezykowy', 'n-ix', 'okolone', 'grzybowate', 'spod'), 140, 40, (4, -134, 1456), 72, W=1000, H=800, ao=8)
