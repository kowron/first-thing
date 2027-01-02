"""Region klatka: aorta wstępująca, tt. wieńcowe, łuk, szyjne wspólne, aorta piersiowa z gałęziami, t. piersiowa wewnętrzna, pień tarczowo-szyjny i żebrowo-szyjny.
Uruchom: python3 tetnice_src/klatka_osie.py; python3 tetnice_src/klatka_serce_osie.py; python3 tetnice_src/klatka.py && python3 lib/tetnice.py sprawdz klatka
Punkty zmierzone przekrojami siatek (klatka_przekroj.py), krawędzie żeber liczone (klatka_nar.zebro)."""
from klatka_nar import *
R = Region('klatka'); Z = json.load(open(T3+'/podglad/klatka_osie.json')); W = json.load(open(T3+'/podglad/klatka_serce.json')); KG = json.load(open(T3+'/tetnice/kg.json'))['nacz']
def oska(c): return np.array(c['os'], float).reshape(-1, 3)
def bo(k, g=0): return np.array(Z[k][g]['os'])
def szuk(id, strona=None): return [c for c in R.n+KG if c['id'] == id and (strona is None or c['str'] == strona)]
def wz(id, p, strona=None, od_pocz=0., cz=None):
    """wierzchołek osi naczynia id najbliższy punktowi p (dokładne współrzędne z pliku)"""
    nb = None
    C = [(c, 1) for c in szuk(id, strona)]
    if strona == 'P': C += [(c, -1) for c in szuk(id, 'L') if c.get('lustro', True)]                              # prawa z lustra
    for c, zn in C:
        if cz is not None and c['cz'] != cz: continue
        P = oska(c)*[zn, 1, 1]; d = np.linalg.norm(P-np.array(p, float), axis=1); d[luk(P) < od_pocz] = 1e9; j = int(d.argmin())
        if nb is None or d[j] < nb[0]: nb = (d[j], P[j])
    return nb[1].copy()
def nac(id, P, r, od=None, strona='L', cz=0, p0=None, S_=None, o=1.3, osie=None, m=.6, pstr=None, od_pocz=0., pcz=None, wsp=1.5, wyg=0, **k):
    """naczynie zaczynające się dokładnie w wierzchołku osi rodzica najbliższym p0 (domyślnie P[0]); P = dalsze punkty kontrolne; S_ = bryły, od których odsunąć o ≥ o mm; osie = grube naczynia do ominięcia"""
    od = od or TT[id]['od']
    while TT[od]['gr']: od = TT[od]['od']
    P = np.array(P, float); s = wz(od, P[0] if p0 is None else p0, pstr, od_pocz, pcz); Q = rowno(krzywa(np.vstack([s, P]), wsp), 2.)
    for _ in range(3 if S_ is not None and osie else 1):
        if S_ is not None: Q = wypchnij(Q, S_, o)
        if osie: Q = od_osi(Q, osie, m)
    if wyg: Q = wypchnij(gladz(Q, None, wyg), S_, o-.3, 6, wyg*.8) if S_ is not None else gladz(Q, None, wyg)
    Q[0] = s; return R.dodaj(id, Q, r, od=od, strona=strona, cz=cz, **k)
KOSCI = Pow(list(ZEB)+[a+' thoracic vertebra' for a in N12]+['re:^Intervertebral disk of .* thoracic', 'Seventh cervical vertebra', 'First lumbar vertebra']+list(CHRZ)+list(MOSTEK)+['Left clavicle', 'Left scapula'], lekko=9000)
KRG = Pow([a+' thoracic vertebra' for a in N12]+['re:^Intervertebral disk of .* thoracic', 'First lumbar vertebra'], lekko=9000)
PRZ = Pow(['Diaphragm'], lekko=20000); SKO = Pow(['Skin'], lekko=60000); EO = Pow(['Left external oblique'], lekko=20000)
lus = lambda P: np.array(P, float)*[-1, 1, 1]
def lustro_pow(*n, wspolne=(), lekko=9000):
    """te same kości po prawej (odbite) + wspólne (kręgi) bez odbicia"""
    v, t = siatka(*n, lekko=lekko); w_, u_ = siatka(*wspolne, lekko=lekko); p = object.__new__(Pow); p.m = trimesh.Trimesh(np.vstack([v*[-1, 1, 1], w_]), np.vstack([t[:, ::-1], u_+len(v)]), process=False); return p
KOSCI_P = lustro_pow(*ZEB, wspolne=[a+' thoracic vertebra' for a in N12]+['re:^Intervertebral disk of .* thoracic', 'Seventh cervical vertebra', 'First lumbar vertebra'])
def za_koscia(P, o=1.8):
    """gałęzie grzbietowe: punkty co najmniej o mm za tylną powierzchnią kości i ≥3 mm pod skórą"""
    W_ = []
    for x, y, z_ in P:
        h = KOSCI.promien((x, 60, z_), (0, -1, 0)); k = SKO.promien((x, 80, z_), (0, -1, 0))
        if len(h) and h[0][1] > -75: y = max(y, h[0][1]+o)
        W_.append((x, min(y, k[0][1]-3.2) if len(k) else y, z_))
    return W_

# ═════════ AORTA: jedna wspólna oś (środki przekrojów siatek bazy), pocięta na wstępującą, łuk i piersiową
AO = [(19, -117.5, 1235.5), (17.6, -118.6, 1242), (15.5, -119.7, 1248.1), (12.9, -121.3, 1253.6), (10.5, -122.8, 1259), (8.4, -124.1, 1264.7), (6.7, -125, 1271), (5.6, -125.6, 1277.5), (5.3, -125.2, 1283.5), (6, -123.2, 1289.3), (7.6, -120.2, 1294.5), (9.8, -116.4, 1299), (12.5, -111.6, 1302.4), (15.2, -106, 1304.6), (17.4, -99.9, 1305.4), (19.4, -93.8, 1305.2), (21.1, -87.8, 1304), (22.4, -82.1, 1302), (23.2, -76.7, 1299), (23.7, -71.8, 1295.2), (23.9, -67.5, 1290.8), (23.9, -63.6, 1285.8), (23.7, -60.6, 1280.4), (23.6, -58.6, 1274.8), (23.4, -57.4, 1269.4), (22.8, -55.9, 1257.2), (22.1, -56.3, 1245.5), (21.1, -58.3, 1233.1), (19.8, -62, 1221), (18.4, -66.5, 1209.4), (17.1, -71.3, 1198.3), (15.7, -76.1, 1187.1), (14.5, -80.8, 1175.9), (13.2, -85.2, 1164.7), (12.1, -89.3, 1153.4), (11, -92.9, 1142.1), (10, -96.2, 1130.4), (9.1, -99.2, 1118.6), (8.3, -102, 1106.9), (7.9, -103.3, 1101), (7.6, -105.3, 1091)]
K = krzywa(AO, 1.5); c1 = int(np.argmin(np.linalg.norm(K-[5.4, -125.5, 1281], axis=1))); c2 = int(np.argmin(np.linalg.norm(K-[23.9, -66, 1289], axis=1)))
WST = R.dodaj('aorta-wstepujaca', K[:c1+1], r=(11.2, 13.6, 13.4, 12.4, 12.1, 12, 12), krok=3., gladka=False, zr='baza', strona='S', p=1, widok=[15, 5])
LUK = R.dodaj('luk-aorty', K[c1:c2+1], r=(12, 11.9, 11.7, 11.4, 11.2, 11), krok=3., gladka=False, zr='baza', strona='S', p=1, widok=[-35, 12])
PIE = R.dodaj('aorta-piersiowa', K[c2:], r=(11, 10.9, 10.6, 10.3, 10, 9.7, 9.4, 9.2), krok=3., gladka=False, zr='baza', strona='S', p=1, widok=[60, 5])
AOS = [(WST, R.n[0]['r']), (LUK, R.n[1]['r']), (PIE, R.n[2]['r'])]
# pień ramienno-głowowy: do górnego brzegu prawego stawu mostkowo-obojczykowego; koniec = początek podobojczykowej prawej (kg)
KPR = (-17, -109.5, 1338.5)
nac('pien-ramienno-glowowy', [(8.8, -115, 1311), (5, -114.6, 1318.5), (-2, -114, 1324.5), (-9.3, -113, 1328), (-14.3, -111.9, 1332), (-16.6, -110.7, 1335.2), KPR], (6.6, 6.4, 6.2, 5.8, 5.2), p0=(9.8, -116.4, 1299), strona='S', p=1, zr='baza', widok=[-15, 10], krok=3.)
BCT = oska(R.n[-1])
# tt. szyjne wspólne: lewa z łuku, prawa z pnia; rozwidlenie (22.5, −101, 1421) na górnym brzegu chrząstki tarczowatej
nac('t-szyjna-wspolna', [(14.5, -101.5, 1318), (15.2, -102, 1330), (15.6, -103.2, 1342), (17, -105.2, 1352), (18.8, -107, 1362), (19.6, -108, 1374), (20.2, -106.8, 1388), (21, -104.6, 1402), (22, -102.2, 1413), (22.5, -101, 1421)], (4.2, 4.05, 4, 4, 4, 3.95, 3.9), p0=(15.2, -106, 1304.6), p=1, zr='baza', lustro=False, widok=[35, 5], krok=3.)
nac('t-szyjna-wspolna-prawa', [(-17, -111.2, 1346), (-17.2, -112, 1355), (-18, -110.4, 1366), (-19.6, -108.4, 1378), (-20.4, -106.6, 1392), (-21.3, -103.8, 1406), (-22.5, -101, 1421)], (4.7, 4.3, 4.05, 4, 4, 3.95, 3.9), p0=KPR, strona='P', p=1, zr='baza', widok=[-35, 5], krok=3.)

