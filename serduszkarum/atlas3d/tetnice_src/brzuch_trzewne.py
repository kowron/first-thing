# ================================================================ PIEŃ TRZEWNY (dalszy ciąg brzuch.py; wspólne nazwy)
ZO, DW, TR, SL, WA = S('Stomach'), S('Duodenum'), S('Pancreas'), S('Spleen'), S('Gallbladder')
PT = D('pien-trzewny', [ao(1083), ao(1082.6, -4, 1.02), (6.4, -122, 1081.4), (5.0, -131, 1080)], (3.6, 3.3, 3.1), strona='S', p=1, widok=[0, 0], krok=2.5)
# --- t. żołądkowa lewa: w górę i w lewo do wpustu, kolano, krzywizną mniejszą w dół i w prawo
P, _ = B('FJ3499', od=(6, -124, 1082)); zl = np.vstack([PT[-4], PT[-4]+A(1.5, -2, 4.5), P[(dl(P) > 13)]])
ZL = D('t-zoladkowa-lewa', gladz(po_powierzchni(zl, ZO, 1.7), None, .8), (1.9, 1.7, 1.4, 1.1, .85), strona='S', p=2, cz=1, widok=[-10, 5], krok=3.)
g = int(np.argmax(ZL[:, 2])); n = len(ZL)-1; cz = 2
for u, k in ((g/n-.03, (-.15, .55, 1)), (g/n+.0, (-.4, -.1, 1)), (g/n+.05, (.1, -.7, 1))):                       # gg. przełykowe
    s = wez(ZL, u); D('t-zoladkowa-lewa', chod(S('Esophagus', 'Stomach'), s, k, 30, .5, kret=.3, faza=cz), (.7, .4), od='t-zoladkowa-lewa', strona='S', cz=cz, p=4, wezel=(ZL, u), krok=3.); cz += 1
