#!/usr/bin/env python3
"""Komora czwarta z bliska: dno (dół równoległoboczny) jako rzeźba z malowanym obrazem, tkanka naczyniówkowa z naczyniami, grudka i kłaczek z listkami → bryly/komory_czwarta.npz, komory_dno_obraz.webp (samo dno) i komory_czwarta_obraz.webp (dno, tkanka i dolna część przekroju pośrodkowego – najpierw licz_posrodek.py).
Kształt ogólny dna i stropu: bryły ciała; pola, bruzdy i dołki dna: t. IV, s. 143–146; strop: s. 226–229.   python3 licz_czwarta.py"""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path[:0] = [str(D), str(D/'_obwod_robocze'), str(D.parents[1]/'narzedzia')]
import numpy as np, scipy.ndimage as nd, trimesh, fast_simplification as fs; from PIL import Image
from scipy.interpolate import CubicSpline; from scipy.spatial import cKDTree; from trimesh.ray.ray_pyembree import RayMeshIntersector
from malarz_ciecia import Ciecie, miks, kl, gst; from malarz import rgb; from nerwy import wczytaj_bryly
from _bryly_wspolne import zapisz_tk, cien, zwrot, czesci, Siec
X0, PX = -.65, .04; PN, PD = (wczytaj_bryly(k, pelne=True) for k in ('pien', 'mozgowie_podstawa')); B = {}
class Plansza(Ciecie):
    """obraz powierzchni widzianej od tyłu: pierwsza oś – od linii pośrodkowej w lewo (ujemna – w prawo), druga – w górę; u0, z0 – lewy dolny róg"""
    def __init__(s, u0, u1, z0, z1, ziarno): Ciecie.__init__(s, u1-u0, z1-z0, PX, ziarno); s.u0, s.z0 = u0, z0; s.U, s.Z = s.X+u0, s.Y+z0; s.A = np.abs(s.U)
    def gl(s, a, mm): return nd.gaussian_filter(np.asarray(a, 'f4'), mm/PX)
    def odl(s, m): return nd.distance_transform_edt(m).astype('f4')*PX
    def krzywa(s, P):
        """odległość od gładkiej krzywej (mm) i położenie wzdłuż niej 0–1"""
        P = np.array(P, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; Q = CubicSpline(d, P, bc_type='natural')(np.linspace(0, d[-1], 400)); r, i = cKDTree(Q).query(np.stack([s.U, s.Z], -1).reshape(-1, 2), workers=-1); return r.reshape(s.ks).astype('f4'), (i.reshape(s.ks)/400).astype('f4')
    def tyl(s, *BR, co=4):
        """y pierwszej powierzchni widzianej od tyłu (bryły lewej strony odbite na prawą)"""
        V, T, o = [], [], 0
        for b in BR: V.append(np.asarray(b['v'], float)); T.append(np.asarray(b['t'], int)+o); o += len(V[-1])
        a, z = s.A[::co, ::co], s.Z[::co, ::co]; R = RayMeshIntersector(trimesh.Trimesh(np.concatenate(V), np.concatenate(T), process=False)); l, i, _ = R.intersects_location(np.c_[a.ravel()+X0+.02, np.full(a.size, -30.), z.ravel()], np.tile([0, -1., 0], (a.size, 1)), multiple_hits=False); Y = np.full(a.size, np.nan); Y[i] = l[:, 1]; Y = Y.reshape(a.shape); ok = ~np.isnan(Y); j = nd.distance_transform_edt(~ok, return_indices=True)[1]
        z2 = lambda q, r: (lambda w: np.pad(w, [(0, max(0, s.ks[0]-w.shape[0])), (0, max(0, s.ks[1]-w.shape[1]))], mode='edge')[:s.ks[0], :s.ks[1]])(nd.zoom(q, co, order=r, grid_mode=True, mode='nearest')); return z2(Y[tuple(j)], 1), z2(ok.astype('f4'), 1)
    def zylki(s, m, mm, moc, kol='#9C4A44', sz=.05): r = s.szum(mm)+.35*s.szum(mm*.4); z = np.exp(-(r/sz)**2)*gst(-.2, 1.2, s.szum(mm*2.2)); s.klad(m*s.gl(z, .035)*moc, kol)
    def siatka(s, Y, maska, ile, pola, pre, co=3):
        """powierzchnia y = Y(u, z) w granicach maski, uproszczona i podzielona na nazwane pola"""
        a, b = np.meshgrid(np.arange(0, s.ks[0], co), np.arange(0, s.ks[1], co), indexing='ij'); ok = maska[a, b]; nr = -np.ones(a.shape, int); nr[ok] = np.arange(ok.sum()); v = np.c_[s.U[a, b][ok]+X0, Y[a, b][ok], s.Z[a, b][ok]]; q = np.stack([nr[:-1, :-1], nr[1:, :-1], nr[1:, 1:], nr[:-1, 1:]], -1).reshape(-1, 4); q = q[(q >= 0).all(1)]; t = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
        v2, t2 = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=3); v2 = v2.astype(float); gx, gz = np.gradient(s.gl(Y, .05), PX); pr = lambda A: nd.map_coordinates(A.astype('f4'), np.stack([(v2[:, 0]-X0-s.u0)/PX-.5, (v2[:, 2]-s.z0)/PX-.5]), order=1, mode='nearest'); n = np.c_[-pr(gx), np.ones(len(v2)), -pr(gz)]; n /= np.linalg.norm(n, axis=1)[:, None]; t2 = zwrot(v2, t2, n); W = czesci(v2, t2, n, {k: pr(w) for k, w in pola.items()}) if len(pola) > 1 else {next(iter(pola)): dict(v=v2, t=t2, n=n)}
        for k, w in W.items(): w['a'] = np.ones(len(w['v'])); w['uz'] = s; B[pre+k] = w
    def obraz(s, maska): j = nd.distance_transform_edt(~maska, return_indices=True)[1]; return np.concatenate([np.clip(s.kol, 0, 1), np.clip(s.h, 0, 1)[..., None]], -1)[tuple(j)]

