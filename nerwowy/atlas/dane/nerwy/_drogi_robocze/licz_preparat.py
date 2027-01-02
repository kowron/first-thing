#!/usr/bin/env python3
"""Preparat pod długie drogi nerwowe: mózgowie, pień i rdzeń z prawdziwej tkanki, otwarte gładko wygiętą powierzchnią tuż za drogą (od przodu: ruch, czucie; od tyłu: sznury tylne) albo pośrodku (drogi rdzeniowo-móżdżkowe).
Drogi leżą na tej powierzchni, więc nic ich nie zasłania, a widać, przez co przechodzą. → ../bryly/drogi_preparat.npz + drogi_preparat_obraz.webp
Półkule: wolumen mózgowia (mozgowie.py); pień: połówki brył z okolicy pnia; rdzeń: przekroje z _rdzen_przekroj.py; cięcie pośrodkowe: malowidło z okolicy komór.      python3 licz_preparat.py [podglad.jpg]      (ok. 4 min)"""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D/'_ucho_robocze/preparat'), str(D.parents[1]/'narzedzia')]
import numpy as np, scipy.ndimage as nd, trimesh, shapely as sh, fast_simplification as fs; from PIL import Image
from scipy.interpolate import RBFInterpolator; from skimage import measure
import mozgowie as M, mozgowie_tkanka as MT; from nerwy import wczytaj_bryly, slug
from _bryly_wspolne import zapisz_tk, wczytaj_tk, cien, zwrot, normalne; from _rdzen_osie import ys, ab, P; from _rdzen_przekroj import szara, obrys; from malarz import miks, kl, gst
X0, PX, ZD, ZG, UM = -.65, .125, 1461., 1632., 68.; MT.PX = PX; KS = (int(2*UM/PX), int((ZG-ZD)/PX)); rng = np.random.default_rng(5)
UU, VV = np.meshgrid(-UM+(np.arange(KS[0])+.5)*PX, ZD+(np.arange(KS[1])+.5)*PX, indexing='ij')
PD, PN, PJ = (wczytaj_bryly(k, pelne=True) for k in ('mozgowie_podstawa', 'pien', 'pien_jadra'))

# ——— 1. powierzchnie otwarcia y = S(|x|, z) ———
def brzeg_zakretu(id, tyl):
    """tylny (albo przedni) brzeg zakrętu w kratkach 7 mm: tędy ma iść cięcie, żeby cały zakręt został po stronie drogi"""
    v = PD[id]['v']; u, k = np.unique(np.floor(np.c_[v[:, 0]/7, v[:, 2]/7]), axis=0, return_inverse=True); k = k.ravel(); return [(*v[k == i][:, [0, 2]].mean(0), (np.percentile(v[k == i][:, 1], 82)+1. if tyl else np.percentile(v[k == i][:, 1], 18)-1.)) for i in range(len(u)) if (k == i).sum() > 6]
rd = lambda c: [(0., z, float(ys(z)+c*ab(z)[1])) for z in (1461, 1466, 1471)]
OS = {  # (|x|, z, y): punkty tuż za drogą; pień i torebka – z przebiegów w drogi_dlugie.py
 'przod': (rd(.45)+[(2, 1477, -60.4), (0, 1486, -66.4), (3, 1491, -69.6), (4, 1498.6, -73.6), (4.5, 1506, -78.6), (5.7, 1514, -83.2), (8, 1525, -87), (11.6, 1535, -87.6), (14.6, 1545, -88.6), (18.4, 1556, -89.4), (22.4, 1568, -86), (27, 1583, -76), (0, 1545, -87.6), (0, 1560, -88), (0, 1580, -84), (34, 1560, -92), (50, 1535, -90), (36, 1535, -90), (55, 1548, -93), (20, 1516, -82), (15, 1500, -76)], ('k-zakret-przedsrodkowy', True)),
 'tyl': (rd(.45)+[(7, 1477, -60.4), (0, 1486, -62.4), (8, 1496, -65.6), (8, 1505.5, -69.6), (3, 1509, -69.8), (9, 1515, -72), (2, 1524, -73), (10.8, 1524.4, -73.6), (3, 1534, -71), (12.2, 1533.7, -72.6), (3, 1541, -69.6), (13.4, 1542, -73), (17.6, 1549.4, -74), (21.6, 1555, -75), (25, 1564, -75), (28.4, 1577, -69), (32, 1588, -63), (0, 1560, -76), (0, 1580, -66), (36, 1566, -78), (46, 1571, -77), (50, 1535, -78), (36, 1535, -76), (55, 1550, -81), (20, 1516, -73), (15, 1500, -68)], ('k-zakret-zasrodkowy', True)),
 'grzbiet': (rd(.25)+[(0, 1478, -60.6), (3, 1486, -66.8), (0, 1492, -72.6), (0, 1497, -74.6), (0, 1501, -76.6), (3, 1501, -76.2), (0, 1505, -78.6), (3, 1505, -78.8), (7, 1497, -70), (8, 1503, -73), (9, 1509, -78), (3.2, 1509, -82.), (5.2, 1516, -84.6), (7, 1523, -84.8), (9.2, 1529.6, -83.8), (11.2, 1536.4, -82.4), (13.6, 1543, -81.4), (17.6, 1549.4, -81.6), (21.6, 1555, -82.4), (25.4, 1564, -83), (28.4, 1577, -79), (32, 1588, -74), (0, 1545, -84), (0, 1560, -84), (0, 1580, -76), (38, 1560, -88), (50, 1535, -84), (36, 1535, -84), (55, 1550, -90), (20, 1516, -80), (15, 1500, -74)], ('k-zakret-zasrodkowy', False))}
