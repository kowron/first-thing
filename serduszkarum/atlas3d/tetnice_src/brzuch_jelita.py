# ================================================================ TT. JELITA CZCZEGO I KRĘTEGO – piętra łuków w krezce (dalszy ciąg brzuch.py)
from scipy.ndimage import gaussian_filter1d as gf
KZ = 6.; C = rowno(J['jc'], KZ); NJ = len(C); jr = np.interp(np.linspace(0, 1, NJ), dl(J['jc'])/dl(J['jc'])[-1], J['jr']); C = gladz(C, None, .8); TJ = np.gradient(C, axis=0); TJ /= np.linalg.norm(TJ, axis=1)[:, None]
KRE, JEL = S('Mesentery of small intestine'), S('re:part of (jejunum|ileum)$')
q, d, _ = KRE.najblizej(C); u = q-C; u = u-TJ*np.einsum('ij,ij->i', u, TJ)[:, None]; u /= np.maximum(np.linalg.norm(u, axis=1), 1e-6)[:, None]; u = gf(u, 1.6, axis=0); u /= np.linalg.norm(u, axis=1)[:, None]
BR = C+u*(jr+.8)[:, None]; NPN = 14                                                      # brzeg krezkowy jelita; 14 tętnic (książka: 10–18)
i0, i1 = int(np.argmin(np.abs(KG[:, 2]-1011))), len(KG)-4; ODC = KG[i0:i1+1]; sj = (np.arange(NPN)+.5)/NPN; GLA = {}
# Krezka rozpostarta jak wachlarz (przejrzystość!): nasada = wypukły lewy obwód t. krezkowej górnej, brzeg = łuk od zgięcia dwunastniczo-czczego przez lewą i dolną część brzucha
# do kąta krętniczo-okrężniczego; dopiero tętniczki proste dochodzą do prawdziwych, pozwijanych pętli jelita.
WACH = rowno(krzywa([(30, -152, 1014), (54, -150.5, 998), (70, -148, 965), (72, -145.5, 925), (60, -143, 888), (33, -140, 862), (0, -135, 850), (-30, -130, 856), (-53, -125, 874), (-64, -122, 889)], 4.), 4.)
def Mz(s, t):
    """punkt krezki: s – miejsce wzdłuż jelita (0 = zgięcie dwunastniczo-czcze, 1 = kąt krętniczo-okrężniczy), t – od nasady (0) do jelita (1)"""
    a = wez(ODC, np.clip((s-sj[0])/(sj[-1]-sj[0]), 0, 1)); b = wez(WACH, np.clip(s, 0, 1)); return a*(1-t)+b*t+A(np.sin(s*37+t*5)*.9, -5*np.sin(np.pi*t)+1.6*np.sin(s*23+t*4), np.sin(s*29+1)*.9)*min(1, t*4)
ID = 'tt-jelita-czczego-i-kretego'; cz = 1; LUKI = {1: []}; lic = [0, 0, 0, 0]
def ile(s): return 2 if s < .34 else 3 if s < .70 else 4                                    # jelito czcze: 2 piętra i długie tętniczki proste; kręte: 3–4 i krótkie
PT_ = [None, (.44, .60), (.68, .78), (.83, .895), (.93, .98)]                       # (rozwidlenie, szczyt łuku) kolejnych pięter
PR = [None, (1.35, .95, .8), (.8, .62, .56), (.55, .45, .42), (.42, .38, .36)]
def luk(s0, s1, k):                                                                    # od rozwidlenia przy s0 przez szczyt do rozwidlenia przy s1
    a, b = PT_[k]; return [Mz(s0+(s1-s0)*x, a+(b-a)*np.sin(np.pi*x)**.9) for x in (.21, .34, .5, .68, .85)]+[Mz(s1, a+.012)]
