# część skryptu mozg.py: gałęzie t. kręgowej w szyi, g. oponowa, tt. rdzeniowe przednia i tylne wzdłuż całego rdzenia
RP, RT, GR, GK, GO_ = 't-rdzeniowa-przednia', 't-rdzeniowa-tylna', 'gg-rdzeniowe', 't-kregowa--gg-miesniowe', 'g-oponowa'
RDZ = PowC('rdzen-przedluzony'); KREG = Pow(['Atlas', 'Axis', 'Third cervical vertebra', 'Fourth cervical vertebra', 'Fifth cervical vertebra', 'Sixth cervical vertebra', 'Seventh cervical vertebra', 'Occipital bone'])
# oś rdzenia = środek KANAŁU kręgowego (zmierzona z siatek kręgów co 15 mm; przód i tył kanału po ok. 8 mm); szerokość rdzenia ze zgrubieniami. Rdzeń w cialo/modele.py szedł przez trzony – patrz USTALENIA
KAN_Z = [1026, 1030, 1045, 1060, 1075, 1090, 1105, 1120, 1135, 1150, 1165, 1180, 1195, 1210, 1225, 1240, 1255, 1270, 1285, 1300, 1315, 1330, 1345, 1360, 1375, 1390, 1405, 1420, 1435, 1450, 1468]
KAN_Y = [-75.5, -74, -69.5, -64.5, -59.5, -55.5, -50.5, -47, -41.5, -38.5, -35.5, -33.5, -31.5, -29.8, -29.5, -29.7, -31, -32.5, -35, -38.5, -43.5, -50, -56, -60.5, -64.5, -67.6, -68, -67, -65, -62, -58.6]
_z = np.arange(1026, 1469, 2.); _y = gaussian_filter1d(np.interp(_z, KAN_Z, KAN_Y), 4, mode='nearest'); _a = gaussian_filter1d(np.interp(_z, [1022, 1035, 1055, 1085, 1130, 1250, 1335, 1365, 1390, 1415, 1450, 1470], [.6, 2.4, 4.8, 5.3, 4.4, 4.2, 5.0, 6.6, 6.9, 6.3, 5.8, 6.4]), 2)
def rdz(z, kat, ods=.25):
    """punkt na obwodzie rdzenia: kat od tyłu (0 = tył, 40 = bruzda boczna tylna, 180 = przód), + = lewa"""
    a = np.radians(kat); d = np.array([np.sin(a), np.cos(a)]); y, w = np.interp(z, _z, _y), np.interp(z, _z, _a); r = 1/np.hypot(d[0]/w, d[1]/(.78*w))
    if z > 1459:                                                                     # wyżej prawdziwa siatka rdzenia przedłużonego (zaczyna się przy z = 1464,5)
        h_ = max(z, 1465.2); q = np.concatenate([RDZ.promien([x, -120, h_], [0, 1, 0]).reshape(-1, 3)[:, 1] for x in (.3, 1.2, -1.2)]); y1 = (q.min()+q.max())/2; h = RDZ.promien([d[0]*60, y1+d[1]*60, h_], [-d[0], -d[1], 0]); r1 = 60-np.linalg.norm(h[0]-[d[0]*60, y1+d[1]*60, h_]) if len(h) else r; t = np.clip((z-1459)/5.5, 0, 1); y, r = y*(1-t)+y1*t, r*(1-t)+r1*t
    return (d[0]*(r+ods), y+d[1]*(r+ods), z)