# ═════════ SERCE: tt. wieńcowe z bazy, w bruzdach; t. okalająca domknięta własnym przebiegiem
SERCE = Pow(['Wall of ventricle', 'Wall of left atrium', 'Wall of right atrium', 'Pulmonary trunk', 'Superior vena cava'])
def sb(f, g=0): return np.array(W[f][g]['os'])
KOM = dict(RA=('Wall of right atrium', (-16, -122, 1232)), LA=('Wall of left atrium', (16, -98, 1238)), K=('Wall of ventricle', (36, -130, 1214)))
def na_komorze(P, kom, o):
    """rzut punktów na zewnętrzną powierzchnię jamy serca (promień od środka jamy, ostatnie trafienie)"""
    n, c = KOM[kom]; c = np.array(c, float); Q = []
    for p in np.array(P, float):
        k = (p-c)/np.linalg.norm(p-c); h = S(n).promien(c, k); Q.append(h[-1]+k*o if len(h) else p)
    return np.array(Q)
def wien(id, P, r, cz, od=None, p0=None, dop=(), kom=None, snap=None, **k):
    """gałąź wieńcowa: P = siatka FJ… (kierunek dobierany sam) albo punkty; od = to samo id (gałąź bez osobnej nazwy) lub rodzic"""
    od = od or id; zb = isinstance(P, str); P = sb(P) if zb else np.array(P, float)
    if zb and np.linalg.norm(wz(od, P[-1])-P[-1]) < np.linalg.norm(wz(od, P[0])-P[0]): P = P[::-1]
    if zb: P = np.vstack([P]+[np.array(dop, float)]) if len(dop) else P
    s = wz(od, P[0] if p0 is None else p0, None, 4. if od == id else 0.)
    d = np.linalg.norm(P-s, axis=1); P = P[max(int(d.argmin()), 0):] if zb else P; P = P[np.linalg.norm(P-s, axis=1) > 1.5]
    if snap: q, _, nn = S(KOM[snap][0]).najblizej(rowno(krzywa(np.vstack([s, P]), 2.), 4.)[1:]); P = q+nn*.6
    if kom: P = na_komorze(rowno(krzywa(np.vstack([s, P]), 2.), 4.)[1:], kom, .5)
    if zb and np.linalg.norm(P[0]-s) > 9: print('UWAGA wieńcowa', id, cz, 'odstęp', np.linalg.norm(P[0]-s).round(1))
    Q = rowno(krzywa(np.vstack([s, gladz(P, None, .8) if zb and len(P) > 5 else P]), 1.), 1.5); r0 = float(np.atleast_1d(r)[0]); Q = po_powierzchni(Q, SERCE, r0*.7); Q[0] = s
    return R.dodaj(id, Q, r, od=od, cz=cz, strona='S', zr='baza' if zb else 'wlasne', krok=1.5, **k)
rca = sb('FJ2723')[::-1]
Q = np.vstack([wz('aorta-wstepujaca', (15.5, -119.7, 1248)), [(9.5, -129.5, 1249.5)], [(6.2, -136, 1252)], rca[(np.arange(len(rca)) > 5)]]); Q = rowno(krzywa(gladz(Q, None, .6), 1.), 1.8); Q[4:] = po_powierzchni(Q[4:], SERCE, 1.3)
R.dodaj('t-wiencowa-prawa', Q, (1.95, 1.9, 1.8, 1.7, 1.55, 1.35, 1.1), strona='S', zr='baza', p=2, widok=[-25, 0], krok=2.)
wien('g-miedzykomorowa-tylna', 'FJ2692', (1.3, 1.15, .95, .7, .45), 0, od='t-wiencowa-prawa', p0=(-2, -124, 1189.5), dop=[(68, -151, 1181.5)], p=2, widok=[180, -55])
w = lambda *a, **k: wien('t-wiencowa-prawa', *a, **k)
w('FJ2670', (.85, .45), 1); w('FJ2676', (.55, .35), 2)                                                         # gałązka stożka tętniczego
w('FJ2671', (.9, .45), 3); w('FJ2673', (.6, .35), 4); w('FJ2677', (.5, .35), 5)                                 # komorowe przednie
w('FJ2672', (.95, .45), 6); w('FJ2667', (.6, .35), 7); w('FJ2674', (.55, .35), 8); w('FJ2675', (.55, .35), 9); w('FJ2668', (.45, .35), 10)   # brzeżna
w('FJ2714', (1.05, .8, .45), 11); w('FJ2719', (.5, .35), 12); w('FJ2720', (.5, .35), 13); w('FJ2721', (.5, .35), 14); w('FJ2722', (.5, .35), 15); w('FJ2716', (.45, .35), 16); w('FJ2717', (.5, .35), 17)  # komorowe tylne
w([(-1, -139, 1268), (-8, -128.5, 1277), (-19, -126.5, 1278), (-28, -120, 1274.5), (-33.5, -110, 1266), (-35.5, -103, 1254)], (.7, .5, .35), 18, p0=(6, -146, 1258), kom='RA')   # w bruździe granicznej: węzeł zatokowo-przedsionkowy
w([(-25, -146, 1217), (-31, -136, 1226), (-36, -126, 1236)], (.55, .35), 19, p0=(-19, -153, 1211), kom='RA')
w([(-1, -112, 1199), (-7, -104, 1207), (-14, -99, 1218)], (.5, .35), 20, p0=(3, -117, 1192.5), kom='RA')                    # przedsionkowe
g = lambda *a, **k: wien('g-miedzykomorowa-tylna', *a, **k)
g('FJ2693', (.8, .4), 1); g('FJ2695', (.5, .35), 2); g('FJ2696', (.6, .35), 3); g('FJ2694', (.5, .35), 4); g('FJ2697', (.5, .35), 5); g('FJ2698', (.45, .35), 6); g('FJ2700', (.45, .35), 7)
def przegrodowa(rod, p0, kier, dl, cz, r=.6):
    """gałąź przegrodowa: w płaszczyźnie przegrody, w głąb mięśnia"""
    id = rod+'--gg-przegrodowe'; s = wz(rod, p0, None, 3., 0); k = np.array(kier, float); k /= np.linalg.norm(k); b = np.cross(k, [.3, .2, 1]); b /= np.linalg.norm(b); u = np.linspace(0, 1, 6)[:, None]; P = s+k*dl*u+b*np.sin(u*np.pi*1.5)*dl*.06-np.array([0, 0, 1])*u**2*dl*.12; R.dodaj(id, P, (r, .35), od=rod, cz=cz, strona='S', krok=1.5, p=3, widok=[60, 10] if 'przednia' in rod else [180, -40])
