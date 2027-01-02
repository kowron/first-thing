# część skryptu zatoki.py: ż. kręgowa z dopływami, żż. międzykręgowe, gg. rdzeniowe, sploty kręgowe wewnętrzne i zewnętrzne, żż. trzonów, żż. rdzeniowe (Bochenek s. 481–482, 507–512)
from scipy.ndimage import minimum_filter1d, median_filter
KZ, KP, KGM, KGR = 'z-kregowa', 'z-splot-podpotyliczny', 'z-kregowa--gg-miesniowe', 'z-kregowa--gg-rdzeniowe'
GR, MK, WE, ZE, TK_, RD, KPR = 'z-gg-rdzeniowe', 'z-miedzykregowe', 'z-sploty-kregowe-wewnetrzne', 'z-sploty-kregowe-zewnetrzne', 'z-trzonow-kregow', 'z-rdzeniowe', 'z-kregowa-przednia'
KRG = Pow(['re:(cervical|thoracic|lumbar) vertebra$', 'Atlas', 'Axis', 'Sacrum', 're:^Intervertebral disk']); KRK = Pow(['re:(cervical|thoracic|lumbar) vertebra$', 'Atlas', 'Axis', 'Sacrum'])
# ── kanał kręgowy: środek (jak w tt. rdzeniowych), przednia i tylna ściana w płaszczyźnie pośrodkowej, połowa szerokości
KANAL = [(1476, -58.4), (1468, -58.6), (1450, -62), (1435, -65), (1420, -67), (1405, -68), (1390, -67.6), (1375, -64.5), (1360, -60.5), (1345, -56), (1330, -50), (1315, -43.5), (1300, -38.5), (1285, -35), (1270, -32.5), (1255, -31), (1240, -29.7), (1225, -29.5), (1210, -29.8), (1195, -31.5), (1180, -33.5), (1165, -35.5), (1150, -38.5), (1135, -41.5), (1120, -47), (1105, -50.5), (1090, -55.5), (1075, -59.5), (1060, -64.5), (1045, -69.5), (1030, -73), (1012, -73.5), (995, -72), (980, -69), (965, -65), (950, -59), (935, -52), (915, -42)]
Zk = np.arange(916, 1479, 2.); Kc = np.interp(Zk, *np.array(KANAL[::-1]).T); fr = lambda q: abs(q[0][1]) if len(q) else np.nan
def _uz(v, w=None):
    v = np.array(v, float); m = np.isfinite(v); return np.interp(np.arange(len(v)), np.where(m)[0], v[m])
Fk = _uz([(-fr(KRG.promien((0, y, z), (0, -1, 0)))-y) for z, y in zip(Zk, Kc)]); Fk = gaussian_filter1d(median_filter(np.clip(Fk, -13.5, -6.5), 9), 3)               # od środka do tylnej powierzchni trzonów
Bk = _uz([(q[0][1]-y if len(q := KRK.promien((0, y, z), (0, 1, 0))) else np.nan) for z, y in zip(Zk, Kc)]); Bk = gaussian_filter1d(minimum_filter1d(np.clip(np.where(np.isfinite(Bk), Bk, 30), 6.5, 30), 11), 3)
Wk = np.array([min([np.linalg.norm(q[0]-[0, y-2.5, z]) for s in (1, -1) if len(q := KRG.promien((0, y-2.5, z), (s, 0, 0)))]+[14.]) for z, y in zip(Zk, Kc)]); Wk = gaussian_filter1d(minimum_filter1d(np.clip(Wk, 6, 14), 5), 4)
def kan(x, z, p, w=0.):
    """punkt w kanale: x w ułamkach połowy szerokości, p = 0 przy trzonach, 1 przy łukach; w = odsunięcie od ściany w mm"""
    y, f, b, s = (np.interp(z, Zk, v) for v in (Kc, Fk, Bk, Wk)); xx = x*s; f = f+abs(x)**3*1.2; b = b-abs(x)**2*4.5; return np.array([xx, y+(f+w)*(1-p)+(b-w)*p, z])