def powierzchnia(nz):
    Q, (zk, tyl) = OS[nz]; Q = np.array(Q, float); B = np.array(brzeg_zakretu(zk, tyl)); A = np.r_[Q, B[:, [0, 1, 2]]]; A = np.r_[A, A[A[:, 0] > .5]*[-1, 1, 1]]; w = np.r_[np.full(len(Q), 1.), np.full(len(B), 9.)]; w = np.r_[w, w[np.r_[Q[:, 0], B[:, 0]] > .5]]
    f = RBFInterpolator(A[:, :2]/10, A[:, 2], smoothing=w*.09, kernel='thin_plate_spline'); u, z = np.arange(-72, 73, 2.), np.arange(1455, 1641, 2.); G = f(np.stack(np.meshgrid(u, z, indexing='ij'), -1).reshape(-1, 2)/10).reshape(len(u), len(z)); G = (G+G[::-1])/2
    def S(x, z): return nd.map_coordinates(G, [(np.asarray(x, float)+72)/2, (np.asarray(z, float)-1455)/2], order=3, mode='nearest')
    print(nz, 'nachylenie max', round(float(np.hypot(*np.gradient(G, 2)).max()), 2), 'odchyłka od punktów', round(float(np.abs(S(Q[:, 0], Q[:, 1])-Q[:, 2]).max()), 2), 'zakręt', round(float(np.percentile(np.abs(S(B[:, 0], B[:, 1])-B[:, 2]), 90)), 1)); return S
SF = {k: powierzchnia(k) for k in OS}

# ——— 2. objętości: półkule (1 mm) i pień (0,5 mm) jako pola, dodatnie w środku ———
def etykiety(P_): 
    E = M._w()['E']; q = M._cialo_do_wol(P_, 9); i = np.rint((np.abs(q*[1, 0, 0])+q*[0, 1, 1]-M.POCZ)/M.OCZKO).astype(int); ok = ((i >= 0) & (i < E.shape)).all(1); L = np.zeros(len(i), 'i4'); L[ok] = E[tuple(i[ok].T)]; return L
TYLOMOZG = M.numery('móżdżek', 'most', 'rdzeń przedłużony', 'white matter of hindbrain', 'śródmózgowie', 'fourth ventricle', 'cerebellar deep nuclei', '-cerebral peduncle (crus cerebri)')
SRODM = M.numery('śródmózgowie'); TRZON_P = M.numery('most', 'rdzeń przedłużony', 'śródmózgowie', *('-'+q+' cerebellar peduncle'+k for q, k in (('middle', ''), ('inferior', ''), ('superior', ' (brachium conjunctivum)'))))
def polkula(h=1.):
    o = np.array([X0, -170., 1512.]); n = np.array([72, 184, 122]); G = np.stack(np.meshgrid(*[a+h*np.arange(k) for a, k in zip(o, n)], indexing='ij'), -1).reshape(-1, 3); L = np.concatenate([etykiety(g) for g in np.array_split(G, 24)]).reshape(n); m = (L > 0) & ~np.isin(L, TYLOMOZG); m = nd.binary_fill_holes(np.pad(nd.binary_closing(np.pad(m, 4), iterations=1), 0))[4:-4, 4:-4, 4:-4]; L_, k = nd.label(m); m = L_ == np.bincount(L_.ravel())[1:].argmax()+1; return nd.gaussian_filter(m.astype('f4'), .9, mode='nearest')-.5, o, h
