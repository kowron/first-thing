"""Region „kd”: żyły kończyny dolnej (33 id): udowa → stopa, układ głęboki (parzysty od goleni w dół) i skórny. Uruchom: python3 zyly_src/kd.py → zyly/kd.json
Kierunek osi: ujście → obwód. Pnie z mk_pnie.py, narzędzia z mk_nar_z.py, układ stopy st(w,l,z) i kości palców z tetnice_src/kd_nar.py. Rysowana lewa, prawa z lustra."""
from mk_pnie import *
import kd_nar as K_; from kd_nar import st, ST, KS, KSK, MT, PP, PS, PD, C0, L_, W_
R = region('kd'); O = pnie(); obce('brzuch', ids=['z-splot-wiciowaty', 'z-przypepkowe']); obce('kg', ids=['z-piersiowo-nabrzuszne'])
if os.path.exists(T3+'/zyly/miednica.json'): obce('miednica')
KSTOPA = [KS, KSK]
def gest(P, r, kr): Q = rowno(P, kr); return Q, rr(r, len(Q))
# ── osie pomocnicze skóry: kończyna w przekroju poziomym, kąt 0 = przód, −90 = przyśrodkowo, 90 = bok, 180 = tył
_Z = [-20, 100, 200, 300, 380, 450, 550, 650, 750]; _SX = [74, 78, 80, 78, 75, 75, 78, 82, 85]; _SY = [-66, -55, -55, -60, -75, -85, -95, -95, -90]
def nog(z, kat, gl=4.): c = np.array([np.interp(z, _Z, _SX), np.interp(z, _Z, _SY), z]); a = np.radians(kat); return ks(c, [np.sin(a), -np.cos(a), 0], gl)
def NOG(*q, gl=4.): return np.array([nog(z, k, gl) for z, k in q])
def grz(w, l, gl=2.4): return ks(st(w, l, 40 if l > 75 else 25), (0, 0, -1), -gl)
def boks(l, z, s, gl=2.6): return ks(st(0, l, z), W_*s, gl)