# kanał krzyżowy: oś i normalna
KKR = krzywa(np.array([(0, -42, 915), (0, -31, 899), (0, -22, 886), (0, -13, 874), (0, -6.6, 862), (0, -2.4, 848), (0, -1, 836.)]), 2.)
def kkr(x, u, d): i = u*(len(KKR)-1); a = int(i); g = lambda k: KKR[min(max(k, 0), len(KKR)-1)]; t = j_(g(a+2)-g(a-2)); n = np.array([0, t[2], -t[1]]); n *= np.sign(-n[1]); return g(a)*(1-i+a)+g(a+1)*(i-a)+np.array([x, 0, 0])+n*d       # d>0 = ku przodowi (kości krzyżowej)
# ── ż. kręgowa: jeden pień przez otwór wyrostka poprzecznego C7, wyżej podwójna obok tętnicy, w otworach C6–C1
AK, ar = tetnica('t-kregowa'); iz = lambda z: int(np.argmin(np.abs(AK[:, 2]-z)+(AK[:, 1] > -66)*50)); a0, a1 = iz(1387), int(np.argmin(np.linalg.norm(AK-np.array([29.2, -67, 1478]), axis=1))); AV = AK[a0:a1+1]; rv = ar[a0:a1+1]
VA = obok(AV, rv, 1., (1, .55, 0), odstep=.12); VB = obok(AV, rv, .95, (-1, -.35, 0), odstep=.12)
for st, z in (('L', 1), ('P', -1)):
    m = np.array([z, 1, 1.]); uj = {'L': (24, -118.4, 1343.2), 'P': (-24.6, -119.8, 1341.6)}[st]
    PZ_ = [uj, np.array([25.8, -112.4, 1342.4])*m, np.array([27.4, -106.2, 1346])*m, np.array([27.6, -101, 1352])*m, np.array([27, -96.6, 1358.6])*m, np.array([26.4, -90, 1363.6])*m, np.array([25.6, -83, 1369.6])*m, np.array([24.6, -78, 1376])*m, np.array([23, -77, 1381.6])*m, VA[1]*m]
    D = gladz(rowno(odsun(kr(PZ_), 1.75, .3, kon=True, stale=3, n=18, zyly=True), 1.), None, 2.); w = len(D); lv = np.arange(len(VA)); dod(KZ, np.vstack([D[:-1], VA[1:]*m]), [1.85]*2+[1.75]*3+[1.35, 1.05, 1., 1., .95], 0, st, lustro=False, od='z-ramienno-glowowa-lewa' if st == 'L' else 'z-ramienno-glowowa-prawa', w_kosci=True, widok=[z*65, 5], krok=1.7)
    f = na(KZ, (23*z, -77, 1381), st=st); iB = int(np.argmin(np.abs(VB[:, 2]-1390.5))); dod(KZ, np.vstack([kr([f, np.array([20.8, -77.2, 1384])*m, np.array([17, -77.8, 1386.8])*m, VB[iB]*m, VB[iB+2]*m], 1.)[:-2], (VB*m)[iB+2:]]), (1.05, 1., .95), 1, st, lustro=False, od=KZ, w_kosci=True, krok=1.7)
    for i, zz in enumerate((1396, 1409, 1423, 1436, 1450, 1466)):                                                  # mostki na przemian z przodu i z tyłu tętnicy
        p, q = na(KZ, VA[np.argmin(np.abs(VA[:, 2]-zz))]*m, 0, st), na(KZ, VB[np.argmin(np.abs(VB[:, 2]-zz-1.5))]*m, 1, st); c = AK[iz(zz)]*m; n = np.array([0, -1 if i % 2 else 1, .1]); dod(KZ, kr([p, c+n*2.9+(p-c)*.35, c+n*2.9+(q-c)*.35, q], .8), (.62, .55, .62), 2+i, st, lustro=False, od=KZ, w_kosci=True, krok=1., p=4)
# splot podpotyliczny: w trójkącie podpotylicznym, nad tylnym łukiem C1
KM = {'a': OS[KZ, 0, 'L'][-2], 'b': OS[KZ, 1, 'L'][-2]}; SP_ = dict(KM, c=(31.6, -60, 1478.4), d=(25.6, -55.6, 1482.2), e=(33.4, -54, 1475.8), f=(28.2, -51.2, 1478.4), g=(21.4, -50.4, 1481.4), h=(31.4, -46.6, 1470.6), i=(25.4, -45.4, 1473.8), j=(18.2, -45, 1477), k=(28.8, -40.6, 1464.8), l=(22, -39.6, 1468.2), m=(15.2, -40.4, 1472.4), n=(24, -38, 1466), o=(9.6, -41.6, 1474))
SP_['w'] = OS['z-wypustowa-klykciowa', 0, 'L'][-1]
siec(KP, SP_, [('a', 'c', 1.05), ('c', 'd', .8), ('d', 'b', .84), ('c', 'e'), ('d', 'f', .85), ('d', 'g'), ('e', 'f', .7), ('e', 'h'), ('f', 'w', .85), ('w', 'i', .9), ('g', 'j'), ('g', 'f', .65), ('h', 'i', .7), ('h', 'k'), ('i', 'l'), ('i', 'j', .65), ('j', 'm'), ('l', 'k', .65), ('l', 'n', .9), ('l', 'm', .65), ('m', 'o', .7)], .85, 0, wyg=.17, kula=(16, -70, 1470), p=2)
for n_ in R.n:
    if n_['id'] == KP and n_['cz'] in (0,): n_['widok'] = [165, 5]; n_['od'] = KZ
