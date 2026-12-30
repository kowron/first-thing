#!/usr/bin/env python3
"""Cały pień mózgu jako jedna gładka, rzeźbiona powierzchnia (lewa połowa, prawa z odbicia) → dane/nerwy/bryly/pien.npz (ok. minuty). Baza: gęste siatki BodyParts3D 4.0; dorzeźbione według rycin 96–98 i 151–153 t. IV: dno komory czwartej, skrzyżowanie piramid, guzki i pęczki tylne, bruzdy."""
from narzedzia_pnia import *
import time; t0 = time.time(); mow = lambda *a: print(f'{time.time()-t0:5.0f} s ', *a, flush=True)
kula = lambda c, r: (1-np.sqrt(sum(((q-a)/b)**2 for q, a, b in zip((x, y, z), c, np.broadcast_to(r, 3)))))*float(np.min(r))
lin = lambda a, Z, W_: np.interp(a, Z, W_)
MAS = {k: wypelnij(*f) for k, f in dict(sr=('FJ1770', 'FJ1762', 'FJ1779'), odn=('FJ1774',), mo=('FJ1775',), rd=('FJ1769',), v4=('FJ1731',), wod=('FJ1738',), ck=('FJ1737',)).items()}
MAS['v4'][:4] = MAS['v4'][4:5]
# ——— jedna bryła bez szwów między trzema piętrami ———
sr, od, mo, rd = (sdf(MAS[k], .35) for k in ('sr', 'odn', 'mo', 'rd')); v4 = sdf(MAS['v4'], .3)
c = lacz(lacz(lacz(sr, od, .35), mo, .7), rd, .8); c = np.maximum(c, sdf(nd.binary_closing(np.pad(MAS['sr'] | MAS['odn'], 3), iterations=2)[3:-3, 3:-3, 3:-3], .35))
c = np.where((x < 1.2) & (y > -84) & (z < 1500), np.maximum(c, gs(c, .5)), c)
c[:4] = c[4:5]; c = utnij(c, v4+.12, .5)                                           # szpara między połówkami źródła znika; światło komory czwartej
# strop komory czwartej odcięty: wszystko za jej dnem znika, zostaje otwarty dół równoległoboczny
R = MAS['v4'] & (z < 1528.8); jest = R.any(1); przodY = np.where(jest, OY[np.argmax(R, 1)], 0); d2, i2 = nd.distance_transform_edt(~jest, return_indices=True); przodY = nd.gaussian_filter(np.concatenate([przodY[tuple(i2)][::-1], przodY[tuple(i2)]]), 1.5)[NX:]; w2 = np.concatenate([jest[::-1], jest]); f2 = nd.gaussian_filter((np.where(w2, nd.distance_transform_edt(w2)-.5, .5-nd.distance_transform_edt(~w2))*K).astype('f4'), 1.5)[NX:]
PELNA = c.copy(); odciecie = np.minimum(f2[:, None]+.35, y-przodY[:, None]-.6); c = utnij(c, odciecie, .9)
SUR = c.copy()
# ——— rzeźba: garby i bruzdy jako przesunięcie powierzchni (mm) ———
dno = np.clip(1+(v4+.3)/2.6, 0, 1)*(z > 1493.5); przod = np.clip((lin(z, [1461, 1488, 1503, 1530, 1549], [-59, -67, -76, -80, -84])-y)/3, 0, 1); tyl = np.clip((y-lin(z, [1461, 1488, 1500, 1549], [-58, -65, -69, -78]))/3, 0, 1)
D = np.zeros_like(c)
def garb(h, xc, zc, sx, sz, kat=0., w=1.): global D; a = np.radians(kat); u, q = (x-xc)*np.cos(a)+(z-zc)*np.sin(a), -(x-xc)*np.sin(a)+(z-zc)*np.cos(a); D += h*np.exp(-(u/sx)**2/2-(q/sz)**2/2)*w
def rowek(h, P, s, w=1.):
    """bruzda (h < 0) albo listewka wzdłuż łamanej w rzucie na płaszczyznę czołową; P – (bok, wysokość)"""
    global D; P = np.array(P, float); d, i = cKDTree(krzywa(np.c_[P, np.zeros(len(P))], .2)[:, :2]).query(np.stack([x[:, 0], z[:, 0]], -1).reshape(-1, 2)); D += h*np.exp(-(d.reshape(NX, 1, len(OZ))/s)**2/2)*w