def pien(h=.5):
    o = np.array([X0-26., -102., 1458.]); n = np.array([105, 108, 180]); G = np.stack(np.meshgrid(*[a+h*np.arange(k) for a, k in zip(o, n)], indexing='ij'), -1).reshape(-1, 3); G[:, 0] = X0+np.abs(G[:, 0]-X0)+.02; m = np.zeros(len(G), bool)
    for k in ('pol-srodmozgowie', 'pol-most', 'pol-rdzen-przedluzony'): b = PN[k]; m |= trimesh.Trimesh(b['v'], b['t'], process=True).contains(G)
    m |= np.concatenate([np.isin(etykiety(g), TRZON_P) for g in np.array_split(G, 12)])                     # siatka pnia ma pośrodku luki; dopełnia je wolumen
    m = nd.binary_fill_holes(nd.binary_closing(m.reshape(n), iterations=2)); zz = o[2]+h*np.arange(n[2]); k = int((1467-o[2])/h); m[:, :, :k] = m[:, :, k:k+1]; odl_ = lambda q: nd.distance_transform_edt(q)-nd.distance_transform_edt(~q); x_, y_ = np.meshgrid(o[0]+h*np.arange(n[0])-X0, o[1]+h*np.arange(n[1]), indexing='ij')
    for j in np.nonzero(zz < 1489)[0]:                                          # dolny koniec rdzenia przedłużonego przechodzi w przekrój rdzenia kręgowego
        a, b = ab(min(zz[j], 1470)); w = float(gst(1488., 1467., zz[j])); m[:, :, j] = odl_(m[:, :, j])*(1-w)+odl_(np.hypot(x_/(a+.15), (y_-float(ys(zz[j])))/(b+.15)) < 1)*w > 0
    return nd.gaussian_filter(m.astype('f4'), .9)-.5, o, h
FP, FS = polkula(), pien(); print('objętości gotowe', flush=True)
def skorupa(F, S, zn, ile, zap=.0):
    """powierzchnia zewnętrzna tej części, która zostaje za (zn=1) albo przed (zn=-1) cięciem"""
    f, o, h = F; X = [o[i]+h*np.arange(f.shape[i]) for i in range(3)]; x, z = np.meshgrid(X[0], X[2], indexing='ij'); s = S(x-X0, z); d = zn*(X[1][None, :, None]-s[:, None, :])/h*.5; g = np.minimum(f, d); g = np.pad(g, 1, constant_values=-.5); v, t, *_ = measure.marching_cubes(g, 0.); t = t[:, ::-1]; v = (v-1)*h+o; c = v[t].mean(1); t = t[zn*(c[:, 1]-S(c[:, 0]-X0, c[:, 2])) > .25*h]; C_ = trimesh.Trimesh(v, t, process=False).split(only_watertight=False); m = trimesh.util.concatenate([q for q in C_ if len(q.faces) > 400]); v, t = fs.simplify(m.vertices.astype('f4'), m.faces.astype('i4'), target_count=ile, agg=5); v = v.astype(float); n = normalne(v, t); return v, t, n

# ——— 3. malowanie powierzchni cięcia ———
def na_cieciu(S): return lambda U, V, p, u, v, oczko, co=12: _szybko(S, U, V, p, u, v, oczko)
def _szybko(S, U, V, p, u, v, oczko):
    co = max(1, int(3/oczko)); x, y = U[:, 0], V[0]; kx, ky = np.arange(0, len(x)+co, co), np.arange(0, len(y)+co, co); X, Y = np.meshgrid(x[0]+kx*oczko, y[0]+ky*oczko, indexing='ij'); Q = p+X.reshape(-1, 1)*u+Y.reshape(-1, 1)*v; Q[:, 1] = S(Q[:, 0]-X0, Q[:, 2]); q = M._cialo_do_wol(np.c_[X0+np.abs(Q[:, 0]-X0), Q[:, 1:]], 9).reshape(*X.shape, 3); ix = np.stack(np.meshgrid(np.arange(len(x))/co, np.arange(len(y))/co, indexing='ij')).reshape(2, -1); return np.stack([nd.map_coordinates(q[..., k], ix, order=1) for k in range(3)], 1)
def probka(F, S):
    f, o, h = F; x = X0+(np.abs(UU) if F is FP else UU); return nd.map_coordinates(f, [(x-o[0])/h, (S(UU, VV)-o[1])/h, (VV-o[2])/h], order=1, mode='constant', cval=-.5)