# ——— 1. dno: dół równoległoboczny ———
P = Plansza(-11.6, 11.6, 1492.4, 1530., 5); U, A, Z = P.U, P.A, P.Z; n1, n2, n3, n4 = P.szum(.10), P.szum(.35), P.szum(1.1), P.szum(3.2); g = lambda z, L, V: np.interp(z, L, V)
Y0, OK = P.tyl(*[PN[k] for k in PN if k.startswith('dno-')]); Y0 = P.gl(Y0, .55); Y0 = .5*(Y0+Y0[::-1]); DNO = P.gl(OK, .3) > .5; DNO = DNO & DNO[::-1]; br = P.odl(DNO)
fal = .13*n4+.02*n3; G = g(Z, [1494.6, 1498, 1501, 1503.5, 1506, 1509, 1511.5, 1514, 1518, 1523, 1528], [.3, 1.05, 2.0, 2.55, 2.9, 3.3, 3.55, 3.3, 2.75, 1.8, .7])+fal; F = g(Z, [1494.6, 1496, 1497.5, 1499.5, 1501, 1502.6], [.55, 1.1, 1.75, 2.55, 3.1, 3.1])+.6*fal          # bruzda graniczna i sznur rozdzielający: odległość od linii pośrodkowej
nac = g(Z, [1494.5, 1496, 1504.5, 1506.3, 1508, 1509.5, 1513, 1516, 1527, 1529], [.5, 1, 1, .45, .8, 1, 1.25, 1, 1, .4]); H = np.zeros(P.ks, 'f4')
H -= .42*np.exp(-(U/(.17+.10*gst(1508, 1511, Z)*gst(1516, 1513, Z)))**2)*nac; H -= .30*np.exp(-(U/.7)**2)*np.exp(-((Z-1511.5)/2.)**2)*.5                                                    # bruzda pośrodkowa, w części górnej poszerza się w dołek
q = kl(A/np.maximum(G, .2)); H += (.34*np.sin(np.pi*q**.8)**.9)*(q < 1)*gst(1494.5, 1497.5, Z)*gst(1529.5, 1524, Z); H += .62*np.exp(-((A-1.75)/1.15)**2-((Z-1512.1)/1.75)**2)          # wyniosłość przyśrodkowa i wzgórek nerwu twarzowego
TP = gst(1504.6, 1503.3, Z)*(A < G); H += .16*TP*np.sin(np.pi*kl(q))**.7; pio = TP*gst(.42, .62, q)*gst(1.0, .86, q); H += .05*pio*np.sin((Z*1.9-A*1.25)*6.2+.5*n3)                              # trójkąt nerwu podjęzykowego, z boku pole piórkowate
bgr = np.abs(A-G); pl_ = g(Z, [1496, 1499, 1502, 1504, 1506, 1508, 1511, 1513, 1520, 1527], [.5, .8, 1., .7, .25, .5, 1., .9, .65, .3]); H -= .26*np.exp(-(bgr/.24)**2)*pl_
DD, DG = np.hypot((A-2.95)/.62, (Z-1502.0)/.85), np.hypot((A-3.95)/.75, (Z-1511.3)/1.15); H -= .36*np.exp(-DD**2)+.42*np.exp(-DG**2)                                                     # dołek dolny i górny
TB = gst(-.05, .12, A-G)*gst(.10, -.08, A-F)*gst(1502.8, 1500.6, Z); H -= .15*TB; SR = np.exp(-((A-F-.10)/.13)**2)*gst(1502.4, 1501.5, Z)*gst(1495, 1495.8, Z); H += .20*SR                       # trójkąt nerwu błędnego wgłębiony; sznur rozdzielający
PNJ = gst(.22, .36, A-F)*gst(1499.9, 1499.1, Z+.15*n2); H += PNJ*(.06+.07*n2)
PP = gst(.15, .8, A-np.maximum(G, np.where(Z < 1502.6, F+.5, 0)))*gst(1499.4, 1501.5, Z)*gst(1516.5, 1513, Z); H += .42*PP*np.exp(-((A-5.6)/2.6)**2-((Z-1506.4)/4.2)**2); GS = np.hypot((A-8.75)/1.35, (Z-1504.5)/.95); H += .34*np.exp(-GS**2)          # pole przedsionkowe i guzek słuchowy
STR = np.zeros(P.ks, 'f4'); los = np.random.default_rng(8)
def prazek(K, r, zn):
    global STR, H
    d, t = P.krzywa([(zn*a, z) for a, z in K]); w = r*(.75+.35*np.sin(t*9+zn*len(K)))*gst(0, .08, t)*gst(1.0, .86, t); m = np.exp(-(d/np.maximum(w, .02))**2)*(w > .03); STR = np.maximum(STR, m*(.72+.28*gst(-.8, .6, n2))); H += .11*m
