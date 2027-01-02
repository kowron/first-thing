"""Region „miednica”: żyły biodrowe z dopływami ściennymi i trzewnymi, sploty miednicy (28 id). Uruchom: python3 zyly_src/miednica.py → zyly/miednica.json
Kierunek osi: ujście → obwód. Pnie z mk_pnie.py, narzędzia z mk_nar_z.py. Płeć zawsze w polu plec (m: prącie, stercz, powrózek; k: macica, pochwa, łechtaczka, wargi); bez plec = u obojga.
Sploty to siatki o wspólnych węzłach: węzły leżące na końcach żż. (górnej, środkowych i dolnych odbytniczych, pęcherzowych, sromowych) są dokładnie w tych punktach po obu stronach."""
from mk_pnie import *
R = region('miednica'); O = pnie(); obce('brzuch', ids=['z-glowna-dolna', 'z-splot-wiciowaty', 'z-odbytnicza-gorna', 'z-jadrowa-lewa', 'z-przypepkowe']); obce('klatka', ids=['z-nabrzuszne-gorne', 'z-ledzwiowa-wstepujaca-lewa', 'z-ledzwiowa-wstepujaca-prawa'])
ZN = np.load(T3+'/cialo/zenskie.npz'); ZEN = lambda n: siec_(ZN[n+'_v'], ZN[n+'_t'])
PECH, STER, ODB, KRZY = Pow('Urinary bladder'), Pow('Prostate'), Pow('Rectum'), Pow('Sacrum'); POCH, MAC = ZEN('pochwa_S'), ZEN('macica-trzon_S')
lus = lambda P: np.array(P, float)*[-1, 1, 1]
def gest(P, r, kr): Q = rowno(P, kr); return Q, rr(r, len(Q))
def przypnij(WE, punkty, prog=14., zajete=None):
    """najbliższe wolne węzły splotu przesuwa dokładnie w podane punkty; zwraca klucze"""
    zajete = set() if zajete is None else zajete; W = []
    for p in punkty:
        k = min((q for q in WE if q not in zajete), key=lambda q: np.linalg.norm(np.array(WE[q])-p))
        if np.linalg.norm(np.array(WE[k])-p) > prog: print('  węzeł daleko', p, np.linalg.norm(np.array(WE[k])-p).round(1))
        WE[k] = np.array(p, float); zajete.add(k); W.append(k)
    return W
def koniec(id, cz=0, st='L'): return oska(szuk(id, st, cz)[0])[-1]
# ═════════ PNIE: biodrowe wspólne, zewnętrzna, wewnętrzna
surowo('z-biodrowa-wspolna', *gest(*O['bw'], 3.), lustro=False, p=1, widok=[0, 5]); surowo('z-biodrowa-wspolna-prawa', *gest(*O['bwp'], 3.), st='P', p=1, widok=[0, 5])
BZ = surowo('z-biodrowa-zewnetrzna', *gest(*O['bz'], 3.), p=1, widok=[-15, 15]); BW = surowo('z-biodrowa-wewnetrzna', *gest(*O['bwew'], 2.6), p=1, widok=[-55, 15])
# ═════════ DOPŁYWY ŚCIENNE
o = dict(p=2)
KPA, KPB, _ = dwie('z-krzyzowa-posrodkowa', 't-krzyzowa-posrodkowa', 0, (1.6, 1.4, 1.1, .75), (1, -.25, 0), ('z-biodrowa-wspolna', (5, -103, 921)), st='S', zakres=(.24, .97), pien=88, doj=[(5, -103, 921), (4.8, -96, 912)], co=20, rB=.8, widok=[0, 20], **o)
# żż. krzyżowe boczne: dokładnie przez ujścia gg. rdzeniowych (USTALENIA: zyly-zatoki)
RDZ = np.array([(19, -39.4, 879.8), (19.2, -26.4, 865.6), (18.6, -19.4, 854.4), (17.8, -14.6, 837.6)])
def przez(P, pts):
    for _ in range(3):
        for p in pts: d = np.linalg.norm(P-p, axis=1); j = int(d.argmin()); l = luk(P); P = P+(p-P[j])*np.exp(-((l-l[j])/5.)**2)[:, None]
    return P