JADRA_P = [k for k in PJ if 'siatk' not in k.lower()]
def ciecie(nz):
    S = SF[nz]; M._szybko = na_cieciu(S); pl = dict(p=[X0, 0., 1545.], n=[0., -1., 0.], u=np.array([1., 0, 0]), v=np.array([0, 0, 1.])); W = M.przekroj(pl, {k: list(w[0]) for k, w in M.POLA.items()}); w = MT.obraz(pl, W); im = np.asarray(w['im'].convert('RGB'), 'f4')[::-1].transpose(1, 0, 2)/255; a, b = (int(round((w['p0'][0]-X0+UM)/PX)), int(round((w['p0'][2]-ZD)/PX)))
    K = np.zeros((*KS, 3), 'f4')+MT.rgb('#80574C'); s0, s1 = max(0, a), max(0, b); e0, e1 = min(KS[0], a+im.shape[0]), min(KS[1], b+im.shape[1]); K[s0:e0, s1:e1] = im[s0-a:e0-a, s1-b:e1-b]
    L = MT._etykiety_na_plaszczyznie(pl, np.array([-UM, ZD-1545.]), KS)[0]; mp = (L > 0) & ~np.isin(L, [k for k in TYLOMOZG if k not in SRODM]) & (VV > 1512); mp = nd.binary_fill_holes(nd.binary_closing(np.pad(mp, 20), iterations=int(3.4/PX)))[20:-20, 20:-20]; ms = probka(FS, S) > 0; lk = nd.binary_closing(np.pad(mp | ms, 50), iterations=44)[50:-50, 50:-50] & (VV > 1519) & (VV < 1543) & (np.abs(UU) < 17); ms |= lk & (VV < 1531.5); mp |= lk & (VV > 1530)
    # pień: własne malowidło – włókna wzdłuż osi, w części podstawnej mostu pęczki poprzeczne, jądra z okolicy pnia
    n1, n2, n3 = (MT.szum(KS, q, rng) for q in (.3, .8, 2.6)); wl = MT.smugi(MT.szum(KS, .22, rng), np.zeros(KS, 'f4'), np.ones(KS, 'f4'), 4.); pp = MT.smugi(MT.szum(KS, .3, rng), np.ones(KS, 'f4'), np.zeros(KS, 'f4'), 2.4); Y = S(UU, VV); B_ = miks('#E8D2BF', '#CFAD99', kl(.44+.13*wl+.10*n2+.12*n3)); podst = gst(-80.5, -83.5, Y)*gst(1504, 1507, VV)*gst(1531, 1528.5, VV); B_ = miks(B_, miks(miks('#C79D8B', '#B58876', kl(.5+.2*n2)), miks('#F0E2CF', '#DFC9B3', kl(.45+.2*n1)), gst(.15, .75, pp*.5+.5)), podst*.85); odn = gst(-82, -86, Y)*gst(1530, 1534, VV); B_ = miks(B_, miks('#F3E7D6', '#DEC8B0', kl(.42+.16*wl)), odn*.8)
    B_ = miks(B_, miks('#F4EADA', '#E0CCB6', kl(.40+.13*wl+.10*n3)), gst(1487, 1466, VV)*.9)
    co = 3; u_, v_ = UU[::co, ::co], VV[::co, ::co]; Q = np.c_[X0+np.abs(u_).ravel()+.03, S(u_, v_).ravel(), v_.ravel()]; w_ = ms[::co, ::co].ravel()
    for k in JADRA_P:
        b = PJ[k]; lo, hi = b['v'].min(0)-.1, b['v'].max(0)+.1; i = np.nonzero(w_ & ((Q > lo) & (Q < hi)).all(1))[0]
        if len(i) < 4: continue
        j = trimesh.Trimesh(b['v'], b['t'], process=True).contains(Q[i]); m = np.zeros(len(Q), 'f4'); m[i[j]] = 1
        if m.sum() < 4: continue
        m = nd.gaussian_filter(nd.zoom(m.reshape(u_.shape), co, order=0)[:KS[0], :KS[1]], .22/PX); m = np.pad(m, [(0, KS[0]-m.shape[0]), (0, KS[1]-m.shape[1])], mode='edge'); c = MT.rgb(MT.barwa_tkanki(k)) if MT.TKANKI.get(k) else MT.rgb('#BE9785'); m = gst(.3, .7, m)*(.55 if MT.TKANKI.get(k, ('mieszana',))[0] == 'mieszana' else .66)*np.interp(VV, [1466, 1484], [.35, 1.]); B_ = B_*(1-m[..., None])+c*(1+.06*n2+.04*n1)[..., None]*m[..., None]
    d = nd.distance_transform_edt(ms).astype('f4')*PX; B_ = B_*(1-.16*np.exp(-d/.5))[..., None]; B_ = miks(B_, '#8E5A4E', np.exp(-((d-.12)/.15)**2)*.45); g = nd.gaussian_filter(ms.astype('f4'), .15/PX)[..., None]; g = g*gst(1533, 1527, VV)[..., None]; K = K*(1-g)+B_*g
    k4 = np.isin(L, M.numery('fourth ventricle', 'cerebral aqueduct')) & ~ms; K = miks(K, '#6B463F', nd.gaussian_filter(k4.astype('f4'), 1.5))
    lum = K.mean(-1); hh = np.clip(.5+1.1*(lum-nd.gaussian_filter(lum, 3.))+.5*(nd.gaussian_filter(lum, 3.)-nd.gaussian_filter(lum, 14.)), 0, 1); return np.clip(K, 0, 1), hh.astype('f4'), mp, ms, S
