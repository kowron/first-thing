"""Region kg: tętnice kończyny górnej (podobojczykowa → palce). Uruchom: python3 tetnice_src/kg.py && python3 lib/tetnice.py sprawdz kg
Osie z bazy: podglad/kg_osie.json (tetnice_src/kg_osie.py); własne punkty zmierzone przebiciami siatek (tetnice_src/kg_nar.py)."""
from kg_nar import *
R = Region('kg'); B = os_bazy
KR = Pow(['re:^Left (humerus|scapula|clavicle)$'], lekko=9000); KP = Pow(['re:^Left (humerus|radius|ulna)$'], lekko=9000)
NAD = 'Left scaphoid;Left lunate;Left triquetral;Left pisiform;Left trapezium;Left trapezoid;Left capitate;Left hamate;Left radius;Left ulna'.split(';')
SRO = ['Left %s metacarpal bone' % a for a in 'first second third fourth fifth'.split()]
PAL = ['thumb', 'index finger', 'middle finger', 'ring finger', 'little finger']
KREKA = Pow(NAD+SRO, lekko=6000)
def odsun(P, S_, o=1.5): return po_powierzchni(rowno(krzywa(P, 2.), 3.), S_, o)
SKORA = Pow(['Skin'])
def pod_skora(P, K, m=1.3, n=14):
    """punkty poza skórą albo bliżej niż m mm od niej przesuwa po 0,5 mm ku kościom K (bez dociskania do kości) i wygładza"""
    P = np.array(P, float); ruszone = False
    for _ in range(n):
        O = np.vstack([P]*3); k = np.repeat([[0, -1., 0], [0, 1., 0], [1., 0, .01]], len(P), 0); _x, ir, _t = SKORA.m.ray.intersects_location(O, k); il = np.bincount(ir, minlength=len(O)).reshape(3, -1).min(0)
        q, d, _n = SKORA.najblizej(P); b = (il == 0) | (d < m); kb, db, _n = K.najblizej(P); b &= db > .75
        if not b.any(): break
        ruszone = True; P[b] += (kb[b]-P[b])/db[b][:, None]*np.minimum(.5, db[b]-.7)[:, None]
    return gladz(P, None, 1.) if ruszone else P
def galaz(id, G, rG, p0, P, r, cz, S_=None, o=1.5, **k):
    """gałąź tego samego naczynia (to samo id): zaczyna się dokładnie w wierzchołku osi pnia G najbliższym p0 (≥7 mm od jego początku), dalej własny przebieg P"""
    G = np.round(np.array(G, float), 2); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(G, axis=0), axis=1))]; D = np.linalg.norm(G-np.array(p0, float), axis=1); D[l < 7] = 1e9; j = int(np.argmin(D))
    W = np.vstack([G[j:j+1], np.array(P, float)]); W = krzywa(W, 1.5)
    if S_ is not None: W = po_powierzchni(rowno(W, 2.5), S_, o)
    W[0] = G[j]; return R.dodaj(id, W, r, od=id, cz=cz, **k)

def lancuch(*L):
    """wspólna gładka krzywa przez kolejne naczynia (koniec jednego = początek następnego), pocięta w punktach styku – bez załamania na przejściu"""
    A = np.vstack([L[0]]+[np.array(l, float)[1:] for l in L[1:]]); K = krzywa(A, 1.2); ix = [0]; n = 0
    for l in L: n += len(l)-1; ix.append(int(np.argmin(np.linalg.norm(K-A[n], axis=1))))
    return [K[a:b+1] for a, b in zip(ix, ix[1:])]