def krzb(P, r, cz, pts, **k): p0, r0 = wz('z-biodrowa-wewnetrzna', P[0], 'L'); Q = przy(rowno(krzywa(np.array(P, float), 1.), 1.2), p0); Q = uloz(Q, r, KRZY, .4, .3, st0=r0+1, wezly=[(p0, r0+5)]); return zyla('z-krzyzowe-boczne', przez(Q, pts), r, kot=('z-biodrowa-wewnetrzna', p0), cz=cz, uklad=False, widok=[-20, 25], krok=1.8, **o, **k)
KB1 = krzb([(29, -61, 873), (25.5, -53, 876), RDZ[0]], (1.4, 1.1), 1, RDZ[:1])
KB2 = krzb([(34, -50, 857), (28.5, -36.5, 862.5), (23, -29.5, 865.8), *RDZ[1:], (15.5, -15.5, 824), (11.5, -14, 812), (7.5, -15.5, 801)], (1.6, 1.4, 1.2, .7), 2, RDZ[1:])
zyla('z-krzyzowe-boczne', [KB1[-1], (20, -33, 874), wz('z-krzyzowe-boczne', RDZ[1], 'L', 2)[0]], (.95, .95), kot=('z-krzyzowe-boczne', None, 1), kon=('z-krzyzowe-boczne', RDZ[1], 2), cz=3, S_=KRZY, p=3)
# splot krzyżowy: między ż. pośrodkową a bocznymi, na powierzchni miednicznej kości krzyżowej
def nakrz(x, z, o=1.2): h = KRZY.promien((x, -150, z), (0, 1, 0)); return h[0]+np.array([0, -o, 0])
WE = {}; g = np.random.default_rng(2); ZR = (884, 871, 857, 843, 829, 815); nk = lambda P, z: P[2:-1][abs(P[2:-1, 2]-z).argmin()]; KBS = np.vstack([KB1, KB2])
for i, z in enumerate(ZR):
    WE['s', i] = nk(KPA, z); lb = KB1[-3] if i == 0 else nk(KB2[KB2[:, 2] < 866.5], z); WE['l', i], WE['p', i] = lb, lus(lb)
    for s in (-1, 1): WE['m%d' % s, i] = nakrz(s*(.52*abs(lb[0])+1.5)+g.uniform(-1, 1), z-6.5+g.uniform(-1.5, 1.5))
KRS = [(('s', i), ('m%d' % s, i)) for i in range(6) for s in (-1, 1)]+[(('m%d' % s, i), (b, i)) for i in range(6) for s, b in ((1, 'l'), (-1, 'p'))]+[(('m%d' % s, i), (b, i+1)) for i in range(5) for s, b in ((1, 'l'), (-1, 'p'))]+[(('m%d' % s, i), ('s', i+1)) for i in range(5) for s in (-1, 1)]
splot('z-splot-krzyzowy', WE, KRS, ('s', 0), (.85, .75, .65), M=KRZY, od='z-krzyzowa-posrodkowa', cz=1, p=3, dl_max=3, ziarno=5, wyg=.12, widok=[0, 25])
# ż. biodrowo-lędźwiowa
BL = tow('z-biodrowo-ledzwiowa', 't-biodrowo-ledzwiowa', 3, (1.7, 1.4, .8), (0, -.4, 1), ('z-biodrowa-wewnetrzna', (32, -74, 891)), cz=0, zakres=(.04, 1), doj=[(32.5, -74, 891.5), (36.5, -69, 897), (42, -66.5, 902)], widok=[-10, 45], **o)
drzewko('z-biodrowo-ledzwiowa', 't-biodrowo-ledzwiowa', lambda c, P: {1: (1, -.3, 0), 2: (0, -.3, 1), 4: (0, -.5, 1), 5: (0, -.3, 1), 6: (0, -.5, 1)}[c], sk=1.6, rmin=.55, tylko=[4, 5, 6], W={3: 0}, S_=KUD, p=3)
P, r = tet('t-biodrowo-ledzwiowa', 1); L1 = zyla('z-biodrowo-ledzwiowa', np.vstack([wz('z-biodrowo-ledzwiowa', (44, -66, 903), 'L', 0)[0], obokN(rowno(P, 1.4), rr(r, len(rowno(P, 1.4))), 1.1, (1, -.4, 0))[6:]]), (1.25, 1.1, .7), kot=('z-biodrowo-ledzwiowa', (43, -66, 902), 0), cz=1, p=2)
P, r = tet('t-biodrowo-ledzwiowa', 3); q = rowno(P, 1.4); zyla('z-biodrowo-ledzwiowa', obokN(q, rr(r, len(q)), .9, (0, .3, -1))[12:], (1., .6), kot=('z-biodrowo-ledzwiowa', None, 0), cz=7, p=3)          # „częściowo podwójnie”
zyla('z-biodrowo-ledzwiowa', [wz('z-biodrowo-ledzwiowa', 919, 'L', 1)[0], (35, -73, 919), (31.2, -84, 917)], (1.2, 1.2), kot=('z-biodrowo-ledzwiowa', 919, 1), kon=('z-ledzwiowa-wstepujaca-lewa', (31.2, -84, 917)), cz=10, rkon=False, p=2)
# żż. pośladkowe górne: pień przez otwór nadgruszkowy, dalej parzyste
GG = tow('z-posladkowe-gorne', 't-posladkowa-gorna', 0, (3.2, 3.), (0, .5, -1), ('z-biodrowa-wewnetrzna', (33, -51, 859)), cz=0, zakres=(.1, 1), doj=[(33, -51, 859), (41, -50, 858)], p=1, widok=[180, 5])
for c, (t, rz, N, pien) in enumerate(((1, (2.2, 1.7, .8), (0, .3, -1), 12), (2, (1.9, 1.5, .8), (0, .3, -1), 16), (7, (2., 1.6, .8), (0, .4, -1), 10))):
    dwie('z-posladkowe-gorne', 't-posladkowa-gorna', t, rz, N, ('z-posladkowe-gorne', None, (0, 1)), cz=t, czB=t+40, czM=t*10+100, pien=pien, co=24, widok=[180, 5], **o)