for n, (p, d) in enumerate([((9, -121, 1186), 17), ((14, -125, 1183), 18), ((20, -129, 1180), 18), ((26, -132, 1179), 16), ((32, -136, 1178), 14), ((39, -140, 1178), 12), ((46, -145, 1177), 10), ((53, -148, 1178), 8)]): przegrodowa('g-miedzykomorowa-tylna', p, (.12+.03*n, .08-.09*n, 1), d, n, .55)
# lewa
nac('t-wiencowa-lewa', [(23, -118.6, 1259.3), (28.5, -119.3, 1258.2), (34.2, -121.6, 1255.4)], (2.05, 2, 1.95), p0=(12, -121.6, 1255.8), strona='S', zr='baza', p=2, widok=[60, 15], krok=1.5)
AOR = Pow(['Ascending aorta']); s = wz('t-wiencowa-lewa', (18.9, -119.5, 1258)); q, _, nn = AOR.najblizej(np.array([[19.5, -113.5, 1262], [20.5, -110, 1266.5], [20, -107.5, 1271]])); R.dodaj('t-wiencowa-lewa', np.vstack([s, q+nn*.7]), (.5, .35), od='t-wiencowa-lewa', cz=1, strona='S', krok=1.2)   # drobna gałązka do ściany aorty (s. 173)
wien('t-wiencowa-lewa', [(35.5, -118.7, 1259.5), (39.5, -118.5, 1262.5), (42.5, -120.5, 1267)], (.55, .35), 2, p0=(31.7, -120.5, 1256.7), snap='LA')                                    # drobna gałązka do uszka lewego (s. 173)
Q = sb('FJ2631')[::-1]; Q = np.vstack([wz('t-wiencowa-lewa', (34.2, -121.6, 1255.4)), Q[np.linalg.norm(Q-[34, -121.5, 1255.5], axis=1) > 4], [(66.5, -151, 1180)]]); Q = rowno(krzywa(gladz(Q, None, .6), 1.), 1.8); Q[1:] = po_powierzchni(Q[1:], SERCE, 1.1)
R.dodaj('g-miedzykomorowa-przednia', Q, (1.65, 1.55, 1.4, 1.2, .95, .7, .45), strona='S', zr='baza', p=2, widok=[25, 5], krok=2.)
w = lambda *a, **k: wien('g-miedzykomorowa-przednia', *a, **k)
w('FJ2643', (.75, .4), 1); w('FJ2644', (.5, .35), 2); w('FJ2645', (.75, .4), 3); w('FJ2632', (.5, .35), 4); w('FJ2646', (.75, .4), 5); w('FJ2641', (.65, .4), 6); w('FJ2647', (.45, .35), 7)   # prawe (pierwsza = stożka tętniczego)
w('FJ2642', (1.05, .8, .45), 8); w('FJ2633', (.75, .4), 9); w('FJ2634', (.5, .35), 10); w('FJ2648', (.5, .35), 11); w('FJ2635', (.85, .65, .4), 12); w('FJ2636', (.5, .35), 13); w('FJ2638', (.5, .35), 14); w('FJ2637', (.45, .35), 15); w('FJ2640', (.45, .35), 16)   # lewe
w([(59, -155.5, 1233), (67, -154, 1226), (72.5, -153.5, 1215), (75.5, -153, 1204)], (.75, .4), 17, p0=(52, -156, 1234), kom='K'); w([(58.5, -163.5, 1191), (62.5, -162.5, 1186)], (.5, .35), 18, p0=(55.5, -165.5, 1194), kom='K')
for n, (p, d) in enumerate([((49, -139, 1247), 22), ((51, -148, 1241), 27), ((52, -154, 1236), 26), ((53, -160, 1229), 25), ((54, -164, 1222), 23), ((54, -166, 1214), 21), ((54, -167, 1206), 18), ((55, -166, 1198), 15), ((56, -163, 1190), 12), ((59, -158, 1184), 8)]): przegrodowa('g-miedzykomorowa-przednia', p, (-.62, .74, -.02-.035*n), d, n, .62-.02*n)
cx = sb('FJ2649'); cx = cx if np.linalg.norm(cx[0]-[34, -122, 1255]) < 8 else cx[::-1]
Q = np.vstack([wz('t-wiencowa-lewa', (34.2, -121.6, 1255.4)), cx[3:], [(49.5, -86.5, 1215), (46, -85, 1208.5), (43.5, -86.5, 1202), (45, -91, 1194.5), (48.5, -96.5, 1189), (51, -102, 1185)]]); Q = rowno(krzywa(gladz(Q, None, .6), 1.), 1.8); Q[1:] = po_powierzchni(Q[1:], SERCE, 1.1)
R.dodaj('g-okalajaca', Q, (1.6, 1.5, 1.4, 1.2, .95, .5), strona='S', zr='baza', p=2, widok=[125, 0], krok=2.)
w = lambda *a, **k: wien('g-okalajaca', *a, **k)
w([(55.5, -90.5, 1218.5), (61, -94, 1217), (68, -101.5, 1216), (73, -109, 1213.5), (76, -117, 1207), (77, -124, 1198), (76, -132, 1191.5), (75.5, -141, 1188.5)], (.95, .75, .4), 1, p0=(50, -88, 1222), kom='K')   # lewe komorowe (z odcinków bazy FJ2650–54, połączone)
w([(58, -92.5, 1206), (60.5, -97, 1199), (64, -104, 1191.5)], (.65, .4), 2, p0=(57, -91, 1218), kom='K'); w([(66, -100, 1205), (67.5, -106, 1196.5), (70, -113, 1190)], (.6, .35), 3, p0=(65, -98.5, 1216.5), kom='K')
w([(57, -100, 1241.5), (65, -101, 1235), (71.5, -105, 1226), (75, -110.5, 1217)], (.85, .45), 4, p0=(49, -102, 1246.5), kom='K')                                                  # przednia do brzegu lewego
w([(47, -89, 1249), (42.5, -80.5, 1256), (34, -75, 1260), (24, -73.5, 1262)], (.6, .35), 5, p0=(48.5, -97, 1242), snap='LA'); w([(46, -79.5, 1223), (40, -74, 1232), (32, -71.5, 1240)], (.6, .35), 6, p0=(49.5, -87, 1216), snap='LA'); w([(39, -115, 1261), (40.5, -108, 1268), (37, -99, 1271)], (.55, .35), 7, p0=(41, -116, 1253.5), snap='LA')   # przedsionkowe
# ═════════ T. PIERSIOWA WEWNĘTRZNA: 11–13 mm od brzegu mostka, tuż za chrząstkami, przed m. poprzecznym klatki
ITAP = [(31.6, -90, 1347.5), (33.3, -95.5, 1341), (33.3, -103, 1333), (32.8, -112, 1324), (32.2, -121, 1315), (31.6, -130, 1306.5), (31, -142, 1297), (30, -153, 1289), (29, -161.5, 1280), (28.6, -168.5, 1270), (28.8, -174, 1260), (29.5, -178, 1250), (30.3, -183, 1238.5), (31.3, -188, 1225), (32, -192.3, 1212.5), (32.6, -195.6, 1200), (32.4, -199, 1187), (31.8, -200.6, 1175), (31, -201.8, 1162)]
nac('t-piersiowa-wewnetrzna', ITAP, (1.7, 1.65, 1.6, 1.55, 1.5, 1.45, 1.4), p0=(29.6, -87.4, 1351.2), p=2, zr='baza', widok=[20, 5], krok=2.5)
ITA = oska(R.n[-1]); ita = lambda z: ITA[np.argmin(abs(ITA[:, 2]-z))]
BIF = ITA[-1]
def skora_y(x, z): h = SKO.promien((x, -300, z), (0, 1, 0)); return h[0][1]
def za_mostkiem(x, z):
    y = przod_od_srodka(x, z, MOSTEK); y = y if y == y else np.nanmean([przod_od_srodka(x+d, z+e, MOSTEK) for d in (-4, 0, 4) for e in (-3, 3)]); return y+1.3
def zakres(n, x):
    """z dolnego i górnego brzegu chrząstki n w płaszczyźnie x"""
    E = [e for d in (0, 2, 4, 6, 8) for e in przekroj(S(CHRZ[n-1]).m, (x+d, -180, 1200), (1, 0, 0))][:1]; return E[0][:, 2].min(), E[0][:, 2].max()
LUKA = {n: (zakres(n, 29)[0]+zakres(n+1, 29)[1])/2 for n in range(1, 7)}
# gg. przeszywające: 7 (obojczyk–I żebro + 6 przestrzeni), przez m. piersiowy większy do skóry; gałązka przyśrodkowa na przednią powierzchnię mostka
PP = [((35.5, -128, 1320.5), (38.5, -140, 1319.5), 1317.5)]+[None]*6
for n in range(7):
    z = 1318 if n == 0 else LUKA[n]; s = ita(z); x = s[0]-1.2 if n else 38.5; zz = z-(0 if n else 0)
    ys = skora_y(x, zz)
    A = list(PP[0][:2])+[(41, ys+8, 1316)] if n == 0 else [(x, (s[1]+ys)/2-1, zz), (x+.6, ys+7, zz-.4)][:2 if n < 6 else 1]
    P = nac('t-piersiowa-wewn--gg-przeszywajace', A+[(A[-1][0]+7, skora_y(A[-1][0]+7, zz-2.5)+4.6, zz-2.5), (A[-1][0]+16, skora_y(A[-1][0]+16, zz-6)+4.4, zz-6), (A[-1][0]+27, skora_y(A[-1][0]+27, zz-8)+4.4, zz-8)], (.75, .6, .35), p0=s, cz=n, S_=KOSCI if n else None, o=.8, wsp=1.)
    if n == 6: continue                                                                                             # tu już wyrostek mieczykowaty – bez gałązki przyśrodkowej
    q = A[-1]; xm = max(q[0]-22, 5) if n < 6 else q[0]-17; nac('t-piersiowa-wewn--gg-przeszywajace', [(q[0]-7, skora_y(q[0]-7, zz+1)+4.4, zz+1), (q[0]-14, skora_y(q[0]-14, zz+3)+(3.6 if n == 5 else 4.2 if n else 5.4), zz+3), (xm, skora_y(xm, zz+3)+(3 if n == 5 else 3.7 if n else 5), zz+3.5)][:3 if n < 6 else 1]+[(q[0]-8, skora_y(q[0]-8, zz-6)+2.2, zz-6)]*(n == 6), (.5, .35), od='t-piersiowa-wewn--gg-przeszywajace', p0=q, pcz=n, cz=10+n)