# ───────── t. podobojczykowa: za m. pochyłym przednim (x≈48, y −95…−91), przed środkowym, po I żebrze; koniec na zewnętrznym brzegu I żebra
luk = [(33.5, -86, 1355.5), (41.5, -85.2, 1358.3), (49.5, -87.6, 1356), (57, -92.2, 1351.3), (65.5, -97, 1346), (73.5, -100.3, 1341)]
PACH_ = [(73.5, -100.3, 1341), (83, -99.2, 1335), (93, -96.8, 1330), (107, -92.6, 1324), (121, -91.3, 1318), (132, -91, 1308.5), (138.5, -87.3, 1293.5), (143.3, -84, 1276), (149, -82.3, 1256)]
RAM_ = [(149, -82.3, 1256)]+[tuple(p) for p in B('ram')[::-1][::5] if 1048 < p[2] < 1243]+[(209, -86.5, 1039), (214.5, -85.3, 1026)]
o_sub, o_pach, o_ram = lancuch([(20.5, -88.5, 1305), (21.8, -91.5, 1320), (23, -91, 1335), (26.5, -88.3, 1347.5)]+luk, PACH_, RAM_)
o_subP = lancuch([(-17, -109.5, 1338.5), (-20.5, -103, 1344.5), (-26, -93.5, 1351.5)]+[(-x, y, z) for x, y, z in luk], [(-x, y, z) for x, y, z in PACH_])[0]
R.dodaj('t-podobojczykowa', o_sub, gladka=False, r=(4.3, 4.1, 3.9, 3.6, 3.45), lustro=False, zr='baza', p=1, widok=[20, 12])
R.dodaj('t-podobojczykowa-prawa', o_subP, gladka=False, r=(4.7, 4.3, 3.8, 3.5), strona='P', zr='baza', p=1, widok=[-20, 12])
# ───────── t. pachowa: pod obojczykiem, za m. piersiowym mniejszym, przyśrodkowo od m. kruczo-ramiennego
rP = (3.45, 3.3, 3.0, 2.8)
PACH = R.dodaj('t-pachowa', o_pach, gladka=False, r=rP, zr='baza', p=1, widok=[15, 5])
R.dodaj('t-piersiowa-najwyzsza', odsun([(86, -98.5, 1333.5), (85.5, -107, 1326), (78, -114.5, 1319), (69, -121.8, 1315), (60, -127, 1312)], KR), r=(.75, .4))
G = np.array(R.n[-1]['os']).reshape(-1, 3); galaz('t-piersiowa-najwyzsza', G, (.75, .5), (83, -110, 1322), [(88, -119, 1310), (91, -131, 1293), (90.5, -145.5, 1271), (89, -153, 1257)], (.6, .35), 1)
TPB = R.dodaj('t-piersiowo-barkowa', [(94.5, -96.4, 1329.4), (94.8, -101.5, 1329), (95.2, -108.5, 1325.5)], r=(1.8, 1.7), widok=[10, 8])
P = R.dodaj('g-barkowa', pod_skora(odsun([(95.2, -108, 1325.8), (105, -107, 1326), (118, -106.5, 1329), (130, -105, 1334), (139, -99, 1340), (146.5, -90, 1345), (152, -79, 1349), (157, -66, 1350.5), (157, -55, 1350)], KR, 1.5), KR, 1.6), r=(1.3, .55))
galaz('g-barkowa', P, (1.3, .55), (152, -80, 1349), [(148, -73, 1351), (144, -65, 1353), (142.5, -56, 1352.5)], (.6, .35), 1, KR, 1.7)
galaz('g-barkowa', P, (1.3, .55), (145, -92, 1344), [(154, -89, 1343), (162, -80, 1344), (167, -69, 1345)], (.65, .35), 2, KR, 1.2)
R.dodaj('g-podobojczykowa', odsun([(95, -106.5, 1326.6), (88, -111.5, 1322.5), (77, -118.5, 1318.5), (64, -127.5, 1315.5), (50, -135, 1314.5), (38, -140.5, 1315), (29, -142, 1318)], KR, 1.4), r=(.9, .4))
R.dodaj('g-piersiowa', [(95.2, -108.5, 1325.4), (98, -119, 1307), (103.5, -131.5, 1288), (110, -137.6, 1270.5), (115.5, -145, 1246), (120, -153, 1222), (122.5, -157, 1203)], r=(1.35, .6), zr='baza')
R.dodaj('g-piersiowa', [(95, -108, 1324.6), (95.5, -121, 1305), (94, -134.5, 1287), (92, -147, 1266), (90.5, -160.5, 1243), (88, -168, 1226)], r=(1., .45), cz=1)
R.dodaj('g-piersiowa', [(96, -108, 1324.8), (103, -119, 1311), (113, -127.5, 1297), (123, -126.5, 1282), (132, -124, 1266), (138, -122, 1251)], r=(.9, .45), cz=2)
R.dodaj('g-naramienna', [(95.6, -108.6, 1325.6), (104, -114, 1322.5), (113, -120.5, 1315.5), (124, -126, 1306), (138, -126, 1298), (152.5, -121.8, 1290.5), (167.5, -116.8, 1282), (179, -111, 1271.5), (188, -105.5, 1256.5), (193, -98, 1243)], r=(1.15, .5))
P = R.dodaj('t-piersiowa-boczna', po_powierzchni(rowno(krzywa([(134.5, -89.8, 1304), (132.5, -96.5, 1292), (127, -103, 1279), (122, -109.5, 1264.5), (122, -117, 1248), (126, -124.5, 1232), (131, -131.5, 1215), (131.5, -136.5, 1197), (128.5, -140.5, 1180), (128, -142.5, 1163), (126, -148, 1148)]), 3.), Pow(['Left serratus anterior', 'Left third rib', 'Left fourth rib', 'Left fifth rib', 'Left sixth rib']), 1.3), r=(1.25, 1., .5), zr='baza', widok=[55, 0])
galaz('t-piersiowa-boczna', P, (1.25, 1., .5), (124, -121, 1240), [(129, -133, 1239), (130, -148, 1240), (125, -165, 1238), (117, -179, 1237)], (.8, .4), 1)
galaz('t-piersiowa-boczna', P, (1.25, 1., .5), (131, -132, 1213), [(134, -144, 1213), (131, -160, 1215), (124, -174, 1213), (114, -186, 1214)], (.75, .4), 2)
SUB = Pow(['Left subscapularis'])
for cz, (a, b, c) in enumerate([((112, -92, 1321.8), (111, -86, 1314), (106, -80, 1303)), ((120, -91.4, 1318.4), (119, -85.5, 1309), (117, -80, 1297)), ((128, -91.2, 1312.4), (125, -85.5, 1301), (124, -79, 1287))]):
    W = [a, b, c]; q, d, n = SUB.najblizej([b, c]); W = [a, q[0]+n[0]*1.6, q[1]+n[1]*.8]; q2, _, n2 = SUB.najblizej([np.array(c)+(-7+5*cz, 4, -11)]); R.dodaj('gg-podlopatkowe', W+[q2[0]+n2[0]*.8], r=(.65, .35), cz=cz)
