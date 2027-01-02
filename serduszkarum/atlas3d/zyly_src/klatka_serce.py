"""żyły serca w bruzdach (osie z bazy, odsunięte od tt. wieńcowych): zatoka wieńcowa z dopływami, żż. przednie i najmniejsze; s. 177–179"""
from klatka_nar_z import *
SERCE = Pow(['Wall of ventricle', 'Wall of left atrium', 'Wall of right atrium', 'Pulmonary trunk']); WS = dict(st='S', lustro=False)
def os_b(f, przy_): v, _ = siatka(f); return os_z_siatki(f, start=v[np.argmin(np.linalg.norm(v-np.array(przy_, float), axis=1))], krok=3.)[0]['os']
def na_sercu(P, o=.6): q, _, n = SERCE.najblizej(np.atleast_2d(np.array(P, float))); return q+n*o
def wien(id, P, r, cz=0, od=None, p0=None, dod=(), dop=(), zr='baza', od_pocz=0., stale=None, **k):
    """żyła na powierzchni serca: P = siatka FJ… albo punkty (rzutowane na nasierdzie), zagłębiona o 0,3 r"""
    r0 = float(np.atleast_1d(r)[0]); od = od or TT[id]['od']
    if isinstance(P, str): s = wz(od, siatka(P)[0].mean(0) if p0 is None else p0, 'S', None, od_pocz)[0]; v, _ = siatka(P); P = np.vstack([os_b(P, s if p0 is not None else v[np.argmin(np.min(np.linalg.norm(v[:, None]-np.vstack([oska(c) for c in szuk(od, 'S')])[None], axis=2), axis=1))])]+[np.array(dop, float).reshape(-1, 3)]); p0 = P[0] if p0 is None else p0
    else: P = na_sercu(P, r0*.7); zr = 'wlasne'
    return zy(id, P[1:] if np.linalg.norm(P[0]-wz(od, p0 if p0 is not None else P[0], 'S')[0]) < 2.5 else P, r, od=od, cz=cz, p0=p0, S_=SERCE, o=-.3*r0, luz=.15, dod=dod, zr=zr, od_pocz=od_pocz, stale=stale, krok=1.5, n=14, **WS, **k)