drzewko('z-posladkowe-gorne', 't-posladkowa-gorna', (.3, .3, 1), sk=1.5, rmin=.55, tylko=[3, 4, 5, 6, 8, 9, 10, 11], W={0: 0, 1: 1, 2: 2, 7: 7}, S_=KUD, p=3)
# żż. pośladkowe dolne
GD, GDB, _ = dwie('z-posladkowe-dolne', 't-posladkowa-dolna', 0, (3., 2.7, 2.2, .9), [(0, (-.7, .8, 0)), (.2, (.3, 1, -.6)), (.5, (-1, .6, 0)), (1, (-1, .3, 0))], ('z-biodrowa-wewnetrzna', BW[-1]), cz=0, czB=41, czM=101, zakres=(.03, 1), pien=62, co=26, p=1, widok=[180, 0])
drzewko('z-posladkowe-dolne', 't-posladkowa-dolna', lambda c, P: (-1, .3, 0) if c in (3, 4, 6, 7) else (0, .4, -1), sk=1.5, rmin=.55, tylko=[1, 2, 3, 4, 5, 7, 8, 11, 12], W={0: 0}, S_=KUD, p=3)
P, r = tet('t-posladkowa-dolna', 6); q = rowno(P, 1.5); zyla('z-posladkowe-dolne', np.vstack([wz('z-posladkowe-dolne', (77, -39, 764), 'L', 0)[0], obokN(q, rr(r, len(q)), 1.2, (-1, .3, 0))[8:]]), (1.6, 1.4, .9), kot=('z-posladkowe-dolne', None, 0), cz=6, **o)            # silny dopływ wzdłuż n. kulszowego
a = wz('z-posladkowe-gorne', (70, -17, 874), 'L', 7)[0]; b = wz('z-posladkowe-dolne', (62, -22, 814), 'L', (0, 7))[0]; zyla('z-posladkowe-dolne', [b, (66, -10, 826), (70, -5, 846), (71, -9, 863), a], (1.5, 1.5), kot=('z-posladkowe-dolne', b, (0, 7)), kon=('z-posladkowe-gorne', a, 7), cz=50, rkon=False, **o)          # silne zespolenie za m. gruszkowatym
# żż. zasłonowe
ZA, ZB, _ = dwie('z-zaslonowe', 't-zaslonowa', 0, (2., 1.8, 1.6), [(0, (-.3, .4, -1)), (1, (-.5, .3, -1))], ('z-biodrowa-wewnetrzna', (35, -47.5, 852)), cz=0, czB=41, czM=101, zakres=(.12, 1), pien=30, doj=[(35.5, -48, 852), (39, -53, 852.5)], co=18, widok=[-60, 10], **o)
drzewko('z-zaslonowe', 't-zaslonowa', lambda c, P: {1: (.5, .8, 0), 2: (0, .6, -1), 4: (0, .8, -.6), 5: (-.6, .2, -.6)}.get(c, (0, .5, -1)), sk=1.5, rmin=.55, tylko=[1, 2, 3, 4, 5, 6, 7, 8, 9], W={0: 0}, S_=KUD, p=3)
# ═════════ DOPŁYWY Ż. BIODROWEJ ZEWNĘTRZNEJ
NDA, NDB, _ = dwie('z-nabrzuszna-dolna', 't-nabrzuszna-dolna', 0, (2.1, 1.7, 1.3, .7), (-1, .1, 0), ('z-biodrowa-zewnetrzna', (45, -105, 834)), cz=0, czB=41, czM=101, zakres=(.085, .985), doj=[(45, -105.5, 834), (45.5, -113, 834.5)], pien=96, co=24, dalej=[(31.4, -196, 1024.1)], dalejB=[(34.6, -196, 1023.9)], N2=(1, .1, 0), widok=[15, 5], **o)
drzewko('z-nabrzuszna-dolna', 't-nabrzuszna-dolna', lambda c, P: (0, .3, 1) if c == 2 else (0, .3, -1), sk=1.6, rmin=.55, tylko=[1, 2, 3], W={0: 0}, S_=None, p=3)
OGA, OGB, _ = dwie('z-okalajaca-biodro-gleboka', 't-okalajaca-biodro-gleboka', 0, (1.8, 1.5, 1.2, .7), [(0, (0, -.6, 1)), (.45, (0, -.6, 1)), (.7, (-1, 0, .5)), (1, (-1, .2, 0))], ('z-biodrowa-zewnetrzna', (46, -99, 839)), cz=0, czB=41, czM=101, zakres=(.07, 1), doj=[(46, -100, 839.5), (51, -106, 843.5), (58, -108, 844), (64, -112, 843)], pien=52, co=11, rm=.5, widok=[15, 20], **o)
drzewko('z-okalajaca-biodro-gleboka', 't-okalajaca-biodro-gleboka', lambda c, P: (-1, 0, 0) if c == 1 else (0, .3, 1), sk=1.6, rmin=.55, tylko=[1, 2], W={0: 0}, S_=KUD, p=3)
P, r = tet('t-nabrzuszna-dolna--g-lonowa', 1); P0, r0 = tet('t-nabrzuszna-dolna--g-lonowa', 0); i = int(np.linalg.norm(P0-P[0], axis=1).argmin()); q = np.vstack([P[::-1], P0[:i][::-1]])          # żylny „wieniec śmierci”: ż. zasłonowa ↔ biodrowa zewnętrzna
q = obokN(rowno(q, 1.4), .6, 1.2, (-.8, .5, 0)); a = wz('z-zaslonowe', q[0], 'L', 0)[0]; zyla('z-zaslonowe', np.vstack([a, q[3:-4], (45.5, -109, 830.5)]), (1.3, 1.3), kot=('z-zaslonowe', a, 0), kon=('z-biodrowa-zewnetrzna', (44.5, -109, 832)), cz=30, rkon=False, widok=[-50, 25], **o)
DJ = tow('z-dzwigacza-jadra', 't-dzwigacza-jadra', 0, (1.2, 1., .6), (0, -.4, 1), ('z-nabrzuszna-dolna', (46, -115, 835), 0), cz=0, zakres=(.055, 1), doj=[(46, -115, 835), (52, -115.5, 838.5)], plec='m', S_=KUD, p=3, widok=[15, 10])

