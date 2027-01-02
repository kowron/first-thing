"""drobne dopływy śródpiersiowe: do żż. ramienno-głowowych (osierdziowo-przeponowe, grasicze, osierdziowe, śródpiersiowe, oskrzelowe, tchawicze, przełykowe), do ż. nieparzystej i nieparzystej krótkiej"""
from klatka_nar_z import *
from klatka_sciana import tet, czki, wzdluz, GORA, drabinka
OSI = Pow(['Wall of ventricle', 'Wall of left atrium', 'Wall of right atrium', 'Pulmonary trunk', 'Left pulmonary artery', 'Right pulmonary artery'], lekko=14000)
TCHA = Pow(['Trachea', 'Left main bronchus', 'Right main bronchus proper'], lekko=20000); PRZE = Pow(['Esophagus'], lekko=9000); PRZEP = Pow(['Diaphragm'], lekko=20000)
MST = S(*MOSTEK); BL_, BP_ = 'z-ramienno-glowowa-lewa', 'z-ramienno-glowowa-prawa'; LU = dict(lustro=False, zr='wlasne')
def na(S_, P, o=.8): q, _, n = S_.najblizej(np.atleast_2d(np.array(P, float))); return q+n*o
def rozg(id, P, k, r=.5, cz=0, st='S', dl=9, S_=None, o=.2, f=.55, **q):
    """krótka gałązka boczna od osi P w ułamku f, w kierunku k"""
    a = P[int(f*(len(P)-1))]; k = np.array(k, float)/np.linalg.norm(k); w = np.cross(k, [.2, .4, 1]); w /= np.linalg.norm(w); return zy(id, [a+k*dl*.4+w*.7, a+k*dl*.75-w*.3, a+k*dl+w*.8], (r, .35), od=id, st=st, cz=cz, p0=a, S_=S_, o=o, luz=.1, stale=1., **LU, **q)
# ── osierdziowo-przeponowe: podwójnie z tętnicą, od ż. ramienno-głowowej przed korzeniem płuca do przepony
OP = 'z-osierdziowo-przeponowe'
for st, zn, od, p0, doj in (('L', 1, BL_, (22.4, -119, 1340), [(25.8, -118.6, 1333), (27.6, -117.8, 1323), (28.8, -117.3, 1314), (31.5, -118.3, 1307)]), ('P', -1, BP_, (-20.4, -123.3, 1326), [(-26.4, -119.5, 1321), (-28.8, -117.5, 1314), (-30.8, -117.3, 1307)])):
    A, ra = tet('t-osierdziowo-przeponowa', st, 0); j = int(np.argmin(abs(A[:, 2]-1303)))
    for c, ks in ((0, (.25*zn, -1, .1)), (1, (.25*zn, 1, -.1))):
        wzdluz(OP, A[j+3*c:], ra[j+3*c:], (1.05, 1, .9, .8, .6), ks, od=od, st=st, cz=c, dojscie=doj if not c else [np.array(p)+[1.2*zn, 2.6, -1.2] for p in doj], p0=np.array(p0)+([0, 0, 0] if not c else [-2.5*zn, -1, -4]), pst=st, mijane=(f't-osierdziowo-przeponowa|{st}|0',), S_=OSI, o=.6, luz=.2, p=3, widok=[70*zn, 5], **LU)
    drabinka(OP, st, (.3, .5, .7, .88), .7, lustro=False)
    for n, c in enumerate((1, 2, 4, 5, 6, 7)):                                                                     # z osierdzia i z górnej powierzchni przepony
        if c not in czki('t-osierdziowo-przeponowa', st): continue
        A, ra = tet('t-osierdziowo-przeponowa', st, c); wzdluz(OP, A[2:], ra[2:], (.65, .55, .38), GORA, od=OP, st=st, cz=30+c, p0=A[1], pst=st, S_=[OSI] if c < 5 else [PRZEP], o=.2, luz=.15, stale=1.2, mijane=(f't-osierdziowo-przeponowa|{st}|{c}',), p=4, **LU)