# t. podłopatkowa i jej gałęzie
R.dodaj('t-podlopatkowa', [(139.3, -86.8, 1291.5), (138.8, -81, 1284), (137, -74.5, 1277.5), (135.2, -70, 1271)], r=(2., 1.75), widok=[60, 0])
SA = Pow(['Left serratus anterior'])
P = R.dodaj('t-piersiowo-grzbietowa', po_powierzchni(rowno(krzywa([(135.2, -70, 1271), (134.2, -69.7, 1258), (134.2, -70.5, 1244), (137, -68, 1227), (140.5, -65, 1210), (142, -62, 1192), (141, -59, 1174)]), 3.), SA, 1.4), r=(1.45, .6), zr='baza', widok=[80, 0])
galaz('t-piersiowo-grzbietowa', P, (1.45, .6), (135, -70, 1238), [(134, -60, 1229), (127, -45, 1219), (119, -30, 1207), (110.5, -17, 1194), (99, -8, 1182.5)], (.8, .4), 1, KR, 1.6)
galaz('t-piersiowo-grzbietowa', P, (1.45, .6), (139, -66, 1217), [(146, -58, 1206), (150, -49, 1192), (151, -41, 1177)], (.8, .4), 2)
P = R.dodaj('t-okalajaca-lopatke', odsun([(135.2, -70, 1271), (138.2, -63.5, 1270), (139.6, -55.5, 1270.5), (137.5, -47, 1271), (131.5, -40.5, 1270), (124, -36, 1267), (115, -29.5, 1261), (105, -19.5, 1251), (96, -11, 1239)], KR, 1.6), r=(1.5, .6), widok=[165, 0])
galaz('t-okalajaca-lopatke', P, (1.5, .6), (127, -37, 1269), [(126, -37, 1279), (127.5, -44, 1290), (129, -45, 1301), (128, -39, 1311)], (.85, .45), 1, KR, 1.6)
galaz('t-okalajaca-lopatke', P, (1.5, .6), (131, -40, 1270), [(125, -31, 1258), (118, -21, 1240), (112, -12, 1220), (105, -5, 1202)], (.8, .4), 2, KR, 1.6)
# tętnice okalające ramię: tylna przez otwór pachowy boczny, przednia pod m. kruczo-ramiennym do bruzdy międzyguzkowej
rT = (1.6, 1.3, .8)
P = R.dodaj('t-okalajaca-ramie-tylna', odsun([(140.4, -86.3, 1287.3), (145, -80.4, 1288.8), (150.5, -75, 1290.5), (157, -68.5, 1289.5), (167, -62.8, 1288.5), (177, -61.5, 1290.5), (186, -64, 1293.5), (193, -71.5, 1297.5), (195, -81, 1300), (191.5, -90.5, 1301), (184.5, -97.5, 1301)], KR, 1.9), r=rT, zr='baza', widok=[150, 5])
galaz('t-okalajaca-ramie-tylna', P, rT, (180, -61.5, 1291), [(184, -55, 1300), (183, -50, 1313), (177, -47.5, 1325), (169, -49, 1335)], (.8, .4), 1, KR, 1.7)
galaz('t-okalajaca-ramie-tylna', P, rT, (187, -64, 1294), [(196, -58, 1289), (202, -57, 1276), (206, -61, 1260), (207, -67, 1245)], (.85, .4), 2, KR, 2.)
galaz('t-okalajaca-ramie-tylna', P, rT, (194, -76, 1299), [(200, -79, 1310), (200, -80, 1322), (195, -80, 1333)], (.7, .4), 3, KR, 2.)
P = R.dodaj('t-okalajaca-ramie-przednia', odsun([(140.1, -86.5, 1288.4), (146.6, -84.2, 1284.6), (154.5, -82.6, 1281.6), (162, -84.9, 1283), (168.5, -90, 1287), (173, -96, 1291.8), (175.5, -101.5, 1300), (176, -103.5, 1310), (174, -100.5, 1321), (168, -93, 1331)], KR, 1.4), r=(1.1, .9, .45), zr='baza', widok=[25, 0])
galaz('t-okalajaca-ramie-przednia', P, (1.1, .9, .45), (172, -99, 1291.5), [(178, -100, 1297), (184.5, -97.5, 1301)], (.7, .5), 1, KR, 1.5)

# ───────── t. ramienna
rR = (2.8, 2.5, 2.3, 2.05)
RAM = R.dodaj('t-ramienna', o_ram, gladka=False, r=rR, zr='baza', p=1, widok=[-25, 0])
def na(G, z): G = np.array(G); return tuple(G[np.argmin(abs(G[:, 2]-z))])
gl = B('gleb')[::-1]
# bruzda n. promieniowego: tętnica 2,4 mm od kości (między głową przyśrodkową a boczną m. trójgłowego), nie w głębi mięśnia
_q, _d, _n = Pow(['Left humerus']).najblizej([(177.5, -63.5, 1181), (184, -59.5, 1165), (191, -57, 1150), (195.5, -56, 1137)]); W_BR = [tuple(p) for p in _q+_n*2.4]; DZ = W_BR[-1]                    # DZ = podział na t. poboczną środkową i promieniową
GLEB = R.dodaj('t-gleboka-ramienia', [na(RAM, 1229), (161.6, -73, 1214), (168.6, -69, 1199)]+W_BR, r=(1.55, 1.25), zr='baza', widok=[170, 0])
R.dodaj('t-gleboka-ramienia--g-naramienna', odsun([na(GLEB, 1208), (169.6, -74.6, 1208.5), (176, -80.5, 1211), (184, -81.6, 1213), (190, -84, 1213.5), (196.5, -85.6, 1214), (204, -82, 1217), (210, -75, 1222), (214, -66, 1229)], KR, 1.7), r=(.95, .45), widok=[20, 0])
R.dodaj('t-odzywcza-kosci-ramiennej', [na(GLEB, 1176), (187.8, -66.4, 1167.5), (189.8, -68.6, 1159.5), (193, -68.3, 1149), (196.5, -66.5, 1135), (199.5, -64, 1118), (202, -62, 1100)], r=(.6, .4), w_kosci=True, widok=[-60, 0])
# gałęzie mięśniowe t. ramiennej (s. 336: od 1 do 6, na różnej wysokości): trzy do m. dwugłowego (do przodu i w bok), trzy do m. ramiennego (na przednią powierzchnię kości)
for cz, (z, P, r, z2, P2) in enumerate([
    (1206, [(172.5, -82, 1202), (177, -90, 1194), (180, -96, 1181), (181.5, -99, 1164)], .85, 1191, [(172, -99, 1184), (168.5, -101, 1172)]),
    (1184, [(183.5, -77, 1181), (191.5, -79.2, 1174), (199.5, -79, 1163), (206, -76.5, 1149)], .8, 1170, [(201, -80.5, 1173), (208.5, -78, 1169)]),
    (1153, [(186.5, -86, 1149.5), (192.5, -92.5, 1142), (197.5, -96, 1129), (201, -95.5, 1113)], .85, 1140, [(202, -94.5, 1137), (210, -92, 1131)]),
    (1131, [(192, -80.5, 1127.5), (201, -80.5, 1119), (209, -79, 1107), (214.5, -77, 1093)], .75, 1117, [(211, -76.5, 1118), (218.5, -73, 1112)]),
    (1104, [(195, -88.8, 1100.5), (201.5, -91.6, 1093), (207, -91.4, 1082), (210.5, -89.4, 1070)], .7, 1090, [(200, -93, 1084), (201.5, -92, 1074)]),
    (1073, [(202, -85, 1069), (209.5, -83.5, 1062), (216, -82, 1052)], .65, 1065, [(214, -81, 1067), (220.5, -78, 1065)])], 1):
    Q = R.dodaj('t-ramienna--gg-miesniowe', odsun([na(RAM, z)]+P, KP, 1.2), r=(r, r*.75, .35), cz=cz, p=3, krok=2., widok=[20, 0]); galaz('t-ramienna--gg-miesniowe', Q, (r, .35), min(Q, key=lambda q: abs(q[2]-z2)), P2, (r*.62, .33), 10+cz, KP, 1.2, p=4)