# ═════════ Ż. SROMOWA WEWNĘTRZNA i żyły krocza
SA, SB, _ = dwie('z-sromowa-wewnetrzna', 't-sromowa-wewnetrzna', 0, (2., 1.8, 1.5, 1.3), [(0, (-.8, .6, 0)), (.25, (-.6, 1, 0)), (.45, (-1, .3, 0)), (.7, (-.7, .4, .5)), (1, (-.3, .3, 1))], ('z-biodrowa-wewnetrzna', BW[-2]), cz=0, czB=41, czM=101, zakres=(.03, .985), pien=52, co=22, widok=[-50, 15], **o)
ES = SA[-1]
drzewko('z-odbytnicze-dolne', 't-odbytnicza-dolna', (0, .5, -1), sk=1.6, rmin=.6, kot=('z-sromowa-wewnetrzna', None, (0, 41)), S_=None, W=None, p=3, widok=[150, -15])
o3 = dict(S_=None, p=3)
P, r = tet('t-kroczowa', 0); q = rowno(P, 1.4); zyla('z-mosznowe-tylne', obokN(q, rr(r, len(q)), 1.2, (.3, .3, -1)), (1.35, 1.1), kot=('z-sromowa-wewnetrzna', None, (0, 41)), cz=0, widok=[170, -30], **o3)
drzewko('z-mosznowe-tylne', 't-kroczowa', lambda c, P: (.7, .5, 0) if c in (3, 5, 11, 13) else (0, .6, -1), sk=1.55, rmin=.5, tylko=[3, 4, 5, 11, 12, 13], W={0: 0}, **o3)
drzewko('z-opuszki-pracia', 't-opuszki-pracia', (0, .4, -1), sk=1.45, rmin=.55, kot=('z-sromowa-wewnetrzna', None, (0, 41)), widok=[-30, -20], **o3)
drzewko('z-glebokie-pracia', 't-gleboka-pracia', (.8, .1, -.6), sk=1.4, rmin=.5, kot=('z-sromowa-wewnetrzna', None, (0, 41)), widok=[60, 5], **o3)