# ── grasicze: z przedniej powierzchni płatów grasicy wprost ku górze, do dolnego brzegu żż. ramienno-głowowych
for st, zn, od, pl in (('L', 1, BL_, 'Left lobe of thymus'), ('P', -1, BP_, 'Right lobe of thymus')):
    G = S(pl)
    for n, (p0, C) in enumerate([((6, -127, 1323), [(7, -138, 1309), (8.5, -143, 1296), (10, -149, 1282), (10.5, -154, 1269)]), ((13, -124.5, 1329), [(13.5, -134, 1312), (15.5, -138, 1300), (17, -141, 1289)])] if zn > 0 else [((-19.6, -123, 1322), [(-14, -134, 1311), (-11, -138, 1298), (-10.5, -140, 1284), (-9.5, -142, 1270)]), ((-18.7, -122.4, 1318), [(-19.5, -126.5, 1301), (-18.6, -136, 1292), (-17, -138, 1280)])]):
        W = na(G, C, .9); P = zy('z-grasicze', W, (1, .85, .65, .42) if not n else (.8, .65, .42), od=od, st=st, cz=n, p0=p0, pst=st, S_=[G, MST], o=.1, luz=.15, p=4 if n else 3, widok=[8*zn, 5], **LU)
        for h, (f, k) in enumerate(((.45, (-zn, -.2, -.9)), (.7, (zn, -.1, -.8)))): rozg('z-grasicze', P, k, .5, 10+2*n+h, st, 9, [G, MST], .1, f, p=4)
# ── osierdziowe do żż. ramienno-głowowych: z przednio-górnej powierzchni osierdzia nad wielkimi naczyniami
AOR = [tet('aorta-wstepujaca', 'S'), tet('luk-aorty', 'S'), tet('pien-plucny', 'S'), ostatnia('z-glowna-gorna')]
for n, (st, od, p0, P) in enumerate([('L', BL_, (0, -127, 1319.5), [(-1, -132, 1311), (-1.5, -136, 1302), (0, -139.5, 1290), (3, -141.5, 1277), (6, -145, 1265)]), ('L', BL_, (9, -126, 1326), [(15, -126.5, 1315), (20, -128, 1304), (25, -132, 1294), (30, -140, 1283), (33, -148, 1272)]), ('P', BP_, (-18.4, -122, 1317), [(-23, -127.5, 1307), (-26, -127.5, 1295), (-28, -126, 1283), (-29, -128, 1270), (-29, -135, 1258)])]):
    P = zy('z-rg--osierdziowe', P, (.85, .75, .6, .4), od=od, st=st, cz=n, p0=p0, pst=st, S_=[OSI, MST], o=.5, luz=.7, dod=AOR if n else AOR[:3], p=4 if n else 3, widok=[10, 10], **LU)
    for h, (f, k) in enumerate(((.6, (1, -.1, -.5)), (.8, (-1, -.1, -.6)))): rozg('z-rg--osierdziowe', P, k, .48, 10+2*n+h, st, 9, OSI, .4, f, p=4)
# ── śródpiersiowe (przednie): z tkanki i węzłów przed łukiem aorty
for n, (st, od, p0, P) in enumerate([('L', BL_, (15, -123.5, 1331), [(19, -128, 1321), (23.5, -131, 1312), (28, -135, 1303)]), ('L', BL_, (3, -127.2, 1321.4), [(4.5, -131.5, 1313), (4, -134, 1305), (7, -137, 1297)]), ('P', BP_, (-21.5, -122.8, 1331), [(-27, -126.5, 1322), (-30, -131, 1313), (-29.5, -138, 1304)])]):
    P = zy('z-rg--srodpiersiowe', P, (.8, .65, .42), od=od, st=st, cz=n, p0=p0, pst=st, S_=MST, luz=.4, dod=AOR, p=4 if n else 3, widok=[15, 10], **LU)
    rozg('z-rg--srodpiersiowe', P, (1 if st == 'L' else -1, .2, -.4), .5, 10+n, st, 8, MST, .1, f=.5, p=4)