# ═════════ PNIE GŁĘBOKIE
UD = surowo('z-udowa', *gest(*O['ud'], 3.2), p=1, widok=[-20, 0]); PK = surowo('z-podkolanowa', *gest(*O['pk'], 3.), p=1, widok=[180, 0])
kol = O['pk'][0][-1]
# ── udo głębokie
GU = tow('z-gleboka-uda', 't-gleboka-uda', 0, (4., 3.6, 2.8, 2.1), (-.35, 1, 0), ('z-udowa', 752), zakres=(.36, 1), doj=[(42, -133, 752), (49, -123.5, 748), (59, -117, 740), (68, -110.5, 728)], p=1, widok=[200, 0])
PB_ = tow('z-przeszywajace-uda', 'tt-przeszywajace', 1, (2.3, 1.9, 1.6), (0, -.2, -1), ('z-gleboka-uda', (76, -102, 696)), cz=1, zakres=(.12, 1), p=2, widok=[195, 0])
tow('z-przeszywajace-uda', 'tt-przeszywajace', 1, (1.5, 1.2), (.2, .3, 1), ('z-przeszywajace-uda', (84, -92, 680), 1), cz=41, zakres=(.4, 1), kon=('z-przeszywajace-uda', (98.5, -69, 655), 1), p=3)
tow('z-przeszywajace-uda', 'tt-przeszywajace', 2, (1.9, 1.6, 1.4), (0, -.2, -1), ('z-gleboka-uda', (78, -90, 632)), cz=2, zakres=(.12, 1), p=2, widok=[195, 0])
tow('z-przeszywajace-uda', 'tt-przeszywajace', 2, (1.3, 1.1), (.2, .3, 1), ('z-przeszywajace-uda', (84, -85, 618), 2), cz=42, zakres=(.4, 1), kon=('z-przeszywajace-uda', (92.5, -68, 592), 2), p=3)
tow('z-przeszywajace-uda', 'tt-przeszywajace', 3, (1.95, 1.6, 1.3), (-.5, .6, 0), ('z-gleboka-uda', (73, -88, 531)), cz=3, zakres=(.0, 1), p=2, widok=[195, 0])
Npr = {11: (-.8, .7, 0), 12: (-.9, .5, 0), 13: (-1, .2, 0), 21: (-.9, .5, 0), 22: (0, .4, -1), 23: (0, .2, -1), 31: (-.7, .8, 0), 32: (-.5, .3, -1)}
kos = lambda c: {'w_kosci': True} if c == 23 else {}
for c, k in ((11, 1), (12, 1), (13, 1), (21, 2), (22, 2), (31, 3), (32, 3)): W1 = drzewko('z-przeszywajace-uda', 'tt-przeszywajace', Npr[c], sk=1.45, rmin=.5, tylko=[c], W={1: 1, 2: 2, 3: 3}, p=3)
P23, r23 = tet('tt-przeszywajace', 23); zyla('z-przeszywajace-uda', P23+[0, 0, -1.6], (.8, .55), kot=('z-przeszywajace-uda', None, 2), S_=None, cz=23, w_kosci=True, uklad=False, p=4)
# podłużny łańcuch domknięty: I ↔ II ↔ III ↔ podkolanowa
zyla('z-przeszywajace-uda', [oska(szuk('z-przeszywajace-uda', cz=12)[0])[-1], (91, -65.5, 592), (92.5, -67, 589)], (1.2, 1.2), kot=('z-przeszywajace-uda', None, 12), kon=('z-przeszywajace-uda', None, 2), cz=51, uklad=False, p=3)
zyla('z-przeszywajace-uda', [oska(szuk('z-przeszywajace-uda', cz=21)[0])[-1], (86, -66, 494), (85, -66, 490)], (1.1, 1.1), kot=('z-przeszywajace-uda', None, 21), kon=('z-przeszywajace-uda', None, 3), cz=52, uklad=False, p=3)
zyla('z-przeszywajace-uda', [(90, -63, 466), (84, -63, 459), (77.5, -64.5, 453)], (1.3, 1.5), kot=('z-przeszywajace-uda', (91, -63.5, 467), 31), kon=('z-podkolanowa', 451), cz=53, rkon=False, p=3)
# ── żyły okalające udo
ob0, _r = tet('t-okalajaca-udo-boczna', 0)
tow('z-okalajace-udo-boczne', 't-okalajaca-udo-boczna', 0, (2.6, 2.1, 1.6, 1.2, .8), [(0, (0, .5, -1)), (.1, (0, .6, -1)), (.2, (-.9, .3, -.3)), (.6, (-.8, .5, 0)), (1, (-.8, .3, 0))], ('z-gleboka-uda', (60, -117, 740)), cz=0, zakres=(.055, 1), doj=[(60, -117, 740), (68, -116.5, 750), (76, -117, 759)], p=2, widok=[45, 0], st='L')
drzewko('z-okalajace-udo-boczne', 't-okalajaca-udo-boczna', lambda c, P: {1: (.6, 0, -.8), 2: (0, 0, -1), 3: (-.3, .2, -1), 4: (.9, .2, 0), 5: (.9, .3, 0)}[c], sk=1.35, tylko=[1, 2, 3, 4, 5], W={0: 0}, p=3)
op0, opr = tet('t-okalajaca-udo-przysrodkowa', 0); iz = int(np.linalg.norm(op0-[74.5, -94.5, 770], axis=1).argmin())
OPV = zyla('z-okalajace-udo-przysrodkowe', np.vstack([[(63, -114, 737), (68, -106, 746), (71.5, -98, 756)], obokN(rowno(op0[iz:], 1.5), rr(opr[iz:], len(rowno(op0[iz:], 1.5))), 2., (-.2, .4, -1))[3:]]), (2.4, 2., 1.5, .8), kot=('z-gleboka-uda', (63, -114.5, 736)), cz=0, p=2, widok=[190, 5])
o1, o1r = tet('t-okalajaca-udo-przysrodkowa', 1); wst = op0[:iz][::-1]; ij = int(np.linalg.norm(wst-o1[0], axis=1).argmin())
Qp = rowno(wst[:ij+1], 1.5); Qp = obokN(Qp, 1.9, 1.5, (.3, .5, -1)); Q1 = rowno(o1[2:], 1.5); Q1 = obokN(Q1, rr(o1r, len(Q1)), 1.3, [(0, (1, .6, 0)), (1, (1, .4, 0))])
zyla('z-okalajace-udo-przysrodkowe', np.vstack([OPV[np.linalg.norm(OPV-Qp[0], axis=1).argmin()], Qp[3:], Q1[4:]]), (1.7, 1.5, 1.2, .6), kot=('z-okalajace-udo-przysrodkowe', None, 0), cz=1, p=2, widok=[10, 0])
drzewko('z-okalajace-udo-przysrodkowe', 't-okalajaca-udo-przysrodkowa', lambda c, P: {2: (0, .2, -1), 3: (.5, .5, .2), 4: (0, .5, -1)}[c], sk=1.4, tylko=[2, 3, 4], W={0: 0}, p=3)
# ── kolano i łydka
KKP = K_.Pow(['re:^Left (femur|tibia|fibula|patella)$', 'Left popliteus'], lekko=12000)
for cz, (t, N, r, w) in enumerate([('t-gorna-przysrodkowa-kolana', (0, 0, 1), (1.4, 1.1, .8), [215, 5]), ('t-gorna-boczna-kolana', (0, 0, 1), (1.5, 1.2, .8), [145, 5]), ('t-srodkowa-kolana', (0, .3, 1), (1.1, .85, .5), [180, 15]), ('t-dolna-przysrodkowa-kolana', (0, 0, -1), (1.3, 1.1, .75), [215, 0]), ('t-dolna-boczna-kolana', (0, 0, -1), (1.2, 1., .7), [150, 0])]):
    tow('z-kolana', t, 0, r, N, ('z-podkolanowa', None), cz=cz+1, skok=6., S_=KKO, p=3, widok=w)
    drzewko('z-kolana', t, (0, -.4, 1) if cz < 3 else (0, -.4, -1), sk=1.25, W={0: cz+1}, cz0=10*(cz+1), bez=[0], S_=KKO, p=4)
o = dict(S_=None, p=2, widok=[180, 0])
_, _, _ = dwie('z-lydkowe', 'tt-lydkowe', 1, (1.9, 1.5, .8), (-1, .3, 0), ('z-podkolanowa', 402), cz=1, czB=41, czM=61, pien=24, co=30, **o)
_, _, _ = dwie('z-lydkowe', 'tt-lydkowe', 2, (1.9, 1.5, .8), (1, .3, 0), ('z-podkolanowa', 393), cz=2, czB=42, czM=71, pien=24, co=30, **o)
drzewko('z-lydkowe', 'tt-lydkowe', lambda c, P: (1, .3, 0) if c in (12, 21) else (-1, .3, 0), sk=1.45, rmin=.55, bez=[1, 2], W={1: 1, 2: 2}, S_=None, p=3)