for j, s in enumerate(sj):
    kr = wez(ODC, j/(NPN-1)); kr = KG[np.argmin(np.linalg.norm(KG-kr, axis=1))]; s1 = sj[j+1] if j+1 < NPN else 1.
    P = [kr, kr+A(1.6, -2., -.8), kr*.72+Mz(s, .27)*.28+A(.5, -1.5, -2.5), Mz(s, .27), Mz(s+(s1-s)*.05, PT_[1][0]-.02)]; L = luk(s, s1, 1)
    if j+1 == NPN: L = L[:4]
    W = D(ID, gladz(rowno(krzywa(P+L, 1.5), 1.6), None, 2.4), PR[1], strona='S', p=2, cz=cz, krok=2.6, wezel=(KG, kr), **({'widok': [0, 0]} if j == 0 else {})); LUKI[1].append((s, s1, W)); cz += 1
if 1:                                                                                  # początek pierwszego łuku – w stronę dwunastnicy
    W = LUKI[1][0][2]; j = int(np.linalg.norm(W-Mz(sj[0], .45), axis=1).argmin()); X = D(ID, [W[j], Mz(sj[0]*.75, .55), Mz(sj[0]*.45, .62), Mz(sj[0]*.12, .7)], (.7, .5), od=ID, strona='S', p=3, cz=cz, krok=3.6, wezel=(W, W[j])); LUKI[1].insert(0, (0., sj[0], X)); cz += 1
def nosnik(s, k):                                                                      # (oś łuku piętra k nad miejscem s) – najbliższa z tych, które obejmują s
    K = [x for x in LUKI[k] if x[0]-1e-6 <= s <= x[1]+1e-6] or [min(LUKI[k], key=lambda x: min(abs(x[0]-s), abs(x[1]-s)))]; c = Mz(s, PT_[k][1]); return min(K, key=lambda x: np.linalg.norm(x[2]-c, axis=1).min())[2]
for k in (2, 3, 4):
    LUKI[k] = []; W_ = []
    for a, b, _ in LUKI[k-1]:
        W_ += [a+(b-a)*x for x in ((.25, .75) if k == 2 else (.5,))]
    W_ = sorted(s for s in W_ if ile(s) >= k and .022 < s < .985)
    for n, s in enumerate(W_):
        s1 = W_[n+1] if n+1 < len(W_) else min(1., s+(W_[n]-W_[n-1])*.8); Q = nosnik(s, k-1); c = Mz(s, PT_[k-1][1]); j = int(np.clip(np.linalg.norm(Q-c, axis=1).argmin(), 1, len(Q)-2)); st = Q[j]; L = luk(s, s1, k)
        if s1-s > .13 or n+1 == len(W_): L = L[:2]
        W = D(ID, gladz(rowno(krzywa([st, Mz(s+(s1-s)*.07, PT_[k][0]-.02)]+L, 1.), 1.), None, 2.6), PR[k], od=ID, strona='S', p=3 if k == 2 else 4, cz=cz, krok=1.6, wezel=(Q, st)); LUKI[k].append((s, s1, W)); cz += 1; lic[k-1] += 1