def nakosc(P, o, S_=KP): return odsun(P, S_, o)
def styk(p, o=2.): return tuple(po_powierzchni(np.array([p, p, p], float), KP, o)[1])
# sieć stawowa łokcia: wspólne punkty zespoleń (tętnice poboczne ↔ wsteczne)
Z_BP, Z_BT, Z_PP, Z_PT, Z_T, Z_G = (styk(p) for p in [(229.3, -80.5, 1061), (236.5, -56.5, 1052), (188.5, -86.5, 1045), (187.5, -54.8, 1040), (221, -51.5, 1046), (213.5, -48.8, 1067)])
rps = (1.05, .5)
P = R.dodaj('t-poboczna-srodkowa', nakosc([DZ, (199, -51, 1122), (204, -49, 1104), (209, -48.5, 1086), Z_G, (217.5, -50, 1056), Z_T], 1.6), r=(1.05, .5), zr='baza', widok=[170, 0])
galaz('t-poboczna-srodkowa', P, rps, (215, -49.5, 1062), [(224, -50, 1057), (231, -52, 1054), Z_BT], (.55, .4), 1, KP, 1.8)
rpp = (1.2, .95, .55)
P = R.dodaj('t-poboczna-promieniowa', nakosc([DZ, (200.5, -54.5, 1126), (206, -53, 1114), (212, -51.8, 1103.5), (219, -51.2, 1093), (226, -51.8, 1081), (231, -52.8, 1070), (235, -54.5, 1060), Z_BT], 1.4), r=rpp, zr='baza', widok=[150, 0])
galaz('t-poboczna-promieniowa', P, rpp, (217, -51.2, 1097), [(224, -53.5, 1093), (229.5, -59, 1088.5), (230.5, -66.5, 1084), (229, -73, 1078.5), (228, -78, 1070), Z_BP], (.75, .5), 1, KP, 1.6)
R.dodaj('t-poboczna-lokciowa-gorna', [na(RAM, 1212), (168.5, -72, 1197), (174.5, -69, 1175), (179, -67.8, 1150), (181.5, -67, 1124), (181.8, -66, 1100), (181.8, -64.4, 1078), (183, -61, 1062), (185.5, -57, 1049), Z_PT], r=(1.2, .6), zr='baza', widok=[-100, 0])
rpd = (1.1, .85, .55)
P = R.dodaj('t-poboczna-lokciowa-dolna', nakosc([na(RAM, 1086), (189.5, -87, 1077), (186.8, -87, 1066), (186, -86.8, 1055), Z_PP], 1.8), r=rpd, zr='baza', widok=[-35, 0])
galaz('t-poboczna-lokciowa-dolna', P, rpd, (188.5, -87, 1074), [(183.8, -82, 1070), (181.5, -73, 1068), (183.5, -62, 1067), (190.5, -53, 1067), (200, -49, 1068), (208, -48, 1068), Z_G], (.9, .5), 1, KP, 1.6)
R.dodaj('t-powierzchowna-faldu-lokciowego', [na(RAM, 1040), (203.5, -92, 1034.5), (200.5, -97.8, 1020), (198, -103.5, 1003), (196.5, -107, 986), (196.5, -106, 966), (198, -102.5, 946)], r=(.85, .4), widok=[0, 0])

