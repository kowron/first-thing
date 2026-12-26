# część skryptu mozg.py: t. oczna i wszystkie jej gałęzie (Bochenek s. 269–274); punkty z przekrojów siatek mięśni gałki, n. wzrokowego, ścian oczodołu i skóry
KF, KS = Pow(['Frontal bone', 'Left nasal bone', 'Left maxilla']), Pow('Skin'); GO = np.array([29.17, -151.3, 1518.1])                                      # środek gałki ocznej (R twardówki ≈ 12,4)
def czolo(x, z, f=.5):
    """punkt między kością a skórą czoła (f: 0 = na kości, 1 = skóra), symetrycznie dla obu stron"""
    k = [q[0][1] for s in (1, -1) if len(q := KF.promien([s*x, -300, z], [0, 1, 0]))]; s = [KS.promien([t*x, -300, z], [0, 1, 0])[0][1] for t in (1, -1)]; return (x, min(k)*(1-f)+max(s)*f, z)
def oko(az, el, R_): a, e = np.radians([az, el]); return GO+R_*np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)])                              # az: 0 = przód, + = bocznie
kr = lambda P, k=1.: lagodz(krzywa(P, .8), 34., .8, 1.)
# pień: pod n. wzrokowym w kanale, bocznie od nerwu, nad nerwem pod m. prostym górnym, ściana przyśrodkowa pod m. skośnym górnym, do bloczka
dod(OC, kr([SI((14, -112.9, 1527.2)), (13.6, -115.4, 1527.4), (14.6, -118.8, 1527.2), (16.8, -122, 1526.7), (19.6, -124.8, 1526.4), (21.8, -127.4, 1526.9), (22.5, -129.9, 1527.9), (21.1, -132.2, 1528.4), (18.7, -133.9, 1528.5), (16.5, -136.1, 1527.9), (14.6, -139.6, 1527), (13.4, -144, 1527.2), (13.2, -149, 1528), (13.3, -154, 1529), (13.8, -159, 1530), (14.8, -162.8, 1530.3), (15.3, -164.8, 1530.2)]),
    [.85, .82, .8, .78, .75, .7, .65, .6, .55], w_kosci=True, krok=1.2, widok=[28, 48], p=2)
Z_ = lambda p: na(OC, p)
# t. środkowa siatkówki: pierwsza gałąź, wnika od dołu w n. wzrokowy ok. 1 cm za gałką; na dnie oka cztery gałązki
CR = 't-srodkowa-siatkowki'; TZ = oko(178, 21, 11.2)
dod(CR, kr([Z_((17, -122.2, 1526.7)), (17.8, -125, 1523.4), (20.4, -129.2, 1521.2), (23, -133, 1520), (25, -136, 1521.2), (26.6, -138.6, 1521.8), (27.8, -140.6, 1522), TZ]), (.4, .35), krok=1.2, widok=[110, -20], p=3)
# t. łzowa: górnym brzegiem m. prostego bocznego do gruczołu, tt. powiekowe boczne, gałąź oponowa i jarzmowa
LZ = 't-lzowa'
def powieka(x, gora):
    """punkt łuku powiekowego: przed tarczką, przy wolnym brzegu powieki"""
    v = _tar[gora]; q = v[np.abs(v[:, 0]-x) < 1.3]; z0 = q[:, 2].min()+2.4 if gora else q[:, 2].max()-2.; w = q[np.abs(q[:, 2]-z0) < 1.6]; w = w if len(w) else q; return (x, w[:, 1].min()-.35, z0)