prazek([(9.7, 1506.2), (7.2, 1506.9), (4.6, 1506.9), (2.4, 1507.2), (.4, 1507.0)], .21, 1); prazek([(9.5, 1505.5), (6.8, 1505.7), (4.2, 1505.5), (1.9, 1505.9), (.5, 1505.6)], .26, 1); prazek([(8.7, 1504.6), (6.2, 1504.5), (3.8, 1504.7), (2.2, 1504.5)], .17, 1); prazek([(7.0, 1506.9), (5.2, 1508.6), (3.2, 1510.3), (1.3, 1512.9)], .13, 1)
prazek([(9.6, 1506.1), (7.0, 1506.4), (4.4, 1506.0), (2.2, 1506.3), (.45, 1506.3)], .27, -1); prazek([(9.3, 1505.2), (6.9, 1505.0), (4.6, 1505.1), (2.9, 1504.8)], .19, -1); prazek([(6.1, 1506.3), (3.9, 1507.7), (1.9, 1508.2), (.6, 1508.1)], .16, -1)          # prążki rdzenne: po prawej inne niż po lewej
MS = np.exp(-((A-g(Z, [1514, 1518, 1523], [3.9, 3.25, 2.3]))/.55)**2)*gst(1514.3, 1516.2, Z+.3*n2)*gst(1522.8, 1520., Z+.3*n2); H += .07*MS; H += .03*n2*.5+.045*n3
# malowanie
k = miks('#E3C6B4', '#D3AE9C', kl(.45+.10*n1+.14*n2+.17*n3+.10*n4)); WP = (A < G)*gst(1495, 1498, Z); k = miks(k, '#E7CEBC', P.gl(WP, .18)*(.55+.1*n3)); k = miks(k, '#E0B9A8', np.exp(-((A-1.75)/1.2)**2-((Z-1512.1)/1.8)**2)*.45); k = miks(k, '#EBD5C3', P.gl(TP*(q < .5), .15)*.55); k = miks(k, '#D0A794', P.gl(pio, .1)*(.45+.25*np.sin((Z*1.9-A*1.25)*6.2+.5*n3)))
k = miks(k, '#B28A78', P.gl(TB, .14)*(.5+.08*n2)); k = miks(k, '#D2AEA0', P.gl(PP, .35)*(.5+.1*n3)); k = miks(k, '#E3CDBB', np.exp(-GS**2)*.4); k = miks(k, '#B87E70', P.gl(PNJ, .08)*kl(.62+.14*n2)); k = miks(k, '#F0E4D2', SR*.85); k = miks(k, '#93929C', kl(P.gl(MS, .2)*(.52+.10*n2))); k = miks(k, '#B08474', np.exp(-DD**2*1.1)*.34+np.exp(-DG**2*1.1)*.32); k = miks(k, '#9A6C60', np.exp(-(bgr/.13)**2)*pl_*.18); k = miks(k, '#7C4D44', np.exp(-(U/.08)**2)*nac*.5)
P.kol = k; P.h = .5+.03*n1+.03*n2; P.klad(kl(STR*1.25), miks('#F6EDDD', '#E6D4BE', kl(.4+.2*n1)), .64); m_ = P.gl(DNO, .2); P.zylki(m_*(1-.7*kl(STR)), 2.2, .36); P.zylki(m_, .8, .22, '#A9564E', .045); P.klad(m_*np.exp(-((br-.18)/.16)**2)*gst(1507, 1505.4, Z)*.8, '#F1E5D4', .58)          # biały brzeg: taśma
oc = sum(w*kl((P.gl(-H, 0)+P.gl(H, s))/(.35*s+.10), 0, 1.2) for s, w in ((.25, .18), (.7, .15), (1.8, .07))); P.kol *= kl(1-oc, .6, 1)[..., None]**np.array([.85, 1.07, 1.05])
Y = Y0+.66*gst(0, .75, br)-.05+H*gst(0, .7, br)*.85; Y = np.maximum(Y, Y0+.14*gst(.1, .5, br)-.1*gst(.3, 0, br)); w_ = lambda m: P.odl(m)-P.odl(~m); DOL = Z < 1506.2
pola = {'gora': np.where(~DOL, .05, -1.), 'dol': np.where(DOL, .05, -1.), 'bruzda-posrodkowa': (.24-np.abs(U))*2, 'wynioslosc': w_((A < G-.12) & ~TP.astype(bool) & (Z > 1504)), 'wzgorek-twarzowy': (1.22-np.hypot((A-1.85)/1.3, (Z-1512.1)/1.9))*1.5, 'trojkat-podjezykowy': w_((A < G-.10) & (Z <= 1504.2) & (Z > 1496.2)), 'trojkat-bledny': w_((A > G+.02) & (A < F-.08) & (Z < 1502.5))*1.4, 'sznur': (.20-np.abs(A-F-.10))*2.2*(Z < 1502.2)*(Z > 1495)-.02, 'pole-najdalsze': w_((A > F+.28) & (Z < 1499.5) & DNO)*1.3, 'pole-przedsionkowe': w_((A > np.maximum(G+.18, np.where(Z < 1502.6, F+.45, 0))) & (Z > 1499.5) & (Z < 1515)), 'guzek-sluchowy': (1.15-GS)*1.6, 'dolek-dolny': (1.-DD)*1.4, 'dolek-gorny': (1.-DG)*1.5, 'miejsce-sinawe': (MS-.42)*1.6, 'bruzda-graniczna': (.15-bgr)*2.6*(pl_ > .35), 'prazki': (STR-.33)*1.5}
pola['bruzda-posrodkowa'] = np.where(DNO, pola['bruzda-posrodkowa'], -1); P.siatka(Y, DNO, 26000, pola, 'd-'); print('dno', round(float(H.min()), 2), round(float(H.max()), 2))