# gg. mostkowe: na tylną powierzchnię mostka, z drugostronnymi – sieć tylna mostka
MO = [1301, 1282, 1262, 1241, 1220, 1200, 1186]
for n, z in enumerate(MO):
    s = ita(z+3); P = [(x, za_mostkiem(x, z+d), z+d) for x, d in ((15, 1), (9.5, -1.2), (4.5, .8), (0, 0))]
    nac('gg-mostkowe', P, (.55, .4), p0=s, cz=n)
    if n < len(MO)-1: zd = MO[n+1]; nac('gg-mostkowe', [(x, za_mostkiem(x, zz), zz) for x, zz in ((8.4, z-6), (7.2, (z+zd)/2), (8.6, zd+5), (9.5, zd-.5))], (.42, .35), od='gg-mostkowe', p0=(9.5, za_mostkiem(9.5, z-1.2), z-1.2), pcz=n, cz=10+n)
# drobne gałęzie ku tyłowi: śródpiersiowe, grasicze (do powierzchni płatów grasicy), oskrzelowe
for n, (z, P) in enumerate([(1303, [(28.5, -121, 1300), (26.5, -115.5, 1297.5), (27, -110.5, 1296)]), (1291, [(28, -146.5, 1289), (25, -146.5, 1286), (21, -144.5, 1283)]), (1262, [(30.5, -168, 1259.5), (30, -165, 1256), (27.5, -164, 1252.5)]), (1238, [(33, -178, 1234.5), (33.5, -174.5, 1229.5), (31, -173.2, 1225)])]): nac('t-piersiowa-wewn--gg-srodpiersiowe', P, (.5, .35), p0=ita(z), cz=n)
for st, zn, pl in (('L', 1, 'Left lobe of thymus'), ('P', -1, 'Right lobe of thymus')):
    G = S(pl)
    for n, (z, c) in enumerate([(1310, (14, -124, 1309)), (1298, (14, -134, 1296)), (1284, (13, -142, 1281)), (1273, (10, -150, 1268))]):
        s = ita(z)*[zn, 1, 1]; q, _, nr = G.najblizej([np.array(c, float)*[zn, 1, 1]]); q = q[0]+nr[0]*.4; kon, _, n2 = G.najblizej([q+[-7*zn, -3, -5]]); m = s*.45+q*.55+[0, 2, 1.5]
        nac('gg-grasicze', [m, q, kon[0]+n2[0]*.4], (.6, .35), strona=st, pstr=st, p0=s, cz=n, lustro=False, osie=AOS)
nac('t-piersiowa-wewn--gg-oskrzelowe', [(29.5, -105.5, 1329.5), (24, -101.2, 1328), (19.3, -96.3, 1326.5), (14.5, -92.5, 1323.5), (12.4, -90, 1318)], (.55, .4), p0=(33, -104, 1332), lustro=False, S_=S('Trachea'), o=.7, osie=[(oska(szuk('t-szyjna-wspolna')[0]), 4), (oska(szuk('t-podobojczykowa')[0]), 4.3)])
P = nac('t-piersiowa-wewn--gg-oskrzelowe', [(-30, -106, 1328), (-24, -103, 1322), (-17.5, -97.5, 1314), (-15, -93, 1305), (-16.5, -92, 1296), (-20.5, -91, 1287), (-27, -89.5, 1279.5)], (.6, .5, .35), p0=(-33, -104, 1332), pstr='P', strona='P', S_=Pow(['Trachea', 'Right main bronchus proper', 'Superior vena cava']), o=.7) if False else None
R.dodaj('t-piersiowa-wewn--gg-oskrzelowe', po_powierzchni(rowno(krzywa(np.vstack([lus(wz('t-piersiowa-wewnetrzna', (33, -104, 1332))), [(-29.5, -101, 1328), (-24, -98, 1321), (-17.5, -95.5, 1313), (-14.5, -92, 1304), (-15.5, -91.5, 1296), (-20.5, -91, 1287), (-27, -89.5, 1279.5)]]), 1.5), 2.), Pow(['Trachea', 'Right main bronchus proper', 'Superior vena cava']), .7), (.6, .5, .35), strona='P')
# t. osierdziowo-przeponowa: z n. przeponowym, przed korzeniem płuca, po bocznej powierzchni osierdzia do przepony
OSI = Pow(['Wall of ventricle', 'Wall of left atrium', 'Wall of right atrium', 'Pulmonary trunk', 'Superior vena cava', 'Left pulmonary artery', 'Right pulmonary artery'])
def prz_gora(x, y): h = PRZ.promien((x, y, 1260), (0, 0, -1)); return h[0][2]
opl = [(34.5, -120, 1307), (38.5, -122, 1296), (44, -124.5, 1284), (47, -128, 1272), (53, -131, 1259), (65, -132, 1246), (76, -132, 1232), (82, -132.5, 1217), (82.5, -134, 1201), (79, -137, prz_gora(79, -137)+3)]
nac('t-osierdziowo-przeponowa', opl, (.95, .85, .75, .6), p0=ita(1316), lustro=False, S_=OSI, o=3., p=3, widok=[70, 5])
OPL = oska(R.n[-1])
R.dodaj('t-osierdziowo-przeponowa', po_powierzchni(rowno(krzywa(np.vstack([lus(ita(1316)), [(-33.5, -119, 1305), (-31, -117.5, 1293), (-31.5, -115.5, 1280), (-38, -116.5, 1267), (-41, -120, 1250), (-41.5, -123.5, 1232), (-41, -126, 1214), (-39, -128, 1197), (-39, -131, prz_gora(-39, -131)+3)]]), 1.5), 2.), OSI, 3.), (.95, .85, .75, .6), strona='P', p=3, widok=[-70, 5])
OPP = oska(R.n[-1])
def osie_gal(st, OP, zn):
    for n, (z, P) in enumerate([(1262, [(0, -9, -3), (-3, -17, -8)]), (1236, [(0, -10, -4), (-1, -19, -5), (-5, -27, -9)]), (1222, [(0, 9, -5), (-3, 17, -11)]), (1200, [(-1, -10, -3), (-4, -19, -5)])]):
        s = OP[np.argmin(abs(OP[:, 2]-z))]; nac('t-osierdziowo-przeponowa', [s+np.array(d)*[zn, 1, 1] for d in P], (.5, .35), od='t-osierdziowo-przeponowa', strona=st, pstr=st, p0=s, cz=1+n, S_=OSI, o=2.6, lustro=False)
    e = OP[-1]
    for n, D in enumerate([[(5, -8), (9, -17), (11, -27)], [(7, 6), (15, 11), (24, 14)], [(-4, -10), (-10, -20)]]):
        nac('t-osierdziowo-przeponowa', [(e[0]+a*zn, e[1]+b, prz_gora(e[0]+a*zn, e[1]+b)+.9) for a, b in D], (.55, .35), od='t-osierdziowo-przeponowa', strona=st, pstr=st, p0=e, cz=5+n, lustro=False)
osie_gal('L', OPL, 1); osie_gal('P', OPP, -1)
# t. mięśniowo-przeponowa: za chrząstkami 7.–10., na przyczepach przepony
SCI = Pow(list(CHRZ)+list(ZEB), lekko=9000); mp = bo('mp'); MP = [(36, -201.2, 1148), (43, -199.8, 1133)]+[tuple(p) for p in mp[(mp[:, 0] > 48)][::4] if p[1] < -112]
nac('t-miesniowo-przeponowa', MP, (1.15, 1, .85, .6), p0=BIF, S_=SCI, o=1.5, p=3, zr='baza', widok=[40, -5]); MPO = oska(R.n[-1])
def prz_zew(p, dz, o=.8):
    """punkt na zewnętrznej (górnej) powierzchni przepony nad punktem p, w tym samym kierunku od środka"""
    c = np.array([25, -110, p[2]+dz]); k = np.array([p[0]-25, p[1]+110, 0]); k = k/np.linalg.norm(k); h = PRZ.promien(c, k); return h[-1]+k*o if len(h) else p+[0, 0, dz]