# ── tchawicze: z przednio-bocznej powierzchni tchawicy, między pniem ramienno-głowowym a t. szyjną wspólną
for n, (st, od, p0, C) in enumerate([('L', BL_, (4, -127, 1322), [(6, -112, 1331), (5, -107, 1340), (3, -107, 1350), (6, -106, 1359)]), ('L', BL_, (15, -123.5, 1331.5), [(11.5, -112, 1343), (10.5, -104, 1352), (11, -101, 1362), (10, -100, 1371)]), ('P', BP_, (-21.2, -123, 1330), [(-11.5, -117, 1341), (-7, -108, 1347), (-8, -106, 1356), (-6, -107, 1366)])]):
    W = np.vstack([C[:1], na(TCHA, C[1:], .7)]); P = zy('z-tchawicze', W, (.85, .7, .55, .4), od=od, st=st, cz=n, p0=p0, pst=st, S_=TCHA, o=.05, luz=.2, p=4 if n else 3, widok=[20 if n < 2 else -20, 5], **LU)
    for h, (f, k) in enumerate(((.55, (1, .1, .1)), (.72, (-1, .1, .2)), (.86, (1, .1, .2)))): rozg('z-tchawicze', P, k, .45, 10+3*n+h, st, 7, TCHA, .05, f, p=4)
# ── oskrzelowe do żż. ramienno-głowowych: wzdłuż boku tchawicy do przedniej powierzchni oskrzeli
for n, (st, od, p0, C) in enumerate([('P', BP_, (-19, -122.6, 1320.5), [(-9.5, -108, 1317), (-10.5, -100, 1307), (-13.5, -97, 1297), (-20, -94, 1287), (-28, -91, 1277)]), ('L', BL_, (17.5, -122, 1333.5), [(11.8, -110.5, 1328), (10.8, -99, 1318), (10.6, -95.5, 1307), (12.5, -93, 1296), (18, -90, 1287), (25, -87, 1279)])]):
    W = np.vstack([C[:1], na(TCHA, C[1:], .7)]); P = zy('z-rg--oskrzelowe', W, (.85, .75, .6, .4), od=od, st=st, cz=n, p0=p0, pst=st, S_=TCHA, o=.05, luz=.2, p=3, widok=[-20 if n == 0 else 20, 10], **LU)
    rozg('z-rg--oskrzelowe', P, (.3, -.4, -1), .48, 10+n, st, 9, TCHA, .05, .72, p=4)
# ── przełykowe do żż. ramienno-głowowych: górna część przełyku, zza tchawicy
for n, (st, od, p0, C) in enumerate([('L', BL_, (20, -120.6, 1337), [(14.6, -112, 1346), (13.2, -100, 1350), (12.5, -88, 1352), (8.5, -80.5, 1346), (7.5, -78.5, 1335)]), ('P', BP_, (-23, -121.5, 1337), [(-12.4, -112, 1349), (-13, -98, 1354), (-11.5, -86, 1356), (-7, -80, 1350), (-6.5, -78, 1340)])]):
    P = zy('z-rg--przelykowe', C, (.8, .7, .55, .4), od=od, st=st, cz=n, p0=p0, pst=st, S_=[TCHA, PRZE, KRG], o=.05, luz=.2, p=4 if n else 3, widok=[60 if n == 0 else -60, 5], **LU)
    for h, (f, k) in enumerate(((.78, (.2, .3, 1)), (.88, (-.8 if st == 'L' else .8, -.15, -.5)))): rozg('z-rg--przelykowe', P, k, .45, 10+2*n+h, st, 9, [PRZE, KRG], .05, f, p=4)
# ── dopływy trzewne ż. nieparzystej i nieparzystej krótkiej
NP, NK, ND = 'z-nieparzysta', 'z-nieparzysta-krotka', 'z-nieparzysta-krotka-dodatkowa'
prl = np.array([PRZE.m.vertices[abs(PRZE.m.vertices[:, 2]-z) < 5].mean(0) if (abs(PRZE.m.vertices[:, 2]-z) < 5).any() else [np.nan]*3 for z in range(1118, 1388, 4)]); prl = prl[~np.isnan(prl[:, 0])]
def przel(id, od, zz, przez, cz0=0, zn=-1, r=.8):
    """żyła z przełyku: od pnia przykręgosłupowego na jego ścianę, z siateczką dwóch gałązek"""
    for n, (za, zc) in enumerate(zz):
        s = wz(od, (0, -80, za), 'S')[0]; c = prl[np.argmin(abs(prl[:, 2]-zc))]; W = na(PRZE, [c+[7*zn, 5, 0], c+[8*zn, -3, -5], c+[3*zn, -8, -11]], .5); W = np.vstack([np.array(przez, float)+[0, 0, zc], W]) if przez else W; P = zy(id, W, (r, .65, .4), od=od, cz=cz0+n, p0=s, S_=PRZE, o=.02, luz=.2, p=3, widok=[90*zn, 5], st='S', **LU)
        for h, (f, k) in enumerate(((.5, (.1, -.2, 1)), (.72, (-zn*.9, -.6, .4)))): rozg(id, P, k, .48, 10+cz0*2+2*n+h, 'S', 11, PRZE, .02, f, p=4)
