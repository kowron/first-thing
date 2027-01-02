"""Region „watroba”: bryła wątroby z bruzdami litery H, wciskami i polem bez otrzewnej, łatki powierzchni, płaty, więzadła, linie. licz() → (B, LIN): bryły {ob: {v, t, i, bar, …}} i linie [{i, P, r, …}]"""
from wt_pole import *
from baza import krzywa, rowno
gmax = lambda a, b, k: -gmin(-a, -b, k)
from functools import reduce
mx = lambda *a: reduce(np.maximum, a)
def seg_pole(P, r, kier=None, dal=0., krok=1.2):
    """odległość (− wewnątrz) od rury wokół łamanej P o promieniu r; kier+dal: rura przeciągnięta wzdłuż kierunku (szczelina otwarta w tę stronę)"""
    P = krzywa(P, krok); r = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)); K, R = [P], [r]
    if kier is not None:
        kier = np.atleast_2d(np.array(kier, float)); kier = np.stack([np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(kier)), kier[:, j]) for j in range(3)], 1); kier /= np.linalg.norm(kier, axis=1)[:, None]
        for d in np.arange(krok, dal, krok): K.append(P+kier*d); R.append(r*(1+.012*d))
    K, R = np.concatenate(K), np.concatenate(R); m = r.max()*3+8; lo = np.maximum(((K.min(0)-m-S.x0)/S.h).astype(int), 0); hi = np.minimum(((K.max(0)+m-S.x0)/S.h).astype(int)+1, S.k); F = np.full(S.k, 60., 'f4'); sl = tuple(slice(a, b) for a, b in zip(lo, hi)); G = np.stack(np.meshgrid(*[o[s] for o, s in zip(S.osie(), sl)], indexing='ij'), -1); d, j = cKDTree(K).query(G.reshape(-1, 3), workers=2); F[sl] = (d-R[j]).reshape(G.shape[:3]); return F
# ——— tory: dno bruzd i twory, które w nich leżą (zgodne z naczyniami atlasu: ż. wrotna z gałęziami, żż. przypępkowe, żż. wątrobowe)
OBLE = [(0, -187, 961), (-1, -196, 990), (-3, -202, 1025), (-4, -203, 1060), (-3.5, -199, 1084), (-2.5, -193.5, 1100), (1, -186, 1111), (6, -178, 1119), (9.5, -171, 1125), (9, -163, 1131), (5, -156, 1137)]
ZYLNE = [(3, -151, 1135.5), (1.5, -145, 1136), (.5, -140, 1138), (0, -136.4, 1142), (0, -134, 1147), (0, -131.5, 1152), (-1.5, -128, 1157.5), (-4, -124, 1162)]
WNEKA = [(-41, -136, 1112.5), (-32, -139.5, 1113), (-22, -142, 1114), (-12, -144.5, 1121), (-4, -149, 1130), (3, -153, 1136)]
GRANICA = [(-14, -117, 1185), (-6, -128, 1185), (0, -145, 1185), (1.5, -165, 1180), (1, -185, 1160), (0, -200, 1130), (-2, -204, 1100), (-3, -204, 1080)]      # przyczep więzadła sierpowatego: x w zależności od położenia na powierzchni górnej
def pecherzyk():
    """oś i promienie pęcherzyka (ok. 9,5 cm; dno wystaje spod brzegu przedniego), szyjka w kształcie S; przewód pęcherzykowy zaczyna się w końcu osi"""
    P = np.array([(-54.5, -196, 1046), (-54, -189, 1049.5), (-53, -178.5, 1055), (-51.5, -167, 1061.5), (-49.5, -156.5, 1068.5), (-47, -148, 1075), (-43.8, -141.4, 1080.6), (-40.2, -137, 1085), (-36.8, -135.6, 1088.2), (-33.4, -136.8, 1090), (-31, -136, 1089.5)], float); r = np.array([7.5, 13.4, 16.8, 17.2, 14.8, 11., 7.8, 5.6, 4.2, 3.1, 2.3]); return P, r
def pole_pecherzyka(o=0.):
    P, r = pecherzyk(); n = 90; u = np.linspace(0, 1, len(P)); w = np.linspace(0, 1, n); from scipy.interpolate import PchipInterpolator as pc; Q = krzywa(P, 1.); l = dl(Q)/dl(Q)[-1]; lp = np.array([l[np.argmin(np.linalg.norm(Q-p, axis=1))] for p in P]); lp[0], lp[-1] = 0, 1; rr = pc(lp, r)(l)+o; G = S.punkty(); F = np.full(S.k, 60., 'f4'); lo = np.maximum(((Q.min(0)-28-S.x0)/S.h).astype(int), 0); hi = np.minimum(((Q.max(0)+28-S.x0)/S.h).astype(int)+1, S.k); sl = tuple(slice(a, b) for a, b in zip(lo, hi)); g = G[sl].reshape(-1, 3); best = np.full(len(g), 60.)
    for k in range(0, len(Q), 2): best = np.minimum(best, np.linalg.norm((g-Q[k])*[1, 1, 1.05], axis=1)-rr[k])
    F[sl] = best.reshape(G[sl].shape[:3]); return F
