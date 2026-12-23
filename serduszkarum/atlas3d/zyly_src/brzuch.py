"""Region żylny „brzuch” (38 id): ż. główna dolna z dopływami, układ wrotny. Wynik: zyly/brzuch.json
Najpierw (raz): zyly_src/_brzuch_osie.py (osie żył bazy). Pomocnicy: _brzuch_narz.py; układ wrotny w brzuch_wrotna.py. KIERUNEK osi: od ujścia na obwód."""
import sys, json, os; TU = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, TU+'/../lib'); sys.path.insert(1, TU+'/../tetnice_src')
from zyly import *; from scipy.ndimage import gaussian_filter1d as gf
R = Region('brzuch'); A = lambda *a: np.array(a, float); rng = np.random.default_rng(56); SZYBKO = '--szybko' in sys.argv
OS = json.load(open(T3+'/cache/brzuch_zyly_osie.json')); KREGI = ['re:^(First|Second|Third|Fourth|Fifth) lumbar vertebra$', 're:^(Eleventh|Twelfth) thoracic vertebra$']
exec(open(TU+'/_brzuch_narz.py').read())

# ================================================================ Ż. GŁÓWNA DOLNA: z prawego przedsionka przez przeponę, bruzdę wątroby, wzdłuż prawej strony aorty do zlania żż. biodrowych wspólnych
GD_ = A(*[(-13.5, -122.5, 1199, 13.2), (-14.6, -118.3, 1191, 13.4), (-15.4, -115.4, 1181, 13.4), (-15.9, -114.4, 1166, 13.3), (-16, -114.2, 1150, 13), (-15.8, -114.2, 1130, 12.6), (-15.5, -113.7, 1110, 12.2), (-15.2, -112.8, 1092, 11.9), (-15, -112.9, 1078, 11.5),
           (-14.6, -113.2, 1064, 10.9), (-14.7, -116.8, 1052, 10.3), (-14.9, -120.2, 1040, 9.8), (-14.6, -120.4, 1028, 9.9), (-14.6, -119.4, 1016, 10), (-16, -118.8, 1004, 9.9), (-16.6, -118.6, 990, 9.9), (-14.9, -118, 972, 10), (-15.6, -114, 953, 10), (-19.5, -106.8, 936, 10)])
P = gladz(krzywa(GD_[:, :3], 1.5), None, 3.); _wg = np.exp(-((P[:, 2]-1042)/13)**2); P = P+np.c_[0*_wg, -1.8*_wg, 0*_wg]; GD = D('z-glowna-dolna', P, np.interp(P[:, 2], GD_[::-1, 2], GD_[::-1, 3])-1.3*_wg, strona='S', p=1, widok=[0, 5], krok=4.)
def gd(z): i = np.interp(z, GD[::-1, 2], np.arange(len(GD))[::-1]); j = int(min(i, len(GD)-2)); return GD[j]+(GD[j+1]-GD[j])*(i-j)

# ================================================================ ŻŻ. WĄTROBOWE: prawa, pośrednia i lewa (dwie „lewe” Bochenka) tuż pod przeponą; drobne z płata ogoniastego niżej
def pien_watrobowy(f, start, r, cz, od_mm, dlug, **k):
    P, _ = B(f, od=start); d = dl(P); P = np.vstack([start, P[(d > od_mm)&(d < dlug)]]); return D('z-watrobowe', gladz(rowno(krzywa(P, 2.), 2.), None, 2.5), r, strona='S', cz=cz, p=1, krok=3.5, **k), np.array(R.n[-1]['r'])