# ——— 2. tkanka naczyniówkowa: cienka błona z naczyniami, po lewej i po prawej; w dole otwór pośrodkowy o nierównym brzegu ———
T = Plansza(-15, 15, 1490.6, 1509.6, 9); YT, OT = T.tyl(PD['komora-czwarta']); YT = T.gl(YT, .5); YT = .5*(YT+YT[::-1]); t1, t2, t3 = T.szum(.12), T.szum(.5), T.szum(1.4)
gora = np.interp(T.A, [0, 3, 8, 13, 15], [1507.9, 1507.2, 1505.4, 1504., 1503.8]); dolna = np.interp(T.A, [0, 1.2, 2.2, 3.4, 5.2, 7.5, 9.6, 12, 14.2, 15], [1493.2, 1494.2, 1496.1, 1498.3, 1500.0, 1500.7, 1500.5, 1499.7, 1499.3, 1499.3]); dz = np.hypot(T.U/1.55, (T.Z-1495.0)/1.95); ot = 1+.07*t3+.06*t2; TK = (T.Z < gora) & (T.Z > dolna+.10*t3) & (dz > ot) & (T.gl(OT, .25) > .4) & (T.A < 13.6)
bt = T.odl(TK); vt = T.szum(1.9)+.4*T.szum(.7); T.kol = miks('#DDB6AA', '#C9968A', kl(.42+.12*t1+.16*t2+.18*t3)); T.h = .5+.05*t2+.03*t1; T.klad(np.exp(-((T.Z-dolna-.25)/.30)**2)*(dz > 1.25)*.75, '#EEDFCE', .58); T.klad(np.exp(-(vt/.085)**2)*gst(-.6, .9, T.szum(4.))*.8, '#9E3F3C', .66); T.zylki(np.ones(T.ks), .8, .6, '#A64A45', .07); T.zylki(np.ones(T.ks), 1.2, .5, '#6D6690', .05); T.klad(np.exp(-((dz-ot)/.10)**2)*.6, '#E9D2C4', .62); HT = .07*t3+.05*t2+.10*np.exp(-(vt/.12)**2); YT = YT+.30+HT+.75*gst(1499.5, 1496.8, T.Z)*gst(3.2, 1.6, T.A)
for zn, k in ((1, 'tkanka-lewa'), (-1, 'tkanka-prawa')): T.siatka(YT, TK & (T.U*zn > -.02), 3600, {k: np.ones(T.ks)}, 't-')