# ═════════ DOPŁYWY TRZEWNE I SPLOTY
def kula(M, c, az, el, odst=1.1): a, e = np.radians(az), np.radians(el); k = np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)]); h = M.promien(c, k); return h[-1]+k*odst if len(h) else None
def obwod(M, z, a, odst=1.):
    L = trimesh.intersections.mesh_plane(M.m, [0, 0, 1], [0, 0, z]).reshape(-1, 3); c = (L.min(0)+L.max(0))/2; k = np.array([np.sin(np.radians(a)), -np.cos(np.radians(a)), 0]); h = M.promien((c[0], c[1], z), k); h = [q for q in h if np.linalg.norm(q-c) < 34]
    if not h: q, _, n = M.najblizej([c+k*16]); return q[0]+n[0]*odst
    return h[-1]+k*odst
def romb(nw, nk):
    """krawędzie rombowej siatki nw rzędów × nk kolumn (dookoła, rzędy nieparzyste przesunięte o pół kolumny)"""
    return [((i, j), (i+1, (j-(0 if i % 2 else 1)) % nk)) for i in range(nw-1) for j in range(nk)]+[((i, j), (i+1, (j+(1 if i % 2 else 0)) % nk)) for i in range(nw-1) for j in range(nk)]
# splot odbytniczy: żż. środkowe → siatka na dolnej części odbytnicy; góra ↔ ż. odbytnicza górna, dół ↔ żż. dolne; w kanale odbytu kłębki
P, r = tet('t-odbytnicza-srodkowa', 0); P3, _ = tet('t-odbytnicza-srodkowa', 3); q = rowno(np.vstack([P, P3[2:]]), 1.4); e = P3[-1]; e = ODB.najblizej([e]); e = e[0][0]+e[2][0]*1.1
OS_ = zyla('z-odbytnicze-srodkowe', np.vstack([obokN(q, .85, 1.5, (0, .8, -.5))[2:-3], e]), (1.7, 1.5, 1.2), kot=('z-biodrowa-wewnetrzna', BW[-1]), cz=0, S_=None, widok=[-150, 10], **o)
P1, _ = tet('t-odbytnicza-srodkowa', 2); q = rowno(P1, 1.4); e2 = ODB.najblizej([P1[-1]]); e2 = e2[0][0]+e2[2][0]*1.1; OS2 = zyla('z-odbytnicze-srodkowe', np.vstack([obokN(q, .5, 1., (0, .5, -1))[1:-3], e2]), (1.1, .9), kot=('z-odbytnicze-srodkowe', None, 0), cz=2, S_=None, p=3)
P1, _ = tet('t-odbytnicza-srodkowa', 1); q = rowno(P1, 1.4); e1 = ODB.najblizej([P1[-1]]); e1 = e1[0][0]+e1[2][0]*1.1; OS1 = zyla('z-odbytnicze-srodkowe', np.vstack([obokN(q, .5, 1., (0, .5, -1))[1:-3], e1]), (1.1, .9), kot=('z-odbytnicze-srodkowe', None, 0), cz=1, S_=None, p=3)
g = np.random.default_rng(4); WE = {}
for i, z in enumerate((820, 806, 793, 780, 767)):
    for j in range(8): WE[i, j] = obwod(ODB, z+g.uniform(-2, 2), 22.5+45*j+(22.5 if i % 2 else 0)+g.uniform(-6, 6))
for q in WE:
    y, d, n = KRZY.najblizej([WE[q]]); d = d[0]*np.sign((WE[q]-y[0])@n[0]); WE[q] = WE[q]+n[0]*(1.6-d) if d < 1.6 else WE[q]
zaj = set(); K0 = przypnij(WE, [OS_[-1], lus(OS_[-1])], zajete=zaj)[0]; przypnij(WE, [OS2[-1], lus(OS2[-1])], zajete=zaj)
OG = [oska(c)[-1] for c in OBCE if c['id'] == 'z-odbytnicza-gorna' and 796 < oska(c)[-1][2] < 822]; OG = [p for i, p in enumerate(OG) if all(np.linalg.norm(p-q) > 6 for q in OG[:i])]; przypnij(WE, OG, 16, zaj)
OD_ = [koniec('z-odbytnicze-dolne', c) for c in (1, 2, 3)]; przypnij(WE, OD_+[lus(p) for p in OD_], 16, zaj)
czn = splot('z-splot-odbytniczy', WE, romb(5, 8)+[((4, j), (4, (j+1) % 8)) for j in range(8)], K0, (1.05, .95, .9, .85), M=ODB, odst=-.1, S_=KRZY, od='z-odbytnicze-srodkowe', cz=1, p=3, dl_max=4, ziarno=6, wyg=.13, widok=[165, 5])
for j in range(8):          # kłębki żylne: krótkie, bańkowate, po wewnętrznej stronie odbytu
    a = WE[4, j]; c = np.array([0, -37.5, a[2]-1]); d = jedn((c-a)*[1, 1, 0]); surowo('z-splot-odbytniczy', rowno(krzywa(np.array([a, a+d*3.2+[0, 0, -2.6], a+d*5.4+[0, 0, .6], a+d*5.6+[0, 0, 5.5]]), .6), .95), (.75, 1.35, 1.6, .7), st='S', cz=czn+j, od='z-splot-odbytniczy', p=4)