_tar = {True: siatka('Tarsal plate of left upper eyelid')[0], False: siatka('Tarsal plate of left lower eyelid')[0]}
dod(LZ, kr([Z_((21.9, -127.6, 1527)), (24.6, -130.2, 1529.6), (29.8, -134.6, 1530.8), (34.6, -139.8, 1530.8), (38.2, -145.4, 1530.2), (39.9, -150.6, 1529.8), (40.2, -154, 1528.6), (41, -156.4, 1525.4)]), (.6, .55, .5, .42), krok=1.2, widok=[70, 45], p=3)
dod(LZ, kr([OS[LZ, 0][-3], (41.6, -157.6, 1523.4), powieka(40, True), powieka(36, True), powieka(32, True)]), (.4, .35), 1, od=LZ, krok=1.2, p=3)
dod(LZ, kr([OS[LZ, 0][-2], (43, -156.8, 1521.4), (43.2, -156.6, 1516.6), powieka(40.4, False), powieka(36, False), powieka(32, False)]), (.4, .35), 2, od=LZ, krok=1.2, p=3)
dod(LZ, kr([na(LZ, (28.5, -133.4, 1530.6)), (31.4, -131.6, 1533.2), (36, -128.4, 1537.6), (43, -125, 1542), (49, -122.4, 1544.8), (53, -121, 1546)]), (.42, .35), 3, od=LZ, w_kosci=True, krok=1.2, p=4)
dod(LZ, kr([na(LZ, (38, -145, 1530.2)), (41.4, -147.6, 1527.6), (44.4, -149.4, 1524.4), (48.6, -152.4, 1520.6), (51.6, -156, 1516)]), (.4, .35), 4, od=LZ, w_kosci=True, krok=1.2, p=4)
for i, (p0, a, b) in enumerate([((39.6, -149.6, 1530), (38.4, -153, 1532), (37, -156.6, 1533)), ((40.1, -152, 1529.4), (41.6, -153.4, 1531), (42.8, -154.2, 1532.6)), ((40.2, -154, 1528.6), (38.6, -156.4, 1527.8), (37.6, -158.6, 1528.6))]): dod(LZ, krzywa([na(LZ, p0), a, b], .8), (.38, .35), 5+i, od=LZ, krok=1.2, p=4)
# tt. rzęskowe tylne: pień boczny i przyśrodkowy → po 6 krótkich (wianek dokoła wejścia nerwu) + po jednej długiej (południk poziomy, między twardówką a naczyniówką)
RZ = 'tt-rzeskowe-tylne-dlugie-i-krotkie'; DY = j_(np.array([28, -140.2, 1522.1])-GO); e1 = j_(np.cross([0, 0, 1], DY)); e2 = np.cross(DY, e1)                     # tarcza n. wzrokowego
if e1[0] < 0: e1, e2 = -e1, -e2
wian = lambda k, al, R_: GO+R_*(np.cos(np.radians(al))*DY+np.sin(np.radians(al))*(np.cos(np.radians(k))*e1+np.sin(np.radians(k))*e2))
dod(RZ, fala([Z_((21.5, -127, 1526.8)), (24.2, -130, 1526.6), (27.2, -133.4, 1526), (29.6, -135.8, 1525)], .35, 5), (.5, .45), 1, krok=1.2, widok=[150, 40], p=3); dod(RZ, fala([Z_((19.6, -133.4, 1528.5)), (20.4, -135, 1527.4), (22, -136.6, 1526.4), (23.4, -137.6, 1525.2)], .3, 5), (.5, .45), 2, krok=1.2, p=3)
for i in range(12):
    bok = i < 6; k = (-62+i*25 if bok else 118+(i-6)*25); s = OS[RZ, 1 if bok else 2]; u = s[[-2, -3, -4][i % 3]]; q = wian(k, 24+4*(i % 2), 13.3); dod(RZ, kr(np.vstack([fala([u, (u+q)/2+(q-GO)*.045, q], .28, 4.5, i)[:-1], [wian(k, 27+4*(i % 2), 12.2), wian(k+4, 38, 11.4), wian(k-3, 56, 11.4)]])), (.38, .35), 3+i, od=RZ, krok=1.2, p=4)