# ═════════ GOLEŃ: pary przy tętnicach, na górze krótkie wspólne pnie
o = dict(S_=KKO, p=1)
PTA, PTB, _ = dwie('z-piszczelowe-tylne', 't-piszczelowa-tylna', 0, (2.6, 2.2, 1.9, 1.7), [(0, (-1, .4, 0)), (.75, (-1, .5, 0)), (.93, (-.5, 1, 0)), (1, (-.2, 1, .3))], ('z-podkolanowa', kol), cz=0, zakres=(.075, 1), doj=[kol, (80, -52, 303), (80.5, -55.5, 291)], pien=26, co=32, widok=[190, 0], **o)
PPA, PPB, _ = dwie('z-piszczelowe-przednie', 't-piszczelowa-przednia', 0, (2.3, 1.9, 1.7), [(0, (1, 0, .3)), (.12, (1, .3, 0)), (.9, (1, .2, 0)), (1, (1, -.3, 0))], ('z-podkolanowa', kol), cz=0, zakres=(.085, 1), doj=[kol, (85, -50.5, 309), (92.5, -58, 306.5), (98.5, -68, 303), (102.5, -76, 294)], pien=36, co=32, widok=[30, 0], N2=[(0, (-1, -.3, 0)), (.4, (-.7, -1, 0)), (.75, (-.25, -1, 0)), (.93, (-.8, -.5, 0)), (1, (-1, .1, 0))], **o)
STA, STB, _ = dwie('z-strzalkowe', 't-strzalkowa', 0, (2.3, 2., 1.7, 1.2), [(0, (-.3, 1, 0)), (.15, (1, .3, 0)), (1, (1, .5, 0))], ('z-piszczelowe-tylne', (81, -55, 266), 0), cz=0, zakres=(.02, 1), pien=14, co=32, widok=[165, 0], **o)
for t, w, c0 in (('t-piszczelowa-tylna--gg-miesniowe', 0, 0), ('t-piszczelowa-przednia--gg-miesniowe', 1, 0)):              # żyły mięśniowe: po jednej przy większych gałązkach (dopływy bez własnego id)
    A = (PTA, PPA)[w]; id = ('z-piszczelowe-tylne', 'z-piszczelowe-przednie')[w]
    for c in [q for q in tczs(t) if q < 20]:
        P, r = tet(t, c); Q = obokN(rowno(P, 1.4), .6, .75, (.2, .5, 1)); zyla(id, Q[1:], (.85, .5), kot=(id, None, (0, 1)), cz=70+c, S_=KKO, p=4)
# ═════════ STOPA głęboka
GSA, GSB, _ = dwie('z-grzbietowe-stopy', 't-grzbietowa-stopy', 0, (1.65, 1.4), [(0, (1, -.2, 0)), (1, (1, .3, .2))], ('z-piszczelowe-przednie', PPA[-1], 0), kotB=('z-piszczelowe-przednie', PPB[-1], 1), cz=0, co=20, S_=KSTOPA, p=2, widok=[15, 45])
g1, g1r = tet('t-grzbietowa-i-srodstopia', 0)
zyla('z-grzbietowe-stopy', obokN(rowno(g1, 1.4), 1., .9, (1, .3, .2)), (1.15, .8), kot=('z-grzbietowe-stopy', GSA[-1], 0), cz=2, S_=KSTOPA, p=3); zyla('z-grzbietowe-stopy', obokN(rowno(g1, 1.4), 1., .85, (-1, -.3, .2)), (1.05, .7), kot=('z-grzbietowe-stopy', GSB[-1], 1), cz=3, S_=KSTOPA, p=3)
for c, (t, k) in enumerate([('t-boczna-stepu', 0), ('t-lukowata', 0), ('tt-przysrodkowe-stepu', 1), ('tt-przysrodkowe-stepu', 2)]):
    P, r = tet(t, k); zyla('z-grzbietowe-stopy', obokN(rowno(P, 1.4), .8, .8, (.2, .8, .5))[3:], (.95, .5), kot=('z-grzbietowe-stopy', None, (0, 1)), cz=10+c, S_=KSTOPA, p=4)
Nb = [(0, (.56, .8, 0)), (.75, (.56, .8, 0)), (1, (.95, .3, 0))]
PBA, PBB, _ = dwie('z-podeszwowe-boczne', 't-podeszwowa-boczna', 0, (1.6, 1.45, 1.3), Nb, ('z-piszczelowe-tylne', PTA[-1], 0), kotB=('z-piszczelowe-tylne', PTA[-3], 0), cz=0, co=20, S_=KSTOPA, p=2, widok=[180, -70])
PMA, PMB, _ = dwie('z-podeszwowe-przysrodkowe', 't-podeszwowa-przysrodkowa', 0, (1.5, 1.2), (.9, .3, 0), ('z-piszczelowe-tylne', PTB[-1], 1), kotB=('z-piszczelowe-tylne', PTB[-3], 1), cz=0, co=20, S_=KSTOPA, p=2, widok=[195, -65])
for c, t in ((2, 't-podeszwowa-przysrodkowa--g-powierzchowna'), (3, 't-podeszwowa-przysrodkowa--g-gleboka')):
    P, r = tet(t, 0); zyla('z-podeszwowe-przysrodkowe', obokN(rowno(P, 1.4), rr(r, len(rowno(P, 1.4))), 1., (-.9, -.3, 0) if c == 2 else (.9, .3, 0)), (1.1, .9, .55), kot=('z-podeszwowe-przysrodkowe', None, (0, 1)), cz=c, S_=KSTOPA, p=3)
