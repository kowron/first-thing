# ================================================================ UKŁAD WROTNY (dalszy ciąg zyly_src/brzuch.py; wspólne nazwy)
ZO, DW, TR, SL, WA, OKR, JEL, ODB, WY = S('Stomach'), S('Duodenum'), S('Pancreas'), S('Spleen'), S('Gallbladder'), S('re:^(Ascending|Transverse|Descending) colon$'), S('re:part of (jejunum|ileum)$'), S('Rectum'), S('Appendix')
# --- pień: od podziału we wnęce (początek osi), za przewodem żółciowym i t. wątrobową, za częścią górną dwunastnicy, do zlania ż. krezkowej górnej ze śledzionową za szyjką trzustki
WR = D('z-wrotna', [(-19, -139.8, 1111.5), (-17.6, -138.6, 1105), (-15.8, -136.2, 1095), (-14, -133.2, 1085), (-12.4, -131.8, 1076), (-10.6, -131.5, 1067), (-8.6, -132, 1057)], (6., 6.3, 6.4, 6.4, 6.2, 5.7), strona='S', p=1, krok=3., widok=[0, 0]); R.n[-1]['od'] = 'z-przedsionek-prawy'                      # osobny korzeń w sklej (układ wrotny; ustalenie UKŁADY 23:16)
def wr(z): return WR[int(np.abs(WR[:, 2]-z).argmin())]
GPr = D('z-wrotna--g-prawa', [WR[0], (-24.5, -139.4, 1111.8), (-30, -138.2, 1112), (-36, -135, 1111.6), (-43, -130.5, 1112), (-50.5, -125.5, 1113)], (5.2, 5.1, 4.6, 3.9, 3.1), strona='S', p=2, cz=1, krok=3., widok=[-15, 0]); rGP = np.array(R.n[-1]['r'])
GLe = D('z-wrotna--g-lewa', [WR[0], (-13.8, -141, 1116), (-8, -143.6, 1124), (-2, -148.3, 1131.5), (4.5, -152.8, 1137), (9.8, -159.5, 1136), (11, -169, 1129), (7.5, -177, 1120)], (4.6, 4.5, 4.2, 4., 3.9, 3.4, 1.9), strona='S', p=2, cz=1, krok=3., widok=[10, 0]); rGL = np.array(R.n[-1]['r'])       # z odnogą ku wcięciu więzadła obłego (pozostałość ż. pępkowej)
OS['FJ2405x'] = [q for q in OS['FJ2405']]; _q = OS['FJ2405'][0]; _p = np.array(_q['os']); _m2 = _p[:, 0] < -50; OS['FJ2405x'][0] = dict(_q, os=_p[_m2].tolist(), r=np.array(_q['r'])[_m2].tolist())
drzewko('z-wrotna--g-prawa', ['FJ2405x', 'FJ3073', 'FJ3074', 'FJ3111', 'FJ3112', 'FJ1913'], [(GPr, rGP)], 2, p=2, r_max=2.6, min_dl=16, skala=1.4, prog=18, strona='S')
drzewko('z-wrotna--g-lewa', ['FJ3125', 'FJ3126', 'FJ3128', 'FJ3127', 'FJ3124', 'FJ1893'], [(GLe, rGL)], 2, p=2, r_max=2.4, min_dl=15, skala=1.5, prog=18, strona='S')
for c in R.n:
    if c['id'] in ('z-wrotna--g-prawa', 'z-wrotna--g-lewa') and c['cz'] > 1 and len(c['r']) < 14: c['p'] = 3