WP = pien_watrobowy('FJ2416', gd(1158), (5.2, 5., 4.3, 3.4, 2.6, 1.9, 1.2), 1, 11, 400, widok=[-25, 20])
WS = pien_watrobowy('FJ2414', gd(1165), (5., 4.8, 4., 3., 2.2, 1.6, 1.1), 2, 7, 400, widok=[0, 15])
WL_ = pien_watrobowy('FJ2415', gd(1165), (4.9, 4.5, 3.7, 2.7, 1.9, 1.2), 3, 7, 400, widok=[15, 15])
for f in ('FJ2414', 'FJ2415', 'FJ2416'): OS[f+'x'] = OS[f][1:]
cz, W = drzewko('z-watrobowe', ['FJ2416x', 'FJ3118', 'FJ3119', 'FJ3120', 'FJ3121'], [WP], 4, p=2, r_max=2.8, min_dl=22, skala=1.3, prog=18, strona='S')
cz, W = drzewko('z-watrobowe', ['FJ2414x', 'FJ3083', 'FJ3084', 'FJ3085', 'FJ3086', 'FJ1867'], [WS], cz, p=2, r_max=2.8, min_dl=22, skala=1.3, prog=18, strona='S')
cz, W = drzewko('z-watrobowe', ['FJ2415x', 'FJ3097', 'FJ3098', 'FJ3099', 'FJ3101'], [WL_], cz, p=2, r_max=2.6, min_dl=14, skala=1.3, prog=18, strona='S')
for c in [c for c in R.n if c['id'] == 'z-watrobowe' and c['cz'] > 3 and len(c['r']) < 14]: c['p'] = 3
for z, K in ((1143, [(-8.5, -128, 1144), (-3, -134, 1146.5), (3, -138, 1147)]), (1131, [(-9.5, -128, 1131), (-5, -133.5, 1130), (-1, -137, 1126)]), (1120, [(-13, -128.5, 1119.5), (-10.5, -133, 1117.5), (-8.5, -136, 1113)])): D('z-watrobowe', [gd(z)]+K, (1.3, 1.1, .55), strona='S', cz=cz, p=3, krok=2.6, wezel=(GD, gd(z))); cz += 1

# ================================================================ ŻŻ. PRZEPONOWE DOLNE: po dwie przy tętnicy, przed ujściem jeden pień do przedniego obwodu ż. głównej dolnej
_m = trimesh.Trimesh(*siatka('Diaphragm'), process=False); _c = _m.triangles_center; _w = np.einsum('ij,ij->i', _m.face_normals, A(0, -118, 1060)-_c) > 0
class Wewn(Pow):
    def __init__(s): s.m = trimesh.Trimesh(_m.vertices, _m.faces[_w], process=False)
PRZ = Wewn()
def pod_przepona(P, odstep=1.5, od=3):
    P = np.array(P, float); q, d, n = PRZ.najblizej(P); w = np.clip((np.arange(len(P))-1)/od, 0, 1)*np.clip((16-d)/6, 0, 1); return gladz(P+(q+n*odstep-P)*w[:, None], None, 1.)