# żż. pęcherzowe i splot pęcherzowy
cp = np.array([0, -88, 812.]); wP = lambda az, el: kula(PECH, cp, az, el, 1.2)
P, r = tet('t-pecherzowa-dolna', 0); q = rowno(P, 1.4); PE0 = zyla('z-pecherzowe', np.vstack([obokN(q, rr(r, len(q)), 1.6, (-.2, .9, .4))[2:-3], wP(128, -4)]), (1.8, 1.6, 1.3), kot=('z-biodrowa-wewnetrzna', BW[-3]), cz=0, S_=None, widok=[-60, 15], **o)
PE1 = zyla('z-pecherzowe', [(34, -49, 855), (39.5, -59, 851), (42.5, -71, 842), (39.5, -80, 829), wP(92, 6)], (1.7, 1.5, 1.2), kot=('z-biodrowa-wewnetrzna', (34, -49, 855)), cz=1, S_=None, **o)
PE2 = zyla('z-pecherzowe', [(37, -46.5, 846), (41.5, -53, 836), (40, -62, 821), (32, -72, 808), wP(112, -34)], (1.6, 1.4, 1.1), kot=('z-biodrowa-wewnetrzna', BW[-1]), cz=2, S_=None, **o)
g = np.random.default_rng(9); WE = {}
for i, el in enumerate((9, -14, -36, -58)):
    for j in range(10): WE[i, j] = wP(18+36*j+(18 if i % 2 else 0)+g.uniform(-5, 5), el+g.uniform(-3, 3))
zaj = set(); K0 = przypnij(WE, [PE0[-1], lus(PE0[-1])], 18, zaj)[0]; przypnij(WE, [PE1[-1], lus(PE1[-1]), PE2[-1], lus(PE2[-1])], 18, zaj)
splot('z-splot-pecherzowy', WE, romb(4, 10), K0, (1.35, 1.2, 1.05, .95), M=PECH, od='z-pecherzowe', cz=1, p=3, dl_max=4, ziarno=8, wyg=.13, widok=[-40, 15]); WPE = dict(WE)
# splot sterczowy (♂): przód i boki gruczołu krokowego; góra ↔ splot pęcherzowy, przód ↔ ż. grzbietowa prącia, tył ↔ odbytniczy
cs = np.array([-1, -80, 782.]); wS = lambda az, el: kula(STER, cs, az, el, 1.2)
ST0 = zyla('z-pecherzowe', [PE2[int(len(PE2)*.62)], (33, -74, 800), (26, -80, 790), wS(100, 0)], (1.5, 1.3), kot=('z-pecherzowe', PE2[int(len(PE2)*.62)], 2), cz=3, plec='m', S_=None, **o)
WE = {}; g = np.random.default_rng(12)
for i, el in enumerate((30, 2, -30)):
    for j in range(8): WE[i, j] = wS(22.5+45*j+(22.5 if i % 2 else 0)+g.uniform(-5, 5), el+g.uniform(-4, 4))
zaj = set(); K0 = przypnij(WE, [ST0[-1], lus(ST0[-1])], 16, zaj)[0]; PRZOD = min((q for q in WE if q not in zaj), key=lambda q: np.linalg.norm(np.array(WE[q])-[0, -99, 783])); WE[PRZOD] = WE[PRZOD]*[.2, 1, 1]
KRS = romb(3, 8)
for j in range(8):          # łączniki ze splotem pęcherzowym
    if j % 2: continue
    k = min((q for q in WPE if q[0] == 3), key=lambda q: np.linalg.norm(np.array(WPE[q])-WE[0, j])); WE['v', j] = np.array(WPE[k]); KRS.append(((0, j), ('v', j)))