cz = galazki('t-zoladkowa-lewa', ZL, ZO, [(g/n+.03, (1, .5, .6)), (g/n+.09, (1, -.6, .4))], .8, 34, cz, strona='S')                                       # gg. wpustowe
cz = galazki('t-zoladkowa-lewa', ZL, ZO, [(.66, (1, .9, -.1)), (.72, (1, -.8, -.15)), (.81, (1, .9, -.35)), (.87, (1, -.7, -.4)), (.94, (.9, .8, -.6))], .8, 40, cz, strona='S')       # gg. żołądkowe na obie ściany
# --- t. wątrobowa wspólna: górnym brzegiem trzustki w prawo
WW = D('t-watrobowa-wspolna', gladz(np.array([PT[-1], (1., -134, 1078.5), (-5, -138, 1076.5), (-11, -141, 1077), (-16.5, -142, 1079.5)]), None, .5), (2.5, 2.3), strona='S', p=1, widok=[0, 5], krok=2.5)
WL = D('t-watrobowa-wlasciwa', [WW[-1], (-18.2, -142.5, 1084), (-18.6, -144, 1092), (-19, -146.5, 1100), (-19.5, -148.5, 1108)], (2.2, 2.0), strona='S', p=2, widok=[0, 0], krok=2.5)
P, _ = B('FJ3594', od=(-12, -138, 1082)); s = WL[2]
ZP = D('t-zoladkowa-prawa', gladz(po_powierzchni(np.vstack([s, s+A(3, -3, .5), P[2:], ZL[-1]]), ZO, 1.4), None, .7), (1.2, 1., .85), strona='S', p=2, cz=1, krok=3., wezel=(WL, s))
galazki('t-zoladkowa-prawa', ZP, ZO, [(.35, (.2, -1, -.6)), (.5, (.7, .9, -.5)), (.62, (.3, -1, -.7)), (.78, (.8, .9, -.6))], .65, 27, 2, strona='S')
# --- gałęzie w wątrobie (z bazy)
cz, W = drzewko('t-watrobowa-wlasciwa--g-prawa', ['FJ3076'], np.vstack([WL, WL]), 9, prog=0) if 0 else (0, 0)
P, _ = B('FJ3117', od=(-18, -149, 1109)); WGP = D('t-watrobowa-wlasciwa--g-prawa', [WL[-1], (-23, -147.6, 1109.5), (-29, -146.8, 1111), (-34, -146, 1112.5), (-39, -144.5, 1114)], (1.75, 1.6), strona='S', p=2, cz=1, krok=2.5, widok=[-10, 0])
drzewko('t-watrobowa-wlasciwa--g-prawa', ['FJ3076', 'FJ3114', 'FJ3115', 'FJ3116', 'FJ3075', 'FJ2386'], [(WGP, np.array(R.n[-1]['r']))], 2, p=3, r_max=1.4, min_dl=13, prog=20, skala=1.15, strona='S')
WGL = D('t-watrobowa-wlasciwa--g-lewa', [WL[-1], (-15.5, -150.5, 1113), (-9.5, -154, 1119), (-3, -157, 1125), (3.5, -158, 1129)], (1.7, 1.4), strona='S', p=2, cz=1, krok=2.5, widok=[10, 0])
drzewko('t-watrobowa-wlasciwa--g-lewa', ['FJ3091', 'FJ3092', 'FJ3106', 'FJ3077', 'FJ3093', 'FJ3107'], [(WGL, np.array(R.n[-1]['r']))], 2, p=3, r_max=1.2, min_dl=13, prog=14, skala=1.1, strona='S')
# --- t. pęcherzykowa: od g. prawej, za przewodem wątrobowym, do szyjki od lewej; gałąź powierzchowna (dolna, wolna ściana) i głęboka
v, _ = siatka('Gallbladder'); sz = v[np.argsort(-v[:, 2]-.8*v[:, 1])[:12]].mean(0); s = WGP[int(len(WGP)*.55)]; print('szyjka pęcherzyka', sz.round())
q = WA.najblizej(sz+A(4, -1, 2))[0][0]; PE = D('t-pecherzykowa', [s, s+A(-3.5, 2.2, -4), s*.4+q*.6+A(1.5, 2.5, 1), q+A(1.4, .3, .8)], (1.0, .85), strona='S', p=3, cz=1, krok=2.5, wezel=(WGP, s), widok=[10, 0])
dno = v[np.argmin(v[:, 2]+v[:, 1]*.8)]; os_p = jedn(dno-sz)
for c, (k, L) in enumerate([(os_p+A(.75, -.2, -.5), 44), (os_p+A(-.1, -.1, 1.0), 40)], 2):
    W = D('t-pecherzykowa', chod(WA, PE[-2], k, L, .5, faza=c), (.72, .4), od='t-pecherzykowa', strona='S', p=4, cz=c, krok=3., wezel=(PE, PE[-2]))
    for i, u in enumerate((.35, .6)): s = wez(W, u); _, _, nn = WA.najblizej(s); t = jedn(wez(W, u+.08)-s); D('t-pecherzykowa', chod(WA, s, t*.7+np.cross(nn[0], t)*(1 if i else -1), 15, .36, faza=i), (.45, .35), od='t-pecherzykowa', strona='S', p=4, cz=c*2+i, krok=2.6, wezel=(W, u))
# --- t. żołądkowo-dwunastnicza: za częścią górną dwunastnicy do jej dolnego brzegu
ZD = D('t-zoladkowo-dwunastnicza', gladz(np.array([WW[-1], (-15.5, -140.5, 1075), (-12.8, -137.8, 1069), (-11, -138, 1062.5), (-10.8, -142, 1056.5), (-12, -146, 1052)]), None, .5), (1.9, 1.7), strona='S', p=2, krok=2.5, widok=[0, 0])
P, _ = B('FJ3596', od=(-9, -137, 1067)); p_ = P[(P[:, 0] > -20)&(dl(P) > 36)]; p2, _ = B('FJ3501', od=(82, -107, 1084))
def od_zoladka(P, d): q, e, n = ZO.najblizej(P); w = np.clip(np.arange(len(P))/3., 0, 1)[:, None]; return gladz(P*(1-w)+(q+n*d)*w, None, 1.)
SP = D('t-zoladkowo-sieciowa-prawa', gladz(rowno(np.vstack([ZD[-1], (-9.5, -152, 1047.8), od_zoladka(np.vstack([(-5, -160, 1044.5), p_[p_[:, 0] > 2]]), 7.)]), 4.), None, 1.1), (1.45, 1.2, .9), strona='S', p=2, cz=1, krok=3., widok=[0, 0])
# --- t. śledzionowa: silnie wężowata przy górnym brzegu trzustki, końcem na przedniej powierzchni jej ogona, 6 gałęzi do wnęki
plik = T3+'/cache/brzuch_trzustka.npy'                                            # górny brzeg trzustki (najwyższy punkt dla każdego x)
if not os.path.exists(plik):
    gor = []
    for x in np.arange(12, 74, 1.5):
        q = [t[0] for t in (TR.promien((x, y, 1100), (0, 0, -1)) for y in np.arange(-150, -92, 1.5)) if len(t)]
        if q: gor.append(max(q, key=lambda t: t[2]))
    np.save(plik, np.array(gor))