nP = lambda P: PRZ.najblizej(P)[2]
for str_, dojscie, z0, i_, zas in (('L', [(-9, -129.5, 1174), (3, -137, 1177), (17, -138, 1177), (29, -127, 1173), (41, -111, 1168)], 1171, (37, -120, 1170), (33, -91, 1158)), ('P', [(-18.5, -129, 1176.5), (-26, -129.5, 1181), (-34.5, -122.5, 1184.5), (-42, -112.5, 1186)], 1172, (-50, -106, 1187), (-47, -95, 1184))):
    E = tetn('t-przeponowa-dolna', str_); k = dict(strona=str_, lustro=False); P1, r1, _ = E[1]; P2, r2, _ = E[2]; j = int(np.linalg.norm(P1-A(*i_), axis=1).argmin()); jz = int(np.linalg.norm(P1-P2[0], axis=1).argmin())
    tyl = P1[min(j, jz):max(j, jz)+1]; tyl = tyl if np.linalg.norm(tyl[0]-P1[j]) < .1 else tyl[::-1]; bocz = P2[P2[:, 0] > 54] if str_ == 'L' else np.vstack([tyl, P2[1:]]) if len(tyl) > 1 else P2; przod = P1[j:]; s_ = 1 if str_ == 'L' else -1
    przod = przod[3:]; Qa = bok_od(przod, np.full(len(przod), .8), .9, nP, s_); Qb = bok_od(bocz, np.full(len(bocz), .9), 1., nP, -s_)
    PN = D('z-przeponowe-dolne', pod_przepona(np.vstack([gd(z0), *dojscie, Qb[2:] if len(Qb) > 4 else Qb])), (1.7, 1.55, 1.3, 1.05, .8, .5), cz=1, p=2, krok=3.2, wezel=(GD, gd(z0)), widok=[10*s_, -20], **k)
    s = PN[int(np.linalg.norm(PN-Qa[0], axis=1).argmin())]; PM = D('z-przeponowe-dolne', pod_przepona(np.vstack([s, Qa[3:]]), od=2), (1.25, 1., .75, .5), od='z-przeponowe-dolne', cz=2, p=2, krok=3.2, wezel=(PN, s), **k)
    for c, (Z, rr_, ss, W0) in enumerate(((P2, .8, s_, PN), (przod, .75, -s_, PM)), 3):                             # druga żyła po przeciwnej stronie tętnicy, z dwoma łącznikami
        Q = bok_od(Z, np.full(len(Z), .8), .75, nP, ss); Q = Q[2:-2]; s = W0[int(np.clip(np.linalg.norm(W0-Q[0], axis=1).argmin(), 1, len(W0)-2))]; W = D('z-przeponowe-dolne', pod_przepona(np.vstack([s, Q[2:]]), od=2), (.9, .8, .45), od='z-przeponowe-dolne', cz=c, p=3, krok=3.2, wezel=(W0, s), **k)
        for i, u in enumerate((.36, .66)):
            a = wez(W, u); b = W0[int(np.linalg.norm(W0-a, axis=1).argmin())]; D('z-przeponowe-dolne', [b, (a+b)/2+PRZ.najblizej(a)[2][0]*1.6, a], .5, od='z-przeponowe-dolne', cz=20+c*2+i, p=4, krok=1.6, wezel=(W0, b), **k)
    for c in [c for c in E if c > 2]:                                                                          # drobniejsze dopływy pojedynczo przy gałęziach tętnicy
        P, r, _ = E[c]; Q = bok_od(P, r, .7, nP, s_); W0 = min((PN, PM), key=lambda W_: np.linalg.norm(W_-Q[0], axis=1).min()); s = W0[int(np.clip(np.linalg.norm(W0-Q[0], axis=1).argmin(), 1, len(W0)-2))]
        if np.linalg.norm(s-Q[0]) < 9: D('z-przeponowe-dolne', pod_przepona(np.vstack([s, Q[2:]]), od=2), (.85, .7, .42), od='z-przeponowe-dolne', cz=10+c, p=3, krok=3.2, wezel=(W0, s), **k)

# ================================================================ ŻŻ. LĘDŹWIOWE: po 4 z każdej strony, wzdłuż górnego brzegu tętnic; lewe za aortą; do tylnego obwodu ż. głównej dolnej
def obrys(nazwa, z, katy, odst=1.4):
    """punkty tuż przed trzonem w kątach od linii pośrodkowej (+ = lewo)"""
    m = trimesh.Trimesh(*siatka(nazwa), process=False); c = A(0, -92, z); W = []
    for a in np.radians(katy):
        d = A(np.sin(a), -np.cos(a), 0); q, _, _ = m.ray.intersects_location([c], [d])
        if len(q): W.append(q[np.linalg.norm(q-c, axis=1).argmax()]+d*odst)
    return np.array(W)