LPA, LPB, _ = dwie('z-luk-podeszwowy', 'luk-podeszwowy', 0, (1.3, 1.1), [(0, (1, 0, 0)), (.4, (1, -.4, 0)), (1, (.7, -.6, 0))], ('z-podeszwowe-boczne', PBA[-1], 0), kotB=('z-podeszwowe-boczne', PBB[-1], 1), cz=0, co=11, S_=KSTOPA, p=2, widok=[180, -75])
for c in (1, 2, 3, 4):
    P, r = tet('tt-podeszwowe-srodstopia', c); Q = obokN(rowno(P, 1.4), rr(r, len(rowno(P, 1.4))), 1., (-.9, -.3, -.3)); V = zyla('z-podeszwowe-srodstopia', Q, (1.05, .9), kot=('z-luk-podeszwowy', None, (0, 1)), cz=c, S_=KSTOPA, p=3, widok=[195, -75])
    for s, b in ((1, -1), (2, 1)):                                          # krótkie rozwidlenie ku palcom (żż. podeszwowe palców)
        i = c-1 if s == 1 else c; K1 = PP[i]; bk = 1 if s == 1 else -1; E = [K1.p(.12, bk, .9, 2.), K1.p(.5, bk, .85, 1.9), K1.p(.9, bk, .8, 1.8)]; zyla('z-podeszwowe-srodstopia', np.vstack([V[-1], E]), (.75, .45), kot=('z-podeszwowe-srodstopia', V[-1], c), cz=c*10+s, S_=KSTOPA, p=4)

# ═════════ ŻYŁY SKÓRNE STOPY
gz = lambda n: MT[n-1]
def szp(n, l): return K_.sr_(n, l) if hasattr(K_, 'sr_') else None
KOSTKA = ks((61, -84, 6), (-.5, -.87, 0), 4.2)                               # przed kostką przyśrodkową
mw = lambda i, t: gz(i).p(t, 0, -1.2, 3.)                                     # nad i-tą kością śródstopia
odp = [(45.5, -137, 791), (45, -143.5, 797), (44, -149, 795), przod(43.5, 782, 8.5)]+[przod(x, z, 6) for x, z in ((43, 760), (42, 730), (40, 697), (36.5, 660), (32.5, 625))]+[nog(z, k, 5.) for z, k in ((590, -61), (555, -72), (520, -82), (480, -92), (450, -99), (420, -106), (395, -109), (370, -108), (345, -103), (320, -92), (295, -78), (265, -66), (230, -58), (190, -53), (150, -50), (110, -48), (70, -47), (35, -47))]+[KOSTKA]
nd = 10                                                                      # do z ≈ 625 oś z rzutów od przodu, niżej – pod skórą
OD = zyla('z-odpiszczelowa', gladz(np.vstack([rowno(krzywa(odp[:nd], 1.), 2.)[:-4], skorna(np.vstack(odp[nd-1:]), (2.7, 2.4, 2.2, 2.1), gl=2.2, k0=True, wyg=3.)[4:]]), None, 2.5), (3.7, 3.9, 3.3, 3., 2.8, 2.6, 2.4, 2.3, 2.2, 2.15, 2.1), kot=('z-udowa', 790), S_=None, zyly=True, luz=.5, p=1, widok=[-65, 0], krok=3.6)
BP = zyla('z-brzezna-przysrodkowa', skorna(np.vstack([OD[-1], boks(66, -14, -1), boks(82, -21, -1), boks(100, -29, -1), boks(116, -37, -1), grz(-31, 128)]), (2., 1.7), k0=True, gl=1.6), (2., 1.7), kot=('z-odpiszczelowa', OD[-1], 0), S_=None, p=2, widok=[-60, 20], krok=2.6)
ods0 = PK[abs(PK[:, 2]-404).argmin()]; OSB = np.array(json.load(open(T3+'/cache/mk_zyly_osie.json'))['ods'][0]['os']); osb = lambda z: OSB[abs(OSB[:, 2]-z).argmin()]
OSP = [ods0, (74.5, -47.5, 409.5), (76, -39, 405), (75.5, -32, 391), (73, -26.5, 368), (69, -21, 340), (66, -17, 310), osb(280)+[0, 2, 0], (osb(245)+nog(245, 192, 5))/2]+[nog(z, k, 4.) for z, k in ((205, 186), (165, 180), (130, 176), (100, 172), (70, 166), (45, 158), (22, 148))]+[ks((90, -60, 2), (.42, .9, 0), 3.2), ks((92, -66, -14), (.6, .8, 0), 3.)]
OS = zyla('z-odstrzalkowa', gladz(rowno(krzywa(OSP, 1.), 2.), None, 3.), (2.7, 2.5, 2.3, 2.2, 2.1, 2., 1.9, 1.8), kot=('z-podkolanowa', 404), S_=None, p=1, widok=[180, 0], krok=3.2)
BB = zyla('z-brzezna-boczna', skorna(np.vstack([OS[-1], boks(26, -24, 1), boks(42, -30, 1), boks(60, -34, 1), boks(80, -38, 1), boks(98, -43, 1), grz(35, 112)]), (1.85, 1.5), k0=True, gl=1.6), (1.85, 1.5), kot=('z-odstrzalkowa', OS[-1], 0), S_=None, p=2, widok=[115, 10], krok=2.6)
LG = zyla('z-luk-grzbietowy-stopy', skorna(np.vstack([BP[-1], grz(-22, 131), grz(-11, 134), grz(1, 134), grz(13, 130), grz(25, 122), BB[-1]]), (1.75, 1.7, 1.6), k0=True, k1=True, doj=7.), (1.75, 1.7, 1.5), kot=('z-brzezna-przysrodkowa', BP[-1]), kon=('z-brzezna-boczna', BB[-1]), S_=None, p=2, widok=[15, 60], krok=2.4)
# sieć żylna grzbietowa: duże oczka między łukiem, żż. brzeżnymi i odpiszczelową
def naj(P, p): return P[np.linalg.norm(P-np.array(p), axis=1).argmin()]
g = np.random.default_rng(5); WE = {}
for i, (l, ww) in enumerate([(118, (-17, -5, 7, 18)), (104, (-23, -11, 1, 12, 23)), (89, (-17, -5, 7, 17)), (74, (-10, 2))]):
    for j, w in enumerate(ww): WE[i, j] = grz(w+g.uniform(-1.6, 1.6), l+g.uniform(-3, 3), 2.2)