GRAN = [(1.0, 1528.5), (2.4, 1522), (3.5, 1516), (4.2, 1511.5), (3.9, 1506.5), (3.3, 1502), (2.4, 1498), (1.0, 1494.8)]          # bruzda graniczna
rowek(-1.0, [(0, 1531), (0, 1493)], .38, dno); rowek(-.42, GRAN, .34, dno); garb(.38, 1.7, 1521, .9, 5, 6, dno); garb(1.1, 2.3, 1512.4, 1.15, 1.9, 0, dno); garb(.34, 1.8, 1507.4, .9, 1.4, 0, dno); garb(-.55, 4.3, 1511.4, .65, .95, 0, dno); garb(.5, 1.45, 1501.4, .62, 2.4, -8, dno); garb(-.55, 3.4, 1501.9, .55, .7, 0, dno); garb(-.26, 2.7, 1498.8, .55, 1.7, -28, dno); rowek(.3, [(.5, 1496.2), (1.6, 1497.0), (3.4, 1499.6)], .24, dno); garb(.18, 1.3, 1495.6, .7, .8, 0, dno); garb(.62, 6.6, 1507, 1.9, 3.0, 0, dno); garb(.55, 9.6, 1504.6, 1.2, .9, -8, dno); garb(.2, 3.4, 1521.5, .5, 3.2, -14, dno)
# strona grzbietowa rdzenia przedłużonego: pęczki i guzki
DT = tyl*(1-dno)*(z < 1497); SM = [(2.7, 1494.5), (3.0, 1491), (2.6, 1485), (2.1, 1476), (1.8, 1461)]; KL = [(7.0, 1497), (6.4, 1492), (5.7, 1486), (4.9, 1476), (4.5, 1461)]
rowek(-.5, [(0, 1493), (0, 1461)], .34, DT); rowek(-.5, SM, .34, DT); rowek(-.42, KL, .36, DT); garb(.62, 1.45, 1490.6, .75, 2.6, 0, DT); garb(.6, 4.6, 1491.8, 1.0, 3.2, -10, DT); garb(.45, 7.6, 1489, .8, 3.4, -8, tyl)
# strona brzuszna: szczelina, bruzda podstawna, otwór ślepy
rowek(-1.35, [(0, 1503.6), (0, 1486.5)], .4, przod); rowek(-.5, [(0, 1486.5), (0, 1477.5)], .5, przod); rowek(-1.1, [(0, 1477.5), (0, 1461)], .4, przod); rowek(-1.15, [(0, 1531), (0, 1505)], 2.1, przod*np.clip((z-1503.8)/3, 0, 1)*np.clip((1531-z)/3, 0, 1)); garb(-1.3, 0, 1503.5, .55, .6, 0, przod); garb(.35, 5.2, 1519, 2.6, 8, 0, przod)
rowek(-.7, [(0, 1545), (0, 1529)], .45, tyl)                                    # między wzgórkami prawymi i lewymi
c = c+D
# ramiona wzgórków: wypukłe pasma do ciał kolankowatych
RG = rura([(4.2+X0, -69.6, 1540.6), (8.4+X0, -71.4, 1541.9), (11.4+X0, -74.6, 1541.6), (12.6+X0, -77.2, 1541.4)], (1.0, 1.0)); RD = rura([(5.6+X0, -70.4, 1534.6), (8.6+X0, -73.0, 1536.8), (11.0+X0, -75.6, 1538.6), (12.6+X0, -77.4, 1540.0)], (1.2, 1.1)); c = lacz(lacz(c, np.minimum(RG, 1546-z), 1.3), RD, 1.2)
gora = 1545.6+.06*(y+80)-z; c = np.minimum(c, gora)
ZMIANA = np.abs(c-SUR) > .12
def surowe():
    """punkty źródłowych siatek z normalnymi – drobna faktura włókien, którą gubi siatka obliczeniowa"""
    P, N = [], []
    for f in ('FJ1770', 'FJ1774', 'FJ1775', 'FJ1769'): v, t = fj(f); m = trimesh.Trimesh(v, t, process=True); p, i = trimesh.sample.sample_surface(m, 260000, seed=1); P.append(p); N.append(m.face_normals[i])
    return np.concatenate(P), np.concatenate(N)