gor = np.load(plik)
gor = gladz(np.array(gor), None, 3.); X = gor[:, 0]; f = np.linspace(0, 1, len(X)); am = np.interp(f, [0, .12, .85, 1], [1.5, 5.2, 5.6, 2.5]); fz = 2*np.pi*(X-X[0])/21.5+.6
sr = np.c_[X-np.sin(fz*2)*1.7, gor[:, 1]+np.interp(f, [0, .15, .7, .86, 1], [0, 3.6, 3.4, -2.5, -4.5])+np.cos(fz)*1.1, gor[:, 2]+np.interp(f, [0, .2, .8, 1], [3.5, .8, .5, 1.5])+np.sin(fz)*am]
sr = np.vstack([PT[-1], PT[-1]+A(2.8, .3, 1.5), sr, (77, -101, 1081.5), (80.5, -99.5, 1084)]); SLE = D('t-sledzionowa', gladz(sr, None, .7), (2.9, 2.6, 2.4, 2.2), strona='S', p=1, cz=1, krok=2.6, widok=[0, 10])
cz = 2
for zc, yc, od_u in ((1109, -84, .93), (1101, -90, .95), (1092, -92, .97), (1083, -96, .975), (1074, -101, .96), (1066, -108, .94)):          # gg. śledzionowe przez wnękę
    s = wez(SLE, od_u); q = SL.promien((74, yc, zc), (1, .04, 0)); q = q[0] if len(q) else SL.najblizej((86, yc, zc))[0][0]; P = krzywa([s, s*.55+q*.45+A(-1.5, -1.5, (zc-1086)*.12), q+A(-1.5, -.5, 0), q+A(6, 1.5, (zc-1086)*.08)], 1.5); P = przytnij(P, P[:, 0], SL, 1.5)[0]
    W = D('t-sledzionowa', P, (1.45, 1.1, .8), od='t-sledzionowa', strona='S', p=3, cz=cz, krok=2.8, wezel=(SLE, od_u)); cz += 1