lu = lambda w, l: naj(LG[1:-1], grz(w, l)); WE.update(A0=lu(-21, 131), A1=lu(-10, 134), A2=lu(3, 134), A3=lu(15, 129), A4=lu(26, 121), M0=naj(BP[1:-1], boks(108, -33, -1)), M1=naj(BP[1:-1], boks(86, -22, -1)), S0=naj(OD, (55, -99, 14)), B0=naj(BB[1:-1], boks(96, -42, 1)), B1=naj(BB[1:-1], boks(74, -36, 1)))
KRS = [('A0', (0, 0)), ('A1', (0, 0)), ('A1', (0, 1)), ('A2', (0, 1)), ('A2', (0, 2)), ('A3', (0, 2)), ('A3', (0, 3)), ('A4', (0, 3)), ((0, 0), (1, 0)), ((0, 0), (1, 1)), ((0, 1), (1, 1)), ((0, 1), (1, 2)), ((0, 2), (1, 2)), ((0, 2), (1, 3)), ((0, 3), (1, 3)), ((0, 3), (1, 4)), ((1, 0), 'M0'), ((1, 0), (2, 0)), ((1, 1), (2, 0)), ((1, 1), (2, 1)), ((1, 2), (2, 1)), ((1, 2), (2, 2)), ((1, 3), (2, 2)), ((1, 3), (2, 3)), ((1, 4), (2, 3)), ((1, 4), 'B0'), ((2, 0), 'M1'), ((2, 0), (3, 0)), ((2, 1), (3, 0)), ((2, 1), (3, 1)), ((2, 2), (3, 1)), ((2, 3), 'B1'), ((3, 0), 'S0'), ((3, 1), 'S0')]
splot('z-luk-grzbietowy-stopy', WE, KRS, 'A1', (1.15, 1.05, .95, .9), od='z-luk-grzbietowy-stopy', st='L', cz=10, p=3, dl_max=3, ziarno=11, wyg=.13, sk_=1.3)
# żż. grzbietowe śródstopia (I–IV między kośćmi, 5 i 6 = brzegi), palców (po dwie, splotowato), międzygłowowe
SK = {}
def pod(P, r, gl=1.2): return skorna(P, r, gl=gl, k0=True, n=4, krok=1.4, wyg=1.1, doj=6.)
def bk(i, seg, t, b, dl=-.72): K1 = (PP, PS, PD)[seg][i]; return K1.p(t, b, dl, 1.7)
for n in (1, 2, 3, 4):
    a, b = bk(n-1, 0, .02, 1, -.95), bk(n, 0, .02, -1, -.95); web = (a+b)/2+[0, 0, 2.]; s = naj(LG[1:-1], (gz(n).p(.86, 0, -1, 2)+gz(n+1).p(.86, 0, -1, 2))/2)
    SK[n] = zyla('z-grzbietowe-srodstopia', pod(np.vstack([s, s*.45+web*.55+[0, 0, 1.5], web]), 1.2), (1.4, 1.2), kot=('z-luk-grzbietowy-stopy', s, 0), cz=n, S_=None, p=3, widok=[15, 55], krok=1.8)
s = LG[2]; SK[5] = zyla('z-grzbietowe-srodstopia', pod(np.vstack([s, gz(1).p(.93, -.75, -.9, 3), bk(0, 0, .06, -1, -.85)]), 1.1), (1.3, 1.1), kot=('z-luk-grzbietowy-stopy', s, 0), cz=5, S_=None, p=3, krok=1.8)
s = LG[-3]; SK[6] = zyla('z-grzbietowe-srodstopia', pod(np.vstack([s, gz(5).p(.95, .75, -.9, 3), bk(4, 0, .06, 1, -.85)]), 1.1), (1.2, 1.), kot=('z-luk-grzbietowy-stopy', s, 0), cz=6, S_=None, p=3, krok=1.8)
cz = 1; PV = {}
for i in range(5):
    for b in (-1, 1):
        n = (5 if b < 0 else 1) if i == 0 else (i if b < 0 else i+1) if i < 4 else (4 if b < 0 else 6); s = SK[n][-1]; T_ = [bk(i, 0, .3, b), bk(i, 0, .62, b, -.8), bk(i, 0, .95, b)]+([bk(i, 1, .5, b, -.75)] if i else [])+[bk(i, 2, .3, b), bk(i, 2, .62, b, -.75)]
        PV[i, b] = zyla('z-grzbietowe-palcow-stopy', fala(pod(np.vstack([s, T_]), .75, .9), .55, 9., 20+cz, (0, 0, 1)), (.95, .8, .5), kot=('z-grzbietowe-srodstopia', s, n), cz=cz, S_=None, zyly=False, luz=.15, p=3, widok=[15, 60], krok=1.3); cz += 1
    A, B = PV[i, -1], PV[i, 1]
    for q, (u, w) in enumerate(((.36, .48), (.62, .52), (.8, .9), (1., 1.))):                                          # poprzeczki; ostatnia = sieć podpaznokciowa
        a, bb = A[min(len(A)-1, int(u*(len(A)-1)))], B[min(len(B)-1, int(w*(len(B)-1)))]; m = (a+bb)/2; h = skora([m+[0, 0, 5]])[0][0]; M_ = np.array([m[0], m[1], max(m[2], h[2]-1.6)]) if q < 3 else m+L_*2.5+[0, 0, .8]
        surowo('z-grzbietowe-palcow-stopy', rowno(krzywa(np.array([a, M_, bb]), .7), 1.2), (.6, .55) if q < 3 else .45, cz=20+i*4+q, od='z-grzbietowe-palcow-stopy', p=4)