splot('z-splot-sterczowy', WE, KRS, K0, (1.2, 1.05, .95, .85), M=None, od='z-pecherzowe', plec='m', cz=1, p=3, dl_max=4, ziarno=2, wyg=.16, widok=[-35, 10])
# ż. grzbietowa prącia: pośrodkowo między tętnicami; pod spojeniem do obu żż. sromowych i do splotu sterczowego
gp, gr = tet('t-grzbietowa-pracia', 0); sr = np.array(gp)*[0, 1, 1]; m = sr[:, 1] < -112; oG = dict(st='S', S_=None, plec='m')
GPV = zyla('z-grzbietowa-pracia', np.vstack([ES, (2.4, -106, 780), sr[m]]), (1.35, 1.6, 1.5, 1.3, .9), kot=('z-sromowa-wewnetrzna', ES, 0), cz=0, p=2, widok=[50, 20], uklad=False, **oG)
v0 = GPV[np.linalg.norm(GPV-[1, -110, 782], axis=1).argmin()]; zyla('z-grzbietowa-pracia', [v0, (-1.6, -107, 780.5), lus(ES)], (1.3, 1.2), kot=('z-grzbietowa-pracia', v0, 0), cz=1, uklad=False, p=2, **oG)
G.PRZ = np.array(WE[PRZOD]); zyla('z-grzbietowa-pracia', [GPV[np.linalg.norm(GPV-[1, -112, 783], axis=1).argmin()], (0, -106, 785), G.PRZ], (1.35, 1.2), kot=('z-grzbietowa-pracia', (1, -112, 783), 0), cz=2, uklad=False, p=2, **oG)
for c in tczs('t-grzbietowa-pracia'):                                      # żż. okalające prącie (9 par) i korzenie w żołędzi
    if not 1 <= c <= 12: continue
    P, r = tet('t-grzbietowa-pracia', c); q = rowno(P, 1.1); j = int(np.linalg.norm(gp-P[0], axis=1).argmin()); t = jedn(gp[min(j+2, len(gp)-1)]-gp[max(j-2, 0)]); q = q+t*1.25
    for s, c0 in ((1, 40), (-1, 60)):
        Q = q*[s, 1, 1]; v = GPV[np.linalg.norm(GPV-Q[0]*[0, 1, 1], axis=1).argmin()]; n = jedn(np.cross(t, [1, 0, 0])); n *= np.sign(n@(gp[j]-np.array([4, -150, 760]))); zyla('z-grzbietowa-pracia', np.vstack([v, Q[0]*[.75, 1, 1]+n*1.25, Q[2:]]), (.75, .5), kot=('z-grzbietowa-pracia', v, 0), cz=c0+c, uklad=False, krok=1.4, p=4, **oG)
# ♀ ż. grzbietowa łechtaczki: do ż. sromowej i do splotu pęcherzowego
gk = tet('t-grzbietowa-pracia', 21)[0]*[0, 1, 1]; oK = dict(st='S', S_=None, plec='k', uklad=False); GKV = zyla('z-grzbietowa-pracia', np.vstack([ES, (2, -106, 777.5), gk[gk[:, 1] < -111]]), (1.1, 1., .7), kot=('z-sromowa-wewnetrzna', ES, 0), cz=21, p=2, widok=[25, 25], **oK)
v0 = GKV[np.linalg.norm(GKV-[1, -110, 778], axis=1).argmin()]; zyla('z-grzbietowa-pracia', [v0, (-1.6, -106, 778), lus(ES)], (1., .95), kot=('z-grzbietowa-pracia', v0, 21), cz=22, p=3, **oK)
fr = WPE[min((q for q in WPE if q[0] == 2), key=lambda q: np.linalg.norm(np.array(WPE[q])-[0, -112, 800]))]; v1 = GKV[np.linalg.norm(GKV-[.6, -112, 778], axis=1).argmin()]; zyla('z-grzbietowa-pracia', [v1, (.5, -107, 786), (fr[0]*.6, fr[1]+1, 795), fr], (1., .95), kot=('z-grzbietowa-pracia', v1, 21), cz=23, p=3, **oK)
# ♀ żż. maciczne, splot maciczny i pochwowy
UA, UB, _ = dwie('z-maciczne', 't-nasieniowodu-t-maciczna', 11, (2.1, 1.9, 1.7), [(0, (-.7, .7, 0)), (.5, (0, .8, -.6)), (1, (0, .6, -1))], ('z-biodrowa-wewnetrzna', BW[-3]), cz=20, czB=21, czM=60, zakres=(.03, .93), pien=9, co=14, plec='k', S_=None, p=2, widok=[-25, 20])
um = tet('t-nasieniowodu-t-maciczna', 12)[0]; ax = rowno(gladz(rowno(um, 1.), None, 7.), 1.); nR = 6; ix = np.linspace(2, len(ax)-3, nR).astype(int); WE = {}; g = np.random.default_rng(21); SZER = ZEN('wiezadlo-szerokie_L')
for i, k in enumerate(ix):          # płasko w przymaciczu, między blaszkami więzadła szerokiego: 3 (2) kolumny coraz dalej od brzegu macicy
    p, d, nn = MAC.najblizej([ax[k]]); bk_ = jedn(jedn(ax[k]-p[0])*.4+[.9, .25, -.15]); br = p[0]+jedn(ax[k]-p[0])*1.5; zw = (1, 1, 1, .95, .85, .7)[i]
    for j, o_ in enumerate((0, 7., 14.) if i % 2 == 0 else (3.5, 10.5)):
        x = br+bk_*o_*zw+[0, g.uniform(-.8, .8), g.uniform(-1, 1)]
        if j or i % 2: q, d, nn = SZER.najblizej([x]); x = x*.35+q[0]*.65 if d[0] < 9 else x
        WE[i, j] = x