GAL = [np.array(c['os']).reshape(-1, 3) for c in R.n if c['id'] == 't-sledzionowa'][1:]
s = GAL[4][len(GAL[4])//2]; SLw = D('t-zoladkowo-sieciowa-lewa', np.vstack([s, s+A(1.5, -5, -1.5), od_zoladka(np.vstack([(88, -114, 1079), p2[(dl(p2) > 14)]]), 6.5)[1:], SP[-1]]), (1.2, 1.05, .85), strona='S', p=2, cz=1, krok=3., widok=[60, 0]) if 0 else D('t-zoladkowo-sieciowa-lewa', np.vstack([wez(SLE, .965), (85, -104, 1080.5), od_zoladka(np.vstack([(88, -112, 1079), p2[(dl(p2) > 14)]]), 6.5)[1:], SP[-1]]), (1.2, 1.05, .85), strona='S', p=2, cz=1, krok=3., widok=[60, 0], wezel=(SLE, .965))
# gałązki żołądkowe i sieciowe obu tt. żołądkowo-sieciowych
def sieciowe(id, Q, lista, cz, L):
    for u, bok in lista:                                                             # zwisają w sieci większej, przed okrężnicą poprzeczną
        s = wez(Q, u); W = [s, s+A(bok*.12, -6, -7), s+A(bok*.4, -11, -L*.42), s+A(bok*.8, -12.5, -L*.75), s+A(bok, -11, -L)]; W = D(id, fala(W, 1.1, 24, u*20), (.72, .4), od=id, strona='S', p=4, cz=cz, krok=3.4, wezel=(Q, u)); cz += 1
        for sg, v_ in ((1, .45), (-1, .66)): t = wez(W, v_); D(id, [t, t+A(sg*4, -.4, -6), t+A(sg*8.5, .3, -L*.26), t+A(sg*9.5, .8, -L*.36)], (.45, .35), od=id, strona='S', p=4, cz=cz, krok=3.4, wezel=(W, v_)); cz += 1
    return cz
cz = galazki('t-zoladkowo-sieciowa-prawa', SP, ZO, [(.2, (-.2, -1, 1)), (.36, (0, -1, 1)), (.44, (.1, 1, 1)), (.55, (.1, -1, 1)), (.68, (.2, 1, 1)), (.76, (.2, -1, 1)), (.92, (.1, -1, 1))], .75, 38, 2, strona='S')
sieciowe('t-zoladkowo-sieciowa-prawa', SP, [(.25, -14), (.45, -5), (.65, 4), (.86, 10)], cz, 62)
cz = galazki('t-zoladkowo-sieciowa-lewa', SLw, ZO, [(.22, (-1, .8, .3)), (.33, (-.5, -1, .5)), (.47, (-1, .9, .3)), (.6, (-.4, -1, .7)), (.76, (-.4, -1, .9))], .72, 36, 2, strona='S')
sieciowe('t-zoladkowo-sieciowa-lewa', SLw, [(.62, 14), (.84, 12)], cz, 52)
# --- tt. żołądkowe krótkie: z końca t. śledzionowej i jej gałęzi do dna żołądka
for c, (g_, u, k) in enumerate([(0, .45, (-.3, -.3, 1)), (0, .62, (-.1, -.8, 1)), (1, .5, (-.6, .2, 1)), (1, .66, (.1, -1, .8)), (2, .6, (.2, -1, .5))], 1):
    Q = GAL[g_]; s = wez(Q, u); W = D('tt-zoladkowe-krotkie', chod(ZO, s, k, 34+5*(c % 3), .5, faza=c*1.3), (.78, .4), strona='S', p=3, cz=c, krok=3., wezel=(Q, u)); _, _, nn = ZO.najblizej(wez(W, .55)); t = jedn(wez(W, .62)-wez(W, .55))
    D('tt-zoladkowe-krotkie', chod(ZO, wez(W, .55), t*.8+np.cross(nn[0], t)*(1 if c % 2 else -1)*.7, 15, .36, faza=c), (.45, .35), od='tt-zoladkowe-krotkie', strona='S', p=4, cz=c+10, krok=3., wezel=(W, .55))
# --- gg. trzustkowe: t. trzustkowa wielka z rozwidleniem do ogona i głowy oraz drobne do trzonu i ogona
s = wez(SLE, .1); TW = D('gg-trzustkowe', [s, s+A(.5, .8, -5), (13.5, -129.5, 1061), (13, -131.5, 1055)], (1.05, .9), strona='S', p=3, cz=1, krok=2.5, wezel=(SLE, .1), widok=[0, 0])
Tl = D('gg-trzustkowe', [TW[-2], (19, -128, 1054), (28, -121, 1056.5), (37, -114, 1060), (47, -108, 1063.5), (57, -103.5, 1067), (66, -101, 1070)], (.8, .4), od='gg-trzustkowe', strona='S', p=3, cz=2, krok=3., wezel=(TW, TW[-2]))
Tp = D('gg-trzustkowe', [TW[-2], (8, -134.5, 1051), (0, -138, 1049), (-9, -138, 1046), (-18, -133, 1041), (-26, -128, 1035)], (.8, .4), od='gg-trzustkowe', strona='S', p=3, cz=3, krok=3., wezel=(TW, TW[-2]))
for c, u in enumerate((.27, .38, .5, .61, .72, .83), 4):
    s = wez(SLE, u); q, _, nn = TR.najblizej(s+A(0, -3, -9)); D('gg-trzustkowe', gladz(np.vstack([s, s*.5+q[0]*.5+A(1, -.5, 1.5), chod(TR, q[0], (.55*(1 if c % 2 else -1), -.8, -1), 13, .36, kret=.8, faza=c)]), None, .7), (.6, .36), strona='S', p=4, cz=c, krok=2.6, wezel=(SLE, u))
# --- łuki trzustkowo-dwunastnicze: przedni (w rowku) i tylny (za głową trzustki)
P, _ = B('FJ3409', od=(-10, -137, 1066)); q, _ = B('FJ3401', od=(-45, -133, 1024)); q2, _ = B('FJ3546', od=(-34, -114, 1033)); P2, _ = B('FJ3557', od=(-18, -139, 1059)); GT = S('Pancreas')
def na_trzustce(P, d=1.3): return gladz(po_powierzchni(P, GT, d), None, 1.)
SG = D('tt-trzustkowo-dwunastnicze-gorne', np.vstack([ZD[-2], (-16, -146.5, 1050.5), na_trzustce(np.vstack([(-22, -145, 1049), (-29, -141, 1046.5), (-36, -136.5, 1041), P[P[:, 2] < 1037]]))]), (1.25, 1.05, .9), strona='S', p=2, cz=1, krok=2.8, wezel=(ZD, ZD[-2]), widok=[-10, 5])
s = ZD[3]; ST = D('tt-trzustkowo-dwunastnicze-gorne', np.vstack([s, s+A(-1.5, 4, -1.5), P2[(dl(P2) > 13)]]), (1.1, .9), strona='S', p=3, cz=2, krok=2.8, wezel=(ZD, s), widok=[180, 5])
# drobne gałązki do dwunastnicy i głowy trzustki
c = 3
for Q, M, L in ((SG, DW, ((.45, (-1, -.6, .5)), (.62, (-1, -.8, 0)), (.8, (-1, -.7, -.4)))), (ST, DW, ((.5, (-1, .8, .3)), (.75, (-1, .8, -.3))))): c = galazki('tt-trzustkowo-dwunastnicze-gorne', Q, M, L, .55, 13, c, rozw=False, strona='S')

# ================================================================ T. KREZKOWA GÓRNA
P, _ = B('FJ3644', od=(6, -120, 1055)); k = int(np.argmin(P[:, 2])); P = P[2:k+1]; kg = np.vstack([ao(1057.5), ao(1056.5, 0, .98), (4.5, -127.2, 1049.5), P[P[:, 2] < 1045], (-52, -117.5, 906)])
KG = D('t-krezkowa-gorna', gladz(kg, None, 1.), (3.7, 3.5, 3.2, 2.9, 2.6, 2.3, 2.0, 1.7, 1.4, 1.1), strona='S', p=1, krok=3., widok=[0, 0]); print('krezkowa górna: koniec', KG[-1])
def kg_z(z): return KG[int(np.argmin(np.abs(KG[:, 2]-z)))]
TD = D('t-trzustkowo-dwunastnicza-dolna', [kg_z(1030), kg_z(1030)+A(-3.5, -1.5, -1.5), (-12, -140, 1026)], (1.25, 1.15), strona='S', p=2, cz=1, krok=2., widok=[0, 0])
s = TD[-2]; q = B('FJ3401', od=(-15, -140, 1027))[0]; D('t-trzustkowo-dwunastnicza-dolna', np.vstack([s, na_trzustce(q[2:])[np.linalg.norm(q[2:]-SG[-1], axis=1) > 4.5], SG[-1]]), (1.05, .9), od='t-trzustkowo-dwunastnicza-dolna', strona='S', p=2, cz=2, krok=2.8, wezel=(TD, s))
q = B('FJ3546', od=(-15, -141, 1026))[0]; D('t-trzustkowo-dwunastnicza-dolna', np.vstack([s, q[(dl(q) > 7)&(np.linalg.norm(q-ST[-1], axis=1) > 4.5)], ST[-1]]), (1.0, .85), od='t-trzustkowo-dwunastnicza-dolna', strona='S', p=3, cz=3, krok=2.8, wezel=(TD, s))
exec(open(__file__.rsplit('/', 1)[0]+'/brzuch_jelita.py').read())