def wielokat(m, mn=14.):
    G = [sh.Polygon(c) for c in measure.find_contours(np.pad(nd.gaussian_filter(m.astype('f4'), 1.)-.5, 1, constant_values=-.5), 0.) if len(c) > 30]; F = None
    for g in sorted((g.buffer(0) for g in G), key=lambda g: -g.area): F = g if F is None else F.symmetric_difference(g)
    F = F.simplify(.9).buffer(0); L = [g for g in (F.geoms if hasattr(F, 'geoms') else [F]) if g.area*PX*PX > mn]; return sh.MultiPolygon(L)
def tafla(m, S, zn, u0, krok=3.2):
    """wycięte pole powierzchni cięcia jako siatka z oczkami krok mm; u – miejsce na wspólnym obrazie (kolumna, wiersz w pikselach)"""
    F = wielokat(m); sh.prepare(F); k = krok/PX; V, T, o = [], [], 0; a0, b0, a1, b1 = F.bounds
    for i in range(int(a0//k), int(a1//k)+1):
        for j in range(int(b0//k), int(b1//k)+1):
            q = sh.box(i*k, j*k, (i+1)*k, (j+1)*k)
            if F.contains(q): V.append(np.array([(i, j), (i+1, j), (i+1, j+1), (i, j+1)], float)*k); T.append(np.array([[0, 1, 2], [0, 2, 3]])+o); o += 4; continue
            g = F.intersection(q)
            for p in (g.geoms if hasattr(g, 'geoms') else [g]):
                if p.geom_type != 'Polygon' or p.area < .5: continue
                A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(p).geoms]).reshape(-1, 2); V.append(A); T.append(np.arange(len(A)).reshape(-1, 3)+o); o += len(A)
    c, ix = np.unique(np.concatenate(V).round(3), axis=0, return_inverse=True); t = ix.ravel()[np.concatenate(T)]; u, z = -UM+(c[:, 0]-1+.5)*PX, ZD+(c[:, 1]-1+.5)*PX; y = S(u, z); e = .2; n = np.c_[(S(u+e, z)-S(u-e, z))/(2*e), -np.ones(len(u)), (S(u, z+e)-S(u, z-e))/(2*e)]*zn; n /= np.linalg.norm(n, axis=1)[:, None]; v = np.c_[X0+u, y, z]; return dict(v=v, t=zwrot(v, t, n), n=n, px=np.c_[u0+c[:, 0]-.5, c[:, 1]-.5])

# ——— 4. rdzeń kręgowy: korytko po otwarciu, na jego dnie istota szara ———
ZR = np.r_[1466., 1462., np.linspace(1456, 1046, 42), 1041., 1038.]; NR_ = 104
def rdzen(c, zn, bok=False):
    """c – gdzie przechodzi cięcie (ułamek połowy grubości, dodatni ku tyłowi; bok=True: pośrodku, zostaje prawa połowa); zwraca (skorupa, dno, pasek obrazu)"""
    SK, DN, A_ = [], [], np.zeros((NR_, len(ZR)))
    for i, z in enumerate(ZR):
        a, b = ab(z); q = obrys(z, 40, 8); q = np.r_[q, (q*[-1, 1])[::-1][1:-1]]; F = sh.Polygon(q).buffer(0); F = max(F.geoms, key=lambda s: s.area) if F.geom_type != 'Polygon' else F; G = np.asarray(szara(z))*[a, b]; G = sh.Polygon(np.r_[G, (G*[-1, 1])[::-1]]).buffer(0)
        if bok: l = sh.LineString([(.25, -20), (.25, 20)]); R = F.intersection(sh.box(-20, -20, .25, 20))
        else: l = sh.LineString([(-20, c*b), (20, c*b)]); R = F.intersection(sh.box(-20, c*b if zn > 0 else -20, 20, 20 if zn > 0 else c*b))
        R = max(R.geoms, key=lambda s: s.area) if R.geom_type != 'Polygon' else R; j = F.intersection(l); j = max(j.geoms, key=lambda s: s.length) if hasattr(j, 'geoms') else j; p0, p1 = np.asarray(j.coords)[[0, -1]]; E = np.asarray(R.exterior.coords)[:-1]; i0, i1 = (np.linalg.norm(E-p, axis=1).argmin() for p in (p0, p1)); L1 = np.roll(E, -i0, 0)[:(i1-i0) % len(E)+1]; L2 = np.roll(E, -i1, 0)[:(i0-i1) % len(E)+1][::-1]; L_ = L1 if sh.LineString(L1).length > sh.LineString(L2).length else L2; d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L_, axis=0), axis=1))]; s = np.linspace(0, d[-1], 22); L_ = np.c_[np.interp(s, d, L_[:, 0]), np.interp(s, d, L_[:, 1])]; SK.append(P(z, *L_.T)); w = np.linspace(0, 1, 3)[:, None]; w_ = p0*(1-w)+p1*w; DN.append(P(z, *w_.T)); W_ = np.linspace(0, 1, NR_)[:, None]; W_ = p0*(1-W_)+p1*W_; A_[:, i] = [G.distance(sh.Point(x)) if not G.contains(sh.Point(x)) else -G.exterior.distance(sh.Point(x)) for x in W_]
    def siatka(F): F = np.array(F); m, k = F.shape[:2]; i = np.arange(m-1)[:, None]*k; j = np.arange(k-1)[None]; t = np.concatenate([np.stack([i+j, i+j+1, i+k+j], -1).reshape(-1, 3), np.stack([i+j+1, i+k+j+1, i+k+j], -1).reshape(-1, 3)]); v = F.reshape(-1, 3); n = normalne(v, t); return v, t, n
    v, t, n = siatka(SK); c_ = np.repeat(np.array(SK).mean(1), 22, 0); zw = np.sign(((v-c_)*n).sum()); t = t if zw > 0 else t[:, ::-1]; v2, t2, n2 = siatka(DN); k_ = np.array([1., 0, 0]) if bok else np.array([0, -zn, 0.]); t2, n2 = (t2, n2) if (n2@k_).sum() > 0 else (t2[:, ::-1], -n2); return (v, t, n*zw), (v2, t2, n2), A_