ZW, WI, SR, TY = 'z-zatoka-wiencowa', 'z-wielka-serca', 'z-srodkowa-serca', 'z-tylna-komory-lewej'
# zatoka: ujście w przedsionku prawym → w bruździe wieńcowej między komorą lewą a przedsionkiem lewym; ok. 4,5 cm, śr. ok. 1 cm; przedłużenie = ż. wielka
RZ = (4.9, 4.9, 4.7, 4.3, 3.8, 3.4, 3.1); Q = krzywa([(-4.5, -107.5, 1210), (0, -107.6, 1207.8), (4.6, -106, 1205), (10, -101.6, 1202), (15, -96.4, 1200.8), (20.5, -91.4, 1201), (26, -87.6, 1202.6), (31.5, -85, 1205.4), (36, -83.8, 1209)], 1.5)
for _ in range(3): Q = gladz(uloz(Q, RZ, Pow(['Wall of ventricle', 'Wall of left atrium']), -2.6, 0, 4, 9., tet=False, g=1.), None, 2.5)
R.dodaj(ZW, Q, RZ, strona='S', lustro=False, zr='baza', p=2, widok=[180, -25], krok=1.5); ZO = oska(R.n[-1])
g1, g2 = os_b('FJ2656', (44, -83, 1214)), os_b('FJ2665', (46, -126, 1253))
WP = np.vstack([[(40, -83.4, 1212.5)], g1[1:], g2[2:], [(62, -155, 1180)]])
RW = (3.1, 2.8, 2.5, 2.3, 2.1, 1.9, 1.7, 1.5, 1.3, 1.1, .85, .55); Q = uloz(krzywa(np.vstack([ZO[-1:], WP]), 1.5), RW, SERCE, -.5, .15, 16, 1.5, kier={'g-miedzykomorowa-przednia': (1, .25, .15)})
Q = odpetlij(gladz(Q, None, 2.2), 30.); Q = gladz(Q, None, 1.5); Q = uloz(Q, RW, SERCE, -.6, .05, 9, 1.5, g=.7, kier={'g-miedzykomorowa-przednia': (1, .25, .15)}); wo = R.dodaj(WI, odpetlij(Q, 45., petle=False), RW, od=ZW, strona='S', lustro=False, zr='baza', p=2, widok=[45, 5], krok=1.6)
for n, (f, r) in enumerate([('FJ2657', .8), ('FJ2658', .85), ('FJ2659', .85), ('FJ2660', .6), ('FJ2661', .7), ('FJ2662', .85), ('FJ2663', .7), ('FJ2664', .7)]): wien(WI, f, (r, .4), 1+n, od=WI, od_pocz=6, p=4)
wien('z-brzezna-lewa', 'FJ2703', (1.35, 1.2, 1, .8, .5), 0, dop=[(74.5, -146, 1187)], p=3, widok=[100, 5], p0=(44, -84, 1215.5), kier={'g-okalajaca': (.3, .95, 0)}); wien('z-brzezna-lewa', 'FJ2704', (.55, .35), 1, od='z-brzezna-lewa', p=4); wien('z-brzezna-lewa', 'FJ2705', (.55, .35), 2, od='z-brzezna-lewa', p=4)
sr = os_b('FJ2678', (3, -109, 1208)); wien(SR, 'FJ2678', (1.9, 1.7, 1.5, 1.3, 1.1, .9, .6), 0, p0=(6, -105, 1204.4), p=3, widok=[180, -55], dop=[(66.5, -157, 1183.5)])
for n, (f, r) in enumerate([('FJ2682', .65), ('FJ2681', .55), ('FJ2680', .7), ('FJ2690', .75), ('FJ2689', .65), ('FJ2691', .6), ('FJ2684', .7), ('FJ2685', .6), ('FJ2686', .6), ('FJ2687', .8), ('FJ2688', .6)]): wien(SR, f, (r, .38), 1+n, od=SR, od_pocz=5, p=4)
ty = os_b('FJ2701', (32, -96, 1188)); wien(TY, np.vstack([[(31.5, -89.5, 1199), (32, -93.5, 1191)], ty[1:]]), (1.35, 1.2, 1.05, .85, .5), 0, p0=(32.5, -84.8, 1205.8), p=3, widok=[165, -45])
for n, (f, r) in enumerate([('FJ2706', .6), ('FJ2707', .6), ('FJ2708', .55), ('FJ2709', .55), ('FJ2712', .5), ('FJ2711', .5)]): wien(TY, f, (r, .35), 1+n, od=TY, od_pocz=4, p=4)
wien('z-mala-serca', [(.5, -115, 1200), (-1.5, -121.5, 1193), (-6.5, -128, 1190), (-12, -132, 1192.5), (-18, -138, 1197)], (1.5, 1.35, 1.15, .9, .55), 0, p0=(1, -107.5, 1207.6), p=3, widok=[-150, -40])
wien('z-mala-serca', [(-9, -136, 1188), (-5, -143, 1186)], (.6, .35), 1, od='z-mala-serca', p0=(-12, -132, 1192.5), p=4); wien('z-mala-serca', [(-23, -132, 1200), (-28, -127, 1207)], (.55, .35), 2, od='z-mala-serca', p0=(-17.5, -137, 1197), p=4)
LI = [(oska(c), np.array(c['r'])) for c in szuk('z-plucna-dolna-lewa', 'S', 0)]+[(wo, 2.4)]
wien('z-skosna-przedsionka', [(38.6, -82, 1217.5), (41.5, -84, 1224), (43, -85.8, 1231), (43.5, -87, 1238), (42.5, -87.5, 1244.5)], (.95, .85, .7, .4), 0, p0=(35, -84.2, 1208), dod=LI, p=3, widok=[130, 5])
wien('z-skosna-przedsionka', [(44, -90, 1243.5), (42.5, -93, 1249)], (.5, .35), 1, od='z-skosna-przedsionka', p0=(43.4, -86.8, 1237), p=4)
# żż. przednie serca: 4, prawie równoległe; poprzecznie przed t. wieńcową prawą, wprost do przedsionka prawego
WPR = np.vstack([P for P, i in ((np.array(c['os'], float).reshape(-1, 3)/20, c['i']) for c in _DD) if i == 't-wiencowa-prawa'][:1]) if (_DD := __import__('klatka_nar_z')._D) else None
RAW = Pow(['Wall of right atrium']); SRP = np.array([-20, -138, 1236.])
PRD = [((.5, -161.5, 1244), [(5, -166.5, 1241), (12, -172, 1236), (20, -175.5, 1228), (28, -176, 1223), (36, -175, 1217)], (1.1, 1, .8, .45)), ((-8, -162, 1232), [(-1, -167.5, 1229), (7, -172.5, 1222), (15.5, -174.5, 1214), (24, -174.5, 1207), (32, -173, 1200)], (1.15, 1, .8, .45)),
       ((-14, -161, 1220), [(-7, -164.5, 1214.5), (1, -167.5, 1208), (10, -170.5, 1202), (19, -171, 1197), (28, -169, 1191)], (1.05, .95, .75, .42)), ((-20, -153, 1210), [(-15, -152.5, 1201), (-7, -152, 1195), (2, -152.5, 1189), (11, -153, 1184.5), (24, -155, 1181), (38, -156, 1179.5), (52, -154.5, 1180)], (1.4, 1.25, 1.1, .85, .5))]