def sciana(p, dz, gl=4.5, skret=0.):
    """punkt w ścianie brzucha: gl mm w głąb od wewnętrznej powierzchni m. skośnego zewnętrznego"""
    c = np.array([15, -110, p[2]+dz]); k = np.array([p[0]-15, p[1]+110, 0]); a = np.radians(skret); k = np.array([k[0]*np.cos(a)-k[1]*np.sin(a), k[0]*np.sin(a)+k[1]*np.cos(a), 0]); k /= np.linalg.norm(k); h = EO.promien(c, k); return h[0]-k*gl if len(h) else p+[0, 0, dz]
for n, f in enumerate((.23, .43, .66, .88)): p = MPO[int(f*(len(MPO)-1))]; nac('t-miesniowo-przeponowa', [prz_zew(p, 9), prz_zew(p, 20), prz_zew(p, 32)], (.6, .35), od='t-miesniowo-przeponowa', p0=p, cz=1+n, S_=SCI, o=.7)
for n, f in enumerate((.35, .72, .97)): p = MPO[int(f*(len(MPO)-1))]; nac('t-miesniowo-przeponowa', [sciana(p, -9), sciana(p, -20, 4.5, 5), sciana(p, -31, 4.5, 9)], (.6, .35), od='t-miesniowo-przeponowa', p0=p, cz=5+n)
# t. nabrzuszna górna: przez trójkąt mostkowo-żebrowy, na tylną powierzchnię m. prostego do pępka
EPS = [(28.5, -202.6, 1154), (26, -203, 1145), (25.2, -203.8, 1135), (26, -204.6, 1122), (28, -204.6, 1106), (30.5, -203.6, 1090), (32.5, -202, 1074), (33.8, -200, 1057), (34, -198, 1040), (33, -196, 1024)]
nac('t-nabrzuszna-gorna', EPS, (1.25, 1.15, 1, .85, .6), p0=BIF, p=2, zr='baza', widok=[12, 0]); w = lambda P, r, cz, p0, **k: nac('t-nabrzuszna-gorna', P, r, od='t-nabrzuszna-gorna', p0=p0, cz=cz, **k)
w([(34, -205, 1112), (41, -206, 1099), (46, -206, 1083)], (.7, .4), 1, (27.5, -204.6, 1112)); w([(24, -204.5, 1078), (18.5, -204.5, 1066), (16, -203, 1050)], (.65, .4), 2, (31.5, -203, 1086)); w([(41, -202.5, 1052), (47.5, -203, 1038), (51, -202.5, 1022)], (.65, .4), 3, (33.4, -201, 1065))
w([(19, -206, 1150), (12, -207.4, 1156), (4, -208.6, 1157)], (.5, .35), 4, (25.6, -203.4, 1140))                      # przed wyrostkiem mieczykowatym
w([(29, -200.5, 1163.5), (30, -192, 1170.5), (32.5, -181, 1175)], (.45, .35), 5, (29.5, -202, 1158))
nac('t-nabrzuszna-gorna', [(-18, -202, 1112), (-8, -199, 1116), (-3, -190, 1124), (-3, -178, 1131)], (.5, .35), od='t-nabrzuszna-gorna', p0=(-27.5, -204.6, 1112), pstr='P', cz=6, strona='P') if any(c['id'] == 't-nabrzuszna-gorna' and c['str'] == 'P' for c in R.n) else R.dodaj('t-nabrzuszna-gorna', krzywa(np.vstack([lus(wz('t-nabrzuszna-gorna', (27, -204.6, 1112), cz=0)), [(-18, -202, 1112), (-8, -199, 1116), (-3, -190, 1124), (-3, -178, 1131)]]), 1.5), (.5, .35), od='t-nabrzuszna-gorna', cz=6, strona='P')   # do więzadła sierpowatego (tylko prawa)

# ═════════ TT. MIĘDZYŻEBROWE: wzdłuż dolnych brzegów żeber (krawędź liczona z siatki)
D = {n: zebro(n)['dol'] for n in range(1, 13)}; G = {n: zebro(n)['gora'] for n in range(1, 13)}; L = {n: luk(D[n])[-1] for n in D}; LG = {n: luk(G[n])[-1] for n in G}
CD, CG = {}, {}
for n in range(1, 8): v, _ = siatka(CHRZ[n-1]); q = pas(CHRZ[n-1], v[np.argmax(v[:, 0])]); CD[n], CG[n] = q['dol'], q['gora']
KON = 20.                                                                                                           # zespolenie z gałęzią przednią: tyle mm przed końcem kostnego żebra
gl = lambda t: np.clip(t, 0, 1)**2*(3-2*np.clip(t, 0, 1))
def zeb_dol(n, a, b, krok=9.):
    """dolny brzeg żebra n od a do b mm; przyśrodkowo od kąta tętnica leży niżej, w środku przestrzeni"""
    s = np.arange(a, b+.1, krok); P = przy(D[n], s); P[:, 2] -= 7.5*(1-gl((s-14)/46)); P[:, 2] -= 1.5*gl((s-L[n]*.82)/(L[n]*.12)); return P
def po_trzonie(zn, z0, z1, H, P0):
    """po powierzchni trzonów od aorty do dolnego brzegu głowy żebra: zn=+1 lewa, −1 prawa (przed trzonem, za przełykiem)"""
    f = lambda z: KRG.promien((0, -160, z), (0, 1, 0))[0][1]; yc = lambda z: f(z)+17
    a0 = np.arctan2(P0[1]-yc(z0), P0[0]); a1 = np.arctan2(H[1]-yc(z1), H[0]); a1 = a1 if zn > 0 else (a1-2*np.pi if a1 > 0 else a1)
    a0 = min(a0+.35, -.5) if zn > 0 else a0-.25; W = []
    if zn > 0 and (a1 < a0+.15 or z0 > 1240): return []
    for t in np.linspace(0, 1, 3 if zn > 0 else 6)[:-1]:
        a, z = a0+(a1-a0)*t, z0+(z1-z0)*gl(t*.55+.15 if zn < 0 else t); k = np.array([np.cos(a), np.sin(a), 0]); c = np.array([0, yc(z), z]); h = KRG.promien(c+k*70, -k)
        if len(h): W.append(h[0]+k*1.7)
    return W
AZ = {3: 1284, 4: 1276, 5: 1262, 6: 1243, 7: 1220.5, 8: 1196, 9: 1171.5, 10: 1144, 11: 1115}                       # poziom odejścia z aorty (górne niżej niż ich przestrzeń)
MZ = {}
for st, zn in (('L', 1), ('P', -1)):
    M = np.array([zn, 1, 1.])
    for n in range(3, 12):
        P0 = wz('aorta-piersiowa', (15, -70, AZ[n])); P0 = PIE[np.argmin(abs(PIE[:, 2]-AZ[n]))]; b = zeb_dol(n, 10, L[n]-KON if n < 10 else L[n]-3); H = b[0]*M
        T = po_trzonie(zn, P0[2], H[2]-1, H, P0); kon = []
        if n == 3 and zn > 0: T = [(23.4, -54.5, 1287), (22.8, -51, 1292), (22.2, -50.8, 1299), (22, -52.5, 1306), (22.2, -52.5, 1312)]                   # z tylnego obwodu aorty, ku górze po głowach żeber
        if n >= 10: e = b[-1]; kon = [sciana(e, (-4.2 if n == 10 else -5)*j, 5., -7*j)*M for j in range(1, 6 if n == 10 else 7)]                  # XI kończy się nad t. podżebrową
        r = (1.45, 1.35, 1.25, 1.1, .8) if n > 3 else (1.35, 1.25, 1.1, .75)
        Q = nac('tt-miedzyzebrowe-tylne', T+list(b*M)+kon, r, p0=P0, strona=st, cz=n, S_=KOSCI if zn > 0 else KOSCI_P, o=1.5, p=2, lustro=False, zr='baza' if n > 3 else 'wlasne', krok=3., widok=[150*zn, 8], osie=AOS if n == 4 and zn > 0 else None)
        MZ[st, n] = Q
        if n < 10:                                                                                                  # gałąź poboczna do górnego brzegu niższego żebra
            u = lambda f, w: przy(D[n], f*L[n])*(1-w)+przy(G[n+1], f*LG[n+1])*w
            nac('tt-miedzyzebrowe-tylne', [u(.40, .3)*M, u(.45, .7)*M]+[u(f, 1)*M for f in np.linspace(.5, 1-KON/LG[n+1], 9)], (.7, .55, .4), od='tt-miedzyzebrowe-tylne', pstr=st, pcz=n, p0=przy(D[n], .34*L[n])*M, strona=st, cz=20+n, lustro=False, krok=3.)