R.n = [n_ for n_ in R.n if not (n_['id'] == KP and n_['cz'] > 20)]
# ż. kręgowa przednia: z t. szyjną wstępującą, ze splotu dokoła wyrostków poprzecznych górnych kręgów
TW, tr = tetnica('t-szyjna-wstepujaca'); i0 = int(np.argmin(np.abs(TW[:, 2]-1391))); D = obok(TW[i0:], tr[i0:], .75, (-.75, .65, 0), odstep=.2); A = dod(KPR, gladz(rowno(odsun(gladz(rowno(kr([na(KZ, (25.8, -85, 1367.6)), (27.4, -88, 1373), (27, -90.6, 1381)]+list(D[1::4])), 1.), None, 3), .8, .3, n=20, zyly=True), 1.), None, 2.), (.95, .85, .75, .6), 0, krok=1.4, widok=[55, 5], p=2)
g = A[-1]; WP_ = {'s': na(KPR, A[-3]), '1': g+[-1.6, 3, 4], '2': g+[1.4, 5.4, 1], '3': g+[-2.4, 5.4, 9], '4': g+[1.6, 8.6, 6.6], '5': g+[-.6, 9.4, 13], 't': g}
siec(KPR, WP_, [('s', '2'), ('t', '1'), ('1', '2'), ('1', '3'), ('2', '4'), ('3', '4'), ('3', '5'), ('4', '5')], .5, 1, od=KPR, wyg=.18, p=4)
# ── poziomy otworów międzykręgowych (z, y ujścia): szyjne z gg. rdzeniowych t. kręgowej, piersiowe z g. rdzeniowej tętnic międzyżebrowych, lędźwiowe z żż. lędźwiowych, krzyżowe
SZY = [1460, 1444.4, 1429, 1418, 1403, 1385.6]; PIE = [1374, 1357, 1338, 1315.6, 1295, 1268, 1242.6, 1215.6, 1187, 1162.6, 1134, 1098.4, 1066.6]; LED = [1040, 1013.4, 985.8, 958.4, 927]
LV = SZY+PIE+LED; N_ = len(LV); KL_ = json.load(open(T3+'/zyly/klatka.json'))['nacz'] if os.path.exists(T3+'/zyly/klatka.json') else []; BR_ = json.load(open(T3+'/zyly/brzuch.json'))['nacz'] if os.path.exists(T3+'/zyly/brzuch.json') else []
osz = lambda L, id, st, cz: next((np.array(c['os']).reshape(-1, 3) for c in L if c['id'] == id and c['str'] == st and c['cz'] == cz), None)
AL = [kan(.8, z, .1, .9) for z in LV]; PL = [kan(.62, z+1, 1, .9) for z in LV]; ZEW = []
for k, z in enumerate(LV):
    if k < 6:                                                                        # szyja: gg. rdzeniowe ż. kręgowej
        P, _ = tetnica('gg-rdzeniowe', 'L', max(1, k)) if k else (kr([(21.6, -71.4, 1457.8), (16, -69, 1459.6), (10.4, -66, 1460.6)]), 0); s = na(KZ, P[0]+[1, 1, -1]); o = np.array([AL[k][0]+5.4, *(AL[k][1:]+[-3.2, -.6])]); D = kr([s, P[int(len(P)*.22)]+[.3, 1.2, .9], o]); dod(KGR, odsun(D, .75, .1), (.95, .85, .8), k+1, w_kosci=True, krok=1.1, p=3, **(dict(widok=[60, 10]) if k == 2 else {})); ZEW.append(OS[KGR, k+1, 'L'][-1]); od_ = KGR
    elif k in (6, 7):                                                                # C7/Th1 i Th1/2: do ż. kręgowej / międzyżebrowej górnej
        o = np.array([AL[k][0]+5.8, *(AL[k][1:]+[-2., -.6])]); s = (na(KZ, (25.4, -82, 1370.6)) if k == 6 else None)
        if k == 6: dod(KGR, odsun(kr([s, s*.45+o*.55+[.4, -1, .6], o]), .75, .1), (.95, .85, .8), 7, w_kosci=True, krok=1.2, p=3); o = OS[KGR, 7, 'L'][-1]
        else:
            for st, zn, id_ in (('L', 1, 'z-miedzyzebrowa-gorna-lewa'), ('P', -1, 'z-miedzyzebrowa-gorna-prawa')):
                m_ = np.array([zn, 1, 1.]); Q = osz(KL_, id_, st, 0); s = Q[np.argmin(np.linalg.norm(Q-np.array([32, -58, 1343])*m_, axis=1))] if Q is not None else np.array([33, -58, 1340.])*m_; dod(GR, odsun(kr([s, s*.6+o*m_*.4+np.array([0, -1.5, 2.5]), s*.25+o*m_*.75+np.array([0, -1.4, .6]), o*m_]), .75, .1, S_=KRG, o=.1, kon=True), (.95, .85, .8), 1, st, lustro=False, w_kosci=True, krok=1.2, p=3, od=id_)
        ZEW.append(o)
    elif k < 19:                                                                     # Th2–Th12: przedłużenie gg. grzbietowych żż. międzyżebrowych tylnych
        n = k-6; o = np.array([AL[k][0]+6.2, *(AL[k][1:]+[2.2, -.4])])
        for st, zn in (('L', 1), ('P', -1)):
            Q = osz(KL_, 'z-miedzyzebrowe-tylne--gg-grzbietowe', st, n); oo = o*[zn, 1, 1]; s = Q[1:-6][np.argmin(np.linalg.norm(Q[1:-6]-(oo+[zn*7, 0, 0]), axis=1))]; D = odsun(kr([s, s*.5+oo*.5+[0, -.9, .8], oo]), .8, .15, S_=KRG, o=.1, kon=True); dod(GR, D, (1., .9, .85), n, st, lustro=False, w_kosci=True, krok=1.2, p=3, **(dict(widok=[zn*70, 15]) if n == 7 else {}))
        ZEW.append(o)
    elif k < 23:                                                                     # lędźwie: gałąź rdzeniowa żż. lędźwiowych już narysowana (brzuch) – żż. międzykręgowe wpadają do niej
        Q = osz(BR_, 'z-ledzwiowe', 'L', 30+k-18); ZEW.append(Q[np.argmin(np.abs(Q[:, 0]-15.5))] if Q is not None else np.array([15.5, -65, z]))
    else:                                                                            # L5/S1: do ż. biodrowo-lędźwiowej (miednica); tu krótki pień przy otworze
        o = np.array([AL[k][0]+8, *(AL[k][1:]+[2, 0])]); ZEW.append(o)
    o = ZEW[k]; par = {**{j: KGR for j in range(7)}, 7: GR, **{j: GR for j in range(8, 19)}, **{j: 'z-ledzwiowe' for j in range(19, 23)}, 23: 'z-ledzwiowe-wstepujaca'}.get(k)
    if k == 23: par = 'z-ledzwiowa-wstepujaca-lewa'; s = osz(KL_, par, 'L', 0); s = s[np.argmin(np.linalg.norm(s-np.array([30, -80, 926]), axis=1))] if s is not None else np.array([30.4, -79, 928.]); dod(MK, kr([s, (26.6, -70, 929), (o[0]+2.6, o[1]-4, o[2]+.6), o], 1.), (1., .9, .9), 200, od=par, w_kosci=True, krok=1.3, p=4); par = MK
    M_ = (o+AL[k])/2; dod(MK, kr([o, M_+[0, -1.1, .9], AL[k]]), (.62, .8, .95) if 18 < k < 23 else (.95, .9, 1.15 if k < 2 else .95), 1+k, od=par, w_kosci=True, krok=1., p=3, **(dict(widok=[80, 10]) if k == 12 else {}))                                           # splotowate: dwie nitki przed nerwem i jedna za nim (z niej pierścień)
    dod(MK, kr([o, M_+[.4, .4, -1.7], AL[k]+[-.3, .2, -2.4]]), (.7, .6, .6), 41+k, od=MK, w_kosci=True, krok=.9, p=4)
