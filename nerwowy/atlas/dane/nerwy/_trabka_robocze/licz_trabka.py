"""Trąbka słuchowa z chrząstką, ściana części nosowej gardła z wałem trąbkowym, podniebienie, podstawa czaszki rozcięta wzdłuż trąbki, trzy mięśnie z włókien → ../bryly/trabka.npz; pola do przekrojów → katalog roboczy"""
from uklad import *; import trimesh, wspolne_siec as WS; from scipy.spatial import cKDTree; from scipy.interpolate import CubicSpline
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); ROB.mkdir(parents=True, exist_ok=True); rng = np.random.default_rng(3); B, F = {}, {}; edt = nd.distance_transform_edt
K = .32; S = Siec((-1.2, 38), (-146, -84), (1455, 1512), K); P = S.punkty(); ks = S.ks; x, y, z = (P[:, i].reshape(ks) for i in range(3)); r3 = lambda a: np.asarray(a).reshape(ks)
def szum(mm): a = nd.gaussian_filter(rng.standard_normal(ks).astype('f4'), mm/K/2.2); return a/a.std()
# ——— trąbka w układzie własnej osi ———
d0, i = cKDTree(OS).query(P, workers=-1); q = P-OS[i]; s = KR[i]+np.einsum('ij,ij->i', q, T_[i])*((i == 0) | (i == len(OS)-1)); a, b = np.einsum('ij,ij->i', q, BOK[i]), np.einsum('ij,ij->i', q, UP[i]); pa, pb, gr = pol_a(s), pol_b(s), grub(s)
def el(a, b, pa, pb):
    """przybliżona odległość od elipsy o półosiach pa, pb"""
    k0 = np.sqrt((a/pa)**2+(b/pb)**2); k1 = np.sqrt((a/pa**2)**2+(b/pb**2)**2); return np.where(k1 > 1e-6, k0*(k0-1)/np.maximum(k1, 1e-6), -np.minimum(pa, pb))
swi = np.maximum(el(a, b, pa, pb), -s-3)                                                                        # światło
def lam(pk):
    """odległość od łamanej w poprzek osi (punkty (a, b, półgrubość) zależne od miejsca na osi)"""
    d = np.full(len(P), 99.)
    for (a0, b0, g0), (a1, b1, g1) in zip(pk[:-1], pk[1:]): ux, uy = a1-a0, b1-b0; t = np.clip(((a-a0)*ux+(b-b0)*uy)/(ux*ux+uy*uy+1e-9), 0, 1); d = np.minimum(d, np.hypot(a-a0-ux*t, b-b0-uy*t)-(g0+(g1-g0)*t))
    return d