# ═════════ gałęzie grzbietowe i rdzeniowe (od każdej t. międzyżebrowej tylnej)
def grzbietowa(n, V, rod='tt-miedzyzebrowe-tylne', pcz=None):
    q = zeb_dol(n, 10, 20, 5.); dy = float(np.interp(22, D[n][:12, 0], D[n][:12, 1]))+42; zg = {n: q[0][2]-1.5}[n]
    s = V[np.argmin(np.linalg.norm(V-[21.5, -40+dy, zg], axis=1))]; o = lambda x, y, z: (x, y+dy, zg+z)
    nac('g-grzbietowa', [o(21.5, -31, -.5), o(22.5, -22, -1.5)]+za_koscia([o(28.5, -14.5, -3.5), o(24, -6, -6.5), o(14, -2.2, -9.5), o(6.5, 2.5, -13)]), (.85, .7, .35), p0=s, od=rod, pcz=pcz, cz=n, S_=KOSCI, o=1.)
    nac('g-grzbietowa', za_koscia([o(35, -14.5, -4), o(43, -12.5, -5.5), o(51, -9, -7.5), o(57, -4, -10), o(60.5, 1, -13)]), (.6, .35), od='g-grzbietowa', pcz=n, p0=o(28.5, -14.5, -3.5), cz=20+n, S_=KOSCI, o=1.)
    nac('g-rdzeniowa', [o(15.5, -31, .3), o(9.5, -32.5, 1), o(6, -34.5, 5), o(4, -36, 12)], (.55, .35), p0=o(21.5, -32, -.5), pcz=n, cz=n, w_kosci=True, S_=KRG, o=.8); nac('g-rdzeniowa', [o(5.5, -30.5, -2), o(4, -28.5, -8)], (.4, .35), od='g-rdzeniowa', pcz=n, p0=o(9.5, -32.5, 1), cz=20+n, w_kosci=True, S_=KRG, o=.8)
for n in range(3, 12): grzbietowa(n, MZ['L', n], pcz=n)
# t. podżebrowa: pod XII żebrem, przed m. czworobocznym lędźwi, dalej między mm. brzucha
for st, zn in (('L', 1), ('P', -1)):
    M = np.array([zn, 1, 1.]); P0 = PIE[np.argmin(abs(PIE[:, 2]-1097))]; b = zeb_dol(12, 8, L[12]-1, 8.)+[0, -1.2, 0]; e = b[-1]
    nac('t-podzebrowa', po_trzonie(zn, P0[2], b[0][2], b[0]*M, P0)+list(b*M)+[sciana(e, -9.5*j, 5., -11*j)*M for j in range(1, 7)], (1.4, 1.3, 1.15, .95, .6), p0=P0, strona=st, S_=KOSCI if zn > 0 else KOSCI_P, o=1.5, p=2, lustro=False, zr='baza', krok=3., widok=[150*zn, 0])
grzbietowa(12, oska(szuk('t-podzebrowa', 'L')[0]), 't-podzebrowa')                                                    # s. 364: t. podżebrowa odpowiada tt. międzyżebrowym
# gg. międzyżebrowe przednie: po dwie w sześciu górnych przestrzeniach (górna silniejsza), 7.–10. z t. mięśniowo-przeponowej
for n in range(1, 7):
    zd, zu = zakres(n, 31)[0], zakres(n+1, 31)[1]; a = CD[n][::-1]; a = a[a[:, 0] > ita(zd)[0]+6][::2]; e = przy(D[n], [L[n]-12, L[n]-KON]); e[:, 2] -= 1.5; a = a[np.linalg.norm(a-e[0], axis=1) > 9]
    nac('gg-miedzyzebrowe-przednie', list(a)+list(e), (.95, .85, .7), p0=ita(min(zd+1, LUKA[n]+2)), cz=n, S_=SCI, o=1.1, wyg=1.2, krok=2.5)
    a = CG[n+1][::-1]; a = a[a[:, 0] > ita(zu)[0]+6][::2]; e = przy(G[n+1], [LG[n+1]-12, LG[n+1]-KON]); a = a[np.linalg.norm(a-e[0], axis=1) > 9]; a = a[a[:, 0] < e[0][0]-4]
    nac('gg-miedzyzebrowe-przednie', list(a)+list(e), (.75, .65, .5), p0=ita(max(zu-1.5, BIF[2]+2)), cz=10+n, S_=SCI, o=1.1, wyg=1.2, krok=2.5)
for n, f in ((7, .47), (8, .66), (9, .83)):
    p = MPO[int(f*(len(MPO)-1))]; E = MZ['L', n][-1] if n < 10 else przy(D[10], L[10]-10); t = przy(D[n], [L[n]-1, L[n]-10]) if n < 10 else przy(D[10], [L[10]-1]); t[:, 2] -= 1.5; m = p*.5+t[0]*.5; c = np.array([15, -110, m[2]]); k = m-c; k /= np.linalg.norm(k); m = m+k*3
    nac('gg-miedzyzebrowe-przednie', [m]+list(t[-1:])+[E], (.8, .6), od='t-miesniowo-przeponowa', p0=p, cz=n, S_=SCI, o=.9)
nac('gg-miedzyzebrowe-przednie', [(115.5, -115, 1010), MZ['L', 10][np.argmin(abs(MZ['L', 10][:, 2]-1019)+(MZ['L', 10][:, 1] > -100)*99)]], (.7, .55), od='t-miesniowo-przeponowa', p0=MPO[-3], cz=10)

# ═════════ gałęzie trzewne aorty piersiowej
TCH = Pow(['Trachea', 'Left main bronchus', 'Right main bronchus proper']); PRZEL = Pow(['Esophagus'])
AOo = [(PIE, R.n[2]['r'])]; pie = lambda z: PIE[np.argmin(abs(PIE[:, 2]-z))]
nac('gg-oskrzelowe', [(17, -66, 1284), (10.5, -72.5, 1285), (3, -76.2, 1287.5), (-6, -75.8, 1287), (-13, -73.5, 1281.5), (-20, -71.8, 1274), (-25, -70.3, 1264), (-31, -69.5, 1252), (-38, -66, 1238)], (.85, .75, .6, .4), p0=pie(1281), strona='P', S_=Pow(['Trachea', 'Right main bronchus proper', 'Esophagus']), o=.8, zr='baza', p=3, widok=[190, 5])
nac('gg-oskrzelowe', [(-36, -74, 1277), (-45, -74.5, 1281), (-54, -73, 1283)], (.5, .35), od='gg-oskrzelowe', pstr='P', p0=(-20, -72, 1274), strona='P', cz=1, S_=TCH, o=.7)
nac('gg-oskrzelowe', [(27, -69.5, 1271), (31, -70, 1267), (37.5, -66.5, 1261.5), (44, -65.5, 1256.5), (50, -64.5, 1251), (54.5, -63, 1244.5)], (.9, .8, .6, .4), p0=pie(1274), S_=TCH, o=.8, lustro=False, p=3, widok=[170, 5])
nac('gg-oskrzelowe', [(33.5, -68, 1258.5), (37.5, -67, 1250), (42, -66, 1242)], (.65, .5, .35), od='gg-oskrzelowe', pstr='L', p0=(31, -69.5, 1267), cz=1, S_=TCH, o=.8, lustro=False)
prl = os_z_siatki('FJ2563', start=(5, -94, 1388))[0]['os']
for n, (za, zc) in enumerate([(1268, 1254), (1245, 1231), (1222, 1208), (1199, 1186), (1174, 1162)]):
    s = pie(za); c = prl[np.argmin(abs(prl[:, 2]-zc))]; q, _, nn = PRZEL.najblizej([c+[7, 3, 0], c+[5, -7, -4], c+[-3, -8, -9], c+[3, -8, -14]] if n < 4 else [c+[8, -2, 0], c+[7, -8, -5], c+[-1, -9, -9], c+[5, -9, -13]]); q = q+nn*.5; k = c-s; k[2] = 0; k /= np.linalg.norm(k); m = s+k*12+[0, -2, -(za-zc)*.45] if n < 4 else np.array([13, -92, 1167])
    nac('gg-przelykowe', [m, q[0], q[1], q[2]], (.7, .55, .35), p0=s, strona='S', cz=n, S_=PRZEL, o=.5, p=3, zr='baza' if n in (0, 1, 2) else 'wlasne'); nac('gg-przelykowe', [q[3]], (.45, .35), od='gg-przelykowe', p0=q[1], pcz=n, strona='S', cz=10+n)