# tętniczki proste: od najdalszego łuku do brzegu krezkowego najbliższych pętli; u przyczepu krezki rozdwajają się i obejmują cewę jelita
KON_ = [(W, a, b) for k in (2, 3, 4) for a, b, W in LUKI[k] if ile((a+b)/2) == k]; wie = np.vstack([W[2:-2] for W, _, _ in KON_]); czyj = np.concatenate([[n]*(len(W)-4) for n, (W, _, _) in enumerate(KON_)]).astype(int); nrw = np.concatenate([np.arange(2, len(W)-2) for W, _, _ in KON_]); kdw = cKDTree(wie); zaj = {}; ilv = 0
for i in range(2, NJ-1, 4):
    d, m = kdw.query(C[i], k=12); m = [(d_+2.5*zaj.get(m_, 0)*4, m_) for d_, m_ in zip(d, m)]; d, m = min(m)
    if d > 42 or BR[i][2] > 945 and BR[i][0] < np.interp(BR[i][2], KG[::-1, 2], KG[::-1, 0])+3: continue          # pętli leżących na prawo od pnia nie zasilamy przez środek
    Q = KON_[czyj[m]][0]; st = Q[nrw[m]]; ui = st-C[i]; ui = jedn(ui-TJ[i]*np.dot(ui, TJ[i])); b = C[i]+ui*(jr[i]+.8); w = np.cross(TJ[i], ui); ob = []
    for sg in (1, -1):
        O_ = np.array([C[i]+(ui*np.cos(f)+sg*w*np.sin(f)+TJ[i]*.12*sg*f)*(jr[i]+1) for f in np.radians([22, 45, 70, 95])]); q, _, nn = JEL.najblizej(O_); ok = np.linalg.norm(q-O_, axis=1) < 6; ob.append(np.where(ok[:, None], q+nn*.55, O_))
    wy = jedn(st-KG[np.argmin(np.linalg.norm(KG-st, axis=1))]); 
    if np.dot(jedn((b-st)*A(1, .4, 1)), wy) < .1: continue                                            # tylko na zewnątrz wachlarza – bez zawracania pod nasadę
    sr_ = st*.55+b*.45+wy*min(4., d*.2); W = D(ID, gladz(rowno(krzywa([st, sr_, b, *ob[0]], 1.5), 1.5), None, 2.2), (.42, .36), od=ID, strona='S', p=4, cz=cz, krok=3., wezel=(Q, st)); cz += 1; ilv += 1; zaj[m] = zaj.get(m, 0)+1
    j = int(np.clip(np.linalg.norm(W-b, axis=1).argmin(), 1, len(W)-2)); D(ID, np.vstack([W[j], ob[1]]), (.38, .35), od=ID, strona='S', p=4, cz=cz, krok=3., wezel=(W, W[j])); cz += 1
V = range(ilv)
print('jelito cienkie: piętra', NPN, lic[1:], 'tętniczek prostych', len(V), 'egz.', cz-1)

# ================================================================ OKRĘŻNICA: brzeg krezkowy, arkada brzeżna
OKR = S('re:^(Ascending|Transverse|Descending) colon$'); _q = trimesh.Trimesh(*siatka('Transverse mesocolon'), process=False)
class Otrz(Pow):
    def __init__(s): s.m = max(_q.split(only_watertight=False), key=lambda m: len(m.faces))
OTR = Otrz()                                                                           # otrzewna ścienna tylna z krezką okrężnicy
def za_otrzewna(P, d=1.6, do=1000.):
    """naczynie zaotrzewnowe: tuż za blaszką otrzewnej ściennej (tylko tam, gdzie ją ma przed sobą i niżej niż z=do)"""
    P = np.array(P, float).reshape(-1, 3).copy()
    for p in P:
        q = OTR.promien((p[0], -200, p[2]), (0, 1, 0))
        if len(q) and p[2] < do: p[1] = q[-1][1]+d if q[-1][1]-p[1] < 30 else p[1]
    return P