for n in (1, 2, 3, 4):
    a = SK[n][-2]; V = oska(szuk('z-podeszwowe-srodstopia', cz=n)[0])[-1]; g1 = (gz(n).p(.985, 1, 0, 0)+gz(n+1).p(.985, -1, 0, 0))/2+L_*5; zyla('z-miedzyglowowe-stopy', np.vstack([a, g1+[0, 0, 6], g1+[0, 0, -5], V]), (.95, .85, .8), kot=('z-grzbietowe-srodstopia', a, n), kon=('z-podeszwowe-srodstopia', V, n), cz=n, S_=None, zyly=False, dal=2.5, p=3, widok=[15, 40], krok=1.6)
# ── przeszywające stopy: tylne przez końce bliższe przestrzeni, przednie przez dalsze – na grzbiet
NW = [q for q in R.n if q['id'] == 'z-luk-grzbietowy-stopy' and q['cz'] >= 10]; WW = np.vstack([oska(q) for q in NW])
for c in tczs('luk-podeszwowy--gg-przeszywajace'):
    P, r = tet('luk-podeszwowy--gg-przeszywajace', c); Q = obokN(rowno(P, 1.), .6, .8, (-.9, -.3, 0)); kie = jedn(Q[-1]-Q[0])
    if c <= 3: e = naj(WW, Q[-1]+kie*9+[0, 0, 4]); zyla('z-przeszywajace-stopy', np.vstack([Q[1:], Q[-1]+kie*4, e]), (1., .85), kot=('z-luk-podeszwowy', None, (0, 1)), kon=('z-luk-grzbietowy-stopy', e), cz=c, S_=KS, o=.1, zyly=False, dal=2., p=3, widok=[40, 20], krok=1.6)
    else: n = c-3; e = SK[n][int(len(SK[n])*.55)]; zyla('z-przeszywajace-stopy', np.vstack([Q[1:], Q[-1]+[0, 0, 4], e]), (.85, .75), kot=('z-podeszwowe-srodstopia', None, n), kon=('z-grzbietowe-srodstopia', e, n), od='z-podeszwowe-srodstopia', cz=c, S_=KS, o=.1, zyly=False, dal=2., p=3, widok=[40, 20], krok=1.6)
P, r = tet('g-podeszwowa-gleboka'); Q = obokN(rowno(P[::-1], 1.), 1., .95, (1, 0, .2)); zyla('z-przeszywajace-stopy', Q[1:-1], (1.1, 1.1), kot=('z-luk-podeszwowy', None, (0, 1)), kon=('z-grzbietowe-stopy', None, (0, 1, 2)), cz=8, S_=KS, o=.1, zyly=False, dal=2.5, p=3, krok=1.6)
# ── sieć żylna piętowa (bok pięty)
c0 = np.array([80, -48, -34.]); WE = {'k': naj(OS, (99, -52, -6))}; g = np.random.default_rng(8)
for i, z in enumerate((-20, -34, -48)):
    for j, a in enumerate((60, 92, 124, 158)): x = np.radians(a+g.uniform(-6, 6)+(14 if i % 2 else 0)); h = skora_().promien(c0*[1, 1, 0]+[0, 0, z+g.uniform(-2, 2)], (np.sin(x), -np.cos(x), 0)); WE[i, j] = h[0]-jedn((np.sin(x), -np.cos(x), 0))*2.4
WE['b'] = naj(BB[1:-1], WE[0, 0]); KRS = [('k', (0, 1)), ('k', (0, 2)), ('b', (0, 0)), ((0, 0), (0, 1)), ((0, 1), (0, 2)), ((0, 2), (0, 3))]+[((i, j), (i+1, j)) for i in (0, 1) for j in range(4)]+[((0, j+1), (1, j)) for j in range(3)]+[((1, j), (2, j+1)) for j in range(3)]+[((2, j), (2, j+1)) for j in range(3)]
splot('z-siec-pietowa', WE, KRS, 'k', (1.05, .95, .85, .75), od='z-odstrzalkowa', st='L', cz=1, p=3, dl_max=3, ziarno=4, wyg=.12, sk_=1.4, widok=[125, 0])

# ═════════ DOPŁYWY ŻYŁ SKÓRNYCH GOLENI I UDA
o = dict(S_=None, p=3)
def sk(id, pts, r, kot, cz, kon=None, gl=2., **k):
    q = np.array([wz(kot[0], kot[1], 'L', *(kot[2:3] or [None]))[0]]+[nog(*p) if len(p) == 2 else np.array(p, float) for p in pts]+([wz(kon[0], kon[1], 'L', *(kon[2:3] or [None]))[0]] if kon else [])); Q = skorna(krzywa(q, 1.5), r, gl=gl, k1=bool(kon)); return zyla(id, fala(Q, .9, 34., cz+40, 'skora'), r, kot=kot, kon=kon, cz=cz, rkon=False, **{**o, **k})