# --- ż. krezkowa górna: po prawej stronie i nieco przed tętnicą
KG_, rKG, _ = tetn('t-krezkowa-gorna')[0]; m = KG_[:, 2] < 990; Q = bok_od(KG_[m], rKG[m], np.linspace(3.9, 1.7, m.sum()), STALA(0, -1, 0), -1, .8, .6); Q = np.vstack([Q, Q[-1]+(Q[-1]-Q[-2])*.4])
KG = D('z-krezkowa-gorna', np.vstack([WR[-1], (-9.2, -134.6, 1048), (-10.6, -136.4, 1038), (-12.6, -136.6, 1027), (-13.8, -142.2, 1014), (-14.2, -149.2, 1002), Q[::2]]), (5.65, 5.1, 4.6, 4.2, 3.9, 3.4, 2.9, 2.4, 1.9, 1.5), strona='S', p=1, krok=3.2, widok=[0, 0])
def kg_z(z): return KG[int(np.abs(KG[:, 2]-z).argmin())]
# --- ż. śledzionowa: prosto, po tylnej powierzchni trzustki, poniżej tętnicy, przed aortą między pniem trzewnym a t. krezkową górną
gor = np.load(T3+'/cache/brzuch_trzustka.npy'); gor = gladz(np.array(gor), None, 3.); X_ = np.arange(17, 73, 3.); zt = np.interp(X_, gor[:, 0], gor[:, 2])-np.interp(X_, [17, 30, 60, 72], [9.5, 11, 11, 8.5]); zt = gf(zt, 2.5, mode='nearest'); ty = []
for x, z in zip(X_, zt): q = TR.promien((x, -60, z), (0, -1, 0)); ty.append(q[0][1] if len(q) else np.nan)
ty = np.array(ty); ok = np.isfinite(ty); ty = gf(np.interp(X_, X_[ok], ty[ok]), 1.5, mode='nearest')
ty = np.where(X_ < 20, np.minimum(ty, -114.9-np.sqrt(np.maximum(0, 13.8**2-(X_-6.3)**2))), ty); ty = gf(ty, .8, mode="nearest")                                     # przed aortą, nie w niej
SLE = D('z-sledzionowa', gladz(rowno(krzywa(np.vstack([WR[-1], (-4, -130.4, 1062.5), (3, -127.2, 1066.6), (9.5, -126.2, 1067.4), (14.5, -125.2, 1064.6), np.c_[X_[1:], (ty+1.6)[1:], zt[1:]], (76, -98.5, 1078)]), 2.), 2.), None, 2.), (4.6, 4.4, 4.2, 4., 3.7, 3.3), strona='S', p=1, cz=1, krok=3.2, widok=[0, 10])
def sl_x(x): return SLE[int(np.abs(SLE[:, 0]-x).argmin())]
GAL = []; WN = [((77.5, -87, 1106), (88, -79, 1110), (94, -72, 1116)), ((80.5, -90.5, 1099), (91, -85, 1101), (99, -80, 1104)), ((79.5, -93.5, 1090.5), (90, -89.5, 1091), (100, -84, 1093)), ((79.5, -98, 1082), (90, -96, 1081), (101, -92, 1081)), ((80.5, -103.5, 1073.5), (90, -104, 1071), (100, -101, 1069)), ((80, -109.5, 1066.5), (89, -113.5, 1062.5), (97, -115, 1057))]
for n, (e_, w1, w2) in enumerate(WN):                                                            # 6 żył z wnęki śledziony, zbiegają się wachlarzem
    s = SLE[-1-(3, 2, 1, 2, 3, 4)[n]]; W = D('z-sledzionowa', gladz(rowno(krzywa([s, s*.5+A(*e_)*.5+A(-1.5, .5, (1, .5, 0, 0, -.5, -1)[n]*2), e_, w1, w2], 2.), 2.), None, 1.2), (2.3, 2.1, 1.7, .8), od='z-sledzionowa', strona='S', cz=2+n, p=2, krok=2.8, wezel=(SLE, s)); GAL.append(W)
    u = .66; t = jedn(wez(W, .8)-wez(W, .6)); D('z-sledzionowa', [wez(W, u), wez(W, u)+t*6+A(0, (4, -4)[n % 2], (3, -3)[n % 2]), wez(W, u)+t*13+A(0, (10, -10)[n % 2], (5, -5)[n % 2])], (1.1, .5), od='z-sledzionowa', strona='S', cz=10+n, p=3, krok=2.6, wezel=(W, u))