RO_PRZEP = [[(-28, -186, 1164), (-26, -195, 1142), (-26, -200, 1114)], [(-48, -178, 1166), (-49, -190, 1144), (-50, -196, 1112)], [(-68, -166, 1168), (-71, -181, 1144), (-72, -185, 1108)]]      # bruzdy przeponowe: prawie pionowe
RO_ZEBR = [[(-104, -100, 1128), (-101, -132, 1112), (-91, -158, 1096), (-80, -172, 1086)], [(-103, -92, 1100), (-101, -125, 1084), (-92, -150, 1068), (-84, -165, 1058)], [(-103, -112, 1152), (-96, -142, 1141), (-86, -160, 1131)]]      # żebrowe: skośne
def rowki_na(D):
    """osie bruzd rzutowane na powierzchnię: {id: [(P, szerokość w punktach)]}; szerokość maleje ku końcom"""
    a, b = S.pow(D); K = cKDTree(a); W_ = {}
    for i, L, w in (('p-w-bruzdy-przeponowe', RO_PRZEP, 3.3), ('p-w-bruzdy-zebrowe', RO_ZEBR, 2.8)):
        W_[i] = []
        for P in L:
            P = rowno(krzywa(P, 1.5), 1.2)
            for _ in range(4): P = a[K.query(P, k=6)[1]].mean(1); P = np.stack([gf1(P[:, c], 3., mode='nearest') for c in range(3)], 1)
            W_[i].append((P, w*np.sin(np.linspace(.10, np.pi-.10, len(P)))**.45))
    return W_
def bryla_watroby(W):
    f = lambda k: W[k].astype('f4'); D = gf(f('w0'), 1.9); D = gmin(D, np.sqrt((X-14)**2/70+(Y+148)**2/170+(Z-1110)**2/42)*7-7, 5.).astype('f4')       # guz sieciowy
    S1 = seg_pole(OBLE[4:], [5.4, 4.4, 3.0, 2.7, 2.7, 2.9], [(0, -.35, -1), (0, .1, -1), (0, .4, -1), (.1, .5, -1)], 40); S3 = seg_pole(WNEKA, [5.4, 6.4, 6.6, 6., 4.6, 3.8], [(.0, .12, -1), (.0, .1, -1), (0, .05, -1), (.05, .25, -1)], 40)
    og = gf(f('og'), 1.); S2 = mx(np.abs(og-2.2)-1.9, -1.6-X, 1106-Z, Z-1164.5, Y+113); S2 = np.minimum(S2, seg_pole(ZYLNE, [3.4, 3., 2.6, 2.3, 2.2, 2.2, 2.2])); S2 = np.minimum(S2, seg_pole(ZYLNE[:3], [3.6, 3.4, 3.], [(.35, .2, -1), (.5, .3, -1)], 34)); S2 = np.where(og < .25, 9., S2).astype('f4')      # szczelina przylega do przedniej powierzchni płata ogoniastego
    PZ = pole_pecherzyka(); GB = PZ-1.; war = lambda k, o, m=None: f(k)-o if m is None else np.where(m, f(k)-o, 9.)
    IMP = [war('nerka', 7.), war('nadn', 2.), war('dwun', 13.5, X < -24), f('okr')-11.5+np.clip((-164-Y)*.55, 0, 12), f('zol')-2.6+np.clip((X-48)*.22, 0, 7), war('zol', 15., (X < 4) & (Y < -146) & (Z < 1114)), war('przel', 4.)]
    for F in IMP: D = gmax(D, -gf(np.clip(F, -20, 20).astype('f4'), 1.4), 5.)
    D = gmax(D, -(gf(f('zgd'), 1.5)-1.2), 1.8); D = gmax(D, -GB, 2.5); D = gmax(D, -(f('serce')-9.5), 8.)
    for F, k in ((S1, 2.5), (S3, 2.5), (S2, 1.)): D = gmax(D, -F, k)
    B_ = D < 0; O = gf((S.odl(S.odl(B_) < -1.9)-1.9).astype('f4'), 1.3); bl = np.minimum.reduce([S1, S2, S3]) < 7; D = np.where(bl & (O > .9), np.maximum(D, O-.9), D)                         # bez cienkich resztek między bruzdami
    RO = rowki_na(D)
    for L in RO.values():
        for P, w in L: D = gmax(D, -seg_pole(P, w, krok=1.), 1.)
    return gf(D.astype('f4'), .7), dict(S1=S1, S2=S2, S3=S3, pz=PZ, ro=RO)