# ───────── przedramię: t. promieniowa pod brzegiem m. ramienno-promieniowego, na m. nawrotnym obłym i zginaczu długim kciuka; tabakierka; I przestrzeń międzykostna
ROZ = (214.5, -85.3, 1026); rr = (1.75, 1.5, 1.4, 1.3, 1.15)
g0 = (268.3, -140.6, 768); E0 = (240.6, -131.4, 780)      # końce łuków: powierzchownego (kłąb kciuka) i głębokiego (IV przestrzeń)
o_prom, o_lg = lancuch([ROZ, (219.8, -92.3, 1016.5), (227, -98.8, 1005.5), (235, -101.3, 994), (241, -100.8, 984), (247.5, -99.4, 970), (253, -96.4, 950), (257, -95.6, 925), (259.6, -96.8, 902), (262, -100.5, 880), (264.5, -108.5, 860), (267.5, -117, 840), (272.5, -122.8, 820), (278, -123, 808), (280.5, -120.2, 797), (280, -119.5, 789.5), (278.8, -122, 784.5)], [(278.8, -122, 784.5), (277.5, -128.5, 782.5), (272.5, -133.4, 779.5), (265, -133, 776.5), (257, -130.6, 775), (249, -130, 776), E0])
o_lok, o_lp = lancuch([tuple(p) for p in np.vstack([[ROZ], [(213.3, -82, 1010)], [p for p in B('lok')[::-1][::6] if 815 < p[2] < 1000], [(240.8, -129.5, 808), (242.3, -133.5, 800.5), (242.5, -136.8, 794)]])], [(242.5, -136.8, 794), (241.7, -139.3, 788), (240.6, -140.2, 778), (242.2, -140, 768.5), (247.3, -139.8, 761), (255, -139.6, 757), (262.5, -139.8, 759.5), g0])
PROM = R.dodaj('t-promieniowa', o_prom, gladka=False, r=rr, zr='baza', p=1, widok=[25, 0])
LOK = R.dodaj('t-lokciowa', o_lok, gladka=False, r=(1.9, 1.65, 1.5, 1.35, 1.25), zr='baza', p=1, widok=[-10, 0])
rwp = (1.3, .95, .55)
P = R.dodaj('t-wsteczna-promieniowa', nakosc([na(PROM, 1000), (235, -97, 1003.5), (238.8, -92, 1013), (237.5, -86, 1026), (234, -80.3, 1040), (230.5, -79, 1051), Z_BP], 1.8), r=rwp, zr='baza', widok=[30, 0])
galaz('t-wsteczna-promieniowa', P, rwp, (238, -91, 1016), [(242.5, -82, 1025.5), (244, -71, 1034), (242.5, -62, 1043.5), Z_BT], (.95, .5), 1, KP, 1.8)
rwl = (1.25, 1., .6)
P = R.dodaj('t-wsteczna-lokciowa', nakosc([na(LOK, 1005), (209, -78, 1010), (202.5, -73, 1013.5), (195.5, -68, 1017.5), (190.8, -62.5, 1024), (188.3, -57.5, 1032), Z_PT], 1.4), r=rwl, zr='baza', widok=[-110, 0])
galaz('t-wsteczna-lokciowa', P, rwl, (209, -78, 1010), [(205, -81.5, 1019), (199, -85.5, 1029), (192.5, -87, 1038), Z_PP], (.85, .5), 1, KP, 1.6)
galaz('t-wsteczna-lokciowa', P, rwl, (188.3, -57.5, 1032), [(193.5, -49.5, 1036), (201, -44, 1034), (209.5, -43, 1035), (217, -47, 1040), Z_T], (.6, .4), 2, KP, 1.6)
MW = R.dodaj('t-miedzykostna-wspolna', [na(LOK, 998), (215.5, -77, 996.5), (219, -75.6, 995), (222.5, -76, 992.5)], r=(1.4, 1.3), zr='baza', widok=[-30, 0]); K = tuple(MW[-1])
rmp = (1.05, .85, .5)
MP = R.dodaj('t-miedzykostna-przednia', [K, (227.5, -79, 982), (231.5, -81.6, 969), (234, -85.6, 953), (235.4, -90, 936), (237.2, -94.6, 914), (240, -99, 893), (243, -102.6, 875), (244.8, -103.8, 867), (246, -102.6, 859), (247, -103.8, 848), (248.8, -108.6, 831), (250.5, -107, 815), (252.3, -109.8, 803), (254.5, -110.7, 789)], r=rmp, zr='baza', widok=[0, 0])
galaz('t-miedzykostna-przednia', MP, rmp, (243.5, -103, 873), [(245.5, -107.8, 860), (247.5, -109.6, 848), (249.5, -115.8, 831), (251, -126, 820), (251.5, -128, 814.5)], (.55, .35), 1, KP, .9)
galaz('t-miedzykostna-przednia', MP, rmp, (235.4, -90, 936), [(238.5, -90.5, 941), (242.5, -87.5, 948), (246, -84.5, 957)], (.5, .35), 2, w_kosci=True)
galaz('t-miedzykostna-przednia', MP, rmp, (234, -86.5, 950), [(231, -87, 956), (227, -82, 963), (223.5, -76.5, 972)], (.5, .35), 3, w_kosci=True)
galaz('t-miedzykostna-przednia', MP, rmp, (237, -94, 917), [(238.2, -91, 912), (239, -86.5, 906), (240, -82.5, 897)], (.5, .35), 4)
galaz('t-miedzykostna-przednia', MP, rmp, (240.5, -99.6, 889), [(242, -96, 884), (243.5, -92.5, 877), (245, -91, 868)], (.5, .35), 5)
R.dodaj('t-posrodkowa', [(225.8, -78, 985.5), (230.3, -88, 973), (231.5, -97, 958), (230.8, -105, 938), (232.5, -111.5, 914), (237, -116.2, 890), (242.5, -120, 869), (247.5, -124.7, 850), (250.5, -128.4, 832), (251.5, -131, 818)], r=(.6, .35), widok=[0, 0])
MT = R.dodaj('t-miedzykostna-tylna', [K, (226.8, -74.2, 984), (230.8, -72.6, 976), (233, -70.3, 963), (234.8, -71.2, 948), (236.4, -74, 929), (238.4, -76.3, 910), (241, -81.2, 890), (243.8, -88.3, 870), (246, -94, 850), (248.5, -101.3, 830), (250, -104.5, 815), (249.5, -109, 803), (249.5, -111.8, 789)], r=(1.1, .95, .5), widok=[165, 0])
R.dodaj('t-miedzykostna-wsteczna', nakosc([na(MT, 975), (230.5, -67.5, 984), (229.3, -63.5, 998), (227.5, -59.5, 1012), (226, -56, 1026), (223.8, -53, 1038), Z_T], 1.2), r=(.95, .5), zr='baza', widok=[165, 0])

# ───────── nadgarstek: sieć dłoniowa i grzbietowa
def naK(x, z, o, znak):
    """punkt tuż nad kośćmi ręki widziany z przodu (znak −1) albo z tyłu (+1); w szczelinie między kośćmi – głębokość sąsiedniej kości"""
    for dx, dz in [(0, 0)]+[(i*j, k) for i in (1.5, 3, 4.5, 6) for j in (-1, 1) for k in (0, -3, 3)]:
        h = KREKA.promien((x+dx, 100*znak-60, z+dz), (0, -znak, 0))
        if len(h): return (x, float(h[0][1])+o*znak, z)
    raise ValueError((x, z))