def faktura(v, t, sila=1.):
    P, N = surowe(); n = M.normalne(v, t); d, i = cKDTree(P).query(v, k=6); zg = np.einsum('ijk,ik->ij', N[i], n) > .6; w = zg*np.exp(-(d/.25)**2); s = w.sum(1); od = np.einsum('ijk,ik->ij', P[i]-v[:, None], n); od = np.where(s > 1e-3, (od*w).sum(1)/np.maximum(s, 1e-3), 0); zm = pole(gs(ZMIANA, .5), v); return v+n*(np.clip(od, -.45, .45)*(1-np.clip(zm*1.6, 0, 1))*np.clip(s, 0, 1)*sila)[:, None]

# ——— powierzchnia: jedna siatka, z której wycina się wszystkie nazwane pola ———
v, t = siatka(c, False); v = faktura(v, t); mow('powierzchnia', len(t)); v, t, n = W.przytnij(v, t, v[:, 0]-X0+1e-4); v, t, n = M.uprosc(v, t, 24000, n, waga=.6); srodek = np.abs(v[:, 0]-X0) < .02; v[srodek, 0] = X0; n[srodek, 0] = 0; n /= np.linalg.norm(n, axis=1)[:, None]; mow('uproszczona', len(t))
X, Y, Z = v[:, 0]-X0, v[:, 1], v[:, 2]; ny, nx, nz = n[:, 1], n[:, 0], n[:, 2]; B = {}; mi = lambda *a: np.min(np.broadcast_arrays(*a), 0); zp = lambda a, *P: np.interp(a, [p[0] for p in P], [p[1] for p in P])
P_ = {k: pole(q, v) for k, q in (('sr', sr), ('od', od), ('mo', mo), ('rd', rd))}; cz = {k: q-np.max([w for j, w in P_.items() if j != k], 0) for k, q in P_.items()}
for k in cz: B['cz-'+k] = W.przytnij(v, t, cz[k], n)
def lata(nz_, f, od_=.07):
    f = np.asarray(f, float)
    if (f > 0).sum() < 6: print('PUSTE', nz_); return
    B[nz_] = W.przytnij(v, t, f, n, od_)