for n, kr in enumerate(('First', 'Second', 'Third', 'Fourth'), 1):
    for sg, str_ in ((1, 'L'), (-1, 'P')):
        E = tetn('tt-ledzwiowe', str_); P, r, _ = E[n]; k = dict(strona=str_, lustro=False); j = int(np.argmax(P[:, 0]*sg > (17 if sg > 0 else 20))); T = P[j:]; Q = obok(T, r[j:], 1.25, (0, -.25*(n < 3), 1)); z = Q[0][2]
        do = obrys(kr+' lumbar vertebra', z-1, (-28, -12, 5, 22, 40) if sg > 0 else (-38,), 1.5 if sg > 0 else 2.4); s = gd(z+1.5); W = D('z-ledzwiowe', np.vstack([s, krzywa(np.vstack([s*.35+do[0]*.65, do, Q[::2]]), 3.)]), (1.5, 1.4, 1.3, 1., .75, .5), cz=n, p=2, krok=3.2, wezel=(GD, s), **({'widok': [160*sg, 8]} if n == 1 else {}), **k)
        for c, rz, p in ((10+n, (1.05, .85, .5), 3), (20+n, (.7, .45), 4), (30+n, (.6, .42), 4)):                      # g. grzbietowa, jej gałązka i g. rdzeniowa (przez otwór międzykręgowy)
            P_, r_, _ = E[c]; W0 = W if c != 20+n and c != 30+n else G; Q = obok(P_, r_, float(rz[0])*.8, (0, 0, 1) if c != 30+n else (0, -1, 0)); s = W0[int(np.clip(np.linalg.norm(W0-Q[0], axis=1).argmin(), 1, len(W0)-2))]
            X = D('z-ledzwiowe', np.vstack([s, Q[1:]]), rz, od='z-ledzwiowe', cz=c, p=p, krok=2.6, wezel=(W0, s), **({'w_kosci': True} if c == 30+n else {}), **k); G = X if c == 10+n else G

# ================================================================ ŻŻ. NERKOWE: przed i nieco poniżej tętnic; lewa przed aortą, tuż pod początkiem t. krezkowej górnej
NEL, NEP = tetn('t-nerkowa', 'L')[1], tetn('t-nerkowa', 'P')[1]
NL = D('z-nerkowa-lewa', [gd(1026), (-6.5, -128.8, 1023.5), (1, -133.6, 1021.5), (9, -132.6, 1021.6), (16, -126.8, 1024.5), (23, -118.9, 1028.5), (31, -111, 1032.5), (39, -105.5, 1034), (46.5, -99.5, 1034.5)], (4.6, 4.1, 3.4, 3.5, 4.6, 5., 4.9, 4.6, 4.), strona='L', lustro=False, p=1, krok=3., widok=[10, 10], wezel=(GD, gd(1026)))
Q = NEP[0][NEP[0][:, 0] < -31]; NP_ = D('z-nerkowa-prawa', np.vstack([gd(1027), (-26.5, -115.5, 1025.5), (-33.5, -108.8, 1024), (-39.5, -104.6, 1022.8), (-46.5, -100.5, 1021.5)]), (4.6, 4.5, 4.4, 4.2, 3.8), strona='P', lustro=False, p=1, krok=3., widok=[-10, 10], wezel=(GD, gd(1027)))
for id_, N_, sg, n_ in (('z-nerkowa-lewa', NL, 1, 'Left kidney'), ('z-nerkowa-prawa', NP_, -1, 'Right kidney')):          # 5–6 gałęzi z wnęki, w zatoce nerkowej, każda z dwóch żył międzypłatowych
    M = S(n_); V = np.array(M.m.vertices); c0 = (V.min(0)+V.max(0))/2; o1 = np.linalg.svd(V-V.mean(0), full_matrices=False)[2][0]; o1 = o1*np.sign(o1[2]); o2 = jedn(A(sg, 0, 0)-o1*o1[0]*sg); o3 = np.cross(o1, o2); o3 = o3*(-np.sign(o3[1])); k = dict(strona='L' if sg > 0 else 'P', lustro=False); cz = 2; W = np.array(N_)
    for i, (u, t1, prz, r0) in enumerate(((.93, 34, 4, 2.3), (.97, 19, 9, 2.2), (.985, 6, 7, 2.1), (.98, -8, 8, 2.1), (.95, -22, 7, 2.2), (.9, -36, 3, 2.1))):
        s = wez(W, u); a_ = c0+o1*t1*.62+o2*(-9)+o3*prz; b_ = c0+o1*t1*.93+o2*(4 if abs(t1) < 30 else -1)+o3*(prz+1); X = D(id_, [s, s*.55+a_*.45+o3*1.5, a_, b_], (r0, r0*.85, r0*.6), od=id_, cz=cz, p=2 if i in (1, 4) else 3, krok=2.6, wezel=(W, s), **k); cz += 1
        for e_, pt in enumerate(((9, 13, 5), (-7, 13, -7))): q = b_+o1*pt[0]*(1 if t1 > 0 else .9)+o2*pt[1]+o3*pt[2]; s2 = wez(X, .72+.14*e_); P_ = krzywa([s2, s2*.45+q*.55+o3*pt[2]*.25, q], 1.5); P_ = P_[M.m.contains(P_)|(np.arange(len(P_)) < 3)]; D(id_, P_, (r0*.6, .5), od=id_, cz=cz, p=3 if e_ == 0 else 4, krok=2.4, wezel=(X, s2), **k); cz += 1