def licz(druk=print):
    W = {k: v.astype('f4') if v.ndim == 3 else v for k, v in pole().items()}; D, F = bryla_watroby(W); np.save(T3+'/cache/pok_wt_D.npy', D); v, t = S.pow(D); v, t = bez_okruchow(v, t, .05); v = wygladz(v, t, 1.5); N = normalne(v, t); x, y, z = v.T; q = lambda G: probka(S, G, v); vor = lambda m: gf((S.odl((m) & (D < 0))-S.odl((~m) & (D < 0))).astype('f4'), 1.); g = lambda f, n=4: gladkie(f, t, n)
    druk('objętość cm3', round(objetosc(v-v.mean(0), t)/1000), 'trójkąty', len(t)); B, LIN = {}, []; B['p-watroba'] = dict(v=v, t=t, i='p-watroba', bar='watroba', tr=5960, bl=.22, p=1, lt=0, widok=[-8, 8])
    def latka(i, f, bar='obszar', o=.7, tr=400, gl=3, okr=.12, wys=120, ob=None, **k):
        f = bez_wysp(g(f, gl), t, wys); a, b = przytnij(v, t, f)
        if len(b) < 12: druk('PUSTA łatka', i); return f
        a, b = bez_okruchow(a, b, okr); a = brzeg_gladki(a, b, v, N, 8); j = cKDTree(v).query(a, k=3)[1]; n = N[j].mean(1); n /= np.linalg.norm(n, axis=1)[:, None]; B[ob or i] = dict(v=a+n*o, t=b, i=i, bar=bar, tr=tr, n0=n, **{'lt': 1, 'p': 3, **k}); return f
    def linia(i, P, r=.7, gl=2., krok=2.2, o=.9, na=True, **k):
        P = rowno(P, krok); P = np.stack([gf1(P[:, c], gl, mode='nearest') for c in range(3)], 1) if gl and len(P) > 5 else P
        if na: j = cKDTree(v).query(P, k=4)[1]; n = N[j].mean(1); n /= np.linalg.norm(n, axis=1)[:, None]; P = P+n*(np.einsum('ij,ij->i', v[j].mean(1)-P, n)+o)[:, None]
        LIN.append(dict(i=i, P=P, r=r, **{'l': 1, 'p': 3, **k})); return P
    # ——— która powierzchnia: dolna = zwrócona ku środkowi trzew
    C = np.array([4., -118, 1058]); w = C-v; w /= np.linalg.norm(w, axis=1)[:, None]; low = np.einsum('ij,ij->i', N, w); wn_, ze_ = q(F['S3']), q(F['S2']); bru = np.minimum.reduce([wn_, ze_, q(F['S1'])]); dog = q(W['og']); lew = q(vor(W['lewy0'] < 0)); ogv = q(vor(W['og'] < 0)); low = np.where((bru < 3) & (z < 1172) & (y > -192), 1., low)
    # pole bez otrzewnej: kąt wokół osi (−55, −105) od ż. głównej dolnej (0°) przez tył (90°) do prawego końca (165°)
    A = np.degrees(np.arctan2(y+105, x+55)); A = np.where(A < -120, A+360, A); KA = np.array([(-40, 1100, 1168), (-8, 1094, 1177), (15, 1088, 1176), (40, 1080, 1173), (65, 1081, 1168), (90, 1086, 1161), (115, 1091, 1152), (140, 1099, 1141), (160, 1110, 1129), (170, 1120, 1120)], float); zd, zg = np.interp(A, KA[:, 0], KA[:, 1]), np.interp(A, KA[:, 0], KA[:, 2]); dzg = q(W['zgd']); tyl = np.minimum.reduce([z-zd, zg-z, (170-A)*.8, (A+12)*.8]); tyl = np.where((y > -118) & (dzg > -5) & (x < -8), tyl, -9.); tyl = np.minimum(tyl, np.where(low > .62, 3-(low-.62)*30, 9)); tyl = np.maximum(tyl, np.where((z < 1112) & (x < -22) & (x > -64) & (y > -106) & (y < -66), np.maximum(8.5-q(W['nadn']), np.minimum(z-1077-np.clip(y+92, 0, 40)*.25, (-30-x)*0+4)), -9)); rowek = np.minimum(3.4-dzg, np.where(z < 1190, 5., -5)); tyl = np.maximum(tyl, rowek)
    tyl = np.where((ogv < -1) & (dzg > 3.2), -np.minimum(6, 2-ogv), tyl); tylg = bez_wysp(np.where(rowek > -1, g(tyl, 6), g(tyl, 24)), t, 400); low = g(np.where(ogv < 0, np.maximum(low, .4), low), 8); lowg = np.where(tylg > 0, -.4, low); lowg = bez_wysp(lowg, t, 1500)
    latka('p-w-powierzchnia-gorna', np.minimum(-low*12, -tylg), o=1.7, tr=820, wys=1500, okr=.3, p=2, widok=[-6, 30]); latka('p-w-powierzchnia-dolna', np.minimum(low*12, -tylg), tr=1050, wys=1500, okr=.3, p=2, widok=[0, -58]); latka('p-w-powierzchnia-tylna', tylg, tr=700, okr=.3, p=2, widok=[-172, 8])
    # ——— bruzdy
    pzv = q(F['pz']); s1 = q(F['S1']); ok = lambda f, m: np.where(m, f, -6.); dz = low > -.15; dolpep = ok(4.8-s1, (z < 1140)); dolpep = np.minimum(dolpep, (y+194.5)*.8); dolzyl = ok(2.4-ze_, (x > -5) & (x < 17) & (z > 1110) & (y < -108)); wneka = ok(3.2-wn_, (z < 1140) & (z > 1086) & (y > -165)); dolpep = np.minimum(dolpep, wn_-s1-.5); dolzyl = np.minimum(dolzyl, wn_-ze_+.5); wneka = np.minimum(wneka, np.minimum(s1, ze_)-wn_+1.5); wneka = np.where((z < 1100) & (low < .75), np.minimum(wneka, (z-1097)*1.), wneka); dolpz = ok(3.4-pzv, z < 1100)
    W3 = [-24, -62]; latka('p-w-dol-zyly-pepkowej', dolpep, 'zaznacz' if False else 'obszar', tr=420, wys=40, widok=[14, -62]); latka('p-w-dol-przewodu-zylnego', dolzyl, tr=380, wys=40, widok=[150, -28]); latka('p-w-dol-zyly-glownej', rowek, tr=300, widok=[-178, 10]); latka('p-w-dol-pecherzyka', dolpz, tr=300, widok=[-10, -66]); latka('p-w-wneka', wneka, tr=520, wys=40, widok=[-4, -66])
    latka('p-w-bez-otrzewnej', np.maximum.reduce([tylg, wneka, dolpz-.4, rowek, np.where(dolpep > 0, 1.1-np.abs(s1+0), -3), np.where(dolzyl > 0, 1.2-np.abs(ze_), -3)]), bar='wiezadlo', o=1., tr=700, wys=40, okr=.01, widok=[-168, -22])
    # ——— płaty (tylko na powierzchni: w głębi miąższ jest zrośnięty)
    xb = np.interp(y, [-196, -186, -170, -150, -138], [-52, -52, -49, -45, -36]); mlew = np.where(low > 0, np.where(y < -150, x-np.interp(y, [-200, -185, -170, -160, -150], [-3, 1.5, 9, 7, 5]), -lew), -lew); mlew = np.where(ogv < .5, -3, mlew); mlew = np.where((dolzyl > -1) & (ogv > .5), np.minimum(ogv-1.6, 3), mlew); og_ = np.minimum(-ogv, np.where(low > -.25, 6, -6)); og_ = np.where(x < -27, np.minimum(og_, x+38), og_); og_ = np.minimum(og_, 1.5-tylg)
    czw = np.minimum.reduce([low*14, -mlew, x-xb, (-146-y)*.9+np.clip(-x-8, 0, 30)*.12, 6-0*x]); czw = np.minimum(czw, np.where(z > 1132, -5, 5)); wewn = np.minimum.reduce([wneka, 0*x+3])
    lw = latka('p-w-plat-lewy', mlew, 'plat2', tr=850, wys=900, p=2, okr=.3, widok=[14, 4]); oo = latka('p-w-plat-ogoniasty', og_, 'plat3', o=.8, tr=1000, bl=.1, wys=200, p=2, okr=.2, widok=[168, -20]); cc = latka('p-w-plat-czworoboczny', czw, 'plat4', o=.8, tr=520, wys=300, p=2, okr=.3, widok=[-6, -64]); latka('p-w-plat-prawy', np.minimum.reduce([-lw, -oo, -cc]), 'plat1', tr=900, wys=900, p=2, okr=.3, widok=[-42, 4])
    latka('p-w-wyrostek-ogoniasty', np.minimum.reduce([np.maximum(oo, np.minimum.reduce([low*10+3, x+44, -y-108+(-x-30)*.0, y+136, 3-0*x])), -17-x, 1119-z, dzg-3.6]), o=1.1, tr=240, wys=30, widok=[-150, -50]); latka('p-w-wyrostek-brodawkowy', np.minimum.reduce([oo, x+13, 1121-z]), o=1.1, tr=240, wys=30, widok=[120, -55])
    # ——— wyciski i guz sieciowy
    lo_ = low*12; okm = q(W['okr']); nrm = q(W['nerka']); zom = q(W['zol']); dwm = q(W['dwun']); pw = np.minimum(lo_, -np.maximum(lw, cc)); KG = y+104-(x+72)*.12
    latka('p-w-wycisk-sercowy', np.minimum(17-q(W['serce']), -lo_), o=.8, tr=420, widok=[0, 62]); latka('p-w-wycisk-przelykowy', np.minimum.reduce([lw, 11-q(W['przel']), 7-np.abs(z-1143)*.45]), o=1., tr=200, wys=30, widok=[172, -8]); latka('p-w-wycisk-zoladkowy', np.minimum.reduce([lw, lo_, 7.5-zom, x-21]), o=.9, tr=600, widok=[40, -50]); latka('p-w-wycisk-odzwiernikowy', np.minimum.reduce([cc, 24-zom, -153-y, x+44]), o=1.1, tr=260, widok=[-6, -60])
    lk = latka('p-w-wycisk-okrezniczy', np.minimum.reduce([pw, 17-okm, -KG-1.5, 6-tylg]), o=.9, tr=460, widok=[-30, -58]); latka('p-w-wycisk-nerkowy', np.minimum.reduce([pw, 13-nrm, KG-1.5, -tylg-1, (-33-x)]), o=.9, tr=420, widok=[-10, -62]); latka('p-w-wycisk-dwunastniczy', np.minimum.reduce([pw, 17.5-dwm, -30-x, x+66, pzv-2.6, -tylg]), o=1., tr=260, wys=40, widok=[-10, -60]); latka('p-w-wycisk-nadnerczowy', np.minimum.reduce([tylg, 6.5-q(W['nadn']), dzg-3]), o=1., tr=160, wys=20, widok=[-150, -18]); latka('p-w-guz-sieciowy', np.minimum.reduce([lw, lo_, 1.15*9-np.sqrt((x-14)**2/1.1+(y+149)**2/3.2+(z-1106)**2/1.2)]), o=.9, tr=200, wys=30, widok=[30, -55])
    P = [(a, -104+(a+72)*.12, 0) for a in np.linspace(-94, -44, 24)]; P = np.array([(a, b, z[(np.abs(x-a) < 3) & (np.abs(y-b) < 3) & (low > .2)].min(initial=9e9)) for a, b, _ in P]); P = P[P[:, 2] < 1e6]; linia('p-w-grzebien', P, .9, widok=[-20, -55])
    # ——— brzegi: najniższy punkt zarysu w każdym kierunku (przedni), najbardziej tylny na płacie lewym (tylny)
    K0 = np.array([-14., -122]); fi = np.degrees(np.arctan2(-(y-K0[1]), x-K0[0])); K = []
    for a in np.arange(212, 14, -1.6):      # od linii łopatkowej prawej przez przód do końca płata lewego
        m = np.abs((fi-a+180) % 360-180) < 1.8; m &= np.hypot(x-K0[0], y-K0[1]) > 38; e = np.array([np.cos(np.radians(a)), -np.sin(np.radians(a))])
        if m.sum() > 4: j = np.where(m)[0]; K.append(v[j[np.argmax((x[j]-K0[0])*e[0]*.55+(y[j]-K0[1])*e[1]*.55-z[j]*.83)]])
    K = np.array(K); k_ = np.argmin(np.abs(K[:, 0]+3)+100*(K[:, 1] > -160)); m = np.abs(K[:, 0]+2.5) > 7.5; K = np.vstack([K[m & (K[:, 0] < -2.5)], [(-8.2, -199, 1094), (-5.6, -198.5, 1102), (-2.6, -198, 1106), (1.2, -198.5, 1102), (3.6, -199, 1094)], K[m & (K[:, 0] > -2.5)]]); K = K[np.argmax(K[:, 0] < -103)+7:]; PRZ = linia('p-w-brzeg-przedni', np.vstack([np.stack([gf1(K[:14, c], 3., mode='nearest') for c in range(3)], 1), K[14:]]), .85, 1.6, o=1., p=2, widok=[-10, 4])
    K = [];
    for a in np.arange(17, 93, 3.):
        m = (np.abs(x-a) < 2.2) & (lw > 0) & (z > 1125)
        if m.sum() > 3: j = np.where(m)[0]; K.append(v[j[np.argmax(y[j]+.25*z[j])]])
    TYLB = linia('p-w-brzeg-tylny', K, .85, 2.4, o=1., p=2, widok=[158, 22]); PK = []
    j = np.argmin(np.linalg.norm(v-[-3, -190, 1106], axis=1)); PK += [dict(i='p-w-wciecie-pepkowe', x=[-3, -201, 1097], n=[0, -1, -.35], r=6.5, p=2, widok=[2, -6]), dict(i='p-w-wciecie-pecherzyka', x=[-53, -194, 1063], n=[0, -1, -.35], r=8.5, p=2, widok=[-18, -6])]
    # przyczepek włóknisty: cienka płytka na końcu płata lewego
    j = np.argmax(x*.9-y*.0+z*.1); T_ = v[j]; m = np.linalg.norm(v-T_, axis=1) < 26; K_ = np.cov((v[m]-v[m].mean(0)).T); os3 = np.linalg.eigh(K_)[1][:, 0]; os1 = np.array([.93, .35, .05]); os1 -= os3*(os1@os3); os1 /= np.linalg.norm(os1); os2 = np.cross(os3, os1); u, s_ = np.meshgrid(np.linspace(0, 1, 9), np.linspace(-1, 1, 11), indexing='ij'); U = T_-os1*5+os1*(u*15)[..., None]+os2*(s_*9*np.sqrt(1.02-u**2))[..., None]; gr = (os3*1.)*(1.1*(1-.75*u))[..., None]; B['p-w-przyczepek'] = dict(zip('vt', plyta(U+gr, U-gr)), i='p-w-przyczepek', bar='wiezadlo', tr=160, p=3, lt=1, widok=[60, 18])
    # ——— więzadła
    def rura_b(i, P, r, bar='wiezadlo', krok=2., boki=9, **k): P = krzywa(P, krok); B[i] = dict(zip('vt', rurka(P, np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(r))), np.atleast_1d(r)), boki)), i=i, bar=bar, tr=420, bl=.1, **{'p': 3, 'lt': 1, **k}); return P
    rura_b('p-w-wiezadlo-oble', OBLE, [2.0, 2.3, 2.4, 2.3, 2.0], krok=4.5, p=2, widok=[14, -14]); rura_b('p-w-wiezadlo-przewodu-zylnego', ZYLNE, [1.9, 1.7, 1.9], krok=3., p=3, widok=[150, -22])
    def na_gorze(P):      # punkty na powierzchni górnej: promień z zewnątrz ku środkowi wątroby
        W_ = [];
        for p in P: k = np.array([-20., -135, 1115])-p; k /= np.linalg.norm(k); d = np.arange(0, 130, .5); f = probka(S, D, p+k*d[:, None]); n = np.argmax(f < 0); W_.append(p+k*d[n])
        return np.array(W_)
    lg = krzywa([(-10, -118, 1210), (-2, -135, 1215), (1, -160, 1215), (1, -185, 1200), (0, -215, 1170), (-1, -228, 1130), (-3, -228, 1098)], 5.); A_ = np.stack([gf1(q_, 1.2, mode='nearest') for q_ in na_gorze(lg).T], 1); SCI = krzywa([(-11, -117, 1186), (-3, -136, 1187), (1, -160, 1184), (1, -183, 1172), (0, -203, 1146), (-1, -212, 1120), (-2, -215, 1092), (-3, -213, 1060), (-2, -209, 1020), (-1, -201, 985), (0, -190, 961)], 5.)
    obl = krzywa(OBLE[:6], 5.)[::-1]; A2 = np.vstack([A_[:-1], obl]); m_ = 46; A2 = rowno(A2, dl(A2)[-1]/m_)[:m_]; la = dl(A2); ls = dl(SCI); kot = np.interp(la, [0, dl(A_)[-1], la[-1]], [0, ls[np.argmin(np.linalg.norm(SCI-[-2, -215, 1096], axis=1))], ls[-1]]); S2_ = np.stack([np.interp(kot, ls, SCI[:, c]) for c in range(3)], 1); U = np.stack([A2*(1-u)+S2_*u for u in np.linspace(0, 1, 8)], 1); B['p-w-wiezadlo-sierpowate'] = dict(zip('vt', plyta(U+[.45, 0, 0], U-[.45, 0, 0])), i='p-w-wiezadlo-sierpowate', bar='blona', tr=700, p=2, lt=1, widok=[32, 12])
    DGL = gf(D, 4.)
    def tasma(i, P, dl_, kier, gr=.6, bar='blona', dop=None, **k):
        """blaszka otrzewnej: od linii P na wątrobie na zewnątrz (normalna + kier), wysokość dl_"""
        P = rowno(P, 3.); KT = cKDTree(v)
        for _ in range(3): P = np.stack([gf1(P[:, c], 1.8, mode='nearest') for c in range(3)], 1); P = v[KT.query(P, k=10)[1]].mean(1)
        P = np.stack([gf1(P[:, c], 1.4, mode='nearest') for c in range(3)], 1); j = KT.query(P, k=6)[1]; n = N[j].mean(1); n = n+np.array(kier, float)*.8; n /= np.linalg.norm(n, axis=1)[:, None]; n = np.stack([gf1(n[:, c], 2.5, mode='nearest') for c in range(3)], 1); n /= np.linalg.norm(n, axis=1)[:, None]; n0 = np.stack([probka(S, DGL, P+e*3)-probka(S, DGL, P-e*3) for e in np.eye(3)], 1); n0 /= np.linalg.norm(n0, axis=1)[:, None]      # kierunek na zewnątrz z wygładzonego pola: łagodny także na krawędziach
        P = P-n0*np.minimum(probka(S, D, P), 0)[:, None]; P = np.stack([gf1(P[:, c], 1., mode='nearest') for c in range(3)], 1)      # podstawa na powierzchni, nie pod nią
        for _ in range(8): zle = np.clip((5-probka(S, D, P+n*9))/5, 0, 1); n = n+n0*(zle*.5)[:, None]; n = np.stack([gf1(n[:, c], 1.5, mode='nearest') for c in range(3)], 1); n /= np.linalg.norm(n, axis=1)[:, None]
        h_ = np.interp(np.linspace(0, 1, len(P)), np.linspace(0, 1, len(np.atleast_1d(dl_))), np.atleast_1d(dl_))
        for _ in range(8): h_ = gf1(h_+np.clip(6.5-probka(S, D, P+n*h_[:, None]), 0, 4)*.6, 1., mode='nearest')
        T_ = np.gradient(P, axis=0); b_ = np.cross(T_, n); b_ /= np.linalg.norm(b_, axis=1)[:, None]; U = np.stack([P+n*((h_+1.6)*u-1.6)[:, None]+(b_*(2.2*(u*u))*(h_/8)[:, None]) for u in np.linspace(0, 1, 5)], 1); B[i] = dict(zip('vt', plyta(U+b_[:, None]*gr, U-b_[:, None]*gr)), i=i, bar=bar, tr=300, **{'p': 3, 'lt': 1, **k}); return P
    def brzeg_tyl(g_):      # górna lub dolna granica pola bez otrzewnej, od ż. głównej do prawego końca
        W_ = []
        for a in np.arange(0, 164, 4.):
            m = (np.abs(A-a) < 2.6) & (tylg > 0) & (y > -112)
            if m.sum() > 2: j = np.where(m)[0]; W_.append(v[j[np.argmax(z[j]*(1 if g_ else -1))]])
        W_ = np.array(W_); return np.stack([gf1(W_[:, c], 2.2, mode='nearest') for c in range(3)], 1)
    G_, D_ = brzeg_tyl(True), brzeg_tyl(False); konc = (G_[-1]+D_[-1])/2; tasma('p-w-wiezadlo-watrobno-przeponowe', np.vstack([G_, konc]), [9, 9, 8, 7], (0, 0, .55), p=3, widok=[-170, 24]); tasma('p-w-wiezadlo-watrobno-nerkowe', np.vstack([D_, konc]), [9, 11, 11, 8], (0, .2, -.75), p=3, widok=[-168, -12])
    Lt = TYLB[::1]; Lt = np.vstack([v[np.argmin(np.linalg.norm(v-[-2, -114, 1172], axis=1))], Lt]); tasma('p-w-wiezadlo-wiencowe', Lt, [8, 8, 7, 7], (0, .5, .5), p=3, widok=[172, 28])
    def skrzydlo(i, K, kier, wys, widok):      # trójkątna blaszka na końcu więzadła wieńcowego
        K = rowno(K, 1.8); m = len(K); KT = cKDTree(v)
        for _ in range(2): K = np.stack([gf1(K[:, c], 1.5, mode='nearest') for c in range(3)], 1); K = v[KT.query(K, k=12)[1]].mean(1)
        K = np.stack([gf1(K[:, c], 1.6, mode='nearest') for c in range(3)], 1); kier = np.array(kier, float)/np.linalg.norm(kier); h_ = wys*np.sin(np.linspace(.12, np.pi*.62, m))**1.2; T_ = np.gradient(K, axis=0); b_ = np.cross(T_, kier); b_ /= np.linalg.norm(b_, axis=1)[:, None]; b_ = np.stack([gf1(b_[:, c], 2.5, mode='nearest') for c in range(3)], 1); U = np.stack([K+kier*((h_+2.)*u-2.)[:, None] for u in np.linspace(0, 1, 6)], 1); B[i] = dict(zip('vt', plyta(U+b_[:, None]*.55, U-b_[:, None]*.55)), i=i, bar='blona', tr=None, p=3, lt=1, widok=widok)
    skrzydlo('p-w-wiezadlo-trojkatne-lewe', np.vstack([TYLB[-16:], TYLB[-1]+[3.5, -4.5, -2.5]]), (.45, .8, .42), 13, [158, 56])
    u = np.linspace(0, 1, 12)[:, None]; skrzydlo('p-w-wiezadlo-trojkatne-prawe', np.vstack([G_[-4]+(konc-G_[-4])*u[:8]/u[7], konc+(D_[-2]-konc)*u[1:5]]), (-.85, .5, .1), 13, [-164, 8])
    # przyczep sieci mniejszej: podkowa wokół wnęki i brzegi dołu przewodu żylnego
    for L, zam in izolinie(v, t, g(np.minimum(np.maximum(wneka+.8, dolzyl+.8), np.where(x > -6, s1-2.2, 9.)), 14), 60)[:1]: L = np.array(L); L = L[(L[:, 2] < 1152) & ~((L[:, 1] < -146) & (L[:, 2] > 1119) & (L[:, 0] < 11))]; linia('p-w-przyczep-sieci', L, .8, 3.2, o=1., widok=[60, -55])
    # torebka Glissona: błonka z odsłoniętym oknem na płacie prawym, w oknie rysunek zrazików
    okno = np.linalg.norm((v-[-72, -178, 1112])/[24, 60, 21], axis=1)-1; latka('p-w-torebka-glissona', np.minimum(okno*20, 8), 'blona', o=1.5, tr=700, wys=60, widok=[-34, 6], ob='p-w-torebka-glissona'); m = np.where(okno < .02)[0]; rng = np.random.default_rng(4); K = []
    for k in rng.permutation(m):
        if all(np.linalg.norm(v[k]-v[a]) > 4.2 for a in K): K.append(k)
    a, b = przytnij(v, t, g(np.where(okno < .06, 3., -3), 2)); a, b, _ = zagesc(a, b, .75); m = cKDTree(v).query(a, k=4)[1]; nn = N[m].mean(1); nn /= np.linalg.norm(nn, axis=1)[:, None]; d2 = np.sort(cKDTree(v[K]).query(a, k=2)[0], 1); w = d2[:, 1]-d2[:, 0]; B['p-w-torebka-zraziki'] = dict(v=a+nn*(.15+.95*np.clip(w/1.5, 0, 1)**.55)[:, None], t=b, i='p-w-torebka-glissona', bar='watroba', tr=1500, bl=.12, p=3, lt=1, widok=[-34, 6])
    B['watroba-szklo'] = dict(v=v+N*.15, t=t, i='p-w-naczynia-wewnatrz', bar='szklo', tr=900, bl=.8, p=2, lt=1)
    # płaszczyzna podziału przez ż. główną dolną i dno pęcherzyka
    a_, b_ = np.array([-14., -104, 0]), np.array([-53., -196, 0]); d_ = (b_-a_)/np.linalg.norm(b_-a_); uu, zz = np.meshgrid(np.arange(-4, 104, 2.5), np.arange(1050, 1188, 2.5), indexing='ij'); G = a_+uu[..., None]*d_+zz[..., None]*[0, 0, 1]; n_, m_ = uu.shape; I = np.arange(n_*m_).reshape(n_, m_); tt = np.concatenate([np.c_[I[:-1, :-1].ravel(), I[1:, :-1].ravel(), I[1:, 1:].ravel()], np.c_[I[:-1, :-1].ravel(), I[1:, 1:].ravel(), I[:-1, 1:].ravel()]]); gv = G.reshape(-1, 3); a, b = przytnij(gv, tt, 5-probka(S, D, gv)); a, b = bez_okruchow(a, b, .2); nn = np.cross(d_, [0, 0, 1]); B['p-w-plaszczyzna-podzialu'] = dict(v=np.vstack([a+nn*.4, a-nn*.4]), t=np.vstack([b, b[:, ::-1]+len(a)]), i='p-w-plaszczyzna-podzialu', bar='szklo', tr=700, p=3, lt=1, widok=[-70, 8])
    INF = dict(v=v, t=t, N=N, D=D, low=low, ro=F['ro'], lw=lw, konc=konc, prz=PRZ, tylb=TYLB); return B, LIN, PK, INF
if __name__ == '__main__':
    import time, pickle, json; t0 = time.time(); B, LIN, PK, INF = licz(); pickle.dump((B, LIN, PK, INF), open(T3+'/cache/pok_wt_1.pkl', 'wb')); print(round(time.time()-t0), 's', len(B), 'brył'); [print('  ', k, len(o['t'])) for k, o in B.items()]
    pickle.dump(dict(b=B, e=[dict(i=l['i'], l=1, os=(l['P']*20).ravel().tolist(), r=[l['r']*50]*len(l['P'])) for l in LIN]), open(T3+'/cache/pok_wt_b.pkl', 'wb'))