WYSP = 700                                                                    # wysokość paska obrazu (cały rdzeń ściśnięty w pionie)
def pasek(A_, bok):
    dl = (ZR[0]-ZR)/(ZR[0]-ZR[-1]); r = 1-(np.arange(WYSP)+.5)/WYSP; A = np.stack([np.interp(r, dl, a) for a in A_]); ks = A.shape; n1, n2, n3 = (nd.gaussian_filter(rng.standard_normal(ks), s) for s in ((.9, 9), (2.5, 6), (9, 30))); n1, n2, n3 = (q/q.std() for q in (n1, n2, n3)); u = np.linspace(0, 1, NR_)[:, None]; B = miks('#F4EADA', '#E0CCB6', kl(.36+.13*n1+.10*n2+.10*n3)); S_ = miks('#CFA595', '#B98D7D', kl(.45+.14*n2+.12*n3+.05*n1)); g = gst(.16, -.10, A)*gst(1., .965, r)[None]; K = B*(1-g[..., None])+S_*g[..., None]; K = K*(1-.10*np.exp(-(A/.14)**2))[..., None]; e = np.minimum(u, 1-u); K = K*(1-.22*np.exp(-e/.035))[..., None]; return np.clip(K, 0, 1), np.clip(.5+.05*n1-.14*g, 0, 1)

# ——— 5. wspólny obraz ———
W, KOL = {}, []; kol0 = 0
for i, (nz, zn) in enumerate((('przod', 1), ('tyl', 1), ('grzbiet', -1))):
    K, H, mp, ms, S = ciecie(nz); u0 = i*(KS[0]+4); KOL.append((u0, 0, K, H)); W[f'{nz}-polkule'] = tafla((mp & ~ms) | (mp & (VV > 1531)), S, zn, u0); W[f'{nz}-pien'] = tafla(ms & ((VV < 1531.3) | ~mp), S, zn, u0, 1.6); v, t, n = skorupa(FP, S, zn, 11000); o = len(v); W[f'{nz}-kora'] = dict(v=np.r_[v, v*[-1, 1, 1]+[2*X0, 0, 0]], t=np.r_[t, t[:, ::-1]+o], n=np.r_[n, n*[-1, 1, 1]]); v, t, n = skorupa(FS, S, zn, 7000); W[f'{nz}-pien-z'] = dict(v=v, t=t, n=n); print(nz, {k: len(b['t']) for k, b in W.items() if k.startswith(nz)}, flush=True)
xk = 3*(KS[0]+4); C4 = wczytaj_tk('komory_posrodek'); im = Image.open(D/'bryly/komory_posrodek_obraz.webp'); a0, a1, b0, b1 = (int(q/.08) for q in (2, 94, 0, 85.5)); q = np.asarray(im, 'f4')[::-1].transpose(1, 0, 2)/255; q = q[a0:a1, b0:b1]; rz = (int(q.shape[0]*.6), int(q.shape[1]*.6)); q = np.asarray(Image.fromarray((q*255).astype('u1'), 'RGBA').resize(rz[::-1], Image.LANCZOS), 'f4')/255; yk = 0; KOL.append((xk, yk, q[..., :3], q[..., 3])); SKA = (.6, a0, b0, im.size)
def z_malowidla(b): b = {**b, 'v': np.asarray(b['v'])*[-1, 1, 1]+[2*X0, 0, 0], 'n': np.asarray(b['n'])*[-1, 1, 1], 't': np.asarray(b['t'])[:, ::-1]}; u = np.asarray(b.pop('u')); b['px'] = np.c_[xk+(u[:, 0]*im.size[0]-a0)*.6, yk+(u[:, 1]*im.size[1]-b0)*.6]; return b
for g, L in {'pien': ('c-pokrywa', 'c-srodmozgowie', 'c-most', 'c-rdzen', 'c-zaslona-gorna', 's-wodociag'), 'komora': ('s-komora-czwarta',), 'mozdzek': [k for k in C4 if k.startswith('m-')]}.items():
    B = [z_malowidla(C4[k]) for k in L]; o = np.cumsum([0]+[len(b['v']) for b in B]); W['srodek-'+g] = dict(t=np.concatenate([b['t']+i for b, i in zip(B, o)]), **{x: np.concatenate([b[x] for b in B]) for x in ('v', 'n', 'px')}); print('srodek-'+g, len(W['srodek-'+g]['t']))