# zespolenia z układem ż. nieparzystej (s. 529–530): lewa z ż. nieparzystą krótką, prawa z ż. nieparzystą (punkty ich dolnych końców – region klatka)
for id_, W, N_, K in (('z-nerkowa-lewa', NL, 23, [(23.8, -109, 1029.5), (24.6, -98.5, 1036), (25, -89.5, 1049), (23.4, -82, 1067), (21.6, -77, 1085)]), ('z-nerkowa-prawa', NP_, -28, [(-27.2, -105.5, 1024.5), (-27.2, -96.5, 1030), (-26.6, -89, 1045), (-23.6, -85.6, 1064), (-20, -84, 1082)])):
    s = W[int(np.abs(W[:, 0]-N_).argmin())]; D(id_, [s]+K, (1.4, 1.2, 1.2), od=id_, strona='L' if N_ > 0 else 'P', lustro=False, cz=30, p=3, krok=3., wezel=(W, s))

# ================================================================ ŻŻ. NADNERCZOWE: lewa do ż. nerkowej lewej, prawa krótka, wprost do ż. głównej dolnej
P, r = B('FJ3480', od=(31, -89, 1037)); P = P[P[:, 2] > 1046]; s = NL[int(np.linalg.norm(NL-A(33, -110, 1033), axis=1).argmin())]; AL, AP_ = S('Left adrenal gland'), S('Right adrenal gland')
NDL = D('z-nadnerczowa-lewa', np.vstack([s, (32.5, -104, 1040), (32, -97.5, 1046), (31.5, -91, 1055), P[P[:, 2] > 1062]]), (1.7, 1.6, 1.3, .9, .6), strona='L', lustro=False, p=2, krok=2.8, wezel=(NL, s), widok=[10, 5])
for c, (u, t) in enumerate([(.5, (47, -76, 1077)), (.62, (27, -80, 1090)), (.76, (48, -72, 1100))], 1): s = wez(NDL, u); q = AL.najblizej(A(*t)); D('z-nadnerczowa-lewa', chod(AL, s, q[0][0]-s, 15, .5, krok=2., faza=c), (.8, .42), od='z-nadnerczowa-lewa', strona='L', lustro=False, cz=c, p=4, krok=2.4, wezel=(NDL, u))
s = gd(1080); NDP = D('z-nadnerczowa-prawa', [s, (-25.5, -107.8, 1080.5), (-31.5, -102, 1080), (-37, -96.8, 1078.5), (-42, -91, 1078), (-46.5, -86, 1081)], (1.8, 1.7, 1.4, .7), strona='P', lustro=False, p=2, krok=2.4, wezel=(GD, s), widok=[-15, 10])
for c, (u, k_) in enumerate([(.6, (-.4, .2, -1)), (.68, (-.2, .3, 1)), (.82, (-1, .4, -.6))], 1): D('z-nadnerczowa-prawa', chod(AP_, wez(NDP, u), k_, 15, .5, krok=2., faza=c), (.8, .42), od='z-nadnerczowa-prawa', strona='P', lustro=False, cz=c, p=4, krok=2.4, wezel=(NDP, u))