przel('z-przelykowe', NP, [(1268, 1262), (1246, 1251), (1212, 1206), (1182, 1176), (1156, 1146)], ()); przel('z-nk--przelykowe', NK, [(1149, 1156), (1149.5, 1133)], [(23.5, -78, 5), (25, -92, 3), (21, -103, 1)], zn=1, r=.7)
for n, (p0, C, w) in enumerate([((-20.4, -82, 1294), [(-26, -78, 1290), (-31, -76, 1284), (-36, -73.5, 1276)], (-1, 0, .6)), ((-20.5, -69.5, 1282.5), [(-21, -67.5, 1273), (-25, -67.5, 1262), (-30, -67.5, 1250), (-35, -66, 1240)], (-1, .2, .1))]):   # wzdłuż tylnej ściany oskrzela prawego
    P = zy('z-oskrzelowe', na(TCHA, C, .8), (.95, .8, .62, .4), od=NP, st='S', cz=n, p0=p0, S_=TCHA, o=.05, luz=.2, p=3, widok=[-150, 10], **LU)
    for h, f in enumerate((.5, .75)): rozg('z-oskrzelowe', P, np.array(w)*[1, 1 if h else -1, 1 if h else -1], .5, 10+2*n+h, 'S', 8, TCHA, .05, f, p=4)
ZPR = [(oska(c), np.array(c['r'])) for c in szuk('z-plucna-dolna-prawa', 'S', 0)]
for n, (z0, C) in enumerate([(1246, [(-15, -73, 1240), (-9, -75.5, 1233), (-3, -76, 1226)]), (1222, [(-17, -80, 1213), (-17, -88, 1206), (-14, -94, 1201)]), (1196, [(-13, -84, 1191), (-9, -94, 1190), (-5, -104, 1192)])]):     # tylna powierzchnia osierdzia, za przedsionkiem lewym
    P = zy('z-osierdziowe', C, (.8, .65, .42), od=NP, st='S', cz=n, p0=(-15, -72, z0), S_=[OSI, PRZE], o=.7, luz=.3, dod=ZPR, p=3 if not n else 4, widok=[-150, 5], **LU); rozg('z-osierdziowe', P, (-.6, -.3, -1), .48, 10+n, 'S', 9, OSI, .6, .6, p=4)
for n, (id, od, z0, C, w) in enumerate([('z-srodpiersiowe', NP, 1258, [(-20, -70, 1254), (-25, -72, 1248), (-28, -70, 1241)], (-.6, .5, .7)), ('z-srodpiersiowe', NP, 1230, [(-20, -73, 1225), (-24, -76, 1218), (-24.5, -80, 1210)], (-.8, .5, .2)), ('z-srodpiersiowe', NP, 1172, [(-19, -84, 1167), (-23, -88, 1160), (-22, -92, 1152)], (-.9, .3, .2)), ('z-srodpiersiowe', NP, 1140, [(-19, -91, 1134), (-23, -94, 1127)], (-.8, .3, .6)),
                                   ('z-nk--srodpiersiowe', NK, 1140, [(25.5, -68, 1136), (28.5, -75, 1130), (28, -82, 1124)], (.9, .3, -.2)), ('z-nk--srodpiersiowe', NK, 1118, [(26, -74, 1114), (28.5, -80, 1107), (27, -86, 1100)], (.9, .2, .1)), ('z-nk--srodpiersiowe', NK, 1146, [(24.5, -62, 1151), (28.5, -66, 1156), (29.5, -73, 1161)], (.9, .3, .4))]):
    P = zy(id, C, (.75, .6, .42), od=od, st='S', cz=n, p0=wz(od, (0, -75, z0) if od == NP else (21, -65, z0), 'S')[0], S_=KRG, o=.4, luz=.3, p=3 if n in (0, 4) else 4, widok=[-120 if od == NP else 130, 5], **LU); rozg(id, P, w, .48, 10+n, 'S', 8, KRG, .3, .5, p=4)