m1 = -(pa+.45+gr/2); chr_ = lam([(m1*.9, -pb-.4, gr*.34), (m1, -pb*.2, gr*.5), (m1*.9, pb*.62, gr*.46), (-pa*.2, pb+.75, .26+gr*.20), (pa+.55, pb+.25, .30+gr*.12), (pa+.95, pb*.50, .30+gr*.06)]); chr_ = smax(chr_, np.maximum(CIESN-1.2-s, s-DL-1.2), .6)
blo = lam([(pa+.95, pb*.52, .42+0*pa), (pa+.75, -pb*.35, .42+0*pa), (pa*.3, -pb-.55, .44+0*pa), (m1*.8, -pb-.75, .4+0*pa)]); blo = smax(blo, np.maximum(CIESN-.6-s, s-DL+.4), .3); rur_k = np.maximum(smax(swi-(.95+.25*np.clip(1-s/6, 0, 1)), s-CIESN-.4, .5), -s-.4)
# ——— gardło: światło części nosowej i przejście za podniebieniem ———
g2 = lambda y0, z0, sy, sz: np.exp(-((y-y0)/sy)**2-((z-z0)/sz)**2); yz = np.c_[y.ravel(), z.ravel()]
WAL = linia([(0, *q) for q in [(-119.4, 1490.2), (-116.8, 1492.2), (-113.2, 1491.4), (-111.0, 1488.0), (-110.2, 1483.6), (-109.2, 1477.5), (-107.4, 1470), (-105.4, 1462)]], .4)[:, 1:]; dw, iw = cKDTree(WAL).query(yz, workers=-1); tw = iw/len(WAL); wys_w = np.interp(tw, [0, .12, .35, .55, .8, 1], [1.2, 3.6, 4.8, 3.0, 1.5, .9]); sz_w = np.interp(tw, [0, .12, .35, .55, 1], [1.7, 2.3, 2.7, 2.1, 1.7]); wal = r3(wys_w*np.exp(-(dw/sz_w)**2))
scx = np.interp(y, [-146, -130, -121, -114, -104, -97], [13.4, 13.0, 10.6, 11.2, 12.6, 11.5]); scx = scx-wal*.8+6.4*g2(-103.4, 1492.5, 3.2, 6.0)-1.0*g2(-122.5, 1484, 2.4, 9)             # wał, zachyłek za nim, wyniosłość dźwigacza, próg nozdrza
tyl = -98.2-.010*np.abs(x)**2.2; dach = 1503.4+np.interp(y, [-146, -128, -118, -108, -100], [2, 1, .2, -2.6, -7])
air = smax(smax(x-scx, y-tyl, 4.), z-dach, 4.5); PODN = linia([(0, -147, 1474.2, 2.9), (0, -129, 1474.6, 3.2), (0, -121, 1474.2, 3.9), (0, -113.5, 1471.4, 4.3), (0, -107.8, 1465.6, 3.7), (0, -105.0, 1459.6, 2.8), (0, -104.4, 1455.6, 2.0)], .4); dp, ip = cKDTree(PODN[:, 1:3]).query(yz, workers=-1); pod = r3(dp-PODN[ip, 3])
nad = r3(((yz-PODN[ip, 1:3])*np.c_[-np.gradient(PODN[:, 2])[ip], np.gradient(PODN[:, 1])[ip]]).sum(1)) > 0; nad |= y > -104; air = smax(air, np.where(nad, -pod, np.abs(pod)+.2), .9); DZW = np.array([(23.6, -95.6, 1496.2, 1.3), (20.6, -101.2, 1492.4, 2.0), (17.0, -106.4, 1487.2, 2.2), (13.4, -110.2, 1481.4, 2.1), (8.6, -112.0, 1476.0, 1.6), (4, -112.6, 1472.6, 1.1), (.2, -112.6, 1471.6, 1.0)]); oz = linia(DZW, .3); ddz, idz = cKDTree(oz[:, :3]).query(P, workers=-1); ddz = r3(ddz-oz[idz, 3]-.4)
air = smax(air, 1.85-r3(chr_), 1.2); air = smax(air, 2.35-ddz, 1.2); air = smin(air, r3(np.maximum(el(a, b, pa+.15, pb), -(s-(DL-6)))), .9)               # ujście trąbki otwiera się do gardła
def z_siatki(k, sg=.8):
    v, t = obj(k); m = trimesh.Trimesh(v, t, process=True); m.invert() if m.volume < 0 else None; w = WS.wypelnij(S, m); return nd.gaussian_filter((edt(~w)-edt(w)).astype('f4')*K, sg/K)
mus = z_siatki('FJ3263')-1.5; scn = 1.5+.12*szum(2.2); slu = np.maximum(-air, air-scn); rama = np.maximum(np.maximum(-145-y, 1456.6-z), -x-.4); C_ = {}
def dod(id, d, ile, zas=9., moc=1., w=None, najw=True):
    d = np.asarray(d, 'f4'); v, t, n = S.siatka(nd.gaussian_filter(d, .5), ile=ile, najw=najw); C_[id] = (v, t, n, zas, moc, w); F[id] = d