zaj = set(); K0 = przypnij(WE, [UA[-1]], 14, zaj)[0]; przypnij(WE, [UB[-1]], 14, zaj)
KRS = [((i, j), (i+1, j+d)) for i in range(0, nR-1, 2) for j in range(3) for d in (-1, 0) if 0 <= j+d < 2]+[((i, j), (i+1, j+d)) for i in range(1, nR-1, 2) for j in range(2) for d in (0, 1)]+[((nR-1, 0), (nR-1, 1))]; ov = tet('t-nasieniowodu-t-maciczna', 13)[0]; qo = rowno(ov, 1.4)          # dwa pasma ku wnęce jajnika ↔ splot jajnikowy
JK = [oska(c)[-1] for c in OBCE if c['id'] == 'z-splot-wiciowaty' and c.get('plec') == 'k' and c['str'] == 'L']
for s, dN in ((0, (0, .3, 1)), (1, (0, -.2, -1))):
    q = obokN(qo, .6, 1.1, dN); f = lambda u: q[int(u*(len(q)-1))]
    for a, u in enumerate((.3, .62)): WE['o', s, a] = f(u)
    WE['o', s, 2] = JK[s] if len(JK) > s else f(1.); KRS += [(('o', s, 0), ('o', s, 1)), (('o', s, 1), ('o', s, 2)), ((nR-1, 1-s), ('o', s, 0))]
KRS += [(('o', 0, 0), ('o', 1, 1)), (('o', 1, 0), ('o', 0, 1))]
splot('z-splot-maciczny', WE, KRS, K0, (1.45, 1.3, 1.15, 1.05, .95), od='z-maciczne', st='L', plec='k', cz=20, p=3, dl_max=4, ziarno=14, wyg=.16, widok=[-20, 25]); WMA = dict(WE)
BRZ = [np.array(WE[i, 0]) for i in range(nR)]          # żyły ściany macicy: przy gg. macicznych na przedniej i tylnej powierzchni
for n, c in enumerate((31, 32, 34, 35, 36, 37, 38, 39, 40, 61, 62)):
    P, r = tet('t-nasieniowodu-t-maciczna', c); q = obokN(rowno(P, 1.2), .5, .8, (0, .3, 1) if c % 2 else (0, -.2, 1)); b = BRZ[int(np.argmin([np.linalg.norm(x-q[0]) for x in BRZ]))]; X = np.vstack([b, q[3:]]); y, d, nn = MAC.najblizej(X); w = np.clip(luk(X)/7, 0, 1)[:, None]; X = X*(1-w)+(y+nn*1.05)*w; zyla('z-splot-maciczny', X, (.95, .75, .45), kot=('z-splot-maciczny', b), cz=100+n, plec='k', uklad=False, S_=None, p=4)
WE = {}; g = np.random.default_rng(23)
for i, z in enumerate((809, 799, 788, 777, 765, 754)):
    for j, a in enumerate((62, 92, 122) if i % 2 == 0 else (47, 77, 107, 137)): WE[i, j] = obwod(POCH, z+g.uniform(-1.5, 1.5), a+g.uniform(-4, 4), 1.2)
KRS = [((i, j), (i+1, j+d)) for i in (0, 2, 4) for j in range(3) for d in (0, 1)]+[((i, j), (i+1, j-1+d)) for i in (1, 3) for j in range(4) for d in (0, 1) if 0 <= j-1+d < 3]
zr = sorted((q for q in WMA if q[0] in (0, 1)), key=lambda q: np.linalg.norm(np.array(WMA[q])-WE[0, 1]))[:2]
for a, q in enumerate(zr): WE['u', a] = np.array(WMA[q]); WE['w', a] = np.array(WMA[q])*.5+np.array(WE[0, 1-a if a else 1])*.5+np.array([3.5, 0, 0]); KRS += [(('u', a), ('w', a)), (('w', a), (0, 1 if a == 0 else 2))]
json.dump([[round(float(x), 2) for x in WE[k]] for k in ((1, 2), (0, 1))], open(T3+'/zyly_src/_pochwowe.json', 'w'))          # ujścia splotu dla żż. pochwowych (dopelnienie.py)
splot('z-splot-pochwowy', WE, KRS, (1, 2), (1.15, 1.05, .95, .85), M=None, od='z-pochwowe', st='L', plec='k', cz=20, p=3, dl_max=4, ziarno=15, wyg=.14, widok=[-70, 10])
import _kz1_zespolenia as Z1; Z1.zespolenia(R, 'miednica')                                   # KONTROLA-Z1: brakujące zespolenia z książki
R.zapisz()