for n, (z, P) in enumerate([(1278, [(31, -71.5, 1279.5), (35, -74.5, 1283), (35.5, -78, 1288)]), (1252, [(31, -67, 1250), (35, -69.5, 1246), (37, -68.5, 1241)]), (1210, [(26, -78, 1206), (29, -81, 1201), (28.5, -82, 1195)]), (1182, [(23, -87, 1178), (26, -90, 1172), (25.5, -91, 1167)])]): nac('gg-srodpiersiowe', P, (.5, .35), p0=pie(z), strona='S', cz=n); nac('gg-srodpiersiowe', [(P[1][0]+5, P[1][1]-.5, P[1][2]+2.5)], (.4, .35), od='gg-srodpiersiowe', p0=P[1], pcz=n, strona='S', cz=10+n)
LAS = Pow(['Wall of left atrium', 'Wall of ventricle'])
for n, (z, P) in enumerate([(1240, [(20, -70, 1236), (22, -70, 1229), (27, -73, 1221), (31, -79, 1213)]), (1224, [(24, -74, 1219), (29.5, -77, 1212), (37, -81.5, 1205), (42, -86, 1197)]), (1204, [(19, -83, 1199), (20, -90, 1193), (25, -95, 1187)])]): nac('gg-osierdziowe', P, (.55, .35), p0=pie(z), strona='S', cz=n, S_=LAS, o=2., p=3); nac('gg-osierdziowe', [np.array(P[1])*.4+np.array(P[2])*.6+[-3, -3, -7], np.array(P[2])+[-6, -5, -13]], (.4, .35), od='gg-osierdziowe', p0=P[1], pcz=n, strona='S', cz=10+n, S_=LAS, o=2.)
# tt. przeponowe górne: na górnej powierzchni części lędźwiowej przepony
def prz_tyl(x, z, o=.9): h = PRZ.promien((x, -20, z), (0, -1, 0)); return (x, h[0][1]+o, z) if len(h) else (x, -90, z)
nac('tt-przeponowe-gorne', [prz_tyl(24, 1144), prz_tyl(34, 1151), prz_tyl(45, 1155), prz_tyl(58, 1158), prz_tyl(70, 1158)], (.85, .7, .4), p0=pie(1136), p=3, lustro=False, widok=[165, 25])
nac('tt-przeponowe-gorne', [prz_tyl(43, 1142), prz_tyl(53, 1135), prz_tyl(62, 1126)], (.55, .35), od='tt-przeponowe-gorne', pstr='L', p0=(34, -88, 1151), cz=1, lustro=False)
nac('tt-przeponowe-gorne', [prz_tyl(-2, 1139), prz_tyl(-12, 1147), prz_tyl(-24, 1154), prz_tyl(-38, 1159), prz_tyl(-52, 1161)], (.85, .7, .4), p0=pie(1133), strona='P', p=3, widok=[195, 25])
nac('tt-przeponowe-gorne', [prz_tyl(-32, 1146), prz_tyl(-42, 1138), prz_tyl(-50, 1128)], (.55, .35), od='tt-przeponowe-gorne', pstr='P', p0=(-24, -80, 1154), strona='P', cz=1)

# ═════════ PIEŃ TARCZOWO-SZYJNY: przy przyśrodkowym brzegu m. pochyłego przedniego
RSUB = (31, -87, 1352.6)
nac('pien-tarczowo-szyjny', [(31, -90.6, 1356.4), (30.8, -92.4, 1359.6), (30.4, -93.4, 1363)], (2.4, 2.3, 2.2), p0=RSUB, p=2, zr='baza', krok=1.5, widok=[25, 5])
nac('t-tarczowa-dolna', [(29.2, -93.6, 1368.5), (27.4, -93.2, 1376), (25.9, -93, 1383.5), (24.2, -93.4, 1389.6), (21.2, -95, 1392.4), (17.6, -97, 1391), (15.2, -98.2, 1387), (14.2, -98.4, 1382.5)], (1.75, 1.6, 1.45, 1.2, .8), p0=(30.4, -93.4, 1363), p=2, krok=1.8, widok=[60, 5])
w = lambda P, r, cz, p0: nac('t-tarczowa-dolna', P, r, od='t-tarczowa-dolna', p0=p0, cz=cz)
w([(13.4, -98.6, 1378), (13.5, -98.9, 1373), (13.6, -99, 1368.3)], (.7, .4), 1, (14.2, -98.4, 1382.5)); w([(15.5, -99.8, 1393), (14.8, -101.6, 1398), (14.2, -103, 1402)], (.7, .4), 2, (17, -97.3, 1390.5)); w([(15.4, -100.8, 1385), (15, -104, 1381.5), (13.8, -107.5, 1378)], (.65, .4), 3, (15.8, -98, 1388.4))
nac('t-krtaniowa-dolna', [(14.8, -95.8, 1392.4), (12.2, -92.6, 1395), (9.4, -90.9, 1399), (7.8, -91.4, 1404), (7.6, -94.6, 1407.6), (8.3, -100, 1408), (8.3, -104.4, 1407.5)], (.7, .55, .4), p0=(17.6, -97, 1391), p=3, widok=[150, 5])
nac('t-szyjna-wstepujaca', [(29.4, -94.6, 1374.5), (28, -94.8, 1382), (26.4, -93, 1391), (25.8, -91.4, 1400), (26.6, -89.4, 1410), (27.2, -88.2, 1420), (27, -88.6, 1430), (26.2, -90, 1441), (24.6, -92, 1452), (22.8, -92.6, 1462), (20.6, -92.6, 1472)], (.95, .8, .65, .4), p0=(29.3, -93.6, 1368), S_=Pow(['Left scalenus anterior', 'Left longus capitis', 'Third cervical vertebra', 'Fourth cervical vertebra', 'Fifth cervical vertebra', 'Sixth cervical vertebra', 'Atlas', 'Axis']), o=.9, p=3, widok=[40, 0])
for n, (p, P) in enumerate([((26.4, -93, 1391), [(29, -91.5, 1393.5), (32, -88.8, 1395)]), ((27, -88.5, 1419), [(24.5, -85.5, 1422.5), (20, -81.2, 1424)])]): nac('t-szyjna-wstepujaca', P, (.45, .35), od='t-szyjna-wstepujaca', p0=p, cz=1+n)
LOP = Pow(['Left scapula', 'Left clavicle'], lekko=14000)
nac('t-nadlopatkowa', [(33.6, -97.6, 1359), (39.5, -99.6, 1357), (47, -101.4, 1355), (57, -102, 1353), (67.5, -100, 1350.6), (78, -93, 1347.6), (88, -82.5, 1343), (96.5, -72.5, 1337), (103.5, -64, 1330), (108.5, -57.8, 1324), (112.5, -52.2, 1319.6), (121, -48.6, 1317), (130.5, -47.8, 1315.8), (138, -48.6, 1313.4), (140, -47, 1307.5), (135.5, -43.6, 1306), (128, -39, 1311)], (1.6, 1.45, 1.3, 1.1, .8, .5), p0=(30.8, -92.4, 1359.6), S_=LOP, o=1.4, wyg=2.2, p=2, zr='baza', widok=[25, 45])
w = lambda P, r, cz, p0, **k: nac('t-nadlopatkowa', P, r, od='t-nadlopatkowa', p0=p0, cz=cz, **k)
w([(137, -44, 1298), (130, -39, 1289), (120, -32, 1280), (109, -23.5, 1270), (100, -16, 1258)], (.75, .4), 1, (140, -47, 1307.5), S_=LOP, o=1.4)      # w dole podgrzebieniowym
w([(110, -46, 1321), (101, -38, 1323), (90, -30, 1325)], (.7, .4), 2, (113, -52, 1319.4), S_=LOP, o=1.4)                                                    # do m. nadgrzebieniowego
w([(107, -61, 1340), (118, -52.5, 1345.5), (130, -48.5, 1350), (142, -48.5, 1353), (151, -51, 1352.5), (157, -55, 1350.5)], (.7, .4), 3, (100, -68.5, 1333.6), S_=LOP, o=1.5, wyg=1.6)            # gałąź barkowa
nac('t-poprzeczna-szyi', [(33.2, -98.2, 1364.8), (38.5, -100, 1365.6), (45, -99.2, 1366), (51.8, -96.2, 1366.8), (57.5, -91.6, 1367)], (1.55, 1.45, 1.4), p0=(30.4, -93.4, 1363), p=2, zr='baza', widok=[45, 25])
nac('t-poprzeczna-szyi--g-powierzchowna', [(57.6, -86.5, 1370), (55, -80.5, 1376), (50, -73.5, 1384), (45.2, -67.5, 1394), (41, -61.5, 1404), (35.5, -54, 1412.5), (29.5, -51, 1417), (24.6, -52.2, 1414.6)], (1.05, .85, .5), p0=(57.5, -91.6, 1367), p=3, zr='baza', widok=[110, 15])
nac('t-poprzeczna-szyi--g-powierzchowna', [(63.5, -72, 1373), (64.5, -58, 1370.5), (62.5, -44, 1364), (58, -31, 1355), (52, -21.5, 1341), (47, -16, 1322)], (.8, .6, .4), od='t-poprzeczna-szyi--g-powierzchowna', p0=(57.2, -85, 1371.4), cz=1)
nac('t-poprzeczna-szyi--g-gleboka', [(60.6, -87, 1366.9), (62.8, -80, 1366.3), (63.8, -69.5, 1364), (62.8, -57, 1359), (63, -46, 1351.5), (66, -37.6, 1342), (66.8, -31.5, 1331), (62.8, -24.5, 1322), (59.4, -18.4, 1311), (56.4, -14.6, 1299), (55.6, -11.4, 1285), (56.8, -8.4, 1270), (59.4, -6.4, 1254), (62.8, -4, 1239), (67.6, -1.6, 1225), (73.4, -.9, 1211), (79.6, -1.2, 1199), (86, -2.4, 1190), (92.5, -4.6, 1185), (99, -8, 1182.5)], (1.3, 1.2, 1, .8, .45), p0=(57.5, -91.6, 1367), S_=Pow(['Left scapula'], lekko=14000), o=1.2, p=2, zr='baza', widok=[165, 10])
for n, (p, P) in enumerate([((60, -19, 1312), [(53, -17.5, 1312), (45, -14.5, 1316), (37, -11.5, 1322)]), ((57, -8.4, 1270), [(49.5, -5.5, 1267), (41, -2.5, 1268), (32, -.5, 1272)]), ((70, -1.4, 1218), [(62, -1.5, 1222), (53, -.5, 1229)])]): nac('t-poprzeczna-szyi--g-gleboka', P, (.6, .35), od='t-poprzeczna-szyi--g-gleboka', p0=p, cz=1+n)