f, o_, h = FS; x = (o_[0]+h*np.arange(f.shape[0]))[:, None, None]; v, t, *_ = measure.marching_cubes(np.minimum(f, (X0-.1-x)/h*.5), 0.); t = t[:, ::-1]; v = v*h+o_; t = t[v[t][:, :, 0].mean(1) < X0-.3]; m = trimesh.Trimesh(v, t, process=True); v, t = fs.simplify(m.vertices.astype('f4'), m.faces.astype('i4'), target_count=4500, agg=5); W['srodek-pien-z'] = dict(v=v.astype(float), t=t, n=normalne(v.astype(float), t))
for i, (nz, c, zn, bok) in enumerate((('przod', .45, 1, False), ('grzbiet', .25, -1, False), ('srodek', 0, 1, True))):
    (v, t, n), (v2, t2, n2), A_ = rdzen(c, zn, bok); K, H = pasek(A_, bok); u0, w0 = xk+i*(NR_+6), rz[1]+6; KOL.append((u0, w0, K, H)); W[f'r-{nz}-z'] = dict(v=v, t=t, n=n); k = len(v2)//len(ZR); dl = np.repeat((ZR[0]-ZR)/(ZR[0]-ZR[-1]), k); W[f'r-{nz}'] = dict(v=v2, t=t2, n=n2, px=np.c_[u0+.5+np.tile(np.linspace(0, 1, k), len(ZR))*(NR_-1), w0+.5+(1-dl)*(WYSP-1)])
# ——— 6. tablice: przekroje rdzenia powiększone 7,6 raza, stoją obok rdzenia na swojej wysokości (widok całego przebiegu); pola dróg te same co w okolicy wnętrza rdzenia ———
sys.path.insert(0, str(D/'_rdzen_robocze')); from licz_przekroje import przekroj as przekroj_; from _rdzen_osie import ZS; from _rdzen_siatki import tubki
SK_, POZ, yd = 7.6, {'C7': 84., 'Th8': 78., 'L4': 82.}, rz[1]+6
WID = {'pir': (24, {'droga korowo-rdzeniowa boczna': (-1, '#C5304F', 'C7 Th8 L4'), 'droga korowo-rdzeniowa przednia': (1, '#E58497', 'C7')}), 'wzg': (24, {'droga rdzeniowo-wzgórzowa boczna': (1, '#3B73C6', 'C7 Th8 L4'), 'droga rdzeniowo-wzgórzowa przednia': (1, '#6FA6D8', 'C7 Th8 L4')}), 'szn': (200, {'pęczek smukły': (-1, '#234E94', 'C7 Th8 L4'), 'pęczek klinowaty': (-1, '#4A69B0', 'C7')}), 'moz': (40, {'droga rdzeniowo-móżdżkowa tylna': (1, '#3B73C6', 'C7 Th8'), 'droga rdzeniowo-móżdżkowa przednia': (1, '#86B2EA', 'C7 Th8 L4')}),
       'cze': (24, {'droga czerwienno-rdzeniowa': (-1, '#C5304F', 'C7 Th8 L4')}), 'sia': (24, {'droga siatkowo-rdzeniowa przyśrodkowa': (1, '#C5304F', 'C7 Th8 L4'), 'droga siatkowo-rdzeniowa boczna': (-1, '#E58497', 'C7 Th8 L4')}), 'prz': (24, {'droga przedsionkowo-rdzeniowa': (1, '#C5304F', 'C7 Th8 L4')})}
OBR, PD_ = {}, .04
for p in POZ:
    I_, _, lo, rd_ = przekroj_(ZS[p], PD_); _, MP, lo2, _ = przekroj_(ZS[p], PD_, drogi=True); u0 = xk+3*(NR_+6); KOL.append((u0, yd, I_, np.full(I_.shape[:2], .5, 'f4'))); OBR[p] = (I_.shape[:2], lo, u0, yd, {k: nd.gaussian_filter(m.astype('f4'), 1.6) > .5 for k, m in MP.items()}, rd_); yd += I_.shape[1]+4