# ── sploty wewnętrzne. Długie pasma jako całość (strona 'S' = splot wybiera się jako jedno), jeden korzeń: ż. międzykręgowa C1/2; pozostałe żż. międzykręgowe dochodzą do pasm w AL[k]
US = [.42, .62, .78, .92]; OSK = [(18.6, -33.4, 877.4), (17.2, -19, 867), (15.6, -12.4, 859), (15.4, -8.6, 840)]; KU = [AL[-1]]+[kkr(x, u, d) for x, u, d in ((8.6, US[0], 2.4), (7.2, US[1], 2.2), (5.6, US[2], 1.8), (4.2, US[3], 1.2))]; TU = [PL[-1]]+[kkr(x, u, d) for x, u, d in ((5.6, US[0], -2.6), (4.8, US[1], -2.2), (3.8, US[2], -1.6))]
def pasmo(k, f0, f1, przod, fala_=0.):
    """droga między poziomami k → k+1: x = f0 przy otworze, f1 na wysokości nasady łuku"""
    z0, z1 = LV[k], LV[k+1]; P = []
    for u in np.linspace(0, 1, 9): z = z0+(z1-z0)*u; w = np.sin(np.pi*u)**1.1; x = f0*(1-w)+f1*w+fala_*np.sin(2*np.pi*u); P.append(kan(x, z, .1*(1-w)+.03*w if przod else 1, .9 if przod else .85))
    return P
def krzyz(L, ile, amp):
    """dalszy, coraz luźniejszy odcinek w kanale krzyżowym: przez węzły L z falą amp"""
    P = []
    for i in range(len(L)-1):
        n = ile+(1 if not i else 0); P += [L[i]*(1-v)+L[i+1]*v+np.array([amp*np.sin(np.pi*v*2+i)*L[i][0]*.3, .4*np.sin(np.pi*2*v), 0])*(v > 0) for v in np.linspace(0, 1, n+1)[:-1]]
    return P+[L[-1]]
A_, B_s, C_ = [], [], []
for k in range(N_-1):
    P = pasmo(k, .8, .42, 1); P[0] = AL[k]; A_ += P[:-1]; P = pasmo(k, .72, .8, 1, .12*(1 if k % 2 else -1)); P[0] = AL[k]; B_s += P[:-1]; P = pasmo(k, .62, .3+.12*(k % 2), 0, .1*(-1)**k); P[0] = PL[k]; C_ += P[:-1]
def dlugie(P, r, cz, **k): return dod(WE, lagodz(kr(P, 1.2), 40, 1.2), r, cz, 'S', w_kosci=True, krok=2., **k)
rA, rB, rC = [1.2]*3+[1.35]*3+[1.2]*5+[1.25]*6+[1.05, .8], [.95]*14+[.7], [.8]*13+[.55]
QA = dlugie(A_+krzyz(KU, 5, 1), rA, 1, od=MK, p=2, widok=[180, 5]); ob = lambda P: [lus(p) for p in P]
zam = [kan(x, LV[0]+2.5, .06, .9) for x in (.4, 0, -.4)]; QP = dlugie([QA[1]]+zam+[lus(QA[2])]+ob(A_[1:]+krzyz(KU, 5, 1)), rA, 2, od=WE, p=2)
QB = dlugie([QA[2]]+B_s[1:]+krzyz(KU[:4], 5, -1), rB, 3, od=WE, p=3); dlugie([QP[np.argmin(np.linalg.norm(QP-lus(QA[2]), axis=1))]]+ob(B_s[1:]+krzyz(KU[:4], 5, -1)), rB, 4, od=WE, p=3)
bok_ = lambda k: (AL[k]+PL[k])/2+np.array([1.5, .4, .4]); QC = dlugie([QA[1], (AL[0]+PL[0])/2+[1.4, .4, .6]]+C_+krzyz(TU, 5, .8), rC, 5, od=WE, p=3); QCP = dlugie([QP[np.argmin(np.linalg.norm(QP-lus(QA[1]), axis=1))], lus((AL[0]+PL[0])/2+[1.4, .4, .6])]+ob(C_+krzyz(TU, 5, .8)), rC, 6, od=WE, p=3)
nw = lambda Q, p: Q[np.argmin(np.linalg.norm(Q[:-1]-np.array(p, float), axis=1))].copy()
def poprz(cz, P, r, p, **k): dod(WE, kr(P), r, cz, 'S', od=WE, w_kosci=True, krok=1.2, p=p, **k)
XM = []
for k in range(N_-1):
    z = LV[k]+(LV[k+1]-LV[k])*.5; m = nw(QA, kan(.42, z, .03, .9)); n_ = nw(QP, lus(m)); XM.append(m); w = np.array([0, m[1]-.35, m[2]]); poprz(20+k, [m, (m+w)/2+[0, .15, min(1.6, .22*m[0])], w+[0, 0, .1], (n_+w)/2+[0, .15, -min(1.2, .18*m[0])], n_], (.95, .9, .95), 3)           # poprzeczne połączenie na tylnej powierzchni trzonu
    a = nw(QA, kan(.6, LV[k]+(LV[k+1]-LV[k])*.24, .05, .9)); q = nw(QP, lus(a)); poprz(50+k, [a, [a[0]*.4, kan(0, a[2]+1, 0, .7)[1], a[2]+1.5], [q[0]*.4, kan(0, a[2], 0, .7)[1], a[2]+.2], q], (.6, .5, .6), 4)
    c = nw(QC, kan(.35, z, 1, .85)); q = nw(QCP, lus(c)); poprz(80+k, [c, kan(0, c[2]+1.8, 1, .5), q], (.62, .55, .62), 4)