kd = lambda x, z, o=1.: naK(x, z, o, -1)
kg = lambda x, z, o=1.: naK(x, z, o, 1)
nadkosc = lambda P, o=1.: po_powierzchni(rowno(krzywa(P, 1.), 1.5), KREKA, o)
R.dodaj('t-promieniowa--g-dloniowa-nadgarstka', nadkosc([na(PROM, 822)]+[kd(x, z) for x, z in [(266.5, 818.5), (262, 817), (257, 816), (251.5, 815)]]), r=(.75, .5), widok=[0, 0])
R.dodaj('t-promieniowa--g-dloniowa-nadgarstka', nadkosc([na(PROM, 816), (272.3, -128, 811.5)]+[kd(x, z, .9) for x, z in [(267, 808), (262, 805.5), (256.5, 803.5), (250.5, 803)]]), r=(.55, .4), cz=1)
R.dodaj('t-lokciowa--g-dloniowa-nadgarstka', nadkosc([na(LOK, 821)]+[(243.6, -126.2, 817.5), (247.5, -126.2, 816), (251.5, -127, 815)]), r=(.7, .5), widok=[0, 0])
R.dodaj('t-lokciowa--g-dloniowa-nadgarstka', nadkosc([na(LOK, 809)]+[kd(x, z, .9) for x, z in [(243.5, 805.5), (247, 803.5), (250.5, 803)]]), r=(.6, .4), cz=1)
R.dodaj('t-promieniowa--g-grzbietowa-nadgarstka', nadkosc([na(PROM, 795)]+[kg(x, z) for x, z in [(273, 791.5), (267.5, 789), (261.5, 788), (255.5, 787.5)]]), r=(.95, .75), zr='baza', widok=[175, 0])
R.dodaj('t-promieniowa--g-grzbietowa-nadgarstka', nadkosc([na(PROM, 803), (275.5, -115, 803.5)]+[kg(x, z) for x, z in [ (266, 803), (259.5, 803.5), (253, 802.5)]]), r=(.55, .4), cz=1)
R.dodaj('t-lokciowa--g-grzbietowa-nadgarstka', nadkosc([na(LOK, 805), (236.5, -127.5, 803.5), (231.5, -122, 799.5)]+[kg(x, z) for x, z in [(235.5, 792), (241.5, 788), (248.5, 787), (255.5, 787.5)]]), r=(.95, .7), zr='baza', widok=[190, 0])
R.dodaj('t-lokciowa--g-grzbietowa-nadgarstka', nadkosc([na(LOK, 811), (236, -126.5, 811.5), (232.8, -119.5, 807), (236, -114, 803.5)]+[kg(x, z) for x, z in [(241, 803), (247, 802.5), (253, 802.5)]]), r=(.55, .4), cz=1)

# ───────── ręka: łuki
R.dodaj('g-dloniowa-powierzchowna', [na(PROM, 815), (273, -129.5, 811.5), (271, -137, 805), (269.8, -140.6, 796), (269.6, -141.2, 785), (269.4, -141, 776), g0], r=(.95, .85), zr='baza', widok=[5, 0])
LP = R.dodaj('luk-dloniowy-powierzchowny', o_lp, gladka=False, r=(1.25, 1.1, .85), zr='baza', p=2, widok=[0, 0])
LG = R.dodaj('luk-dloniowy-gleboki', o_lg, gladka=False, r=(1.15, 1., .8), zr='baza', p=2, widok=[0, 0])
R.dodaj('g-dloniowa-gleboka', [(242.4, -135.2, 797), (239, -136.6, 793), (236.6, -135.6, 787.5), (237.2, -132.9, 782.5), E0], r=(.8, .75), zr='baza', widok=[-15, 0])
# paliczki: osie, strona dłoniowa ze ścięgien zginaczy, punkty na bokach palców
ZG = siatka('Left flexor digitorum profundus')[0]; ZK = siatka('Left flexor pollicis longus')[0]
class Kosc:
    def __init__(s, nazwa, kciuk=False, d=None):
        v, _ = siatka(nazwa); s.v = v.astype(float); s.c = s.v.mean(0); a = np.linalg.svd(s.v-s.c, full_matrices=False)[2][0]; s.a = a*(-np.sign(a[2])); t = (s.v-s.c)@s.a; s.t0, s.t1 = t.min(), t.max()
        z = ZK if kciuk else ZG; k = z[np.linalg.norm(z-s.c, axis=1) < 11]; d = np.array(d, float) if d is not None else k.mean(0)-s.c if len(k) > 5 else np.array([0, -1., 0]); d = d-s.a*(d@s.a); s.d = d/np.linalg.norm(d); w = np.cross(s.a, s.d); s.w = w*np.sign(w[0])
    def p(s, t, bok, dl=.55, o=1.6):
        """punkt przy boku kości: t 0–1 od nasady, bok +1 promieniowy / −1 łokciowy, dl: −1 grzbiet … 1 dłoń"""
        x = s.t0+t*(s.t1-s.t0); u = s.v-s.c; tt = u@s.a; q = u[abs(tt-x) < max(2.2, .09*(s.t1-s.t0))]; W_, D = q@s.w, q@s.d; c = s.c+s.a*x+s.w*(W_.max()+W_.min())/2+s.d*(D.max()+D.min())/2
        return c+s.w*bok*((W_.max()-W_.min())/2+o)+s.d*dl*((D.max()-D.min())/2+o)
    def bok(s, bok, dl=.72, o=1.1, ts=(.12, .5, .88)):
        """trzy punkty wzdłuż boku członka w wyrównanej odległości od jego osi (bez wchodzenia w talię trzonu)"""
        A = [s.p(t, bok, dl, o) for t in ts]; m = (A[0]+A[2])/2; h = [abs((a-s.c)@s.w) for a in A]; A[1] = A[1]+s.w*bok*max(0, .8*(h[0]+h[2])/2-h[1]+.4); A[1] = A[1]*.55+(m+(A[1]-m)*.6)*.45; return A
    def srodek(s, t, dl): return s.p(t, 0., dl)