# --- ż. krezkowa dolna: od ż. śledzionowej przyśrodkowo od zgięcia dwunastniczo-czczego, prawie pionowo, niżej przy lewym obwodzie tętnicy, przed ż. biodrową wspólną lewą
KD_, rKD, _ = tetn('t-krezkowa-dolna')[0]; P, _ = B('FJ3443', od=(25, -113, 1070)); m = KD_[:, 2] < 958; Q = bok_od(KD_[m], rKD[m], 2.1, STALA(0, -1, 0), 1, 1., .1)
KD = D('z-krezkowa-dolna', gladz(rowno(krzywa(np.vstack([sl_x(23), (23.6, -118.6, 1060), P[(P[:, 2] < 1050)&(P[:, 2] > 978)][::3], Q[1::2]]), 2.), 2.), None, 2.), (2.7, 2.6, 2.4, 2.2, 2.), strona='S', p=1, krok=3.2, widok=[5, 0], wezel=(SLE, sl_x(23)))
def kd_z(z): return KD[int(np.abs(KD[:, 2]-z).argmin())]
print('zlanie', WR[-1], 'krezkowa dolna: koniec', KD[-1])

# ================================================================ DOPŁYWY Ż. KREZKOWEJ GÓRNEJ
KRZ = STALA(.05, -1, .1); NJ = przy(JEL, (.05, -1, .1), 2.); NO = przy(OKR, (0, -1, 0), 3.); nZ = przy(ZO, (0, -1, -.15), 4.); nD = przy(DW, (0, -1, 0), 2.)
E = tetn('tt-jelita-czczego-i-kretego'); RO = rodzice(E); proste = [c for c in E if E[c][2] == 4 and E[c][1][0] < .435]; dod = [c for c in proste if RO.get(c, (0,))[0] in proste]                # druga z pary tętniczek prostych: bez osobnej żyły
JJ = towarzysz('z-jelita-czczego-i-kretego', 'tt-jelita-czczego-i-kretego', KG, KRZ, s=-1, a=.8, b=.6, sk=1.35, rmin=.42, bez=dod)
next(c for c in R.n if c['id'] == 'z-jelita-czczego-i-kretego')['widok'] = [0, 0]
KO = towarzysz('z-kretniczo-okreznicza', 't-kretniczo-okreznicza', KG, NO, s=1, sk=1.4, poczatek={1: ([kg_z(981), (-16.5, -139.5, 972)], 20.)}, narzad=OKR, pp={1: 2})
E = tetn('t-wyrostka-robaczkowego'); WYR = towarzysz('z-wyrostka-robaczkowego', 't-wyrostka-robaczkowego', KO[4], przy(WY, (0, 1, 0), 2.5), s=1, sk=1.4, narzad=WY)
towarzysz('z-okreznicza-prawa', 't-okreznicza-prawa', KG, NO, s=1, sk=1.4, poczatek={1: ([kg_z(994), (-17.5, -146.5, 990.5), (-22, -141, 989)], 17.)}, narzad=OKR)
towarzysz('z-okreznicza-srodkowa', 't-okreznicza-srodkowa', KG, NO, s=1, sk=1.4, poczatek={1: ([kg_z(1027), (-14.5, -144, 1029.5), (-14.8, -149.5, 1033)], 17.)}, narzad=OKR)
# łuk krzywizny większej: ż. żołądkowo-sieciowa prawa (tętnica przyszła z góry, żyła zbacza w dół, przed głowę trzustki, do ż. krezkowej górnej)
ZSP = towarzysz('z-zoladkowo-sieciowa-prawa', 't-zoladkowo-sieciowa-prawa', KG, nZ, s=-1, a=.85, b=.5, sk=1.35, poczatek={1: ([kg_z(1036), (-13.6, -142.5, 1037.2), (-15, -149, 1040), (-12.5, -155, 1041.5)], 15.)}, narzad=ZO, pp={1: 2})
nT = przy(TR, (0, -1, 0), 6.); TDP = towarzysz('z-tdg-przednia', 'tt-trzustkowo-dwunastnicze-gorne', ZSP[1], nT, s=1, sk=1.35, tylko=[1, 3, 4, 5], poczatek={1: ([ZSP[1][3], (-18.5, -148.5, 1043.5)], 14.)}, narzad=DW)
E = tetn('t-trzustkowo-dwunastnicza-dolna'); TDD = towarzysz('z-trzustkowo-dwunastnicza-dolna', 't-trzustkowo-dwunastnicza-dolna', KG, nT, s=-1, sk=1.35, poczatek={1: ([kg_z(1023), (-16.5, -141.5, 1020)], 20.)})
def trzustkowe(id_, W0, lista, L, cz=1, p=3):
    """drobne żyły trzustkowe: (punkt ujścia, cel na powierzchni trzustki, kierunek dalej)"""
    for s, cel, kier in lista:
        q, _, nn = TR.najblizej(A(*cel)); P = np.vstack([s, s*.5+q[0]*.5+nn[0]*1.2, chod(TR, q[0]+nn[0]*.6, kier, L*(.85+.3*rng.random()), .5, kret=.7, faza=cz*1.7)]); W = D(id_, gladz(P, None, .7), (.85, .7, .42), strona='S', p=p, cz=cz, krok=2.5, wezel=(W0, s)); cz += 1
        u = .5+.12*(cz % 2); t = jedn(wez(W, u+.08)-wez(W, u)); D(id_, chod(TR, wez(W, u), t*.8+np.cross(nn[0], t)*(.8 if cz % 2 else -.8), 9, .36, faza=cz), (.5, .4), od=id_, strona='S', p=4, cz=20+cz, krok=2.4, wezel=(W, u))