ud1 = sk('z-odpiszczelowa', [przod(46, 714, 5.5), przod(52, 694, 5), (660, -22), (610, -8), (555, 6), (500, 20), (450, 36), (415, 48)], (2., 1.7, 1.4, .8), ('z-odpiszczelowa', 735), 1)
sk('z-odpiszczelowa', [(560, -14), (515, -26), (470, -34), (440, -32)], (1.2, .7), ('z-odpiszczelowa', 596, 1), 11)
sk('z-odpiszczelowa', [(500, 40), (470, 56)], (1.1, .6), ('z-odpiszczelowa', 535, 1), 12)
go1 = sk('z-odpiszczelowa', [(320, -60), (285, -38), (240, -20), (190, -8), (140, -4), (95, -12), (55, -10), (25, 6)], (1.7, 1.5, 1.2, .8), ('z-odpiszczelowa', 345), 2)
sk('z-odpiszczelowa', [(250, 8), (215, 24), (175, 34), (140, 42)], (1.1, .6), ('z-odpiszczelowa', 272, 2), 21)
go2 = sk('z-odpiszczelowa', [(312, -118), (270, -122), (225, -118), (180, -112), (135, -108), (95, -106), (60, -104), (28, -108), (2, -112)], (1.8, 1.6, 1.3, .8), ('z-odpiszczelowa', 332), 3)
sk('z-odpiszczelowa', [(420, -58), (400, -36), (378, -26)], (1.1, .55), ('z-odpiszczelowa', 440), 4); sk('z-odpiszczelowa', [(350, -80), (335, -56), (322, -34)], (1., .55), ('z-odpiszczelowa', 366), 5)
zyla('z-odpiszczelowa-dodatkowa', np.vstack([wz('z-odpiszczelowa', 742, 'L', 0)[0], (38.5, -144, 724), (31, -133, 707), (21.5, -119, 688), skorna(krzywa(np.vstack([(21.5, -119, 688), NOG((660, -98), (632, -110), (595, -124), (550, -138), (505, -150), (465, -160))]), 1.5), 1.8, gl=2.)[3:]]), (2.1, 1.9, 1.6, 1.), kot=('z-odpiszczelowa', 742, 0), cz=0, S_=None, p=2, widok=[-110, 0])
sk('z-odpiszczelowa-dodatkowa', [(610, -146), (580, -164), (545, -178)], (1.2, .65), ('z-odpiszczelowa-dodatkowa', 636, 0), 1); sk('z-odpiszczelowa-dodatkowa', [(520, -122), (490, -128)], (1., .6), ('z-odpiszczelowa-dodatkowa', 552, 0), 2)
UP = sk('z-udowo-podkolanowa', [(425, 184), (460, 182), (510, 180), (560, 182), (610, 178), (660, 181), (700, 176)], (1.7, 1.6, 1.4, 1.), ('z-odstrzalkowa', 401, 0), 0, p=2, widok=[180, 0])
sk('z-udowo-podkolanowa', [(540, -160), (565, -140)], (1.1, 1.1), ('z-udowo-podkolanowa', 515, 0), 1, kon=('z-odpiszczelowa-dodatkowa', 590, 0)); sk('z-udowo-podkolanowa', [(625, 164), (655, 150), (680, 142)], (1., .55), ('z-udowo-podkolanowa', 590, 0), 2)
g11 = oska(szuk('z-przeszywajace-uda', cz=22)[0]); zyla('z-udowo-podkolanowa', [naj(UP, (75, -25, 560)), (68, -30, 566), (66, -45, 570), naj(g11, (66, -60, 566))], (1.1, 1.), kot=('z-udowo-podkolanowa', None, 0), kon=('z-przeszywajace-uda', None, 22), S_=None, cz=3, p=3)
sk('z-odstrzalkowa', [(180, 160), (215, 142), (255, 128), (290, 122)], (1.4, .7), ('z-odstrzalkowa', 150, 0), 1); sk('z-odstrzalkowa', [(62, 142), (90, 126), (125, 112), (160, 104)], (1.2, .6), ('z-odstrzalkowa', 40, 0), 2)
sk('z-odstrzalkowa', [(208, -166), (232, -146)], (1.15, 1.1), ('z-odstrzalkowa', 186, 0), 3, kon=('z-odpiszczelowa', 256, 3)); sk('z-odstrzalkowa', [(118, -168), (140, -138)], (1., 1.), ('z-odstrzalkowa', 98, 0), 4, kon=('z-odpiszczelowa', 160, 3))
zyla('z-odstrzalkowa', np.vstack([wz('z-odstrzalkowa', 384, 'L', 0)[0], skorna(NOG((372, 188), (368, -164), (372, -138), (384, -118)), 1.3, k0=False), wz('z-odpiszczelowa', 392, 'L', 0)[0]]), (1.4, 1.3), kot=('z-odstrzalkowa', 384, 0), kon=('z-odpiszczelowa', 392, 0), S_=None, cz=5, rkon=False, p=3)
# ── przeszywające goleni: ze skóry w głąb
def prz(cz, id_g, zg, czg, id_s, zs, czs, r=1.25, sr=(), **k): a, b = wz(id_g, zg, 'L', czg)[0], wz(id_s, zs, 'L', czs)[0]; zyla('z-przeszywajace-goleni', np.vstack([a]+[np.array(q, float) for q in sr]+[fala(rowno(np.array([a, a*.35+b*.65, b]), 2.), 1.2, 30., cz)[3:]]) if not len(sr) else np.vstack([a, np.array(sr, float), b]), (r, r*.9), kot=(id_g, zg, czg), kon=(id_s, zs, czs), od=id_g, cz=cz, S_=KKO, rkon=False, p=2, widok=k.pop('widok', [-110, 0]), **k)
for c, (zg, zs) in enumerate(((66, 56), (104, 94), (146, 135))): prz(c+1, 'z-piszczelowe-tylne', zg, (0, 1), 'z-odpiszczelowa', zs, 3)
prz(4, 'z-piszczelowe-tylne', 262, 0, 'z-odpiszczelowa', 246, 3, 1.35)
for c, (zg, zs) in enumerate(((214, 204), (120, 108))): P = wz('z-piszczelowe-przednie', zg, 'L', (0, 1))[0]; prz(5+c, 'z-piszczelowe-przednie', zg, (0, 1), 'z-odpiszczelowa', zs, 2, 1.1, sr=[P+[-1, -9, 0]], widok=[20, 0])
for c, (zg, zs) in enumerate(((150, 138), (84, 74))): prz(7+c, 'z-strzalkowe', zg, (0, 1), 'z-odstrzalkowa', zs, 0, 1.15, widok=[160, 0])