# ——— 3. grudka i kłaczek: listki jak w reszcie móżdżku ———
def listki(S, baza, f, gl_, rng=3, ile=9000, platy=()):
    """baza – odległość od gładkiej bryły, f – współrzędna w poprzek listków (jedna bruzda na jednostkę, niektóre bruzdy się urywają albo rozwidlają), platy – wartości f, przy których szczelina jest głęboka i dzieli bryłę na płaty"""
    los = np.random.default_rng(rng); sz = lambda mm: (lambda a: a/a.std())(nd.gaussian_filter(los.standard_normal(S.ks).astype('f4'), mm/S.k)); s1, s2, s3, s4 = sz(1.1), sz(.45), sz(1.9), sz(3.); f = f+.22*s1+.07*s2+.30*s4; rowek = lambda f, r: np.exp(-(np.abs((f+.5) % 1-.5)/r)**1.3); nr = np.floor(f+.5); moc = .45+.55*(np.sin(nr*12.99+rng)*43758.5 % 1)
    b = rowek(f, .13)*moc*gst(-1.7, -.4, s3); b2 = rowek(f*2, .17)*gst(.1, 1., s1+.6*s3)*.55; r = np.maximum(b, b2); G_ = gl_*r
    for p in platy: G_ = np.maximum(G_, 1.35*np.exp(-(np.abs(f-p)/.30)**1.4))
    d = baza+G_*gst(1.2, -.3, baza)+.07*s1+.03*s2; v, t, n = S.siatka(d, 0., ile, 'duze'); a = cien(v, n, [(v, t)], 2.2, 48, .95, .04); return dict(v=v, t=t, n=n, a=np.clip(.10+.97*a, 0, 1))
