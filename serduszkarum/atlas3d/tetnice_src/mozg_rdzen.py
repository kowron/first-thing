# część skryptu mozg.py: gałęzie t. kręgowej w szyi, g. oponowa, tt. rdzeniowe przednia i tylne wzdłuż całego rdzenia
RP, RT, GR, GK, GO_ = 't-rdzeniowa-przednia', 't-rdzeniowa-tylna', 'gg-rdzeniowe', 't-kregowa--gg-miesniowe', 'g-oponowa'
RDZ = PowC('rdzen-kregowy', 'rdzen-przedluzony'); KREG = Pow(['Atlas', 'Axis', 'Third cervical vertebra', 'Fourth cervical vertebra', 'Fifth cervical vertebra', 'Sixth cervical vertebra', 'Seventh cervical vertebra', 'Occipital bone'])
_z = np.arange(1026, 1492, 2.); _c = []
for z in _z:
    q = RDZ.promien([0, -200, z], [0, 1, 0])[:, 1]; w = RDZ.promien([0, 60, z], [0, -1, 0])[:, 1]; _c.append((q[0], w[0]) if len(q) and len(w) else (np.nan, np.nan))
_c = np.array(_c); m_ = np.isfinite(_c[:, 0]); _c = np.stack([gaussian_filter1d(np.interp(_z, _z[m_], _c[m_, k]), 2) for k in (0, 1)], 1)                                      # przód i tył rdzenia w płaszczyźnie pośrodkowej
def rdz(z, kat, ods=.25):
    """punkt na obwodzie rdzenia: kat od tyłu (0 = tył, 40 = bruzda boczna tylna, 180 = przód), + = lewa"""
    y0 = float(np.interp(z, _z, _c.mean(1))); b = float(np.interp(z, _z, (_c[:, 1]-_c[:, 0])/2)); a = np.radians(kat); q = RDZ.promien([0, y0, z], [np.sin(a), np.cos(a), 0]); r = np.linalg.norm(q[-1]-[0, y0, z]) if len(q) else b
    r = min(r, b*1.75); return (np.sin(a)*(r+ods), y0+np.cos(a)*(r+ods), z)
# t. rdzeniowa przednia: korzeń lewy + pień pośrodkowy (S), korzeń prawy (P); „wyspy” na przedniej powierzchni rdzenia
zz = np.arange(1486, 1024, -3.); PR = np.array([rdz(z, 180-7*np.sin(i*.55)*np.clip((1486-z)/30, 0, 1), .15) for i, z in enumerate(zz)]); PR = gladz(PR, None, 1.); KO = [na(KR, (5, -84.4, 1502.8)), (3.8, -84.2, 1499.4), (2.4, -82.4, 1495.4), (.9, -78.4, 1490.6)]
dod(RP, lagodz(np.vstack([krzywa(KO, 1.)[:-1], PR])), [.65]*2+[.6]*6+[.55]*8+[.4], strona='S', krok=2.4, widok=[8, 5], p=3)
dod(RP, kr([np.array(p)*[-1, 1, 1] for p in KO]+[OS[RP, 0][np.argmin(np.abs(OS[RP, 0][:, 2]-1484))]]), (.65, .6), 1, strona='P', lustro=False, od=KR, krok=1.2, p=3)
for i, z in enumerate([1462, 1402, 1346, 1262, 1196, 1118, 1064]):
    Q = OS[RP, 0]; a = int(np.argmin(np.abs(Q[:, 2]-z))); b = int(np.argmin(np.abs(Q[:, 2]-z+15))); k = np.sign(Q[(a+b)//2][0]) or 1; dod(RP, kr([Q[a]]+[rdz(z-15*u, 180+k*g, .1) for u, g in((.25, 17), (.5, 23), (.75, 17))]+[Q[b]]), (.42, .4, .42), 2+i, strona='S', od=RP, krok=1.4, p=4)
# t. rdzeniowa tylna: dokoła rdzenia przedłużonego ku tyłowi, bruzdą boczną tylną
TY = [rdz(z, 40+3.5*np.sin(i*.7), .15) for i, z in enumerate(np.arange(1476, 1040, -3.))]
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
    dod(GK, kr([na(GK, P[2], i+1), np.array(P[2])+[4, -.4, .8], np.array(P[2])+[7.4, 2.2, .4]]), (.42, .35), 11+i, od=GK, krok=1.2, p=4)
dod(GK, kr([na(KR, (15.8, -78.2, 1424)), (17.6, -80.4, 1425), (20, -81.2, 1424)]), (.42, .38), 6, krok=1.2, p=4)                                                                    # zespolenie z t. szyjną wstępującą
dod(GK, kr([na(GK, OS[GK, 2][len(OS[GK, 2])*2//3], 2), (24.6, -65.4, 1426.6), (22.4, -62.6, 1427), (20.4, -61.6, 1427)]), (.42, .38), 7, od=GK, krok=1.2, p=4)                         # zespolenie z g. zstępującą t. potylicznej
dod(GK, kr([na(KR, (27.4, -62, 1479.6)), (29.4, -57.6, 1479.4), (30.6, -52, 1477.6), (30, -46, 1475.6)]), (.6, .38), 8, krok=1.3, p=3); dod(GK, kr([na(GK, (30, -55, 1478.6), 8), (27, -51, 1476), (23.4, -46.4, 1473.6)]), (.42, .35), 9, od=GK, krok=1.2, p=4)       # trójkąt podpotyliczny
# g. oponowa: między C1 a potylicą, przez otwór wielki na wewnętrzną powierzchnię łuski potylicznej
PT = Pow(['Occipital bone']); CP = np.array([8, -44, 1514.])
def dno(p, o=.65): d = j_(np.array(p, float)-CP); q = PT.promien(CP, d); return CP+d*(np.linalg.norm(q[0]-CP)-o)
dod(GO_, kr([na(KR, (21, -58.3, 1480)), (18, -55, 1482), (14.4, -51.6, 1484.4), (13.6, -48, 1487.6)]+[dno(p) for p in ((17, -41, 1489), (22, -32, 1490), (30, -24, 1494), (36, -17, 1501))]), (.55, .45, .35), krok=1.4, widok=[185, 25], p=3)
dod(GO_, kr([na(GO_, dno((17, -41, 1489)))]+[dno(p) for p in ((15, -34, 1488), (11, -24, 1491), (9, -13, 1498))]), (.42, .35), 1, od=GO_, krok=1.3, p=4); dod(GO_, kr([na(GO_, dno((22, -32, 1490)))]+[dno(p) for p in ((29, -34, 1491), (36, -34, 1494))]), (.4, .35), 2, od=GO_, krok=1.3, p=4)