# ═════════ PIEŃ ŻEBROWO-SZYJNY: z tylnego obwodu, łukiem ku górze; dzieli się przed szyjką I żebra
SZY = Pow(['Left first rib', 'Left second rib', 'First thoracic vertebra', 'Second thoracic vertebra', 'Seventh cervical vertebra', 'Sixth cervical vertebra', 'Fifth cervical vertebra', 'Fourth cervical vertebra'], lekko=14000)
nac('pien-zebrowo-szyjny', [(36.6, -82.4, 1361.8), (35.6, -79.2, 1364), (33.6, -77, 1363.4)], (1.8, 1.7, 1.6), p0=(37, -85.6, 1357), S_=SZY, o=1.8, p=2, krok=1.5, widok=[60, 25])
PZS = oska(R.n[-1])[-1]
nac('t-szyjna-gleboka', [(32, -75.4, 1368.4), (31.4, -71, 1373), (31.2, -65.6, 1378), (29.4, -62, 1383), (25, -61.4, 1389.5), (20.6, -60.4, 1398), (17, -58.6, 1408), (15.8, -57.6, 1418), (16.8, -58.4, 1428), (18.6, -58.8, 1438), (19, -57.6, 1448)], (1.15, 1, .8, .45), p0=PZS, S_=SZY, o=1.2, p=3, zr='baza', widok=[140, 10])
for n, (p, P) in enumerate([((20.6, -60.4, 1398), [(17.5, -57.5, 1390), (15, -52, 1378), (13.5, -45, 1364), (13, -39, 1350)]), ((16, -57.8, 1420), [(20.4, -61.6, 1426.6)]), ((22, -61, 1395), [(21, -53, 1402), (17.5, -49.5, 1411)])]): nac('t-szyjna-gleboka', P, (.6, .35), od='t-szyjna-gleboka', p0=p, cz=1+n, S_=SZY, o=1.)
b = przy(D[2], np.arange(30, L[2]-KON, 9)); b[:, 2] -= 3.5*(1-gl((np.arange(30, L[2]-KON, 9)-30)/35))
nac('t-miedzyzebrowa-najwyzsza', [(31.4, -76.6, 1358.4), (30, -73.4, 1352.4), (31, -69, 1345), (35, -66.4, 1340)]+list(b[1:]), (1.3, 1.2, 1.05, .7), p0=PZS, S_=KOSCI, o=1.4, p=2, zr='baza', krok=2.5, widok=[150, 15])
b = przy(D[1], np.arange(24, L[1]-14, 8)); nac('t-miedzyzebrowa-najwyzsza', [(33.5, -76.5, 1352.4)]+list(b), (.95, .8, .55), od='t-miedzyzebrowa-najwyzsza', p0=(30.4, -74.4, 1354), cz=1, S_=KOSCI, o=1.2, zr='baza', krok=2.5)

grzbietowa(2, oska(szuk('t-miedzyzebrowa-najwyzsza', 'L')[0]), 't-miedzyzebrowa-najwyzsza', 0)                              # s. 318: gałęzie grzbietowe t. międzyżebrowej najwyższej
# ═════════ KRĄŻENIE MAŁE (s. 238–239): pień płucny – najpierw przed aortą wstępującą, potem po jej lewej stronie, podział pod łukiem aorty; prowadzi krew żylną (krew='zylna' → barwa niebieskofioletowa)
ZYL = dict(krew='zylna', kol=1, strona='S', krok=3.); PLU = json.load(open(T3+'/podglad/klatka_plucne.json'))                        # osie: klatka_plucne_osie.py
PNP = R.dodaj('pien-plucny', [(26.5, -149.5, 1246), (28.2, -147.5, 1254), (29.2, -143.5, 1262.5), (29.6, -137, 1270.5), (29.2, -129.5, 1277), (27.2, -121.5, 1281.3), (22.5, -114, 1282.3)], (13.6, 14.4, 13.9, 13.5, 13, 12.3, 11.7), zr='baza', p=1, widok=[25, 10], **ZYL)
PNP_L = PNP[np.argmin(np.linalg.norm(PNP-[28.4, -125.5, 1279.6], axis=1))]
OMIN = [(oska(c)*[zn, 1, 1], np.array(c['r'])+1.2) for c in R.n for zn in ((1, -1) if c['str'] == 'L' and c.get('lustro', True) else (1,)) if c['id'] in ('t-piersiowa-wewnetrzna', 't-osierdziowo-przeponowa', 'tt-miedzyzebrowe-tylne', 't-miedzyzebrowa-najwyzsza', 'gg-miedzyzebrowe-przednie', 'aorta-piersiowa', 'luk-aorty', 'g-miedzykomorowa-przednia', 'g-okalajaca', 't-piersiowa-wewn--gg-oskrzelowe', 'gg-oskrzelowe')]
def segment(id, znak, p0, pnie, r, seg):
    """tętnica płucna i jej gałęzie w płucu (osie z siatek segmentowych); każda gałąź zaczyna się w wierzchołku osi naczynia, od którego odchodzi"""
    N = [R.dodaj(id, [p0]+[tuple(p) for p in pnie], r, od='pien-plucny', zr='baza', p=1, widok=[20*znak, 5], **ZYL)]; rr = [np.array(R.n[-1]['r'])]; N = []; RR = []; baza_ = (oska(R.n[-1]), np.array(R.n[-1]['r']))
    for n, g in enumerate(seg):
        G, rg = baza_ if g['rod'] < 0 else (N[g['rod']], RR[g['rod']]); P = np.array(g['os']); l = luk(G); D = np.linalg.norm(G-P[0], axis=1); D[l < 7] = 1e9; j = int(D.argmin()); k = P[min(3, len(P)-1)]-P[0]; k /= np.linalg.norm(k); j = max(1, j-1) if D[j] < 6 and l[j] > 12 else j
        P = P[np.linalg.norm(P-G[j], axis=1) > max(5., rg[j]*1.05)]; rs = np.array(g['r']); r0 = min(rs[:4].mean(), rg[j]*.78); r1 = min(rs[-3:].mean()*.6, r0*.6)
        Q = gladz(rowno(krzywa(np.vstack([G[j], P]), 2.), 3.), None, 1.3); q0 = Q[:4].copy()
        for _ in range(3): Q = wypchnij(Q, SERCE, r0*.6+1.2); Q = wypchnij(Q, KOSCI if znak > 0 else KOSCI_P, 3.); Q = od_osi(Q, OMIN, r0*.45)
        Q[:4] = q0; Q = gladz(Q, None, 1.2); Q[0] = G[j]; R.dodaj(id, Q, (r0, r0*.8, r0*.55, r1), od=id, cz=n+1, zr='baza', p=3 if r0 > 2.6 else 4, **ZYL); N.append(oska(R.n[-1])); RR.append(np.array(R.n[-1]['r']))
segment('t-plucna-prawa', -1, PNP[-1], PLU['pnie']['P'], (11.7, 11.4, 11, 10.6, 9.8, 8.8, 7.6, 6.4, 4.8), PLU['seg']['P'])
segment('t-plucna-lewa', 1, PNP_L, PLU['pnie']['L'], (11.6, 11.4, 10.6, 9.6, 8.6, 7.4, 6.2, 4.8), PLU['seg']['L'])
R.zapisz()