# ——— kość: podstawa czaszki, wyrostek skrzydłowaty, podniebienie twarde; rozcięta pionowo wzdłuż trąbki ———
kosc = np.minimum.reduce([z_siatki(k, .55) for k in ('FJ3394', 'FJ3273', 'FJ3269', 'FJ3199', 'FJ3281')]); kosc = smin(kosc, r3(np.where(s < CIESN+3, smax(swi-3.3, s-CIESN-.2, 1.5), 9)), 2.2); CALA = kosc.astype('f4'); H = OS[-1][:2]-OS[0][:2]; H /= np.linalg.norm(H); NB = np.array([-H[1], H[0]]); NB *= np.sign(NB[0]); plb = (x-OS[0][0])*NB[0]+(y-OS[0][1])*NB[1]
kosc = smax(kosc, -r3(np.where(s < CIESN+1, swi-1.15, 9)), .3); kosc = smax(kosc, .35-r3(np.minimum(np.minimum(chr_, blo), swi-.5)), .4); kosc = smax(kosc, 1.7-air, .4)
przed = smax(np.where(y < -112.5, x-15.6, plb-.2+.25*szum(1.6)), y+88, .5); obr = kosc
for g in (przed, -(y+128.5), z-1511, .4-x): obr = smax(obr, g, .4)
OBR = obr.astype('f4'); gab = szum(.55)+.5*szum(1.2); wk = lambda v, n: np.clip((S.nad(-CALA, v)-.5)/1.2, 0, 1)*np.clip(.42+.34*S.nad(gab, v), 0, 1)          # na rozcięciu widać gąbczaste wnętrze
dod('kosc', np.where((-CALA > 1.3) & (gab > 1.55) & (obr > -.9), np.maximum(obr, .25), obr), 36000, 9, 1., wk, 'duze'); s08, s11, kosm = szum(.8), szum(1.1), szum(1.5)
dod('rurka-kostna', r3(np.maximum(rur_k, -swi)), 5000, 4, .9, lambda v, n: np.clip(.25+.3*S.nad(gab, v), 0, 1)); dod('chrzastka', r3(chr_)+.05*s11, 12000, 5, 1.); dod('bloniasta', r3(np.maximum(blo, -(chr_-.02))), 5000, 4, .9, lambda v, n: np.clip(.4+.35*S.nad(s08, v), 0, 1))
dod('sluzowka', np.maximum(r3(np.maximum(swi-.42, -swi)), r3(s)-DL+1), 7000, 4, .9, lambda v, n: np.clip(.45+.3*S.nad(s11, v), 0, 1)); wsl = lambda v, n: np.clip(.32+.15*S.nad(kosm, v), 0, 1); dod('sciana', np.maximum(smax(smax(slu, rama, .25), -(pod+.6), .3), np.where(nad | (y > -106), -9, .6)), 30000, 10, 1.1, wsl, 'duze')
podm = pod
for g in (-(x+.4), x-scx-1.0, -145-y, .3-OBR): podm = smax(podm, g, .3)
dod('podniebienie', smax(podm, 1457.2-z, .3), 9000, 9, 1., lambda v, n: np.where(v[:, 0] < -.15, np.full(len(v), .5), wsl(v, n))); dod('muszla', smax(mus+.12*szum(1.4), -145-y, .3), 6000, 6, 1., lambda v, n: np.clip(.45+.3*S.nad(kosm, v), 0, 1)); print('pola', {k: len(c[1]) for k, c in C_.items()}, flush=True)
# ——— mięśnie z włókien ———
MI = {}
def wstega(Q, sz, gr, N, boki=48, krok=.35):
    """brzusiec: oś Q, półszerokości, półgrubości i kierunki, w których jest cieńszy"""
    q = linia(np.c_[np.array(Q, float), sz, gr], krok); X, s_, g_ = q[:, :3], q[:, 3], q[:, 4]; m = len(X); T = np.gradient(X, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; N = np.atleast_2d(np.array(N, float)); N = np.stack([np.interp(np.linspace(0, 1, m), np.linspace(0, 1, len(N)), N[:, j]) if len(N) > 1 else np.full(m, N[0, j]) for j in range(3)], 1); A = np.cross(T, N); A /= np.linalg.norm(A, axis=1)[:, None]; N = np.cross(A, T); f = np.linspace(0, 2*np.pi, boki, endpoint=False); c, sn = np.cos(f), np.sin(f); fal = (1+.05*np.sin(f*7+1)+.04*np.sin(f*11))[None]
    V = X[:, None]+A[:, None]*(s_[:, None]*c*fal)[..., None]+N[:, None]*(g_[:, None]*sn*fal)[..., None]; i = np.arange(m-1)[:, None]*boki; k = np.arange(boki)[None]; k2 = (k+1) % boki; t = np.concatenate([np.stack([i+k, i+k2, i+boki+k], -1).reshape(-1, 3), np.stack([i+k2, i+boki+k2, i+boki+k], -1).reshape(-1, 3)]); v = np.r_[V.reshape(-1, 3), X[:1]-T[:1]*.3, X[-1:]+T[-1:]*.3]; k = np.arange(boki); k2 = (k+1) % boki; t = np.r_[t, np.c_[np.full(boki, m*boki), k2, k], np.c_[np.full(boki, m*boki+1), (m-1)*boki+k, (m-1)*boki+k2]]
    t = zwrot(v, t, v-np.r_[np.repeat(X, boki, 0), X[:1]+T[:1], X[-1:]-T[-1:]]); return v, t, normalne(v, t), np.r_[np.tile(np.abs(np.linspace(-1, 1, boki, endpoint=False))*.97, m), .5, .5]
def plat(KR_, gr, nu=70, nv=30, fal=.075):
    """wachlarz włókien rozpięty na kolejnych krzywych, grubość gr przy każdej z nich"""
    R = np.stack([CubicSpline(np.linspace(0, 1, len(k)), np.array(k, float))(np.linspace(0, 1, nu)) for k in KR_]); u_ = np.r_[0, np.cumsum(np.linalg.norm(np.diff(R.mean(1), axis=0), axis=1))]; X = CubicSpline(u_, R, axis=0)(np.linspace(0, u_[-1], nv)); G_ = np.interp(np.linspace(0, u_[-1], nv), u_, gr); N = np.cross(np.gradient(X, axis=1), np.gradient(X, axis=0)); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]
    J_ = np.arange(nu); br = np.sqrt(np.clip(1-(1-np.clip(np.minimum(J_, nu-1-J_)/5., 0, 1))**2, .03, 1)); g = (G_[:, None]*.5*br*(1+fal*np.sin(J_*.9)+fal*.7*np.sin(J_*2.1+1)))[..., None]; o = nv*nu; v = np.r_[(X+N*g).reshape(-1, 3), (X-N*g).reshape(-1, 3)]; id_ = np.arange(o).reshape(nv, nu); q = np.concatenate([np.stack([id_[:-1, :-1], id_[1:, :-1], id_[1:, 1:]], -1).reshape(-1, 3), np.stack([id_[:-1, :-1], id_[1:, 1:], id_[:-1, 1:]], -1).reshape(-1, 3)]); t = zwrot(v, np.r_[q, q+o], np.r_[N.reshape(-1, 3), -N.reshape(-1, 3)])
    ob = np.r_[id_[0], id_[1:, -1], id_[-1, ::-1][1:], id_[::-1, 0][1:]]; e0, e1 = ob[:-1], ob[1:]; tb = np.r_[np.c_[e0, e1, e1+o], np.c_[e0, e1+o, e0+o]]; f = np.cross(v[tb[:, 1]]-v[tb[:, 0]], v[tb[:, 2]]-v[tb[:, 0]]); c = v[tb].mean(1); sr = X[1:-1, nu//2]; wn = sr[cKDTree(sr).query(c)[1]]; zn = np.einsum('ij,ij->i', f, c-wn) < 0; tb[zn] = tb[zn][:, ::-1]; t = np.r_[t, tb]; return v, t, normalne(v, t), np.tile(np.tile(np.linspace(0, .97, nu), nv), 2)
POCZ = [(15.9, -118.8, 1497.4), (18.9, -113.6, 1498.2), (21.7, -108.2, 1499.4), (24.2, -103.4, 1500.6)]; HAK = [(14.6, -119.9+i*.75, 1482.2) for i in range(4)]
MI['napinacz'] = plat([POCZ, [np.array(p)*.62+np.array([15.4, -118.4+i*1.5, 1486])*.38 for i, p in enumerate(POCZ)], [np.array(p)*.26+np.array([14.9, -118.9+i*1.05, 1484.2])*.74 for i, p in enumerate(POCZ)], HAK], [1.3, 2.4, 2.4, 1.3])
MI['napinacz-sciegno'] = plat([HAK, [(14.0, -119.8+i*.6, 1479.2) for i in range(4)], [(12.6, -120.6+i*1.0, 1477.4) for i in range(4)], [(9.6, -123.4+i*2.6, 1476.4) for i in range(4)], [(5, -126.4+i*4.0, 1475.4-i*.3) for i in range(4)], [(.2, -127.4+i*4.4, 1475.2-i*.5) for i in range(4)]], [1.3, 1.1, .8, .5, .4, .4], fal=.08)
MI['dzwigacz'] = wstega(DZW[:, :3], [2.0, 2.5, 2.7, 2.6, 2.7, 3.0, 3.4], DZW[:, 3], [(0, .5, -1), (.4, .3, -1), (.8, 0, -.6), (.6, .1, -.8), (.1, .5, .86*-1)])
MI['trabkowo-gardlowy'] = wstega([(10.6, -112.6, 1483.0), (12.6, -110.0, 1477.4), (13.6, -107.4, 1470), (14.2, -105.0, 1463), (14.4, -103.4, 1457)], [1.0, 1.5, 2.0, 2.6, 3.0], [.7, .9, 1.0, .9, .7], (1, .2, 0))
for k, (v, t, n, w) in MI.items(): B[k] = dict(v=v, t=t, n=n, w=w, a=cien(v, n, [(v, t)], 5, 40, .9))
for k, (v, t, n, zas, moc, w) in C_.items(): B[k] = dict(v=v, t=t, n=n, a=cien(v, n, [(v, t)]+([C_['kosc'][:2]] if k in ('chrzastka', 'bloniasta', 'rurka-kostna') else []), zas, 48, moc), w=np.zeros(len(v)) if w is None else w(v, n))
# ——— nazwane części: blaszki chrząstki, wał i zachyłek na ścianie gardła ———
def loc_(v): i = cKDTree(OS).query(v)[1]; q = v-OS[i]; return KR[i], np.einsum('ij,ij->i', q, BOK[i]), np.einsum('ij,ij->i', q, UP[i])
def podziel(k, f): b = B.pop(k); B.update(czesci(b['v'], b['t'], b['n'], f(b['v'], b['n']), a=b['a'], w=b['w']))
podziel('chrzastka', lambda v, n: (lambda s, a, b: {'blaszka-boczna': a+pol_a(s)*.25, 'blaszka-przysrodkowa': -(a+pol_a(s)*.25)})(*loc_(v)))
def czsc(v, n): g = S.nad(wal.astype('f4'), v); od = np.clip((S.nad(air.astype('f4'), v)-.7)*3, 0, 1)*2; r = 1-np.hypot((v[:, 1]+103.6)/4.2, (v[:, 2]-1489.5)/9.5); c = S.nad(r3(chr_).astype('f4'), v); w_ = np.maximum((2.75-c)/1.4, np.where(v[:, 2] < 1486, (g-1.55)/2.0, -9))-np.clip((1479-v[:, 2])/3, 0, 9)-od; return w_, np.where(v[:, 0] > 7, r-od, -1)
# po jednej granicy naraz, wtedy na styku trzech części nie zostają szpary
podziel('sciana', lambda v, n: (lambda q: {'wal': q, 'sciana': -q})(czsc(v, n)[0])); podziel('sciana', lambda v, n: (lambda q: {'zachylek': q, 'sciana': -q})(czsc(v, n)[1])); podziel('sciana', lambda v, n: (lambda e: {'sciana': -e, 'sciana-zewn': e})(S.nad((air-scn/2).astype('f4'), v))); zapisz_tk('trabka', {'tr-'+k: b for k, b in B.items()}); [print(k, len(b['t']), b['v'].min(0).round(1), b['v'].max(0).round(1)) for k, b in B.items()]
np.savez(ROB/'trabka_pola.npz', **{'M|'+k+'|'+e: q for k, m in MI.items() for e, q in zip('vt', m[:2])}, p0=S.p0, k=K, cala=CALA, kosc_=kosc.astype('f4'), pod=pod.astype('f4'), scx=scx.astype('f4'), scn=scn.astype('f4'), air=air.astype('f4'), nad=nad.astype('f4'), wal=wal.astype('f4'), mus=mus.astype('f4'), **{k: r3(v).astype('f4') for k, v in (('swi', swi), ('chrz', chr_), ('blo', blo), ('rurk', rur_k), ('s', s))})
if __name__ == '__main__':
    sys.path.insert(0, str(ROB)); from ren import ren; W = wczytaj_tk('ucho_tkanka'); KOL = {'kosc': '#E6D7BC', 'rurka': '#D8C090', 'blaszka': '#DCE2DC', 'blon': '#E0C9A8', 'sluz': '#CC7F74', 'sciana': '#D99A8C', 'wal': '#E0A595', 'zach': '#C98577', 'podn': '#D59385', 'musz': '#CC7F74', 'napinacz-s': '#E9E0CE', 'napinacz': '#B4574C', 'dzwi': '#A84A40', 'trab': '#BC6A5C'}; kol = lambda k: next(c for p, c in KOL.items() if k.startswith(p)); L = lambda *a: [(B[k]['v'], B[k]['t'], kol(k)) for k in B if k.startswith(a)]; E = [(W[k]['v'], W[k]['t'], c) for k, c in (('jama', '#C98C80'), ('blona-bebenkowa', '#D8D0C8'))]; c = (14, -112, 1485)
    ren(ROB/'q0.png', L('')+E, 78, 4, c, 62, ao=12); ren(ROB/'q1.png', L('')+E, 262, 4, c, 62, ao=12); ren(ROB/'q2.png', L('blasz', 'blon', 'rur', 'sluz', 'nap', 'dzw', 'tra')+E, 78, 4, c, 50, ao=12); ren(ROB/'q3.png', L('kosc', 'blasz', 'blon', 'rur', 'nap', 'dzw', 'tra', 'podn')+E, 200, -30, c, 62, ao=12)