rdz, mos, srm, odn = cz['rd'], cz['mo'], cz['sr'], cz['od']; tylna = ny*2-.25; przednia = -ny*2-.1
YA = zp(Z, (1484, -68.2), (1488.5, -70.6), (1492, -74.6), (1497, -77.7), (1503.4, -79.6)); YP = zp(Z, (1484, -64.5), (1489, -66.6), (1494, -68.4), (1498, -70.4), (1503.4, -72.8)); XS, XK = zp(Z, *[(b, a) for a, b in SM[::-1]]), zp(Z, *[(b, a) for a, b in KL[::-1]])
XF = zp(Z, (1493.4, .25), (1495, 1.0), (1497, 2.3), (1499, 4.0), (1501, 6.4), (1502.6, 9.2), (1504, 11.2), (1505.6, 10.6), (1507, 8.6), (1510, 7.4), (1514, 6.4), (1517, 5.0), (1519.4, 2.9), (1524, 2.1), (1528.6, 1.1)); dol = mi(XF-X, Z-1493.6, 1528.8-Z, tylna+.2, -58.5+.0*Y-Y)
zew = np.maximum(X-XF-.15, np.maximum(1493.4-Z, Z-1529)); lata('dol', dol)
lata('piramida', mi(YA-.3-Y, Z-1484.6, 8.6-X, X-.3, rdz-.15)); lata('oliwka', mi(Y-YA-.3, YP-.35-Y, Z-1488.6, X-6, rdz-.15)); POP = mi(X-XK-.15, 8.9+.1*(Z-1489)-X, Z-1483.6, 1495.5-Z, Y+66.4); lata('sznur-boczny', mi(-POP-.12, np.where(Z < 1489.2, Y-YA-.2, Y-YP-.2), np.where(Z < 1484.4, 9., 9.), X-XK-1.1, zp(Z, (1461, 9), (1489, 9), (1495, .6), (1498, -1)), rdz-.1, 9-np.where(Y < -78, 99, 0), Y-zp(Z, (1461, -62), (1475, -65.5), (1484, -68))))
lata('peczek-smukly', mi(XS-.15-X, 1486.9-Z, tylna, X-.2)); lata('guzek-smukly', mi(XS-.15-X, Z-1487.1, tylna, X-.2, zew, 1495.5-Z)); lata('peczek-klinowaty', mi(X-XS-.15, XK-.15-X, 1486.9-Z, tylna+.3)); lata('guzek-klinowaty', mi(X-XS-.15, XK-.15-X, Z-1487.1, tylna+.3, 1497.6-Z, zew)); lata('guzek-popielaty', POP)
lata('konar-dolny', mi(Z-zp(X, (3, 1499.4), (6, 1497.9), (9, 1495.6), (13, 1494.4)), Y-YP-.7, zew, rdz+.7, 1503.6-Z)); lata('konar-gorny', mi(mos-.1, zew, zp(Z, (1512, 9.2), (1515, 10.2), (1522, 10.6), (1531, 10.0))-X, Z-1513.5, ny+.25, Y+75)); lata('konar-srodkowy', mi(mos-.1, Y-zp(Z, (1502, -74.6), (1516, -77.4), (1531, -84)), X-10.6, np.maximum(1514-Z, Y*0+zp(Z, (1514, 9), (1531, -.4))+X-11)))
lata('wyniosl-piram', mi(mos-.6, X-1.7, 8.4-X, przednia, Z-1504.5)); d_ = cKDTree(krzywa(np.array([(4.5, 0, 1523.5), (9.5, 0, 1518.5), (14.5, 0, 1511.5), (17.5, 0, 1505.5)]), .3)[:, [0, 2]]).query(np.c_[X, Z])[0]; lata('peczek-skosny', mi(1.35-d_, mos-.4, 0-ny+.25), .1)
lata('trojkat-wstegi', mi(np.maximum(srm, mos*0-9), X-7.4, -.9-pole(RD, v)-0*X, zp(X, (6, 1534), (13, 1539.5))-.6-Z, ny+.55)); lata('ramie-gorne', mi(pole(RG, v)+.55, X-6.8, srm-.05)); lata('ramie-dolne', mi(pole(RD, v)+.5, X-7.2, srm-.05))
lata('wzg-gorne', mi(1-np.hypot((X-3.7)/3.5, (Z-1540.4)/3.0), tylna-.2, Y+76, srm)); lata('wzg-dolne', mi(1-np.hypot((X-3.9)/3.8, (Z-1532.9)/3.5), tylna-.3, Y+76, np.maximum(srm, .1))); lata('troj-podszysz', mi(2.3-X-.55*(1545.2-Z), Z-1541.2, tylna, srm)); lata('dziurkowana-tylna', mi(3.6-X, przednia, Z-1531.6, 1544.8-Z, srm-.1))
lata('dol-mk', mi(5.4-X, Z-1531.6, 1545-Z, np.maximum(-ny, -nx)*2-.5, -86.5-Y, np.maximum(srm, odn)-.1), .05)
# bruzdy i brzegi: wąskie, ciągłe paski na powierzchni
def pasek(nz_, gf, s, inne, od_=.07):
    a = W.przytnij(v, t, np.asarray(inne, float), n)
    for zn in (1, -1): a = W.przytnij(a[0], a[1], s+zn*gf(a[0]), a[2], 0. if zn > 0 else od_)
    B[nz_] = a