for i, (k, s) in enumerate([(4, OS[RZ, 1]), (184, OS[RZ, 2])]): dod(RZ, kr([s[-2], wian(k, 28, 14), wian(k, 38, 12.7), wian(k-6 if i else k-10, 56, 11.8), wian(k-14 if i else k-18, 85, 11.8), wian(k-18 if i else k-22, 112, 11.8), wian(k-20 if i else k-24, 128, 11.6)]), (.42, .35), 15+i, od=RZ, krok=1.2, p=3)
for i, (k, z) in enumerate([(38, 16), (-30, -18), (142, -14), (216, 16)]): dod(CR, kr([OS[CR, 0][-2], wian(k, 5, 11.15)]+[wian(k+z*np.sin(al/70*np.pi), al, 11.15) for al in (18, 34, 50, 66)]), (.35, .35), i+1, od=CR, krok=1.2, p=4)
# gg. mięśniowe: górna (mm. prosty górny, dźwigacz, prosty boczny), dolna (mm. prosty dolny, przyśrodkowy, skośny dolny); od nich tt. rzęskowe przednie na gałkę
GX = 'gg-miesniowe'
dod(GX, kr([Z_((21.8, -131.4, 1528.3)), (23.4, -134.6, 1528.2), (25, -139, 1528.8), (26.8, -144.6, 1530.2)]), (.5, .38), 1, krok=1.2, widok=[60, 30], p=3); dod(GX, kr([na(GX, (23.6, -135, 1528.3), 1), (27, -136.6, 1527.8), (31, -139.4, 1526.4), (35.6, -143, 1524.4)]), (.42, .35), 2, od=GX, krok=1.2, p=4)
dod(GX, kr([na(GX, (24.6, -138, 1528.7), 1), (20.6, -139, 1530.4), (19, -142, 1533), (20.6, -145.6, 1535)]), (.4, .35), 3, od=GX, krok=1.2, p=4); dod(GX, kr([Z_((14, -141.4, 1527)), (15.6, -143.4, 1528.6), (14.8, -146.6, 1530.4)]), (.4, .35), 4, krok=1.2, p=4)
dod(GX, kr([Z_((20.6, -126, 1526.6)), (22.4, -128.6, 1523.2), (22.8, -132.6, 1518.8), (23.2, -137, 1514.8), (24, -142.4, 1510.2)]), (.52, .38), 5, krok=1.2, p=3); dod(GX, kr([na(GX, (22.8, -132, 1519.4), 5), (20, -134.6, 1519), (17.8, -138.6, 1520), (16.9, -144, 1520)]), (.42, .35), 6, od=GX, krok=1.2, p=4)
dod(GX, kr([na(GX, (23.1, -136.4, 1515.4), 5), (27, -139.4, 1511.4), (32, -142, 1508.8), (36.6, -144.4, 1509.6)]), (.42, .35), 7, od=GX, krok=1.2, p=4)
for i, (cz, P) in enumerate([(1, [oko(-6, 78, 13.4), oko(-4, 52, 13.1), oko(-2, 34, 12.7)]), (2, [oko(103, 12, 12.95), oko(78, 6, 12.95), oko(48, 3, 12.6)]), (5, [oko(-20, -76, 13), oko(-12, -52, 13), oko(-5, -34, 12.7)]), (6, [oko(-100, 6, 12.95), oko(-76, 2, 12.95), oko(-46, 0, 12.6)])]): dod(GX, kr([OS[GX, cz][-2]]+P), (.36, .35), 8+i, od=GX, krok=1.2, p=4)
# t. nadoczodołowa: od łuku nad nerwem, przyśrodkowo od dźwigacza na jego górną powierzchnię, pod sklepieniem, wcięcie nadoczodołowe, czoło
ND = 't-nadoczodolowa'
def czolem(pkt, amp, okres, faza=0.):
    """naczynie w tkance podskórnej czoła: punkty (x, z), łagodnie kręte w płaszczyźnie skóry; zwraca listę (x, z)"""
    P = np.array([(x, 0, z) for x, z in pkt], float); P = fala(P, amp, okres, faza, plask=(0, 1, 0)); return [(p[0], p[2]) for p in P[::3]]+[(P[-1][0], P[-1][2])]