# ═════════ PACHWINA: gwiazda żylna trójkąta udowego
o = dict(S_=None, p=3)
NP = tow('z-nabrzuszna-powierzchowna', 't-nabrzuszna-powierzchowna', 0, (1.7, 1.5, 1.2, .8), (-1, -.1, 0), ('z-udowa', (42, -130, 801)), cz=0, zakres=(.13, 1), doj=[(42, -131, 801), (44, -141, 804), (49.5, -150.5, 811)], widok=[8, 5], **o)
drzewko('z-nabrzuszna-powierzchowna', 't-nabrzuszna-powierzchowna', (-.8, 0, .5), sk=1.7, rmin=.55, bez=[0], W={0: 0}, **o)
nk = wz('z-nabrzuszna-powierzchowna', 879, 'L', 0)[0]; zyla('z-nabrzuszna-powierzchowna', [nk, przod(37, 880, 3.4), przod(30.5, 880, 3.6), (25.1, -190.8, 880.4)], (.9, .5), kot=('z-nabrzuszna-powierzchowna', nk, 0), cz=9, uklad=False, **o)          # zespolenie z ż. przypępkową
pn = wz('z-piersiowo-nabrzuszne', (58, -178, 890), 'L', 0)[0] if szuk('z-piersiowo-nabrzuszne') else None
if pn is not None: nk = wz('z-nabrzuszna-powierzchowna', pn+[0, 0, -9], 'L', 0)[0]; zyla('z-nabrzuszna-powierzchowna', [nk, (nk+pn)/2+[0, -1., 0], pn], (.95, .85), kot=('z-nabrzuszna-powierzchowna', nk, 0), cz=8, uklad=False, **o)     # zespolenie z ż. piersiowo-nabrzuszną
tow('z-okalajaca-biodro-powierzchowna', 't-okalajaca-biodro-powierzchowna', 0, (1.5, 1.3, 1., .7), (0, 0, -1), ('z-udowa', (42, -130, 798)), cz=0, zakres=(.17, 1), doj=[(42, -131, 797), (47.5, -143, 799.5), (58, -151, 803)], widok=[25, 5], **o)
tow('z-okalajaca-biodro-powierzchowna', 't-okalajaca-biodro-powierzchowna', 0, (1., .8), (0, 0, 1), ('z-okalajaca-biodro-powierzchowna', (80, -158, 822), 0), cz=2, zakres=(.42, 1), widok=[25, 5], **o)
drzewko('z-okalajaca-biodro-powierzchowna', 't-okalajaca-biodro-powierzchowna', (0, 0, -1), sk=1.6, rmin=.5, bez=[0], W={0: 0}, **o)
SZ = tow('z-sromowe-zewnetrzne', 'tt-sromowe-zewnetrzne', 1, (1.4, 1.2, .8), (0, 0, -1), ('z-udowa', (41, -131, 795)), cz=1, zakres=(.2, 1), doj=[(41, -132, 795), (40.5, -143, 797), (37.5, -151, 799)], widok=[-5, 5], **o)
drzewko('z-sromowe-zewnetrzne', 'tt-sromowe-zewnetrzne', (0, 0, 1), sk=1.5, rmin=.5, tylko=[11], W={1: 1}, **o)
tow('z-sromowe-zewnetrzne', 'tt-sromowe-zewnetrzne', 2, (1.3, 1.1, .7), (-.3, .2, -1), ('z-udowa', (41, -132, 780)), cz=2, zakres=(.16, 1), doj=[(41, -133, 780), (40.5, -145, 781)], widok=[-5, 5], **o)
gp, gr = tet('t-grzbietowa-pracia', 0); zew = gp+np.array([0, 0, 0]); m = (gp[:, 1] < -133); T = np.gradient(gp, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; Nz = np.cross(T, [1., 0, 0]); Nz *= np.sign(Nz[:, 2:3]+1e-6)*1. if False else 1.
sred = gp[len(gp)//2]; Nz = np.where(((Nz*(gp-np.array([4, -160, 760]))).sum(1) < 0)[:, None], -Nz, Nz); GP = (gp+Nz*3.6)[m]+[1.5, 0, 0]
zyla('z-grzbietowe-powierzchowne-pracia', np.vstack([(14, -161.5, 795), (9, -162, 796), rowno(GP, 1.5)[14:]]), (1.05, .9, .6), kot=('z-sromowe-zewnetrzne', (14, -160, 796), 1), cz=0, plec='m', widok=[40, 15], **o)
zyla('z-grzbietowe-powierzchowne-pracia', [(12, -161, 795), (7, -158.5, 789), (4, -152, 783), (3, -143.5, 779), (2.8, -134, 773)], (.8, .5), kot=('z-sromowe-zewnetrzne', (12, -161, 795), 1), cz=11, plec='k', widok=[10, 5], **o)
import _kz1_zespolenia as Z1; Z1.zespolenia(R, 'kd')                                   # KONTROLA-Z1: brakujące zespolenia z książki
R.zapisz()