for n, (c, P, r) in enumerate(PRD):
    c = WPR[np.argmin(np.linalg.norm(WPR-np.array(c, float), axis=1))]; k = SRP-c; k /= np.linalg.norm(k); O, _, no = RAW.najblizej([c+k*10]); _, _, ns = SERCE.najblizej([c]); n_ = c-np.array([4, -130, 1222.]); n_ = n_/np.linalg.norm(n_)+ns[0]; n_ /= np.linalg.norm(n_); m = c+n_*(1.8+r[0]+.35); w = (O[0]+no[0]*.3+m)/2+n_*1.2
    Q = np.vstack([[O[0]-no[0]*1.5, w, m], na_sercu(P, r[0]*.6)]); Q = uloz(krzywa(Q, 1.5), r, SERCE, -.3*r[0], .2, 14, 3., kier={'t-wiencowa-prawa|S|0': n_}); Q = odpetlij(Q); R.dodaj('z-przednie-serca', Q, r, strona='S', lustro=False, cz=n, zr='baza' if n in (0, 3) else 'wlasne', p=3, widok=[-15, -5], krok=1.5); V = oska(R.n[-1])
    for h, f in enumerate((.45, .7)):
        a = V[int(f*(len(V)-1))]; t = V[int(f*(len(V)-1))+2]-a; t /= np.linalg.norm(t); _, _, ns = SERCE.najblizej([a]); b = np.cross(ns[0], t)*(1 if (h+n) % 2 else -1); wien('z-przednie-serca', [a+t*4+b*2.5, a+t*8.5+b*6, a+t*13+b*8], (.6, .38), 10+2*n+h, od='z-przednie-serca', p0=a, p=4)
# żż. najmniejsze: z nasierdzia wprost przez ścianę do jam serca (głównie do przedsionka prawego)
JAMY = [('Cavity of right atrium', [(-1, -.35, .3), (-1, .2, .75), (-1, .1, -.35), (-.9, -.5, -.1), (-.75, -.75, .1), (-.4, -.6, .7), (-.9, -.1, .8)]), ('Cavity of left atrium', [(-.2, .9, .5), (.05, .75, .95), (.0, 1, -.2)]), ('Cavity of right ventricle', [(-.1, -1, .25), (.2, -.9, -.6), (.35, -1, .5)]), ('Cavity of left ventricle', [(1, .1, .1), (.8, .6, -.4), (.9, -.45, -.25)])]
nn = 0
for f, K in JAMY:
    J = Pow([f], lekko=6000); c = np.array(J.m.centroid)
    for k in K:
        k = np.array(k, float); k /= np.linalg.norm(k); h = J.promien(c, k); s = SERCE.promien(c, k)
        if not len(h) or not len(s): continue
        a, e = h[-1], s[-1]; e = e if (e-a)@k > 1. else a+k*1.6; t = np.cross(k, [.3, .5, .8]); t /= np.linalg.norm(t); u = np.cross(k, t); z_ = 1 if nn % 2 else -1; g_ = .85+.3*((nn*7) % 5)/4; w = na_sercu([e+(t*a_+u*z_*b_)*g_ for a_, b_ in ((2.6, .1), (5.6, .7), (8.6, 1.9), (11.4, 3.7), (13.8, 6.))], .25)
        Q = krzywa(np.vstack([a-k*.4, (a+e)/2+t*.7, e+k*.2+t*1.2, w]), 1.); Q[3:] = uloz(Q, .5, SERCE, -.25, .1, 5, luk(Q)[3])[-len(Q[3:]):] if len(uloz(Q, .5, SERCE, -.25, .1, 1, 5)) == len(Q) else Q[3:]
        P = R.dodaj('z-najmniejsze-serca', odpetlij(Q), (.6, .5, .36), strona='S', lustro=False, cz=nn, p=4, widok=[-60, 10], krok=1.3); s = P[int(len(P)*.5)]; w = na_sercu([s+(t*a_-u*z_*b_)*g_ for a_, b_ in ((1.7, .5), (3.6, 1.6), (5.2, 3.2), (6.3, 5.2))], .25); R.dodaj('z-najmniejsze-serca', krzywa(np.vstack([s, w]), 1.), (.42, .32), od='z-najmniejsze-serca', strona='S', lustro=False, cz=30+nn, p=4, krok=1.3); nn += 1