from _bryly_wspolne import smin
S = Siec((X0-5.6, X0+5.6), (-63.8, -52.), (1502.4, 1516.4), .11); p = S.punkty(); x, y, z = (p[:, i].reshape(S.ks).astype('f4') for i in range(3)); x = x-X0; yy, zz = y+58.2, z-1509.2; sx = np.interp(zz, [-6.6, -4, 0, 3, 6.5], [1.5, 2.9, 4.1, 4.4, 3.4])
e = np.sqrt((x/sx)**2+((yy+.10*zz)/3.3)**2+(zz/5.9)**2); B['grudka'] = listki(S, (e-1)*2.9, (zz*.95-yy*.50+.075*x**2)/.80, .50, 3, 12000, (-3.6, 1.5, 5.))          # języczkowata, szersza u góry, listki poprzeczne
S = Siec((X0+13.2, X0+32), (-71.5, -60), (1494.4, 1507.), .12); p = S.punkty(); x, y, z = (p[:, i].reshape(S.ks).astype('f4') for i in range(3)); x = x-X0-22.3; y = y+65.3; z = z-1500.2; el = lambda c, r, k: (lambda u, w: (np.sqrt((u/r[0])**2+((y-c[1])/r[1])**2+(w/r[2])**2)-1)*min(r))((x-c[0])*np.cos(k)+(z-c[2])*np.sin(k), -(x-c[0])*np.sin(k)+(z-c[2])*np.cos(k))
baza = smin(smin(el((-3.1, .1, -.3), (2.9, 1.9, 2.2), .25), el((.3, 0, .1), (3.7, 2.5, 3.0), .1), .5), smin(el((4.3, .3, .5), (3.1, 2.2, 2.4), -.35), el((1.8, -.4, -1.7), (3.0, 1.9, 1.7), .2), .5), .5); kat = np.arctan2(x+.6, z+7.2+.2*x); B['klaczek'] = listki(S, baza, kat/np.radians(5.4)+.08*y, .50, 5, 15000, (-3.2, 2.6, 6.3))          # postrzępiony: kilka płatów, listki rozchodzą się wachlarzem od konaru
# konar kłaczka: płaska taśma istoty białej, która przechodzi w zasłonę rdzeniową dolną
from _bryly_wspolne import linia; L = linia([(21.4, -65.6, 1500.6), (18.2, -64.9, 1501.5), (13.8, -62.6, 1503.5), (9.2, -60.5, 1505.2), (5.6, -59.1, 1506.3), (3.0, -58.9, 1506.8)], .05)+[X0, 0, 0]; S = Siec((X0+1.5, X0+22.4), (-66, -57), (1499, 1509), .14); p = S.punkty(); q, i = cKDTree(L).query(p, workers=-1); u = i/len(L); Tt = np.gradient(L, axis=0); Tt /= np.linalg.norm(Tt, axis=1)[:, None]; pion = np.array([0, .25, .97]); pion = pion-Tt*(Tt@pion)[:, None]; pion /= np.linalg.norm(pion, axis=1)[:, None]; r_ = p-L[i]; a = (r_*pion[i]).sum(1); b = np.sqrt(np.maximum(q**2-a**2, 0)); ha, hb = np.interp(u, [0, .4, 1], [1.2, .85, .7]), np.interp(u, [0, .4, 1], [.6, .32, .14]); dk = (np.sqrt((a/ha)**2+(b/hb)**2)-1)*hb; v, t, n = S.siatka(dk.reshape(S.ks), 0., 1600); B['konar-klaczka'] = dict(v=v, t=t, n=n, a=np.clip(.2+.85*cien(v, n, [(v, t), (B['klaczek']['v'], B['klaczek']['t'])], 3., 32), 0, 1))