trzustkowe('z-km-g--trzustkowe', KG, [(kg_z(1046), (-20, -143, 1044), (-1, -.3, -.1)), (kg_z(1041), (3, -146, 1046), (1, 0, .3)), (kg_z(1032), (-24, -142, 1032), (-1, .2, -.4)), (kg_z(1028), (-22, -128, 1031), (-1, .4, .1))], 15)
# ================================================================ DOPŁYWY Ż. ŚLEDZIONOWEJ
trzustkowe('z-sl--trzustkowe', SLE, [(sl_x(x), (x+2*(-1)**i, y_, z_), (.5*(-1)**i, -.3, -1)) for i, (x, y_, z_) in enumerate(((13, -128, 1060), (30, -112, 1052), (39, -106, 1056), (49, -102, 1060), (58, -99, 1064), (67, -98, 1066)))], 13)
ZK = {}
E = tetn('tt-zoladkowe-krotkie')
for c in range(1, 6):                                                                            # krótkie: do żył wnęki śledziony
    P, r, _ = E[c]; Q = bok_od(P, r, .95, nZ, 1); W0 = GAL[(0, 0, 1, 1, 2)[c-1]]; s = W0[int(np.clip(np.linalg.norm(W0-Q[0], axis=1).argmin(), 1, len(W0)-2))]; Q = np.where((ZO.najblizej(Q)[1] < 4)[:, None], po_powierzchni(Q, ZO, 1.), Q); ZK[c] = D('z-zoladkowe-krotkie', np.vstack([s, Q[2:]]), (1.1, .9, .5), strona='S', cz=c, p=3, krok=3., wezel=(W0, s))
    P, r, _ = E[10+c]; Q = bok_od(P, r, .6, nZ, 1); s = ZK[c][int(np.clip(np.linalg.norm(ZK[c]-Q[0], axis=1).argmin(), 1, len(ZK[c])-2))]; D('z-zoladkowe-krotkie', np.vstack([s, po_powierzchni(Q, ZO, .8)[1:]]), (.6, .42), od='z-zoladkowe-krotkie', strona='S', cz=10+c, p=4, krok=3., wezel=(ZK[c], s))