K1, K2, K3 = J['wst'], J['pop'], J['zst']; K = np.vstack([K1[1:-2], [-80, -131, 1052], K2[1:-1], [94, -128, 1044], K3[1:]]); K = gladz(rowno(K, 5.), None, 1.5); TK = np.gradient(K, axis=0); TK /= np.linalg.norm(TK, axis=1)[:, None]
q, _, _ = OTR.najblizej(K); v = q-K; v -= TK*np.einsum('ij,ij->i', v, TK)[:, None]; v /= np.maximum(np.linalg.norm(v, axis=1), 1e-6)[:, None]; v = gf(v, 2.5, axis=0); v /= np.linalg.norm(v, axis=1)[:, None]
BK = np.array([(lambda h: h[0] if len(h) else K[i]+v[i]*21)(OKR.promien(K[i], v[i])) for i in range(len(K))]); BK = gladz(BK, None, 1.2)
q, _, _ = OTR.najblizej(BK+v*9.); MB = gladz(np.where((np.linalg.norm(q-BK-v*9, axis=1) < 8)[:, None], q, BK+v*9.), None, 1.6); w = BK-MB; dd = np.linalg.norm(w, axis=1); MB = np.where((dd < 6)[:, None], BK+v*7., MB); MB = gladz(MB, None, 1.2)
def ik(x=None, z=None, cz_='wst'):                                                      # indeks na okrężnicy
    m = {'wst': (0, len(K1)*9//5), 'pop': None, 'zst': None}; i = np.arange(len(K)); w_ = i[(K[:, 0] < -60)&(K[:, 2] < 1050)] if cz_ == 'wst' else i[K[:, 1] < -128] if cz_ == 'pop' else i[(K[:, 0] > 70)&(K[:, 1] > -128)]
    if cz_ == 'wst': w_ = w_[w_ < len(K)//4]
    return int(w_[np.argmin(np.abs(K[w_, 0]-x) if x is not None else np.abs(K[w_, 2]-z))])
KRY = []                                                                               # (id, i0, i1, oś) – odcinki arkady brzeżnej do rozdania tętniczek
def brz(a, b): return np.vstack([MB[a:b-1:2] if b > a else MB[a:b+1:-2], MB[b]])                    # odcinek arkady od a do b (z końcem)
def galaz(id, rodz, st, dojscie, a, b, r, cz, p=2, koniec=None, **k):
    """gałąź: od wierzchołka st osi rodz przez punkty dojscie do arkady brzeżnej w a i nią do b"""
    P = np.vstack([st]+([np.array(dojscie, float)] if len(dojscie) else [])+[brz(a, b)]+([koniec] if koniec is not None else [])); W = D(id, gladz(krzywa(P, 4.), None, 1.6), r, od=id, strona='S', p=p, cz=cz, krok=3.6, wezel=(rodz, st), **k); KRY.append((id, min(a, b), max(a, b), W)); return W

# --- t. krętniczo-okrężnicza i 5 jej gałęzi
P, _ = B('FJ3439', od=(-6, -143, 983)); s = kg_z(984); KO = D('t-kretniczo-okreznicza', gladz(np.vstack([s, s+A(-3, 2.5, -3), za_otrzewna([(-16, -138, 968), (-27, -133, 955), (-37, -128, 942), (-46, -124, 930)])]), None, .6), (1.7, 1.5, 1.4), strona='S', p=2, cz=1, krok=3.2, wezel=(KG, s), widok=[0, 0])
iK, iKD, iPR, iG = ik(z=934), ik(z=955), ik(z=985), ik(z=1024); s = KO[-2]
D('t-kretniczo-okreznicza', gladz(np.vstack([s, s+A(1, -.5, -7), (-49, -120.5, 914), KG[-1]]), None, .4), (1.05, .9), od='t-kretniczo-okreznicza', strona='S', p=3, cz=2, krok=3., wezel=(KO, s))                    # g. jelita krętego → koniec t. krezkowej górnej
galaz('t-kretniczo-okreznicza', KO, s, za_otrzewna([(-53, -121.5, 928), (-60, -119, 930)]), iK, iKD, (1.1, .9), 3)                                                                                                        # g. okrężnicza
KAT = A(-74, -121, 884); s2 = KO[-2]
CP = D('t-kretniczo-okreznicza', np.vstack([s2, (-53, -118, 916), (-60, -112.5, 903), (-67, -107, 893), chod(OKR, (-73, -101, 884), (-.7, .35, -.5), 34, .5, faza=1)]), (1., .8, .45), od='t-kretniczo-okreznicza', strona='S', p=3, cz=4, krok=3., wezel=(KO, s2), widok=[180, 0])   # g. tylna jelita ślepego
CA = D('t-kretniczo-okreznicza', np.vstack([s2, (-54.5, -122.5, 917), (-62, -126, 905), (-69, -130, 896), chod(OKR, (-76, -132, 888), (-.8, -.25, -.45), 34, .5, faza=2)]), (1., .8, .45), od='t-kretniczo-okreznicza', strona='S', p=3, cz=5, krok=3., wezel=(KO, s2))                       # g. przednia jelita ślepego
cz = galazki('t-kretniczo-okreznicza', CA, OKR, [(.62, (-.4, -.3, .8)), (.74, (-.5, 0, -1))], .45, 17, 6, strona='S', rozw=False); galazki('t-kretniczo-okreznicza', CP, OKR, [(.62, (-.4, .4, .8)), (.75, (-.5, .2, -1))], .45, 17, cz, strona='S', rozw=False)
# --- t. wyrostka robaczkowego: od gałęzi tylnej, za końcem jelita krętego, w krezeczce wzdłuż wyrostka
WY = S('Appendix'); P, _ = B('FJ3410', od=(-50, -124, 941)); s = CP[int(np.linalg.norm(CP-A(-58, -113.5, 905), axis=1).argmin())]
AP = D('t-wyrostka-robaczkowego', np.vstack([s, s+A(2.2, 2.5, -5), P[(P[:, 2] < 893)]]), (.85, .7, .45), strona='S', p=2, cz=1, krok=2.8, wezel=(CP, s), widok=[170, 10])
for c, u_ in enumerate((.35, .5, .64, .78, .9), 2): s = wez(AP, u_); q, _, nn = WY.najblizej(s); D('t-wyrostka-robaczkowego', np.vstack([s, s*.45+q[0]*.55+A(-.8, 0, .6), chod(WY, q[0]+nn[0], (-.3 if c % 2 else .4, .5 if c % 2 else -.5, -1), 9, .36, krok=2., faza=c)]), (.45, .35), od='t-wyrostka-robaczkowego', strona='S', p=4, cz=c, krok=2.4, wezel=(AP, u_))
# --- t. okrężnicza prawa
s = kg_z(996); OP = D('t-okreznicza-prawa', gladz(np.vstack([s, s+A(-3, 2., -1.5), za_otrzewna([(-20, -140, 990), (-33, -135, 987), (-46, -128, 985.5), (-54, -124, 985)])]), None, .6), (1.35, 1.2), strona='S', p=2, cz=1, krok=3.2, wezel=(KG, s), widok=[0, 0])
iWG = ik(z=1000); iWD = ik(z=971); iS = ik(x=-56, cz_='pop')
galaz('t-okreznicza-prawa', OP, OP[-2], za_otrzewna([(-59, -121, 992)]), iWG, iS, (1.05, .85), 2); galaz('t-okreznicza-prawa', OP, OP[-2], za_otrzewna([(-59, -121, 978)]), iWD, iKD, (1.0, .85), 3)
galaz('t-okreznicza-prawa', OP, OP[-1]*0+[c['os'] for c in R.n if c['id'] == 't-okreznicza-prawa' and c['cz'] == 2][0][3:6], [], iWG, iWD, .7, 4) if 0 else None
# --- t. okrężnicza środkowa: w krezce okrężnicy poprzecznej
s = kg_z(1019); OS_ = D('t-okreznicza-srodkowa', gladz(np.array([s, s+A(-2.5, -3.5, 2.5), (-9.5, -149, 1030), (-12.5, -149.8, 1041), (-14, -153, 1050)]), None, .4), (1.5, 1.35), strona='S', p=2, cz=1, krok=3., wezel=(KG, s), widok=[0, 25])
iR, iL, iLK = ik(x=-34, cz_='pop'), ik(x=16, cz_='pop'), ik(x=52, cz_='pop'); s = OS_[-2]; mm = lambda a, b, t, dz=2.: MB[a]*t+np.array(b)*(1-t)+A(0, 0, dz)
galaz('t-okreznicza-srodkowa', OS_, s, [mm(iR, s, .45)], iR, iS, (1.15, .85), 2); LG = galaz('t-okreznicza-srodkowa', OS_, s, [s+A(1.2, -2.2, 3.2), s+A(5.5, -5.5, 4.6), mm(iL, s, .75, 1.5)], iL, iLK, (1.2, .85), 3)
i = int(np.linalg.norm(LG-MB[iL], axis=1).argmin()); s = LG[max(1, i)]; W = D('t-okreznicza-srodkowa', gladz(np.vstack([s, brz(iL-1, iR)]), None, 1.), (.85, .75), od='t-okreznicza-srodkowa', strona='S', p=3, cz=4, krok=3.6, wezel=(LG, s)); KRY.append(('t-okreznicza-srodkowa', iR, iL, W))

# ================================================================ T. KREZKOWA DOLNA
P, _ = B('FJ3442', od=(5, -128, 986)); KD = D('t-krezkowa-dolna', gladz(np.vstack([ao(988), ao(986.5, 8, .98), P[1:]]), None, .8), (2.1, 2., 1.8, 1.65), strona='S', p=1, krok=3., widok=[0, 0])
def kd_z(z): return KD[int(np.argmin(np.abs(KD[:, 2]-z)))]
s = kd_z(973); OL = D('t-okreznicza-lewa', gladz(np.vstack([s, s+A(4, 2.5, 2.), za_otrzewna([(24, -130, 977.5), (31, -127, 978.5)])]), None, .4), (1.4, 1.3), strona='S', p=2, cz=1, krok=2.8, wezel=(KD, s), widok=[10, 0])
P, _ = B('FJ3399', od=(31, -128, 977)); iZG, iZD, iE = ik(z=1034, cz_='zst'), ik(z=984, cz_='zst'), ik(z=903, cz_='zst'); s = OL[-2]
LW = galaz('t-okreznicza-lewa', OL, s, np.vstack([[37, -124, 987], P[(P[:, 2] > 995)&(P[:, 2] < 1024)][::3]]), iZG, iLK, (1.2, 1., .85), 2)                        # g. wstępująca: przed lewą nerką, do krezki okrężnicy poprzecznej
LD = galaz('t-okreznicza-lewa', OL, s, za_otrzewna([(41, -122, 981), (53, -117, 982)]), iZD, iE, (1.1, .95, .85), 3)                                               # g. zstępująca
i = int(np.linalg.norm(LD-MB[iZD], axis=1).argmin()); s = LD[i]; W = D('t-okreznicza-lewa', gladz(np.vstack([s, brz(iZD-1, iZG)]), None, 1.), (.8, .7), od='t-okreznicza-lewa', strona='S', p=3, cz=4, krok=3.6, wezel=(LD, s)); KRY.append(('t-okreznicza-lewa', iZG, iZD, W))
W1 = [c for c in R.n if c['id'] == 't-okreznicza-prawa']; w2 = np.array(W1[1]['os']).reshape(-1, 3); i = int(np.linalg.norm(w2-MB[iWG], axis=1).argmin()); W = D('t-okreznicza-prawa', gladz(np.vstack([w2[i], brz(iWG-1, iWD)]), None, 1.), (.75, .7), od='t-okreznicza-prawa', strona='S', p=3, cz=4, krok=3.6, wezel=(w2, w2[i])); KRY.append(('t-okreznicza-prawa', iWD, iWG, W))
# --- t. odbytnicza górna: przedłużenie, za odbytnicę, tu dwie gałęzie na jej boki
ODB = S('Rectum'); g = krzywa([KD[-1], (2, -106, 889), (-1.5, -94, 883), (-3, -80, 880.5), (-3.5, -64, 877), (-3.5, -50, 873), (-3, -37, 867), (-2.5, -27, 858.5), (-2, -21, 850)], 3.)
OG = D('t-odbytnicza-gorna', po_powierzchni(po_powierzchni(g, ODB, 1.7), S('Sacrum'), 1.8), (1.65, 1.55, 1.4), strona='S', p=2, cz=1, krok=3., widok=[150, 10]); cz = 2
for sg in (1, -1):
    W = D('t-odbytnicza-gorna', po_powierzchni(chod(ODB, OG[-2], (sg, -.05, -.75), 84, .8, kret=.25, faza=sg), S('Sacrum'), 1.2), (1.05, .8, .5), od='t-odbytnicza-gorna', strona='S', p=2, cz=cz, krok=3., wezel=(OG, OG[-2])); cz += 1
    cz = galazki('t-odbytnicza-gorna', W, ODB, [(.3, (sg*.3, -1, .1)), (.5, (0, .8, -.8)), (.68, (0, -1, -.3))], .6, 26, cz, strona='S')
# --- tt. okrężnicy esowatej: trzy, przed m. lędźwiowym i moczowodem, z łukami
nE = len(K)-3; w3 = [int(iE+(nE-iE)*x) for x in (.17, .48, .78)]; gr = [iE, int(iE+(nE-iE)*.32), int(iE+(nE-iE)*.64), nE]
for c, (z, i, r) in enumerate(((958, w3[0], 1.25), (941, w3[1], 1.25), (922, w3[2], 1.15)), 1):
    s = kd_z(z); e = MB[i]; w_ = e*.8+s*.2; P = np.vstack([s, s+A(3.5, 1.5, -2), za_otrzewna([s*.62+e*.38+A(0, 0, 2.5-c), s*.3+e*.7+A(0, 0, 1.5-c)])]); W = D('tt-esicze', fala(krzywa(P, 4.), .7, 40, c), (r, r*.85), strona='S', p=2, cz=c, krok=3.2, wezel=(KD, s), **({'widok': [20, 0]} if c == 1 else {}))
    galaz('tt-esicze', W, W[-2], [], i-2, gr[c-1], (.9, .75), 10+c, p=3); galaz('tt-esicze', W, W[-2], [], i+2, gr[c], (.9, .75), 20+c, p=3)
s = OG[4]; e = MB[gr[3]]; D('t-odbytnicza-gorna', [s, s*.6+e*.4+A(1.5, 0, 1), e], (.85, .7), od='t-odbytnicza-gorna', strona='S', p=3, cz=cz, krok=3., wezel=(OG, s))       # zespolenie z najniższą t. okrężnicy esowatej

# --- tętniczki okrężnicy: od arkady brzeżnej na obie ściany
NCZ = {}; i = 4; ile_ = 0
while i < len(K)-3:
    kan = [x for x in KRY if x[1] <= i <= x[2]]
    if kan:
        id_, _, _, Q = min(kan, key=lambda x: np.linalg.norm(x[3]-MB[i], axis=1).min()); j = int(np.clip(np.linalg.norm(Q-MB[i], axis=1).argmin(), 1, len(Q)-2)); n0 = NCZ.setdefault(id_, 100); bok = np.cross(TK[i], v[i])
        W = D(id_, np.vstack([Q[j], Q[j]*.45+BK[i]*.55, chod(OKR, BK[i], bok-v[i]*.3, 27, .42, kret=.35, faza=i)]), (.52, .36), od=id_, strona='S', p=4, cz=n0, krok=3.4, wezel=(Q, Q[j])); m = int(np.clip(np.linalg.norm(W-BK[i], axis=1).argmin(), 1, len(W)-2))
        D(id_, chod(OKR, W[m], -bok-v[i]*.3, 27, .42, kret=.35, faza=i+2), (.46, .36), od=id_, strona='S', p=4, cz=n0+1, krok=3.4, wezel=(W, W[m])); NCZ[id_] += 2; ile_ += 1
    i += 4
print('okrężnica: miejsc z tętniczkami', ile_)