# t. rdzeniowa przednia: korzeń lewy + pień pośrodkowy (S), korzeń prawy (P); „wyspy” na przedniej powierzchni rdzenia
zz = np.arange(1486, 1027, -3.); PR = np.array([rdz(z, 180-7*np.sin(i*.55)*np.clip((1486-z)/30, 0, 1), .15) for i, z in enumerate(zz)]); PR = gladz(PR, None, 1.); KO = [na(KR, (4.6, -84.2, 1501.2)), (3.8, -82.8, 1498.2), (2.5, -80.6, 1494.6), (1, -77.6, 1490.4)]
dod(RP, lagodz(np.vstack([krzywa(KO, 1.)[:-1], PR])), [.65]*2+[.6]*6+[.55]*8+[.4], strona='S', krok=2.4, widok=[8, 5], p=3)
dod(RP, kr([np.array(p)*[-1, 1, 1] for p in KO]+[OS[RP, 0][np.argmin(np.abs(OS[RP, 0][:, 2]-1484))]]), (.65, .6), 1, strona='P', lustro=False, od=KR, krok=1.2, p=3)
for i, z in enumerate([1462, 1402, 1346, 1262, 1196, 1118, 1064]):
    Q = OS[RP, 0]; a = int(np.argmin(np.abs(Q[:, 2]-z))); b = int(np.argmin(np.abs(Q[:, 2]-z+15))); k = np.sign(Q[(a+b)//2][0]) or 1; dod(RP, kr([Q[a]]+[rdz(z-15*u, 180+k*g, .1) for u, g in((.25, 17), (.5, 23), (.75, 17))]+[Q[b]]), (.42, .4, .42), 2+i, strona='S', od=RP, krok=1.4, p=4)
# t. rdzeniowa tylna: dokoła rdzenia przedłużonego ku tyłowi, bruzdą boczną tylną
TY = [rdz(z, 40+3.5*np.sin(i*.7), .15) for i, z in enumerate(np.arange(1476, 1038, -3.))]
dod(RT, lagodz(np.vstack([krzywa([na(KR, (12.6, -64.6, 1491.6)), (11.2, -60.6, 1490.6), (9.2, -56.6, 1487.4), (7, -54.6, 1482.4)], 1.), gladz(TY, None, 1.)])), [.55]*2+[.5]*8+[.36], krok=2.4, widok=[165, 5], p=3)
# gg. rdzeniowe i mięśniowe z części szyjnej: w każdej przestrzeni między wyrostkami; wysokość otworu międzykręgowego = najdalej od kości
def przestrzen(z0, f, zakres=6):
    """najluźniejsza wysokość: maksimum najmniejszej odległości drogi f(z) od kręgów"""
    return max(np.arange(z0-zakres, z0+zakres+.1, .75), key=lambda z: KREG.odleglosc(rowno(krzywa(f(z), 1.), 1.)[2:]).min())
for i, z0 in enumerate([1445, 1430, 1414, 1398, 1383]):
    def fr(z):
        a = OS[KR, 0][np.argmin(np.abs(OS[KR, 0][:, 2]-z)+np.abs(OS[KR, 0][:, 0]-18)*.2)]; b = np.array(rdz(z+1.4, 118, 1.2)); return [a, a+(b-a)*[.33, .42, .3], a+(b-a)*[.68, .78, .6], b]
    z = przestrzen(z0, fr); P = fr(z); dod(GR, kr(P+[rdz(z+2.2, 142, .3), rdz(z+3, 166, .25)]), (.5, .35), i+1, krok=1.3, widok=[60, 10] if i == 2 else None, p=3)
    dod(GR, kr([na(GR, np.array(P[2])*.4+np.array(P[3])*.6, i+1), rdz(z+1.6, 84, .8), rdz(z+2.6, 56, .4), rdz(z+3.4, 44, .2)]), (.4, .35), 11+i, od=GR, krok=1.3, p=4)
for c in R.n:
    if c.get('widok', 1) is None: del c['widok']
for i, z0 in enumerate([1445, 1430, 1414, 1398, 1383]):
    def fm(z): a = OS[KR, 0][np.argmin(np.abs(OS[KR, 0][:, 2]-z)+np.abs(OS[KR, 0][:, 0]-18)*.2)]; return [a, a+[4.4, .4, -.2], a+[9, 4.6, -1], a+[12, 11, -2.4]]
    z = przestrzen(z0, fm); P = fm(z); dod(GK, kr(P+[P[-1]+np.array([1.4, 6.5, -3.4])]), (.6, .36), i+1, krok=1.4, **(dict(widok=[100, 5]) if i == 2 else {}), p=3)
    dod(GK, kr([na(GK, P[2], i+1), np.array(P[2])+[3.4, 1.6, 1.4], np.array(P[2])+[6.4, 5, 1.6]]), (.42, .35), 11+i, od=GK, krok=1.2, p=4)
dod(GK, kr([na(KR, (16.4, -77.4, 1429.4)), (18.2, -80.6, 1429), (20.4, -82.6, 1427), (20, -81.2, 1424)]), (.42, .38), 6, krok=1.2, p=4)                                                                    # zespolenie z t. szyjną wstępującą
dod(GK, kr([na(GK, OS[GK, 2][len(OS[GK, 2])*2//3], 2), (26.6, -65, 1426), (24, -61.6, 1426.2), (20.4, -61.6, 1427)]), (.42, .38), 7, od=GK, krok=1.2, p=4)                         # zespolenie z g. zstępującą t. potylicznej
dod(GK, kr([na(KR, (27.4, -62, 1479.6)), (29.4, -57.6, 1479.4), (30.6, -52, 1477.6), (30, -46, 1475.6)]), (.6, .38), 8, krok=1.3, p=3); dod(GK, kr([na(GK, (30, -55, 1478.6), 8), (27, -51, 1476), (23.4, -46.4, 1473.6)]), (.42, .35), 9, od=GK, krok=1.2, p=4)       # trójkąt podpotyliczny
# g. oponowa: między C1 a potylicą, przez otwór wielki na wewnętrzną powierzchnię łuski potylicznej
PT = Pow(['Occipital bone']); CP = np.array([8, -44, 1514.])
def dno(p, o=.65): d = j_(np.array(p, float)-CP); q = PT.promien(CP, d); return CP+d*(np.linalg.norm(q[0]-CP)-o)
dod(GO_, kr([na(KR, (17, -58.2, 1482.2)), (14.6, -55.4, 1484.2), (13, -50.4, 1487.8)]+[dno(p) for p in ((17, -41, 1489), (22, -32, 1490), (30, -24, 1494), (36, -17, 1501))]), (.55, .45, .35), krok=1.4, widok=[185, 25], p=3)
dod(GO_, kr([na(GO_, dno((17, -41, 1489)))]+[dno(p) for p in ((15, -34, 1488), (11, -24, 1491), (9, -13, 1498))]), (.42, .35), 1, od=GO_, krok=1.3, p=4); dod(GO_, kr([na(GO_, dno((30, -24, 1494)))]+[dno(p) for p in ((35, -26, 1496), (40, -24, 1500), (44, -18, 1506))]), (.4, .35), 2, od=GO_, krok=1.3, p=4)