_I = lambda P, w: zp(P[:, 2], *w); XSp, XKp = [(b, a) for a, b in SM[::-1]], [(b, a) for a, b in KL[::-1]]; XGp = [(b, a) for a, b in GRAN[::-1]]; YAp = ((1484, -68.2), (1488.5, -70.6), (1492, -74.6), (1497, -77.7), (1503.4, -79.6)); YPp = ((1484, -64.5), (1489, -66.6), (1494, -68.4), (1498, -70.4), (1503.4, -72.8))
gmo = lambda P: pole(mo, P)-np.max([pole(q, P) for q in (sr, od, rd)], 0); gos = lambda P: pole(od, P)-pole(sr, P)
pas = lambda g_, s=.2: s-np.abs(g_)
lata('br-szczel-przednia', mi(.42-X, 1503-Z, przednia, np.maximum(Z-1486.3, 1477.7-Z)), .03); pasek('br-boczna-przednia', lambda P: P[:, 1]-_I(P, YAp), .17, mi(X-5, Z-1486, rdz)); a1, a2 = [None]*2; pasek('br-boczna-tylna', lambda P: np.where(P[:, 2] > 1489, P[:, 1]-_I(P, YPp)-.35, (P[:, 0]-X0-_I(P, XKp)-.95)*.8), .16, mi(rdz-.05, X-3, np.maximum(Z-1489, tylna+1.3))); lata('br-posrod-tylna', mi(.35-X, 1493.2-Z, tylna), .03); pasek('br-posrednia-tylna', lambda P: P[:, 0]-X0-_I(P, XSp), .13, mi(1494.5-Z, tylna))
lata('br-podstawna', mi(.4-X, mos-.5, przednia)); pasek('brzeg-dolny', lambda P: gmo(P)+.1, .2, mi(rdz+.8, 1505.5-Z, zp(Y, (-72, 1), (-66, -1)))); pasek('brzeg-gorny', lambda P: gmo(P)+.1, .2, mi(Z-1527.5, zp(Y, (-76, 1), (-72, -1)))); gm = Y-zp(Z, (1502, -74.9), (1516, -77.7), (1531, -84.3)); a_ = W.przytnij(v, t, mi(mos-.3, X-12.5), n)
gm = a_[0][:, 1]-zp(a_[0][:, 2], (1502, -74.9), (1516, -77.7), (1531, -84.3)); a_ = W.przytnij(a_[0], a_[1], gm+.17, a_[2]); gm = a_[0][:, 1]-zp(a_[0][:, 2], (1502, -74.9), (1516, -77.7), (1531, -84.3)); B['granica-mk'] = W.przytnij(a_[0], a_[1], .17-gm, a_[2], .06)
g_ = P_['od']-P_['sr']; pasek('br-przysr-odnogi', gos, .16, mi(7-X, przednia, Z-1531.5)); pasek('br-boczna-odnogi', gos, .16, mi(X-9, Z-1531, Y+84)); lata('br-podluzna', mi(.35-X, Z-1530, 1542-Z, tylna), .03); pasek('br-poprzeczna', lambda P: P[:, 2]-1536.75-.06*(P[:, 0]-X0), .16, mi(6.6-X, tylna, srm))
mow('pola')
# ——— dno komory czwartej: pola (ryc. 98) ———
XG = zp(Z, *[(b, a) for a, b in GRAN[::-1]]); D_ = lambda f, nz_, o=.08: lata(nz_, mi(f, dol-.05), o); ZP = 1505.6
D_(mi(XG-.2-X, X-.3, 9), 'dno-wyn-przysr', .06); D_(1-np.hypot((X-2.25)/1.75, (Z-1512.3)/2.5), 'dno-wzg-twarz', .1); D_(mi(Z-1496.4, 1503.9-Z, X-.35, zp(Z, (1496.4, .55), (1500, 1.9), (1503.9, 2.75))-X), 'dno-tr-podj'); FS = zp(X, (.5, 1496.2), (1.6, 1497.0), (3.4, 1499.6), (5, 1502)); D_(mi(X-zp(Z, (1496.4, .75), (1500, 2.1), (1503.9, 2.95)), zp(Z, (1496, 2.0), (1499, 3.6), (1503, 4.1))-X, Z-FS-.25, 1503.6-Z), 'dno-tr-bled')
D_(pas(Z-FS, .22)+np.where(X > 3.8, -1, 0), 'dno-sznur-rozdz', .1); D_(mi(FS-.25-Z, X-.3, Z-1494.4, 2.9-X), 'dno-pole-najdalsze'); D_(mi(X-XG-.6, np.minimum(1514.5-Z, Z-1499.5), X-3.6), 'dno-pole-przeds', .06); D_(1-np.hypot((X-9.4)/1.5, (Z-1504.3)/1.1), 'dno-guzek-sluch', .1); D_(1-np.hypot((X-4.3)/.75, (Z-1511.4)/1.05), 'dno-dolek-g', .1); D_(1-np.hypot((X-3.4)/.62, (Z-1501.9)/.8), 'dno-dolek-d', .12); D_(mi(X-XG-.15, .95-(X-XG-.15), Z-1516.5, 1526-Z), 'dno-miejsce-sin', .09)
pasek('dno-br-posrod', lambda P: P[:, 0]-X0, .13, dol-.05, .05); pasek('dno-br-gran', lambda P: P[:, 0]-X0-_I(P, XGp), .1, dol-.05, .05); D_(mi(ZP-.1-Z), 'dno-cz-dolna', .03); D_(mi(Z-ZP-.1), 'dno-cz-gorna', .03)
mow('dno')
# ——— punkty na powierzchni i włókna leżące na niej ———
def tylY(a, b):
    i, k = int(round(a/K-.5)), int(round((b-OZ[0])/K)); w = np.nonzero(c[max(i, 0), :, k] > 0)[0]; return OY[w[-1]]+K/2 if len(w) else np.nan