ZSL = towarzysz('z-zoladkowo-sieciowa-lewa', 't-zoladkowo-sieciowa-lewa', SLE, nZ, s=1, a=.85, b=.5, sk=1.35, narzad=ZO, pp={1: 2}, poczatek={1: ([SLE[-4], (82, -103.5, 1076.5)], 9.)})
a, b = ZSL[1][-1], ZSP[1][-1]; print('łuk krzywizny większej: odstęp końców', np.linalg.norm(a-b).round(1))
# ================================================================ DOPŁYWY Ż. KREZKOWEJ DOLNEJ
towarzysz('z-okreznicza-lewa', 't-okreznicza-lewa', KD, NO, s=-1, sk=1.4, narzad=OKR, poczatek={1: ([kd_z(975), (27, -129.5, 980)], 17.)})
towarzysz('z-esicze', 'tt-esicze', KD, NO, s=-1, sk=1.4, narzad=OKR, poczatek={c: ([], 8.) for c in (1, 2, 3)})
OG = towarzysz('z-odbytnicza-gorna', 't-odbytnicza-gorna', KD, przy(ODB, (0, -1, 0), 5.), s=1, a=1., b=.2, sk=1.25, narzad=ODB, przedl=True, pp={1: 2}, rr={1: (2., 1.8, 1.6, 1.4, 1., .7)}); next(c for c in R.n if c['id'] == 'z-odbytnicza-gorna')['widok'] = [150, 10]
# ================================================================ DOPŁYWY PNIA Ż. WROTNEJ
towarzysz('z-zoladkowa-lewa', 't-zoladkowa-lewa', WR, nZ, s=1, sk=1.35, narzad=ZO, pp={1: 2}, poczatek={1: ([wr(1069), (-3.5, -134.6, 1070.5), (3.5, -136.6, 1073.5), (10, -135.6, 1081), (15, -134.6, 1090)], 27.)})
ZP = towarzysz('z-zoladkowa-prawa', 't-zoladkowa-prawa', WR, nZ, s=-1, sk=1.3, narzad=ZO, poczatek={1: ([wr(1086), (-9.5, -138.5, 1087.5)], 15.)})
OD_ = S('Stomach', 'Duodenum'); s = wr(1088); q = po_powierzchni(krzywa([(-17, -153.5, 1078), (-19.5, -159.5, 1071), (-20.5, -161.5, 1063), (-19, -160, 1055), (-16.5, -156.5, 1049)], 2.), OD_, 1.1)
PO = D('z-przedodzwiernikowa', gladz(np.vstack([s, (-11, -141.5, 1088.5), (-12.5, -147.5, 1085.5), q]), None, .7), (1.15, 1.1, 1., .85, .6), strona='S', p=2, cz=1, krok=2.6, wezel=(WR, s), widok=[-10, 5])
for c, (u, k_, L) in enumerate([(.52, (1, -.3, .2), 15), (.62, (-1, -.2, .2), 13), (.74, (1, -.2, -.3), 14), (.84, (-1, 0, -.2), 12)], 2): D('z-przedodzwiernikowa', chod(OD_, wez(PO, u), k_, L, .4, faza=c), (.6, .42), od='z-przedodzwiernikowa', strona='S', p=4, cz=c, krok=2.6, wezel=(PO, u))
towarzysz('z-tdg-tylna', 'tt-trzustkowo-dwunastnicze-gorne', WR, nT, s=-1, sk=1.35, tylko=[2, 6, 7], poczatek={2: ([wr(1070), (-17.5, -129, 1067.5)], 17.)}, narzad=DW)
WP_ = towarzysz('z-pecherzykowa', 't-pecherzykowa', WR, przy(WA, (0, 1, 0), 3.), s=1, sk=1.35, narzad=WA, poczatek={1: ([wr(1101), (-22, -134.8, 1099.5), (-26.5, -134, 1095.5)], 21.)})
v, _ = siatka('Gallbladder'); gora = v[np.argsort(-(v@A(-.35, .55, .75)))[:len(v)//6]]
for c, u in enumerate((.42, .62, .8), 30):                                                             # żż. pęcherzykowe głębokie: wprost do wątroby
    Q = WP_[3] if len(WP_.get(3, [])) > 6 else WP_[1]; s = wez(Q, u); D('z-pecherzykowa', [s, s+A(-1.5, 2.2, 4.5), s+A(-4+2*(c % 2), 3, 10), s+A(-5+5*(c % 2), 3.5, 16)], (.7, .45), od='z-pecherzykowa', strona='S', p=4, cz=c, krok=2.4, wezel=(Q, u))
# --- żż. przypępkowe: z tkanki podskórnej wokół pępka, przez pierścień pępkowy, więzadłem obłym do lewej gałęzi ż. wrotnej
SK = S('Skin'); PE_ = A(0, -186, 961); s = GLe[-2]
PM = D('z-przypepkowe', [s, (.5, -184, 1111), (-3, -193.5, 1098), (-4.5, -199.5, 1080), (-4, -203.5, 1058), (-2.5, -202.5, 1030), (-1.2, -198, 1002), (-.4, -192.5, 980), (0, -188.5, 967), PE_], (1.5, 1.45, 1.35, 1.25, 1.15, 1.1), strona='S', p=2, cz=1, krok=3., wezel=(GLe, s), widok=[25, 5])
s = wez(PM, .3); D('z-przypepkowe', [s, s+A(3.5, 1, -6), s+A(5.5, 2.5, -24), s+A(5, 2, -52), s+A(3.5, 3.5, -80), wez(PM, .9)], (.8, .7, .75), od='z-przypepkowe', strona='S', p=3, cz=2, krok=3., wezel=(PM, .3))            # druga żyła w więzadle sierpowatym
def podskorna(kat, L, faza):
    """żyła skórna biegnąca od pępka promieniście, 3 mm pod skórą"""
    W = [PE_, A(.0, -189.8, 960.5)+3*A(np.sin(np.radians(kat)), 0, np.cos(np.radians(kat)))]; d = np.radians(kat)
    for i in range(1, int(L/5)+1): t = 5.*i; f = d+.30*np.sin(t/11+faza)*min(1, t/20); x, z = 4*np.sin(d)+t*np.sin(f), 960.5+4*np.cos(d)+t*np.cos(f); q = SK.promien((x, -260, z), (0, 1, 0)); W.append(A(x, q[0][1]+3.4, z) if len(q) else W[-1])
    return gladz(np.array(W), None, 1.)
for c, (kat, L) in enumerate(((22, 88), (62, 72), (108, 62), (152, 84), (203, 80), (250, 64), (296, 70), (340, 92)), 3):
    W = D('z-przypepkowe', podskorna(kat, L, c), (.95, 1., .85, .5), od='z-przypepkowe', strona='S', p=2, cz=c, krok=3.); u = .42+.14*(c % 3)/2; x = wez(W, u); a_ = kat+(34 if c % 2 else -34); P = [x]
    for i in range(1, 8): f = np.radians(a_)+.25*np.sin(i*.9+c); p_ = P[-1]+4.5*A(np.sin(f), 0, np.cos(f)); q = SK.promien((p_[0], -260, p_[2]), (0, 1, 0)); P.append(A(p_[0], q[0][1]+3.4, p_[2]))
    D('z-przypepkowe', P, (.6, .42), od='z-przypepkowe', strona='S', p=3, cz=c+10, krok=3., wezel=(W, x))
# ================================================================ wykończenie
f_ = T3+'/zyly/klatka.json'; LW = {c['str']: np.array(c['os']).reshape(-1, 3) for c in (json.load(open(f_))['nacz'] if os.path.exists(f_) else []) if c['id'].startswith('z-ledzwiowa-wstepujaca') and c['cz'] in (0, 1) and len(c['r']) > 12}
def do_wstepujacej():
    """żż. lędźwiowe przechodzą przez oś ż. lędźwiowej wstępującej (region klatka) – tam się zespalają"""
    for c in R.n:
        if c['id'] != 'z-ledzwiowe' or c['cz'] > 4 or c['str'] not in LW: continue
        P = np.array(c['os']).reshape(-1, 3); Q = LW[c['str']]; D_ = np.linalg.norm(P[:, None]-Q[None], axis=2); i, j = np.unravel_index(D_.argmin(), D_.shape); t = dl(P)
        if .3 < D_[i, j] < 11: print('lędźwiowa', c['str'], c['cz'], 'do wstępującej o', round(float(D_[i, j]), 1), 'mm'); przesun(c, (Q[j]-P[i])*np.exp(-((t-t[i])/13)**2)[:, None]*np.clip(t/8, 0, 1)[:, None])
json.dump([dict(id=c['id'], cz=c['cz'], str=c['str']) for c in R.n], open(T3+'/cache/brzuch_zyly_spis.json', 'w'))
from k3_odsun import kikuty
zespol()
if not SZYBKO: rozsun(R, stale=('z-glowna-dolna', 'z-wrotna', 'z-watrobowe', 'z-splot-wiciowaty', 'z-krezkowa-gorna'), bez_ruchu=lambda c: (c['id'], c['cz']) in (('z-sledzionowa', 1), ('z-nerkowa-lewa', 0), ('z-nerkowa-prawa', 0)))
for c in list(R.n):                                                                              # zawrót w miejscu: ucięty koniec albo pominięty początek
    P = np.array(c['os']).reshape(-1, 3)
    if zgiecie(P) < 60: continue
    T = np.diff(P, axis=0); T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; k = int(np.degrees(np.arccos(np.clip((T[1:]*T[:-1]).sum(1), -1, 1))).argmax())+1; dz = [int(np.linalg.norm(P-e['os'][:3], axis=1).argmin()) for e in R.n if e is not c and np.linalg.norm(P-e['os'][:3], axis=1).min() < .06]
    if k > len(P)/2 and (not dz or max(dz) <= k) and k >= 3: P, r = P[:k+1], c['r'][:k+1]
    elif not dz and c.get('p') == 4 and len(P)-k < 4: print('usunięta', c['id'], c['cz']); R.n.remove(c); continue
    else: P = np.vstack([P[:1], P[k+1:]]) if k <= len(P)/2 and (not dz or min(dz) > k) else gladz(P, None, 2.); r = c['r'][:1]+c['r'][-(len(P)-1):]
    if zgiecie(P) > 60 and not dz: print('usunięta', c['id'], c['cz']); R.n.remove(c); continue
    print('naprawiony zawrót', c['id'], c['cz'], round(zgiecie(P))); c['os'] = [round(float(x), 2) for x in P.ravel()]; c['r'] = r
doczep(); do_wstepujacej(); print('po rozsunięciu', luki_zesp()); kikuty(R)
for n, c in enumerate(R.n):                                                                      # łagodne zgrubienia i zwężenia większych żył
    r = np.array(c['r']); P = np.array(c['os']).reshape(-1, 3)
    if r.max() < .9 or len(r) < 8: continue
    t = dl(P); f = 1+.045*np.sin(2*np.pi*t/(16+4*r.max())+n)+.03*np.sin(2*np.pi*t/(9+2.3*r.max())+2*n); w = np.clip(np.minimum(t, t[-1]-t)/8, 0, 1); c['r'] = [round(float(x), 2) for x in r*(1+(f-1)*w)]
for c in R.n:                                                                                    # KONTROLA-Z1: żyłki jelitowe z ostrą pętelką tuż za ujściem (skutek rozsuwania) – początek prowadzony łukiem
    if c['id'] == 'z-jelita-czczego-i-kretego' and len(c['r']) > 9:
        P = np.array(c['os'], float).reshape(-1, 3); k = max(.9, max(c['r'])*1.2); Q = rowno(P, k); v = np.diff(Q, axis=0); v /= np.maximum(np.linalg.norm(v, axis=1), 1e-9)[:, None]; a = np.degrees(np.arccos(np.clip((v[1:]*v[:-1]).sum(1), -1, 1)))
        if a.max() > 75:
            n = min(len(P)-4, int(np.linalg.norm(P-Q[int(a.argmax())+1], axis=1).argmin())+6); t = jedn(P[n+2]-P[n]); m = np.linalg.norm(P[n]-P[0]); u = np.linspace(0, 1, n+1)[:, None]; b = P[n]-t*m*.45; W_ = (1-u)**2*P[0]+2*u*(1-u)*b+u**2*P[n]; P[:n+1] = W_; c['os'] = P.ravel().tolist(); print('wyprostowana żyłka jelitowa cz', c['cz'], round(float(a.max())))
import _kz1_zespolenia as Z1; Z1.zespolenia(R, 'brzuch')                                   # KONTROLA-Z1: brakujące zespolenia z książki
R.zapisz()