PP = [Kosc('Proximal phalanx of left '+n, i == 0) for i, n in enumerate(PAL)]
PS = [None]+[Kosc('Middle phalanx of left '+n, d=PP[i+1].d) for i, n in enumerate(PAL[1:])]
PD = [Kosc('Distal phalanx of left '+n, d=PP[i].d) for i, n in enumerate(PAL)]
PALCE = Pow(['re:phalanx.*left (thumb|index|middle|ring|little)']+SRO, lekko=3000)
def palec(i, bok, ts=(.12, .5, .88)):
    """droga tętnicy dłoniowej właściwej po boku palca aż do łuku na opuszce"""
    d = PD[i]; k1, k2, k3 = d.p(.2, bok, .6, 1.2), d.p(.55, bok, .7, 2.), d.p(.85, bok, .8, 1.5)
    return PP[i].bok(bok, ts=ts)+(PS[i].bok(bok) if PS[i] is not None else [])+[k1, k2, k3+d.a*1.2, d.p(.98, bok*.62, .95, 1.6)+d.a*2.6, d.p(.98, 0, 1.05, 1.6)+d.a*4.]
def rozw(i):
    """miejsce rozdwojenia w tkance wzgórka między palcami i, i+1"""
    a = PP[i].p(.05, -1, .8); b = PP[i+1].p(.05, 1, .8); m = (a+b)/2; return m+np.array([0, -1.5, 6.5])
ROZW = {i: rozw(i) for i in (1, 2, 3)}; cz = 0
for n, (i, st) in enumerate([(1, (264.5, -139.9, 761.5)), (2, (255.5, -139.6, 757)), (3, (246, -139.8, 762.3))]):
    b = ROZW[i]; m1 = np.array(st)*.62+b*.38+(0, -.8, 0); R.dodaj('tt-dloniowe-wspolne-palcow', [st, np.array(st)*.86+b*.14+(0, -.6, 0), m1, np.array(st)*.25+b*.75, b], r=(.95, .85), cz=n+1, zr='baza', widok=[0, 0])
for i in (1, 2, 3):
    for j, bok in ((i, -1), (i+1, 1)):
        cz += 1; b = ROZW[i]; R.dodaj('tt-dloniowe-wlasciwe-palcow', [b]+palec(j, bok), r=(.75, .65, .55, .4), cz=cz, zr='baza', widok=[0, 0])
HYP = Pow(['Abductor digiti minimi of left hand', 'Flexor digiti minimi brevis of left hand'])
P0 = odsun([(242.4, -136, 795.6), (240, -141, 788), (236.5, -143.5, 777), (232, -147, 764), (227.5, -150, 751), PP[4].p(.02, -1, .9)+(-1, -1, 5)], HYP, 1.2)
R.dodaj('tt-dloniowe-wlasciwe-palcow', np.vstack([P0[::3], palec(4, -1)]), r=(.8, .7, .6, .4), cz=7, od='t-lokciowa', widok=[0, 0])
# kciuk: t. główna kciuka między m. międzykostnym I a przywodzicielem, rozdwojenie na wysokości stawu śródręczno-palcowego
S1 = Kosc(SRO[0], True, d=PP[0].d); S2 = Kosc(SRO[1])
MCP1 = S1.p(.9, -.75, 1., 2.)
GK = R.dodaj('t-glowna-kciuka', [(278.9, -122.6, 784.2), (281, -127.5, 780), S1.p(.45, -.9, .8, 2.6), S1.p(.68, -.9, .95, 2.4), MCP1], r=(1.05, .85), zr='baza', widok=[-15, 0])
R.dodaj('tt-dloniowe-wlasciwe-palcow', [MCP1]+palec(0, -1), r=(.8, .65, .4), cz=8, od='t-glowna-kciuka', zr='baza', widok=[-15, 0])
R.dodaj('tt-dloniowe-wlasciwe-palcow', [MCP1, PP[0].p(.03, 0, 1.2, 2.2)]+palec(0, 1, (.27, .55, .88)), r=(.8, .65, .4), cz=9, od='t-glowna-kciuka', zr='baza', widok=[-15, 0])
R.dodaj('t-promieniowa-wskaziciela', [na(GK, 779.5), (281.5, -132, 771.5), S2.p(.55, 1, .7, 2.4), S2.p(.8, 1, .8, 1.6)]+palec(1, 1), r=(.85, .7, .55, .4), zr='baza', widok=[-10, 0])
# tt. dłoniowe śródręcza na mm. międzykostnych, gałęzie przeszywające i tt. grzbietowe
MK = Pow(SRO+['Set of dorsal interossei of left hand', 'Set of palmar interossei of left hand'], lekko=9000)
def mc(n, z): v = siatka(SRO[n])[0]; return v[abs(v[:, 2]-z) < 3].mean(0)
def szczelina(n, z): a, b = mc(n, z), mc(n+1, z); return (a+b)/2
def przodmk(x, z, o=1.2): h = MK.promien((x, -260, z), (0, 1, 0)); return float(h[0][1])-o if len(h) else None
def tylmk(x, z, o=1.): h = MK.promien((x, 60, z), (0, -1, 0)); return float(h[0][1])+o if len(h) else None
GR = {1: B('gsr', 1), 2: B('gsr', 2), 3: B('gsr', 3)}
for n in (1, 2, 3):
    Z = (768, 757, 746); X = [szczelina(n, z)[0] for z in Z]; st = LG[np.argmin(abs(LG[:, 0]-X[0]))]; b = ROZW[n]
    R.dodaj('tt-dloniowe-srodrecza', [st]+[(x, przodmk(x, z) or szczelina(n, z)[1]-7, z) for x, z in zip(X, Z)]+[b*.8+np.array([X[-1], -134, 744])*.2+(0, 3, 0), b+(0, .8, .5)], r=(.75, .5), cz=n, zr='baza', widok=[0, 0])
    G = GR[n]; G = G[np.argsort(-G[:, 2])]; koniec = (PP[n].p(.04, -1, -.6)+PP[n+1].p(.04, 1, -.6))/2+np.array([0, 1.5, 6]); lk = np.array(kg(float(G[0][0]), 787.6))
    D = R.dodaj('tt-grzbietowe-srodrecza', np.vstack([[lk], [(x, max(y, tylmk(x, z) or -200), z) for x, y, z in G[2:-3:4]], [koniec]]), r=(.75, .6), cz=n, od='t-lokciowa--g-grzbietowa-nadgarstka' if n > 1 else None, zr='baza', widok=[175, 0])
    a = np.array(R.n[-2]['os']).reshape(-1, 3); a = a[np.argmin(abs(a[:, 2]-770.5))]; c = D[np.argmin(abs(D[:, 2]-767))]; R.dodaj('luk-dloniowy-gleboki--gg-przeszywajace', [a, a*.62+c*.38+(0, 0, -.6), a*.28+c*.72+(0, 0, .3), c], r=(.55, .45), cz=n, od='tt-dloniowe-srodrecza', widok=[90, 20])
    for j, bok in ((n, -1), (n+1, 1)):
        k = PP[j]; R.dodaj('tt-grzbietowe-palcow', [koniec, k.p(.16, bok, -.7, 1.2), k.p(.5, bok*.95, -.75, 1.3), k.p(.88, bok*.9, -.7, 1.1), PS[j].p(.12, bok*.7, -.95, 1.)], r=(.55, .5, .35), cz=2*n-1+(bok > 0), zr='baza', widok=[175, 0])