def plaskie(m, lo):
    G = [sh.Polygon(c) for c in measure.find_contours(np.pad(nd.gaussian_filter(m.astype('f4'), 1.2)-.5, 1, constant_values=-.5), 0.) if len(c) > 20]; F = None
    for g in sorted((g.buffer(0) for g in G), key=lambda g: -g.area): F = g if F is None else F.symmetric_difference(g)
    F = F.simplify(.35).buffer(0); L = [g for g in (F.geoms if hasattr(F, 'geoms') else [F]) if g.area*PD_**2 > .12]; A = np.array([np.asarray(x.exterior.coords)[:3] for g in L for x in sh.constrained_delaunay_triangles(g).geoms]).reshape(-1, 2); return A-.5, max(L, key=lambda g: g.area)
for w_, (az, DR_) in WID.items():
    az = np.radians(az); R_, K_ = np.array([np.cos(az), np.sin(az), 0]), np.array([np.sin(az), -np.cos(az), 0]); tyl_ = K_[1] > 0; zu = -1 if tyl_ else 1; kat = np.radians(28); V_ = np.array([0, 0, np.cos(kat)])-K_*np.sin(kat); N_ = np.cross(R_, V_); N_ *= np.sign(N_@K_)
    for p, dx in POZ.items():
        ks_, lo, u0, y0, MP, rd_ = OBR[p]; c0 = np.array([X0, float(ys(ZS[p])), ZS[p]]); sr = c0+R_*dx; X_ = lambda A, h=0.: sr+((A[:, :1]*PD_+lo[0])*zu*R_+(A[:, 1:]*PD_+lo[1])*zu*V_)*SK_+N_*h; A, ob = plaskie(rd_, lo); n = np.tile(N_, (len(A), 1)); v = X_(A); t = np.arange(len(A)).reshape(-1, 3); W[f'd-{w_}-{p.lower()}-tarcza'] = dict(v=v, t=zwrot(v, t, n), n=n, px=np.c_[u0+A[:, 0], y0+A[:, 1]])
        q = np.asarray(ob.exterior.coords)[:-1]-.5; m = len(q); a_, b_ = X_(q), X_(q, -7.); j = np.arange(m); j2 = (j+1) % m; d = np.roll(a_, -1, 0)-np.roll(a_, 1, 0); n = np.cross(d, N_); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; n *= np.sign(((a_-sr)*n).sum()); v, t, n = np.r_[a_, b_], np.r_[np.c_[j, j2, j+m], np.c_[j2, j2+m, j+m]], np.r_[n, n]; t = zwrot(v, t, n); lin = tubki([(np.array([c0+R_*7., sr-R_*(ks_[0]*PD_/2*SK_-1)]), .7)], 6, .1); o = len(v); W[f'd-{w_}-{p.lower()}-z'] = dict(v=np.r_[v, lin[0]], t=np.r_[t, lin[1]+o], n=np.r_[n, lin[2]])
        for nz, (zn, kol, gdzie) in DR_.items():
            if p not in gdzie.split(): continue
            m = MP[nz]; m = m if np.sign(np.argwhere(m)[:, 0].mean()*PD_+lo[0]) == zn else m[::-1]; A, _ = plaskie(m, lo); v = X_(A, 1.); n = np.tile(N_, (len(A), 1)); W[f'd-{w_}-{p.lower()}-{slug(nz)}'] = dict(v=v, t=zwrot(v, np.arange(len(A)).reshape(-1, 3), n), n=n)
SX, SY = max(u+k.shape[0] for u, _, k, _ in KOL), max(w+k.shape[1] for _, w, k, _ in KOL); OB = np.zeros((SX, SY, 4), 'f4')+[.55, .40, .36, .5]
for u, w, k, hh in KOL: OB[u:u+k.shape[0], w:w+k.shape[1], :3] = k; OB[u:u+k.shape[0], w:w+k.shape[1], 3] = hh
for b in W.values():
    if 'px' in b: b['u'] = b.pop('px')/[SX, SY]
I = Image.fromarray((np.clip(OB, 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA'); f = D/'bryly/drogi_preparat_obraz.webp'; I.save(f, 'WEBP', quality=72, alpha_quality=45, method=6, exact=True); print(I.size, f.stat().st_size//1024, 'KB')
if len(sys.argv) > 1: I.convert('RGB').save(sys.argv[1], quality=85)
# zacienienie: bruzdy i styk pnia z półkulą
for nz in ('przod', 'tyl', 'grzbiet', 'srodek'):
    L = [k for k in W if k.startswith(nz)]; Z = [(W[k]['v'], W[k]['t']) for k in L]
    for k in L: W[k]['a'] = np.clip(1.12*cien(W[k]['v'], W[k]['n'], Z, 9., 40, .9), 0, 1) if k.endswith(('-kora', '-z')) else np.ones(len(W[k]['v']))
for k in W: W[k].setdefault('a', np.ones(len(W[k]['v'])))
zapisz_tk('drogi_preparat', W, krok=.006)