for k in range(1, N_):                                                              # boczne części pierścieni: pasmo przednie → tylne, przy każdym otworze międzykręgowym
    a, c = nw(QA, AL[k]), nw(QC, PL[k]); poprz(110+k, [a, bok_(k), c], (.72, .62, .72), 4); poprz(140+k, [nw(QP, lus(a)), lus(bok_(k)), nw(QCP, lus(c))], (.72, .62, .72), 4)
for i in range(1, 4):                                                               # kanał krzyżowy
    a, c = nw(QA, (KU[i]+KU[i+1])/2), nw(QC, TU[i]); poprz(170+i, [a, (0, a[1]-.4, a[2]+1), nw(QP, lus(a))], (.6, .5, .6), 4); b = nw(QA, KU[i]); poprz(175+i, [b, (b+c)/2+[1.6, 0, 0], c], (.5, .45, .5), 4); poprz(180+i, [nw(QP, lus(b)), lus((b+c)/2+[1.6, 0, 0]), nw(QCP, lus(c))], (.5, .45, .5), 4)
# górny koniec: wieniec wokół otworu wielkiego – do splotu podstawnego, zatoki potylicznej i kanału n. podjęzykowego
for i, (zn, Qa, Qc) in enumerate(((1, QA, QC), (-1, QP, QCP))):
    l = (lambda p: np.array(p, float)) if zn > 0 else lus; A = dod(WE, kr([nw(Qa, l(AL[0]))]+[l(p) for p in (kan(.86, 1466, .12, .9), (10.6, -70.6, 1473), (10.4, -73.6, 1480), (8.6, -77.6, 1487.2))]), (1.15, 1.1, 1.), 7+i, 'S', od=WE, w_kosci=True, krok=1.6, p=3)
    dod(WE, kr([nw(Qc, l(PL[0]))]+[l(p) for p in (kan(.6, 1467, 1, .9), (9.6, -47, 1474), (10.6, -43.6, 1481))]+[l(na(PO_, (12.6, -42, 1486.6)))]), (.8, .75, .7), 9+i, 'S', od=WE, w_kosci=True, krok=1.5, p=3); dod(WE, kr([A[len(A)//2+1], l((15, -66, 1480.6)), l(OS[PJ, 1, 'L'][-1])]), (.75, .65), 11+i, 'S', od=WE, w_kosci=True, krok=1.2, p=4)
    if i: a, b = A0[len(A0)//2], A[len(A)//2]; dod(WE, kr([a, (5, a[1]-1.6, a[2]+1), (-5, a[1]-1.6, a[2]+1), b]), (.75, .65, .75), 13, 'S', od=WE, w_kosci=True, krok=1.3, p=4)
    A0 = A
for i in range(4):                                                                  # przez otwory krzyżowe przednie do żył krzyżowych bocznych
    o = np.array(OSK[i]); q = nw(QA, KU[i+1]) if i < 3 else QA[-1]; dod(MK, kr([o, o*.5+q*.5+[.6, -.4, .8], q]), (.9-i*.08, .8-i*.08, .8-i*.08), 25+i, od=GR, w_kosci=True, krok=1.1, p=4)
    dod(GR, kr([o+[[.4, -6, 2.4], [2, -7.4, -1.4], [3, -7, -4.6], [2.4, -6, -2.4]][i], o+[[.3, -3, 1.6], [.8, -3.6, -.4], [1.2, -3.4, -2], [1, -3, -1]][i], o]), (1.-i*.08, .9-i*.08), 21+i, od='z-krzyzowe-boczne', w_kosci=True, krok=1.2, p=4)
# ── żż. trzonów kręgów: promienisty wachlarz w istocie gąbczastej, zbiega się na środku tylnej powierzchni; pień dochodzi połączeniem poprzecznym do pasma przedniego
for k in range(1, N_-1):
    m = XM[k]; i_ = int(np.argmin(np.linalg.norm(QA-m, axis=1))); s0 = QA[i_+1]; z = m[2]; p0 = np.array([0, m[1]-.3, z]); q = KRG.promien((0, p0[1]-4, z), (0, -1, 0)); gl = 4+np.linalg.norm(q[-1 if len(q) < 3 else 0]-[0, p0[1]-4, z]) if len(q) else 16; gl = float(np.clip(gl, 11, 38)); r0 = np.interp(gl, [11, 38], [.8, 1.15])
    T_ = dod(TK_, lagodz(kr([s0, (s0+p0)/2+[-.6, .2, -.5], p0+[.2, -1.6, 0], p0+[0, -gl*.24, .3], p0+[0, -gl*.45, 0], p0+[.4, -gl*.72, .4], p0+[-.3, -gl*.96, -.3]]), 40), (r0, r0, r0, r0*.7, r0*.4), k, 'S', od=WE, w_kosci=True, krok=1.4, p=3, **(dict(widok=[60, 55]) if k == 1 else {}))
    hw = 8+gl*.36; d0 = np.linalg.norm(T_-p0, axis=1); j0 = int(np.argmin(d0))                                                                      # połowa szerokości trzonu; początek części w trzonie
    for j, (u, a_, L) in enumerate(((.16, 74, .8), (.4, 48, .74), (.62, 26, .5))):
        s = T_[j0+int(u*(len(T_)-1-j0))]
        for sg, dz in ((1, 0), (-1, 100)): e = s+np.array([sg*np.sin(np.radians(a_)), -np.cos(np.radians(a_)), 0])*L*hw*1.15; dod(TK_, lagodz(kr([s, s*.62+e*.38+[0, -.8, .4*(-1)**j], s*.3+e*.7+[.2, .4, -.4*(-1)**j], e]), 30), (r0*.72, r0*.55, .38), 30*(j+1)+k+dz, 'S', od=TK_, w_kosci=True, krok=1.3, p=4)
# ── żż. rdzeniowe: przednia nieparzysta i tylne parzyste na rdzeniu; żż. korzeniowe do splotu i żż. międzykręgowych
_zz = np.arange(1026, 1469, 2.); _yy = gaussian_filter1d(np.interp(_zz, Zk, Kc), 4, mode='nearest'); _aa = gaussian_filter1d(np.interp(_zz, [1022, 1035, 1055, 1085, 1130, 1250, 1335, 1365, 1390, 1415, 1450, 1470], [.6, 2.4, 4.8, 5.3, 4.4, 4.2, 5.0, 6.6, 6.9, 6.3, 5.8, 6.4]), 2)
def rdz(z, kat, o=.3): a = np.radians(kat); d = np.array([np.sin(a), np.cos(a)]); y, w = np.interp(z, _zz, _yy), np.interp(z, _zz, _aa); r = 1/np.hypot(d[0]/w, d[1]/(.78*w))+o; return np.array([d[0]*r, y+d[1]*r, z])
W1 = [rdz(z, 180+15*np.sin(z*.045), .3) for z in np.arange(1034, 1466, 3.)]; RA = dod(RD, np.vstack([kr([nw(QA, AL[20]), kan(.5, 1018, .12, 1.6), kan(.22, 1026, .16, 1.6), W1[0], W1[1]], 1.5)[:-2], W1[1:]]), (.6, .55, .55, .5, .45), 0, 'S', w_kosci=True, od=WE, krok=2.6, widok=[12, 5], p=3)
RT_ = {}
for zn, cz in ((1, 1), (-1, 2)):
    W2 = [rdz(z, zn*(27+7*np.sin(z*.06)), .3) for z in np.arange(1040, 1466, 3.)]; RT_[zn] = dod(RD, np.vstack([kr([nw(RA, W1[0]), rdz(1034.6, zn*120, .4), rdz(1036, zn*70, .4), W2[0], W2[1]], 1.)[:-2], W2[1:]]), (.5, .5, .5, .42), cz, 'S', od=RD, w_kosci=True, krok=2.6, p=3)
for i, k in enumerate((2, 4, 6, 9, 11, 13, 15, 17)):                                 # żż. korzeniowe: przednie i tylne, na przemian po obu stronach
    z = LV[k]; g = 1 if i % 2 else -1; l = (lambda p: np.array(p, float)) if g > 0 else lus
    e = RA[np.argmin(np.abs(RA[:, 2]-z-6)+(RA[:, 2] < 1030)*99)]; dod(RD, lagodz(kr([e, rdz(z+4, g*142, .5), rdz(z+2.4, g*112, 1.2), l(AL[k])]), 40), (.42, .4), 10+i, 'S', od=RD, w_kosci=True, krok=1.2, p=4)
    for h, dz in ((1, 0), (-1, 10)): T = RT_[h]; e = T[np.argmin(np.abs(T[:, 2]-z-7)+(T[:, 2] < 1041)*99)]; dod(RD, lagodz(kr([e, rdz(z+5, h*44, .45), rdz(z+3, h*62, 1.), PL[k] if h > 0 else lus(PL[k])]), 40), (.42, .4), 20+i+dz, 'S', od=RD, w_kosci=True, krok=1.2, p=4)
# ── sploty zewnętrzne (też jako całość 'S'; korzeń: ż. międzykręgowa C2/3): przedni na trzonach (silniejszy na szyi), tylny na łukach i wyrostkach (silniejszy)
def przodk(x, z, o=.8):
    o = o if z > 1330 else .1; q = KRG.promien((x, -190, z), (0, 1, 0)); return np.array([x, q[0][1]-o, z]) if len(q) else None
def przody(xs, zs, o=.8):
    Y = _uz([(p[1] if (p := przodk(x, z, o)) is not None else np.nan) for x, z in zip(xs, zs)]); Y = gaussian_filter1d(np.minimum(Y, gaussian_filter1d(Y, 1.5)), .8); return np.c_[xs, Y, zs]
def boczna(k):
    """od ż. międzykręgowej ku przodowi po bocznej powierzchni trzonu/krążka do pasma przedniego"""
    o = ZEW[k]; x1 = 10.5 if LV[k] > 1380 else 11; e = przody([x1]*3, [LV[k]-1, LV[k], LV[k]+1])[1]; P = []; c = np.array([0, (o[1]+e[1])/2]); a0_, a1_ = np.arctan2(o[0], -(o[1]-c[1])), np.arctan2(e[0], -(e[1]-c[1]))
    for u in np.linspace(.12, .9, 7): a = a0_*(1-u)+a1_*u; d = np.array([np.sin(a), -np.cos(a), 0]); s = np.array([0, c[1], LV[k]-1.5*np.sin(np.pi*u)]); q = KRG.promien(s+d*45, -d); P.append(q[0]+d*(.85 if k < 8 else .3) if len(q) and np.linalg.norm(q[0]-s) > 4 else None)
    return o, [p for p in P if p is not None], e
def zew(cz, P, r, p, odst=None, krok=1.5, **k):
    P = lagodz(kr(P, 1.2) if len(P) < 40 else np.array(P), 38, 1.2); P = odsun(P, float(np.mean(np.atleast_1d(r))), .08, kon=True, stale=2.) if odst else P; return dod(ZE, P, r, cz, 'S', od=k.pop('od', ZE), w_kosci=True, krok=krok, p=p, **k)
BO = {k: boczna(k) for k in range(1, N_)}; EP = {k: v[2] for k, v in BO.items()}; PRZ = []
for k in range(1, N_-1):
    zs = np.linspace(LV[k], LV[k+1], 8); xs = EP[k][0]*(1-np.linspace(0, 1, 8))+EP[k+1][0]*np.linspace(0, 1, 8)-np.sin(np.linspace(0, np.pi, 8))*2.6+np.sin(np.linspace(0, 2*np.pi, 8))*1.2*(-1)**k; P = przody(xs, zs); P[0] = EP[k]; PRZ += list(P[:-1])
PRZ += [EP[N_-1]]; rP = [1.05]*4+[.85]+[.62]*9+[.5]; o, P, e = BO[1]; ZA = zew(1, list(gladz(kr([o]+P+[e]), None, 1.4)[::2])+PRZ[1:], rP, 2, 1, 1.8, od=MK, widok=[180, 5])
f_ = przody(np.linspace(EP[1][0], -EP[1][0], 9), np.linspace(LV[1], LV[1], 9)+np.sin(np.linspace(0, np.pi, 9))*1.8); ZAP = zew(2, [nw(ZA, EP[1])]+list(f_[1:-1])+ob(PRZ), rP, 2, 1, 1.8)
for k in range(2, N_):                                                              # odnogi boczne do kolejnych żż. międzykręgowych
    o, P, e = BO[k]; r = .8 if k < 8 else .55
    for Q, l, dz in ((ZA, lambda p: p, 0), (ZAP, lus, 30)): zew(10+k+dz, [nw(Q, l(e))]+[l(p) for p in P[::-1]]+[l(o)], (r, r*.9, r), 3 if k < 8 else 4, 1)
for k in range(1, N_-1):
    r = .85 if k < 7 else .55
    for j, (u, v, rr_) in enumerate(((.42, .58, r*.85), (.8, .7, r*.7)) if k < 7 else ((.5, .56, r*.8),)):          # oczka poprzeczne; na szyi gęstsze; w środku trzonu – ujście żż. trzonów
        h = lambda w: PRZ[min(len(PRZ)-1, int((k-1+w)*7))]; a, b = nw(ZA, h(u)), nw(ZAP, lus(h(v))); xs = np.linspace(a[0], b[0], 9); zs = np.linspace(a[2], b[2], 9)+np.sin(np.linspace(0, np.pi, 9))*1.8*(-1)**j; P = przody(xs, zs); P[0], P[-1] = a, b; zew(70+k+30*j, gladz(P, None, .7), (rr_, rr_*.9, rr_), 3 if k < 7 else 4)
# tylny
TY_ = Pow(['re:(cervical|thoracic|lumbar) vertebra$', 'Axis', 'Atlas', 'Sacrum']); LT_ = LV+[903, 884, 866]
def tylk(x, z, lim=40):
    q = TY_.promien((x, 60, z), (0, -1, 0)); y = np.interp(z, Zk, Kc+Bk) if z > 916 else -60; return q[0][1] if len(q) and q[0][1] > y-1 else np.nan
XB = lambda z: float(np.interp(z, [870, 930, 1020, 1090, 1200, 1330, 1400, 1450], [7, 10, 9.5, 8, 7.2, 8.4, 9.4, 9.6]))
def tyly(xs, zs, o=.95):
    Y = np.array([tylk(x, z) for x, z in zip(xs, zs)]); Y = _uz(Y) if np.isfinite(Y).sum() > 1 else np.interp(zs, Zk, Kc+Bk)+4; Y = np.maximum(Y, gaussian_filter1d(Y, 1.5)); return np.c_[xs, gaussian_filter1d(Y, 1.)+o, zs]
ET = {}
for k in range(1, len(LT_)):
    z = LT_[k]-(3 if k > 6 else 1); x = XB(z); L = [tylk(x, z+d) for d in (-5, -2.5, 0, 2.5, 5)]; y0 = np.interp(z, Zk, Kc+Bk) if z > 916 else None; y = np.nanmax(L) if np.isfinite(L).any() else y0+6; ET[k] = np.array([x, (min(y, y0+13) if y0 is not None else y)+1., z])
TYL = []
for k in range(1, len(LT_)-1):
    zs = np.linspace(ET[k][2], ET[k+1][2], 9); xs = np.array([XB(z) for z in zs])+np.sin(np.linspace(0, 2*np.pi, 9))*1.5*(-1)**k; P = tyly(xs, zs); P[0] = ET[k]; TYL += list(gladz(np.vstack([P, ET[k+1]]), None, 1.)[:-2])
TYL += [ET[len(LT_)-1]]; rT = [1.1]*4+[1.0]*8+[.9, .7]; o = ZEW[1]; tet_ = nw(ZA, o+[0, -1.4, 0]); ob_ = [tet_, o+[5.6, 1.4, -1], (24.4, -62.6, LV[1]-2.4), (24.2, -55.4, LV[1]-3), (19, -49.6, LV[1]-2.4)]
ZT = zew(3, [np.array(p, float) for p in ob_]+TYL, rT, 2, 1, 1.8); y_ = np.nanmax([tylk(0, LV[1]+d) for d in (-8, -5, -2)]+[ET[1][1]]); mt = tyly(np.linspace(ET[1][0], -ET[1][0], 9), np.full(9, ET[1][2]-.5)); ZTP = zew(4, [nw(ZT, ET[1])]+list(gladz(mt[1:-1], None, 1.))+ob(TYL), rT, 2, 1, 1.8)
STR = ((1, ZT, lambda p: np.array(p, float), 0), (-1, ZTP, lus, 30))
for k in range(1, N_):                                                              # przez szczeliny więzadeł żółtych do splotu wewnętrznego tylnego
    a, b = nw(QC, PL[k]), ET[k]
    for g, Q, l, dz in STR: zew(130+k+dz, [nw(Q, l(b)), l(a*.3+b*.7+[-.4, 0, .5]), l(a*.65+b*.35+[-1.2, 0, -.6]), l(a)], (.7, .62, .68), 4, krok=1.2)
KOL = {}
for k in range(1, N_-1):
    seg = [i for i in range(len(ZT)) if ET[k+1][2] <= ZT[i][2] <= ET[k][2] and ZT[i][0] < 17]; m = ZT[seg[len(seg)//2]]; zt = np.arange(LV[k+1]-26, LV[k]+4, 2.); yt = np.array([tylk(0, z) for z in zt]); W_ = np.abs(zt-m[2]) < 14                                    # gałązka wzdłuż wyrostka kolczystego i łuk nad jego końcem
    if np.isfinite(yt[W_]).any(): i_ = int(np.nanargmax(np.where(W_, yt, np.nan))); y2, zk = yt[i_], zt[i_]
    else: y2, zk = m[1]+8, m[2]
    e = np.array([3.4, m[1]+(y2-m[1])*.62, m[2]+(zk-m[2])*.6]); G_ = odsun(kr([m, (5., m[1]+(e[1]-m[1])*.4, m[2]+(e[2]-m[2])*.35), e, (2.6, y2+.2, zk+.6)]), .7, .1, S_=TY_, o=.1)
    for g, Q, l, dz in STR: s = nw(Q, l(m)); A = zew(190+k+dz, [s]+[l(p) for p in G_[3::3]]+([l(G_[-1])] if (len(G_)-4) % 3 else []), (.8, .68, .5), 3, krok=1.4); KOL[k, g] = A[-1]
    a, b = KOL[k, 1], KOL[k, -1]; zew(250+k, [a, (0, a[1]+1.6, a[2]-.4), b], (.5, .45, .5), 4, krok=1.)
    b = ZT[seg[int(len(seg)*.3)]]; xb = b[0]+np.linspace(0, 11 if k > 6 else 9.5, 7); D = tyly(xb, np.linspace(b[2], b[2]-5.5, 7)); D[0] = b; D[:, 1] = np.minimum(D[:, 1], b[1]+2.5); D = gladz(D, None, .8)
    bk_ = ZT[seg[int(len(seg)*.92)]]; zb = np.linspace(D[-1][2], bk_[2], 8); xb = np.linspace(D[-1][0], bk_[0], 8)+np.sin(np.linspace(0, np.pi, 8))*2.2; F_ = tyly(xb, zb); F_[0], F_[-1] = D[-1], bk_; li = np.linspace(D[-1][1], bk_[1], 8); F_[1:-1, 1] = np.clip(F_[1:-1, 1], li[1:-1]-3, li[1:-1]+3); F_ = gladz(F_, None, .8)
    for g, Q, l, dz in STR: zew(280+k+dz, [nw(Q, l(b))]+[l(p) for p in D[1:]]+[l(p) for p in F_[1:-1]]+[nw(Q, l(bk_))], (.78, .66, .58, .6), 3 if k % 2 else 4)                                                        # boczne oczko na łuku i nasadzie wyrostka poprzecznego
# gg. mięśniowe ż. kręgowej: z mięśni karku, zespalają się ze splotem zewnętrznym tylnym
for i in range(1, 6):
    P, _ = tetnica('t-kregowa--gg-miesniowe', 'L', i); D = obok(P, np.full(len(P), .5), .6, (0, .3, -1), odstep=.25); e = nw(ZT, D[-1]+[-10, 0, 0])
    c = D[-1]*.6+e*.4+[1.4, 3, 0]; dod(KGM, odsun(kr([na(KZ, D[0])]+[D[len(D)//3], D[2*len(D)//3], D[-1], c, e]), .6, .1, kon=True, S_=KRG, o=.1), (.8, .7, .6), i, w_kosci=True, krok=1.3, p=3, **(dict(widok=[120, 5]) if i == 3 else {}))
    q = OS[KGM, i, 'L']; q = q[len(q)//2]; dod(KGM, odsun(odsun(kr([q, q+[4.2, 2.6, 2.4 if i == 3 else -2.2], q+[8.6, 5.2, 5.4 if i == 3 else -5]]), .5, .1, S_=KRG, o=.3), .5, .1, S_=KRG, o=.3), (.52, .38), 10+i, od=KGM, krok=1.2, p=4)