# ——— 4. obrazy i zapis ———
OP, OT_ = P.obraz(DNO), T.obraz(TK); OT_ = np.stack([nd.zoom(OT_[..., i], .6, order=1) for i in range(4)], -1); PO = np.asarray(Image.open(D/'bryly/komory_posrodek_obraz.webp').convert('RGBA'), 'f4')[::-1].transpose(1, 0, 2)/255; PO = PO[:1220, :1160]                                    # przekrój pośrodkowy: móżdżek i pień (bez przodu i góry)
def zapisz_obr(A_, plik, j): I = Image.fromarray((np.clip(A_, 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA'); f = D/'bryly'/plik; I.save(f, 'WEBP', quality=j, alpha_quality=60, method=6, exact=True); print(plik, I.size, f.stat().st_size//1024, 'KB')
W, Hh = PO.shape[0]+6+max(OP.shape[0], 0)+6+OT_.shape[0], PO.shape[1]; K = np.zeros((W, Hh, 4), 'f4'); K[..., 3] = .5; K[..., :3] = rgb('#C9A391'); K[:PO.shape[0], :PO.shape[1]] = PO; a = PO.shape[0]+6; K[a:a+OP.shape[0], :OP.shape[1]] = OP; b = a+OP.shape[0]+6; K[b:b+OT_.shape[0], :OT_.shape[1]] = OT_; zapisz_obr(K, 'komory_czwarta_obraz.webp', 76); zapisz_obr(OP, 'komory_dno_obraz.webp', 80)
np.savez(D/'bryly/komory_czwarta_uklad.npz', posrodek=[PO.shape[0]/W, PO.shape[1]/Hh, 1580/PO.shape[0], 1562/PO.shape[1]], dno=[a/W, 0, OP.shape[0]/W, OP.shape[1]/Hh])
for w in B.values():
    if 'uz' in w: s = w.pop('uz'); u = np.stack([(w['v'][:, 0]-X0-s.u0)/s.szer, (w['v'][:, 2]-s.z0)/s.wys], 1); w['u'] = u if s is P else np.stack([(b+u[:, 0]*OT_.shape[0])/W, u[:, 1]*OT_.shape[1]/Hh], 1)          # dno – położenie na własnym obrazie (na wspólny przelicza je _komory.py), tkanka – od razu na wspólnym
for k, w in B.items(): print(f'{k}:{len(w["t"])}', end='  ')
print(); zapisz_tk('komory_czwarta', B)