FN = czolem([(27.2, 1550), (28.6, 1559), (32, 1570), (34.4, 1580), (34, 1591)], .8, 12)
dod(ND, kr([Z_((17, -135.5, 1528.1)), (16.7, -136.6, 1530.6), (17, -138.4, 1533.8), (18.4, -141.4, 1536.6), (20.6, -146.6, 1538.6), (23.2, -153.6, 1539.9), (25.3, -161, 1540.4), (26.3, -167.6, 1539.8), (26.7, -173.6, 1540.8), czolo(26.9, 1546.5, .5)]+[czolo(x, z, .5) for x, z in FN]), (.7, .65, .6, .5, .35), krok=1.3, widok=[25, 25], p=3)
dod(ND, kr([na(ND, czolo(27, 1550))]+[czolo(*q) for q in czolem([(25.6, 1554), (22.6, 1562), (22.8, 1572), (19.6, 1581), (20.4, 1589)], .7, 11, 1)[1:]]), (.45, .35), 1, od=ND, krok=1.3, p=3); dod(ND, kr([na(ND, czolo(29.4, 1562))]+[czolo(*q) for q in czolem([(33, 1564.4), (38.4, 1567.2), (42.4, 1572.4)], .7, 10, 2)[1:]]), (.45, .35), 2, od=ND, krok=1.3, p=3)
dod(ND, kr([na(ND, (21.6, -149, 1539.2)), (25, -151.6, 1539.2), (28.4, -155.4, 1537.8)]), (.38, .35), 3, od=ND, krok=1.2, p=4)
# tt. sitowe i t. oponowa przednia
ST, SP2, OP = 't-sitowa-tylna', 't-sitowa-przednia', 't-oponowa-przednia'
dod(ST, kr([Z_((15.4, -138, 1527.4)), (13.2, -136.2, 1528), (10.4, -134.8, 1528.2), (7.6, -134.4, 1527), (5.8, -135.6, 1523.8), (5, -138, 1520)]), (.45, .35), w_kosci=True, krok=1.2, widok=[20, 70], p=3); dod(ST, kr([na(ST, (7.4, -134.4, 1526.8)), (4.4, -132.6, 1522.6), (3, -133.4, 1517), (2.6, -137, 1511)]), (.38, .35), 1, od=ST, w_kosci=True, krok=1.2, p=4)
dod(ST, kr([na(ST, (9.6, -134.6, 1528)), (8.4, -132.4, 1531.6), (7, -130.4, 1534.8), (5, -129.4, 1536)]), (.36, .35), 2, od=ST, w_kosci=True, krok=1.2, p=4)
dod(SP2, kr([Z_((13.3, -146.4, 1527.5)), (11.4, -145, 1528.2), (8.4, -144.4, 1528.4), (5.4, -145, 1527), (3.2, -147.2, 1523.6), (2.6, -151, 1522.6), (2.2, -154.6, 1521.4), (2.3, -157, 1516.6), (2.8, -161, 1510.6), (3, -166.4, 1503.6)]), (.55, .5, .45, .35), w_kosci=True, krok=1.2, widok=[25, 60], p=3)
dod(SP2, kr([na(SP2, (2.3, -157, 1516.6)), (4.4, -159.8, 1512.6), (6, -163.6, 1506.6), (6.6, -167.6, 1500)]), (.4, .35), 1, od=SP2, w_kosci=True, krok=1.2, p=4); dod(SP2, kr([na(SP2, (8.4, -144.4, 1528.4)), (8, -148.6, 1525.4), (7.4, -152.6, 1521.4)]), (.38, .35), 2, od=SP2, w_kosci=True, krok=1.2, p=4)
wewn = lambda x, z, o=.7: (x, max(q[0][1] for s in (1, -1) if len(q := KF.promien([s*x, -140, z], [0, -1, 0])))+o, z)
dod(OP, kr([na(SP2, (2.5, -152, 1522.4)), (2.9, -154.6, 1525.6), (3.2, -157.6, 1530.4), wewn(4, 1537), wewn(5.4, 1544), wewn(8, 1552), wewn(9.4, 1561)]), (.42, .35), krok=1.2, widok=[-60, 40], p=4); dod(OP, kr([na(OP, wewn(5, 1542)), wewn(10, 1545), wewn(16, 1549), wewn(21, 1555)]), (.36, .35), 1, od=OP, krok=1.2, p=4)
# gałęzie do powiek i końcowe
PP, NB, GN = 'tt-powiekowe-przysrodkowe', 't-nadbloczkowa', 't-grzbietowa-nosa'
dod(PP, kr([Z_((14.6, -162, 1530.2)), (15.4, -163.6, 1527.4), (16.4, -164.8, 1524), powieka(18.6, True), powieka(22, True), powieka(26, True), powieka(30, True), powieka(33, True)]), (.48, .42, .35), 0, krok=1.2, widok=[15, 0], p=3)
dod(PP, kr([na(PP, (15.4, -163.6, 1527.4)), (15.2, -164.8, 1522), (16, -165, 1516.6), powieka(19.4, False), powieka(23, False), powieka(28, False), powieka(33, False)]), (.45, .35), 1, od=PP, krok=1.2, p=3)
dod(NB, kr([OS[OC, 0][-1], (16, -168.4, 1531.8), (16.2, -173.2, 1536), czolo(15.6, 1543, .5)]+[czolo(*q) for q in czolem([(14.8, 1547), (12.8, 1556), (13.6, 1567), (10.6, 1577), (11.4, 1586)], .7, 12, .5)]), (.55, .52, .45, .35), krok=1.3, widok=[10, 10], p=3)
dod(NB, kr([na(NB, czolo(15, 1547)), czolo(11, 1550.4), czolo(6.6, 1555.6), czolo(4.4, 1562.4), czolo(2, 1567)]), (.42, .35), 1, od=NB, krok=1.3, p=4); dod(NB, kr([na(NB, czolo(13.4, 1562)), czolo(16, 1567), czolo(17.4, 1573), czolo(15.8, 1579)]), (.4, .35), 2, od=NB, krok=1.3, p=4)
dod(GN, kr([OS[OC, 0][-1], (14.4, -168.2, 1528.4), (13, -169.8, 1525.4), (13.4, -169.8, 1521.4), (15.6, -168.2, 1517.6)]), (.52, .5, .5), krok=1.2, widok=[30, 5], p=3)
dod(GN, kr([na(GN, (13, -169.9, 1524.6)), (10, -175.6, 1521.4), (6.8, -182.4, 1515.6), (4.6, -188.6, 1508), (4, -194, 1501.6)]), (.42, .35), 1, od=GN, krok=1.3, p=3)