def obwod(kat, b, yc):
    """punkt powierzchni na wysokości b, pod kątem kat (0 przód, 90 bok, 180 tył) od osi (0, yc)"""
    a = np.radians(kat); r_ = np.arange(1, 24, .15); q = np.c_[X0+r_*np.sin(a), yc-r_*np.cos(a), np.full(len(r_), b)]; w = np.nonzero(pole(c, q) > 0)[0]; return q[w[-1]] if len(w) else None
los = np.random.default_rng(4); L = []
for i, zz in enumerate((1506.6, 1505.7, 1504.9)): XX = np.linspace(.5, 10.2, 14); zz_ = zz-.012*(XX-2)**2*(1 if i else .4)+.12*np.sin(XX*1.3+i); P = np.array([(X0+a, tylY(a, b)+.12, b) for a, b in zip(XX, zz_)]); P = P[~np.isnan(P[:, 1])]; P[:, 1] = nd.gaussian_filter1d(P[:, 1], 1.2); L.append((P, [.16, .3, .24]))
B['prazki'] = M.rury(L, boki=7, krok=.5)
L = []
for i in range(6): KA = np.linspace(14, 128, 18); zz = 1490.6-i*.95+.9*np.sin((KA-60)/40)+KA*.016; P = np.array([q for q in (obwod(a, b, -66.5) for a, b in zip(KA, zz)) if q is not None]); P = nd.gaussian_filter1d(P, 1.1, axis=0, mode='nearest'); o_ = P-np.array([X0, -66.5, 0])*[1, 1, 0]-P*[0, 0, 1]; P = P+.16*o_/np.linalg.norm(o_, axis=1)[:, None]; L.append((P, [.1, .24, .22, .1]))
B['lukowate-zewn'] = M.rury(L, boki=6, krok=.7)
L = []
for i, zz in enumerate((1485.6, 1484.2, 1482.8, 1481.4, 1480.0, 1478.6)): s = 1 if i % 2 else -1; P = np.array([(X0+s*a, lin(zz-b*1.0, OZ, [np.nan]*len(OZ)) if 0 else (obwod(np.degrees(np.arctan2(abs(a), 6.5)), zz-b, -64) or [0, -71, 0])[1]-.02, zz-b) if 0 else (X0+s*a, obwod(np.degrees(np.arctan2(abs(a), 6.0)), zz-b, -63.5)[1]+.16, zz-b) for a, b in zip(np.linspace(-3.4, 3.4, 11), np.linspace(-2.5, 2.5, 11))]); L.append((P, [.2, .62, .72, .62, .2]))
B['skrzyz-piramid'] = M.rury(L, boki=10, krok=.4)
KA = np.linspace(177, 52, 40); P = np.array([obwod(a, 1528.6+max(0, 150-a)*.034, -80 if a < 150 else -78) for a in KA]); P = nd.gaussian_filter1d(P, 1.6, axis=0, mode='nearest'); o_ = P-[X0, -80, 0]; o_[:, 2] = 0; B['nerw-iv'] = M.rury([(P+.45*o_/np.linalg.norm(o_, axis=1)[:, None], [.45, .5, .5])], boki=9, krok=.6)
ZZ = np.linspace(1494.0, 1505.2, 26); PT = np.array([(X0+a, tylY(a, b), b) for a, b in ((float(np.interp(b, [1493.4, 1495, 1497, 1499, 1501, 1502.6, 1504, 1505.6], [.3, 1.05, 2.4, 4.1, 6.5, 9.2, 11.0, 10.6])), b) for b in ZZ)]); PT = PT[~np.isnan(PT[:, 1])]; PT = nd.gaussian_filter1d(PT, 1.0, axis=0, mode='nearest'); B['tasma'] = M.rury([(PT+[0, .1, 0], [.14, .24, .26, .2])], boki=7, krok=.5)
PO = np.array([(X0+a, (tylY(abs(a), 1493.5+.55*abs(a)) or -59)+.05, 1493.4+.32*abs(a)) for a in np.linspace(-1.2, 1.2, 11)]); PO = nd.gaussian_filter1d(PO, 1.0, axis=0, mode='nearest'); B['zasuwka'] = M.rury([(PO, [.14, .24, .3, .24, .14])], boki=8, krok=.4)
# ——— zasłona rdzeniowa górna: cienka blaszka zamykająca górną część dołu ———
PZ = np.where(R.any(1), OY[R.shape[1]-1-np.argmax(R[:, ::-1], 1)], -99); PZ = PZ[tuple(i2)]; PZ = nd.gaussian_filter(np.concatenate([PZ[::-1], PZ]), 2.)[NX:]; za = np.minimum(np.minimum(PELNA+.3, f2[:, None]+.5), np.minimum(np.minimum(.5-np.abs(y-PZ[:, None]-.1), z-1517.6), 1529.4-z)); B['zaslona'] = prosto(*siatka(gs(za, .25), False), 1400)
w_ = np.maximum(rura([(X0, -67.6, 1531.2), (X0, -68.9, 1529.4), (X0, -70.2, 1527.4)], (.55, .3)), -1); B['wedzidelko'] = prosto(*siatka(w_, False), 260)
# ——— lewe połowy przecięte pośrodku, z wodociągiem i komorą czwartą (dla okolicy komory trzeciej i przekrojów pośrodkowych) ———
wd = sdf(MAS['wod'] | MAS['ck'], .25)+.15; wd = np.maximum(wd, rura([(X0, -78.0, 1546.5), (X0, -76.6, 1542), (X0, -74.4, 1536), (X0, -73.6, 1530), (X0, -74.4, 1526)], (.75, .8))); ci = utnij(c, wd, .3); mx = np.maximum(sr, od)
a_, b_ = siatka(ci, True); a_, b_, c_ = prosto(a_, b_, 17000); gm_, gs_ = a_[:, 2]-1503.9-.09*(a_[:, 1]+84), a_[:, 2]-1531.6+.11*(a_[:, 1]+92)          # jedna powierzchnia; części tylko do dotknięcia, więc na przecięciu nie ma szwów ani zaokrąglonych krawędzi
for k, q in (('srodmozgowie', gs_), ('most', np.minimum(gm_, -gs_)), ('rdzen-przedluzony', -gm_)): B['pol-'+k] = W.przytnij(a_, b_, q+.004, c_)
B['wodociag'] = prosto(*siatka(gs(np.minimum(rura([(X0, -78.0, 1546), (X0, -76.6, 1542), (X0, -74.4, 1536), (X0, -73.6, 1530), (X0, -74.4, 1527.5)], (.7, .75)), 1546.2-z), .2), False), 700)
from nerwy import zapisz_bryly
np.savez_compressed(TU/'pien_pola.npz', c=np.round(c*20).clip(-127, 127).astype('i1'), ci=np.round(ci*20).clip(-127, 127).astype('i1'))
zapisz_bryly('pien', B); mow('gotowe'); print({k: len(q[1]) for k, q in B.items()})