# ================================================================ Ż. JĄDROWA / JAJNIKOWA: jeden pień przy ujściu, niżej dwie żyły po bokach tętnicy z łącznikami, potem splot wiciowaty
def jadrowa(str_, plec):
    sg = 1 if str_ == 'L' else -1; id_ = 'z-jadrowa-lewa' if sg > 0 else 'z-jadrowa-prawa'; c0 = 0 if plec == 'm' else 10; P, r, _ = tetn('t-jadrowa-t-jajnikowa', str_)[1+c0]; k = dict(strona=str_, lustro=False, plec=plec); dol = 853 if plec == 'm' else 893
    j0 = int(np.argmax((P[:, 2] < (1000 if sg > 0 else 986))&(P[:, 0]*sg > 14))); j1 = int(np.argmax(P[:, 2] < dol)); Z = P[j0:j1+1]; rz = np.full(len(Z), .9); n = STALA(0, -1, 0); u = np.linspace(0, 1, len(Z)); szer = np.interp(u, [0, .16, .3, 1], [0, .25, 1, 1])[:, None]
    a_ = bok_od(Z, rz, 1.25, n, sg, 1., .12); b_ = bok_od(Z, rz, 1.05, n, -sg, 1., .12); b_ = a_*(1-szer)+b_*szer
    if sg > 0: s = NL[int(np.linalg.norm(NL-A(22, -120, 1028), axis=1).argmin())]; wst = [s, s+A(.3, -1.2, -8), s+A(1.2, -2.6, -17)]; Wr = NL
    else: s = gd(1006); wst = [s, (-18.5, -130.6, 1003.5), (-22.5, -130.8, 996)]; Wr = GD
    g = np.vstack([wst, a_[2:]]); L = dl(rowno(g, 3.))[-1]; W1 = D(id_, fala(g, .55, 38, sg+c0), (1.9, 1.75, 1.5, 1.35, 1.3), cz=1+c0, p=1, krok=3.6, wezel=(Wr, s), **({'widok': [0, 0]} if plec == 'm' else {}), **k)
    q = b_[int(len(b_)*.2):]; s = W1[int(np.linalg.norm(W1-q[0], axis=1).argmin())]; W2 = D(id_, fala(np.vstack([s, q[2:]]), .55, 34, sg+2), (1.15, 1.1, 1.05), od=id_, cz=2+c0, p=2, krok=3.6, wezel=(W1, s), **k)
    for i, u_ in enumerate((.3, .47, .63, .8)):                                                  # łączniki przed i za tętnicą
        a = wez(W2, u_); b = W1[int(np.linalg.norm(W1-a-A(0, 0, 3 if i % 2 else -3), axis=1).argmin())]; D(id_, [a, (a+b)/2+A(0, 2. if i % 2 else -2., 0), b], .6, od=id_, cz=3+c0+i, p=3, krok=1.6, wezel=(W2, a), **k)
    # splot: mężczyzna – przez kanał pachwinowy w powrózku do jądra i najądrza; kobieta – w więzadle wieszadłowym do wnęki jajnika
    X = P[j1:]; X = gladz(rowno(X, 3.), None, 1.5); od = id_
    if plec == 'm':
        J_ = S('Left testis' if sg > 0 else 'Right testis'); X = X[X[:, 2] > 712]; kon = lambda p, i: chod(J_, p, ((-1, 1, 0)[i % 3]*sg, .8-.5*(i % 2), -1), 19+3*(i % 3), .5, krok=2.4, faza=i)[1:]
        K = krata('z-splot-wiciowaty', X, [W1, W2], (.8, 2.7, 3., 3.4, 4.2, 5., 5.2, 4.2), (.95, .85, .7, .45), krok=16., cz0=1, kat0=20*sg, koniec=kon, od=od, p=2, **k)
    else:
        M = trimesh.Trimesh(*[np.load(T3+'/cialo/zenskie.npz')[f'jajnik_{str_}_{q}'] for q in 'vt'], process=False); J_ = Pow.__new__(Pow); J_.m = M; kon = lambda p, i: chod(J_, p, (sg*(-1, .4, 1)[i % 3], .5-.6*(i % 2), -.8), 13+2*(i % 3), .4, krok=2., faza=i)[1:]
        K = krata('z-splot-wiciowaty', X[X[:, 2] > 846], [W1, W2], (.7, 2.4, 3., 3.2, 3.4, 3.), (.9, .75, .6, .42), krok=10.5, cz0=11, kat0=20*sg, koniec=kon, od=od, p=2, **k)
    return W1, W2
for str_ in 'LP':
    for plec in 'mk': jadrowa(str_, plec)
exec(open(TU+'/brzuch_wrotna.py').read())