S5 = Kosc(SRO[4]); k = PP[4]
R.dodaj('tt-grzbietowe-palcow', [na(np.array(R.n[[i for i, c in enumerate(R.n) if c['id'] == 't-lokciowa--g-grzbietowa-nadgarstka'][0]]['os']).reshape(-1, 3), 793), S5.p(.2, -1, -.6, 1.4), S5.p(.55, -1, -.6, 1.6), S5.p(.9, -1, -.6, 1.2), k.p(.16, -1, -.7, 1.2), k.p(.5, -.95, -.75, 1.3), k.p(.88, -.9, -.7, 1.1), PS[4].p(.12, -.7, -.95, 1.)], r=(.6, .5, .35), cz=7, od='t-lokciowa--g-grzbietowa-nadgarstka', zr='baza', widok=[190, 0])
k = PP[0]; g1 = (286.8, -121, 771.5)
R.dodaj('t-grzbietowa-i-srodrecza', [na(PROM, 790.5), (282.5, -118.4, 783.5), g1], r=(.85, .75), zr='baza', widok=[160, 0])
R.dodaj('tt-grzbietowe-palcow', [g1, S1.p(.7, -1, -.3, 3.2), S1.p(.92, -1, -.55, 1.8), k.p(.14, -1, -.7, 1.3), k.p(.5, -.95, -.75, 1.3), k.p(.88, -.9, -.7, 1.1), PD[0].p(.15, -.7, -.95, 1.)], r=(.6, .5, .35), cz=8, od='t-grzbietowa-i-srodrecza', zr='baza', widok=[160, 0])
k = PP[1]; R.dodaj('tt-grzbietowe-palcow', [g1, S2.p(.5, 1, -.6, 4.), S2.p(.74, 1, -.6, 3.), S2.p(.95, 1, -.6, 1.8), k.p(.16, 1, -.7, 1.2), k.p(.5, .95, -.75, 1.3), k.p(.88, .9, -.7, 1.1), PS[1].p(.12, .7, -.95, 1.)], r=(.6, .5, .35), cz=9, od='t-grzbietowa-i-srodrecza', zr='baza', widok=[170, 0])
k = PP[0]; R.dodaj('tt-grzbietowe-palcow', [na(PROM, 799), S1.p(.14, 1, -.35, 2.2), S1.p(.5, .95, -.6, 1.8), S1.p(.88, 1, -.6, 1.4), k.p(.14, 1, -.7, 1.3), k.p(.5, .95, -.75, 1.3), k.p(.88, .9, -.7, 1.1), PD[0].p(.15, .7, -.95, 1.)], r=(.6, .5, .35), cz=10, od='t-promieniowa', widok=[130, 0])
# końce tt. międzykostnych dociągnięte do łuku sieci grzbietowej nadgarstka
SG = np.vstack([np.array(c['os']).reshape(-1, 3) for c in R.n if c['id'].endswith('--g-grzbietowa-nadgarstka') and c['cz'] == 0])
for c in R.n:
    if c['id'] in ('t-miedzykostna-przednia', 't-miedzykostna-tylna') and c['cz'] == 0: P = np.array(c['os']).reshape(-1, 3); c['os'] = P.ravel().round(2).tolist()+SG[np.argmin(np.linalg.norm(SG-P[-1], axis=1))].tolist(); c['r'] = c['r']+c['r'][-1:]
for c in R.n:
    if c['id'] in ('tt-dloniowe-wlasciwe-palcow', 'tt-grzbietowe-palcow', 't-promieniowa-wskaziciela'):
        P = np.array(c['os']).reshape(-1, 3); Q = pod_skora(P[1:], PALCE, 1.2+c['r'][-1]*.3); P[1:] = Q; c['os'] = [round(float(x), 2) for x in P.ravel()]
R.zapisz()
