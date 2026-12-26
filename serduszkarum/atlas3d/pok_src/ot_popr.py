"""Otrzewna D (po kontroli): bryły poprawione i dołożone według flag → cache/ot/popr.pkl; po ot_reszta.py, przed otrzewna.py
  przedtem: node cache/ot_dekod.mjs $PWD $PWD/cache/ot … pok-zoladek-2 pok-grube-2 (krezki)"""
from ot_reszta import *
from ot_reszta import _mc
AR = pickle.load(open(KO+'reszta.pkl', 'rb')); AN = pickle.load(open(KO+'popr.pkl', 'rb')) if os.path.exists(KO+'popr.pkl') else {}; r_ = lambda *a: np.array(a, float)
def kula2(cx, cz, a, b): return lambda x, z: (1-np.sqrt(((np.asarray(x)-cx)/a)**2+((np.asarray(z)-cz)/b)**2))*min(a, b)
def cewka(P, r, seg=14, gest=2.): P = krzywa(np.array(P, float), gest); return rurka(P, np.full(len(P), float(r)), seg)
def naj(P, *q):
    """przyciąga punkty do powierzchni narządów (najbliższa)"""
    return q[0].naj(P)[0]
# ——— tło: sąsiedzi
def sasiedzi():
    G = {}; mt = paczka('miesnie-tulow'); ps = paczka('podstawa'); na = paczka('narzady')
    of = lambda q, d=.5: (lambda v, t: (v+normalne(v, t)*d, t))(*zgrzej(*q, 1e-3))
    for s in 'LP': G['nerka-'+s] = of(ps['nerka', s]); G['nadnercze-'+s] = of(na['nadnercze', s]) if ('nadnercze', s) in na else None; G['moczowod-'+s] = of(na['moczowod', s]) if ('moczowod', s) in na else None
    ao = gf(B['aorta'].astype('f4'), 1.); a = lekko(*z_wok(B['aorta'] & (P_[..., 2] > 930), .9, 1.), 700); G['aorta'] = a; G['zyla-glowna'] = lekko(*z_wok(B['zyla-glowna'] & (P_[..., 2] > 930) & (P_[..., 2] < 1130), .9, 1.), 700); G['zyla-glowna-otwor'] = lekko(*z_wok(B['zyla-glowna'] & (P_[..., 2] > 1040) & (P_[..., 2] < 1124), .9, 1.), 400)
    vp = lin('p-w-zyla-wrotna', 0); G['zyla-wrotna'] = cewka(vp[::4], 5.4)
    # przepona nad dnem żołądka i lewym płatem: wewnętrzna powierzchnia jamy brzusznej, sam tył (przód odsłonięty)
    v, t = lekko(*z_wok(C & (P_[..., 2] > 1040), 1.3, 4.), 16000); n = normalne(v, t); v = v+n*2.2; f = np.minimum.reduce([v[:, 2]-1118, v[:, 0]-22, 118-v[:, 0], v[:, 1]+104]); G['przepona-dno'] = grubo(*przytnij(v, t, gladkie(f, t, 3)), 1.6)
    f = np.minimum.reduce([v[:, 2]-1120, v[:, 0]-6, 92-v[:, 0], v[:, 1]+138+.25*(v[:, 0]-50), n[:, 2]*40-6]); G['przepona-plat'] = grubo(*przytnij(v, t, gladkie(f, t, 3)), 1.6)
    m = [zgrzej(*x, 1e-3) for (k, s), x in mt.items() if s == 'L' and k in ('ledzwiowy-wiekszy', 'biodrowy')]; m = [przytnij(v, t, np.minimum(960-v[:, 2], v[:, 2]-822)) for v, t in m]; G['miesien-biodrowo-ledzwiowy'] = lacz(m)
    # spojenie łonowe: krążek między kośćmi łonowymi w płaszczyźnie pośrodkowej
    km = [zgrzej(*x, 1e-3)[0] for (k, s), x in ps.items() if k.startswith('kosc-mied')]; km = np.concatenate(km); q = km[(np.abs(km[:, 0]) < 7) & (km[:, 1] < -90) & (km[:, 2] < 850)]; c = .5*(q.min(0)+q.max(0)); d = .5*(q.max(0)-q.min(0)); print('spojenie', np.round(q.min(0)), np.round(q.max(0))); u, s_, w = np.linalg.svd(q[:, 1:]-q[:, 1:].mean(0), full_matrices=False); os_ = w[0]*np.sign(w[0][1]); a = np.abs((q[:, 1:]-q[:, 1:].mean(0))@w[0]).max(); b = np.abs((q[:, 1:]-q[:, 1:].mean(0))@w[1]).max(); m0 = q[:, 1:].mean(0); G['spojenie'] = elipsoida([0, *m0], (4.5, b*.95, a*.98), (0, *os_), 3); G['spojenie-os'] = (m0, os_, a, b); return G
# ——— więzadła
def wiez():
    G = {}; kol = B['p-okreznica-poprzeczna'] | B['p-okreznica-zstepujaca']; k = int(round((1049-S.x0[2])/H)); wol = C[:, :, k-1:k+2].any(2) & ~be(kol)[:, :, k-1:k+2].any(2); wol = bd(wol, iterations=1); d = edt(wol)*H-edt(~wol)*H; XY = np.meshgrid(X, Y, indexing='ij'); lini = -153+.02*(XY[0]-96)**2*0
    # przeponowo-okrężnicze: pozioma półka od zgięcia do ściany bocznej; brzeg wolny wklęsły z przodu
    F = np.minimum.reduce([gf(d, .8)+1.5, XY[0]-68, XY[1]+155-9*np.exp(-((XY[0]-104)/12)**2), -98-XY[1]]); M = zmapa(gf(F, .8)); q = mapaz(lambda x, y: 1049.5-1.2*np.cos((x-90)/9), M, (66, 130, -160, -92), 1.6, 2.6); import trimesh as tm; q = max(tm.Trimesh(*q, process=False).split(only_watertight=False), key=lambda m: m.area); G['przeponowo-okreznicze'] = (np.array(q.vertices), np.array(q.faces, 'i8'))
    Zo = Pw(*narz('p-zoladek')); v, t = z_wok(C & (P_[..., 2] > 1100), 1., 1.); Pp = Pw(*lekko(v, t, 6000))
    # przeponowo-żołądkowe: od przepony do tylno-górnego obwodu dna, dłuższe, podwójna blaszka
    dn = np.array([[30, -99, 1134], [42, -94, 1143], [55, -92, 1148], [68, -94, 1148], [80, -99, 1144], [90, -106, 1136]], float); dn = Zo.naj(dn)[0]; pr = Pp.naj(dn+[1, 16, 15.])[0]; G['przeponowo-zoladkowe'] = plachta([pr, .67*pr+.33*dn+[0, 1.5, 1.5], .33*pr+.67*dn+[0, 1.5, 1.5], dn], 1.8, 2.); G['pole-bez-otrzewnej'] = np.vstack([Zo.naj([[33, -112, 1127], [41, -102, 1135], [50, -96, 1143], [46, -98, 1131], [39, -103, 1123], [33, -112, 1127]])[0]])
    # wątrobno-okrężnicze: z przedniej powierzchni więzadła wątrobno-dwunastniczego i pęcherzyka do części zstępującej dwunastnicy i poprzecznicy
    pg, ok, du = Pw(*narz('p-pecherzyk-zolciowy')), Pw(*narz('p-okreznica-poprzeczna')), Pw(*narz('p-dwunastnica')); HD = Pw(*pickle.load(open(KO+'sieci.pkl', 'rb'))['sm']['watrobno-dwunastnicze'])
    a = np.vstack([HD.naj([[-27, -150, 1096]])[0], [[-34, -150, 1092]], pg.naj([[-42, -160, 1080], [-52, -172, 1068], [-60, -184, 1056]])[0]]); b = np.vstack([du.naj([[-36, -150, 1070], [-46, -146, 1062]])[0], du.naj([[-56, -140, 1052]])[0], ok.naj([[-66, -156, 1056], [-70, -172, 1048]])[0]]); k0, k1 = rown(krzywa(a, 1.), 22), rown(krzywa(b, 1.), 22); print('w-o', np.round(k0[[0, -1]]), np.round(k1[[0, -1]])); G['watrobno-okreznicze'] = plachta([poza(k0*(1-u)+k1*u+np.array([-3., -5., 1.])*np.sin(np.pi*u), [pg, ok, du], 1.) for u in np.linspace(0, 1, 9)], 1.4, 1.6)
    # dwunastniczo-nerkowe: z dolnego końca wolnego brzegu, za zgięciem górnym, na przednią powierzchnię nerki prawej
    nk = Pw(*zgrzej(*paczka('podstawa')['nerka', 'P'], 1e-3)); g0 = du.naj([[-38, -134, 1080]])[0][0]; kn = nk.naj([[-60, -110, 1066], [-66, -108, 1052], [-70, -106, 1036]])[0]+[0, -1.5, 0]; a = np.vstack([[g0], du.naj([[-52, -124, 1074], [-62, -122, 1060], [-68, -120, 1044]])[0]]); k0, k1 = rown(krzywa(a, 1.), 20), rown(krzywa(np.vstack([g0+[-4, 6, 2], kn]), 1.), 20); G['dwunastniczo-nerkowe'] = plachta([k0*(1-u)+k1*u+np.array([-4., 0, 3.])*np.sin(np.pi*u) for u in np.linspace(0, 1, 8)], 1.4, 1.6); print('d-n', np.round(k0[[0, -1]]), np.round(k1[[0, -1]]))
    # fałd żołądkowo-trzustkowy: szeroki sierp od trzustki do wpustu
    tr = Pw(*narz('p-trzustka')); A_ = tr.naj([[7, -138, 1072]])[0][0]; B_ = Zo.naj([[24, -116, 1120]])[0][0]; yt_ = lambda x, z: float(tyl(np.array([x]), np.array([z]))[0]); q, w = fald(A_, B_, [19, yt_(19, 1097)-1, 1096], [-3, yt_(3, 1096)-17, 1099], 1.6, 34, 14); G['zoladkowo-trzustkowy'] = q; G['zt-brzeg'] = w; print('ż-t', np.round(A_), np.round(B_), round(yt_(19, 1097))); return G
# ——— tylna ściana: gładki obrys od przepony do miednicy
def tylna_sciana():
    G = {}; sil = (C & (P_[..., 2] > 862) & (P_[..., 2] < 1126)).any(1); d = gf(edt(np.pad(sil, 3))[3:-3, 3:-3]*H, 3.); R0 = w_wiel([[-108, 868], [108, 868], [118, 960], [116, 1080], [84, 1118], [30, 1124], [-30, 1124], [-84, 1118], [-116, 1080], [-118, 960]], 6.); ff = gf(yt, 1.1); box = (-122, 122, 862, 1128)
    retro = [B[k] for k in ('p-okreznica-wstepujaca', 'p-okreznica-zstepujaca', 'p-jelito-slepe')]+[B['p-dwunastnica']]; dz = gf(edt(~np.logical_or.reduce(retro).any(1))*H-edt(np.logical_or.reduce(retro).any(1))*H, 1.)      # w otrzewnej otwory na okrężnicę i dwunastnicę: pokrywa je tylko z przodu
    F = lambda x, z: np.minimum(np.minimum(m2(d, x, z)-4.5, R0(x, z)), m2(dz, x, z)+1.5); tq = lambda M, od, k=3., gr=.9: mapa(lambda x, z: m2(ff, x, z)+od, M, box, k, gr); G['tylna'] = tq(F, -.8, 2.6); import trimesh as tm; q = max(tm.Trimesh(*G['tylna'], process=False).split(only_watertight=False), key=lambda m: m.area); G['tylna'] = (np.array(q.vertices), np.array(q.faces, 'i8'))
    nerki = gf(B['nerka'].any(1).astype('f4'), 1.6); G['nerki'] = tq(lambda x, z: np.minimum((m2(nerki, x, z)-.38)*12, F(x, z)-1), -2.6, 2.4)
    m = B['miesnie']['ledzwiowy-wiekszy']; L = []
    for s in (1, -1):
        zz = np.arange(886, 1012, 8.); xx = [float(np.mean(X[(m[:, :, int((z-S.x0[2])/H)] & (P_[:, :, 0, 0]*s > 0)).any(1)])) for z in zz]; xx = gf(np.array(xx), 1.2); T = np.c_[xx, zz]; sz = np.interp(zz, [886, 930, 1010], [13, 16, 10.]); L.append((T, sz))
    def F2(x, z): x, z = np.asarray(x, float), np.asarray(z, float); return np.maximum.reduce([np.max(np.stack([r-np.hypot(x-a, z-b) for (a, b), r in zip(krzywa(np.c_[T, 0*T[:, :1]], 3.)[:, :2], np.interp(np.linspace(0, 1, len(krzywa(np.c_[T, 0*T[:, :1]], 3.))), np.linspace(0, 1, len(sz)), sz))]), 0) for T, sz in L])
    G['ledzwiowe'] = tq(lambda x, z: np.minimum(F2(x, z), F(x, z)-2), -2.6, 2.4); y = lambda x, z, od=0.: m2(ff, np.asarray(x), np.asarray(z))+od
    # moczowód i naczynia jądrowe prześwitujące przez otrzewną na wyniosłościach
    na = paczka('narzady'); W = {}
    for s in 'LP':
        if ('moczowod', s) not in na: continue
        v = na['moczowod', s][0]; z = np.arange(880, 1010, 7.); P = np.array([v[np.argsort(np.abs(v[:, 2]-q))[:16]].mean(0) for q in z]); W['moczowod-'+s] = np.c_[gf(P[:, 0], 1.), y(gf(P[:, 0], 1.), z, -3.6), z]
    D = json.load(open(T3+'/dane3d.json'))['e']
    for e in D:
        if e['i'] == 't-jadrowa-t-jajnikowa' and e.get('cz') == 1: P = np.array(e['os']).reshape(-1, 3)/20; P = P[(P[:, 2] > 882) & (P[:, 2] < 1004)]; P = P[np.argsort(P[:, 2])]; W['t-'+e['s']] = np.c_[P[:, 0], y(P[:, 0], P[:, 2], -5.), P[:, 2]]
    kr = lin('p-nasada-krezki'); W['krezka'] = np.c_[kr[:, 0], y(kr[:, 0], kr[:, 2], -4.5), kr[:, 2]]; es = lin('p-nasada-krezki-esicy'); es = es[es[:, 2] > 868]; W['esica'] = np.c_[es[:, 0], y(es[:, 0], es[:, 2], -4.5), es[:, 2]]; G['linie'] = W; G['y'] = None; return G
# ——— zachyłki i fałdy
def zachylki2():
    G = {}; k = {}; ff = gf(yt, .8); yy = lambda x, z, d=0.: float(m2(ff, np.array([x]), np.array([z]))[0])-d; du = Pw(*narz('p-dwunastnica')); sl, ws, zs = Pw(*narz('p-jelito-slepe')), Pw(*narz('p-okreznica-wstepujaca')), Pw(*narz('p-okreznica-zstepujaca')); wp = lambda P, *q: poza_(P, q)
    # jelito czcze odsunięte w prawo (jak ryc. 144)
    DJ = PT[0]; T0 = norma(PT[3]-PT[0]); P = krzywa(np.array([DJ-T0*7, DJ+T0*4, DJ+[3, -9, -12], DJ+[3, -20, -18], DJ+[1, -30, -21]]), 4.); T, A, B_ = ramki(P); G['czcze-poczatek'] = cewa(P, A, B_, 11.6+.6*np.sin(np.arange(len(P))*.9))[1]
    # brzeg lewy części wstępującej: skrajne x dwunastnicy na danej wysokości
    dv = zagesc(*narz('p-dwunastnica'), 3.)[0]; xl = lambda z: float(dv[(np.abs(dv[:, 2]-z) < 7) & (dv[:, 0] > 0)][:, 0].max()); print('lewy brzeg cz. wstępującej', [(z, round(xl(z)), round(yy(xl(z)+6, z))) for z in (992, 1000, 1010, 1020, 1030)])
    a = xl(1014)+7; G['x-dj'] = a
    k['p-zachylek-dwunastniczo-jelitowy-gorny'] = kieszen([a+3, yy(a+3, 1016, 6), 1016], [a+5, yy(a+5, 1036, 1.5), 1036], 8.5, 5.5, os_a=(1, 0, 0)); k['p-zachylek-dwunastniczo-jelitowy-dolny'] = kieszen([a+1, yy(a+1, 1000, 6), 1001], [a-3, yy(a-3, 971, 1.2), 971], 9, 5.5, os_a=(1, 0, 0)); k['p-zachylek-przydwunastniczy'] = kieszen([a+9, yy(a+9, 1008, 5), 1008], [a+24, yy(a+24, 1008, 1.2), 1008], 8., 4.5, os_a=(0, 0, 1))
    u = du.naj([[xl(1022)-6, -126, 1034]])[0][0]; k['p-zachylek-naddwunastniczy'] = kieszen([u[0]+5, yy(u[0]+5, 1034, 5.5), 1034], [u[0]-5, yy(u[0]-5, 1062, 1.2), 1062], 8., 4.4, os_a=(1, 0, 0))
    # zadwunastniczy: otwór w dół i w lewo pod częścią wstępującą, 8–9 cm za częścią wstępującą i poziomą
    dw = lambda x, z: float(dv[(np.abs(dv[:, 0]-x) < 8) & (np.abs(dv[:, 2]-z) < 9)][:, 1].max(initial=-118)); O = [26, dw(14, 990)+5, 972]; K = [-46, dw(-34, 996)+4.5, 1002]; print('tył dwunastnicy', dw(14, 990), dw(-10, 992), dw(-34, 996)); k['p-zachylek-zadwunastniczy'] = kieszen(O, K, 12., 4.2, os_a=(.35, 0, -.9), n=26, wyg=0.); print('zadwunastniczy', np.round(np.linalg.norm(np.array(O)-K)))
    G['p-fald-dwunastniczo-jelitowy-gorny'], v1 = fald(du.naj([[a-6, -128, 1026]])[0][0], [a+17, yy(a+17, 1012, 1), 1012], [a+7, yy(a+7, 1042, 0), 1041], [a+4, yy(a+4, 1022, 12), 1021], 1.3, brzeg=1.1); G['p-fald-dwunastniczo-jelitowy-dolny'], _ = fald(du.naj([[a-8, -122, 1000]])[0][0], [a+16, yy(a+16, 1003, 1), 1003], [a+1, yy(a+1, 974, 0), 974], [a+1, yy(a+1, 995, 12), 996], 1.3); G['p-fald-przydwunastniczy'], _ = fald([a+13, yy(a+13, 1022, 1), 1021], [a+13, yy(a+13, 992, 1), 994], [a+25, yy(a+25, 1008, 0), 1008], [a+12, yy(a+12, 1008, 11), 1008], 1.3, brzeg=1.); G['zyla-krezkowa-dolna'] = v1
    # przy jelicie ślepym: fałd górny od krezki, przed końcem jelita krętego, do dolnej części jelita ślepego; otwór w lewo
    Kr = PT[-34:]; T, A, B_ = ramki(Kr); G['krete-koniec'] = cewa(Kr, A, B_, np.full(len(Kr), 10.5))[1]; kre = Pw(*G['krete-koniec']); gor = kre.naj([[-50, -112, 930]])[0][0]
    A_ = np.array([-46, yy(-46, 940, 3), 940.]); Bk = sl.naj([[-88, -140, 902]])[0][0]+[0, -1, 0]; sr = sl.naj([[-76, -124, 936]])[0][0]; wo = kre.naj([[-62, -135, 918]])[0][0]+[0, -3.4, 0]
    G['p-fald-kretniczo-katniczy-gorny'], _ = fald(A_, Bk, sr+[0, 0, 2], wo, 1.5, 34, 14, brzeg=1.1); k['p-zachylek-kretniczo-katniczy-gorny'] = kieszen(kre.naj([[-54, -120, 934]])[0][0]+[0, -3, 5], sr+[2, 5, 3], 7., 5., os_a=(0, 0, 1)); print('k-k górny', np.round([A_, Bk, sr, wo]))
    # krezka jelita krętego (kikut) – żeby fałd miał z czego wychodzić
    bk = kre.naj(np.array([p+[0, 14, 6] for p in Kr[4:-3:4]]))[0]; tk = np.array([[p[0]*.98+2, yy(p[0]*.98+2, max(p[2]+30, 940), 1), max(p[2]+30, 940)] for p in Kr[4:-3:4]]); G['krezka-kretego'] = plachta([bk, .5*(bk+tk)+[0, -4, 0], tk], 1.4, 2.4)
    # fałd kątniczy: od bocznej ściany jelita ślepego na talerz biodrowy
    c1, c2 = sl.naj([[-116, -104, 916], [-108, -104, 880]])[0]; w1 = [-121, yy(-119, 916, 0)+2, 917]; w2 = [-116, yy(-114, 880, 0)+4, 876]; k0, k1 = rown(krzywa([c1, .5*(c1+c2)+[-1.5, 0, 0], c2], 1.), 16), rown(krzywa([w1, [-122, .5*(w1[1]+w2[1])+2, 897], w2], 1.), 16); G['p-fald-katniczy'] = plachta([k0*(1-u)+k1*u+np.array([-2., -5., 0])*np.sin(np.pi*u) for u in np.linspace(0, 1, 7)], 1.5, 1.6); print('kątniczy', np.round([c1, c2, w1, w2]))
    k['p-dol-katniczy'] = AR['zachylki']['p-dol-katniczy'], AR['zachylki']['otwory']['p-dol-katniczy']
    for j, z in enumerate((890, 905, 919)): p, _d, n = sl.naj([[-130, -100, z]]); p = p[0]; k[f'p-zachylki-zakatnicze-{j}'] = kieszen(p+[-4.5, 1, -4], p+[4., 13, 4], 5., 3.6, os_a=(0, 0, 1), n=11, m=14)
    for j, (q, zz) in enumerate(((ws, (948, 975, 1003)), (zs, (958, 988, 1018)))):
        s = -1 if j == 0 else 1
        for l, z in enumerate(zz): p = q.naj([[s*135, -104, z]])[0][0]; k[f'p-zachylki-przyokreznicze-{j*3+l}'] = kieszen(p+[s*3.5, -1, -5], p+[-s*4, 13, 5], 5.4, 3.6, os_a=(0, 0, 1), n=10, m=12)
    # biodrowo-podpowięziowe po obu stronach zachyłka międzyesowatego
    ml = Pw(*AN['sasiedzi']['miesien-biodrowo-ledzwiowy']); mp = lambda x, z, d: (lambda q: np.array([x, q[q[:, 1].argmin()][1]-d if len(q) else yy(x, z, d), z]))(np.atleast_2d(ml.rzut([x, -260, z], [0, 1., 0])).reshape(-1, 3))
    k['p-zachylek-biodrowo-podpowieziowy-0'] = kieszen(mp(66, 884, 3.), mp(62, 912, 1.2), 7.5, 4., os_a=(1, 0, 0)); k['p-zachylek-biodrowo-podpowieziowy-1'] = kieszen(mp(39, 886, 3.), mp(40, 910, 1.2), 6.5, 4., os_a=(1, 0, 0))
    # przeponowo-wątrobny: płaska kieszeń między wątrobą a przeponą, przed więzadłem trójkątnym lewym
    wl = Pw(*narz('p-watroba')); tj = paczka('pok-watroba')['p-w-wiezadlo-trojkatne-lewe', 'S'][0]; print('trójkątne lewe', np.round(tj.min(0)), np.round(tj.max(0))); c = tj.mean(0); gw = lambda x, y, d: wl.rzut([x, y, 1230.], [0, 0, -1.])[0]+[0, 0, d]; k['p-zachylek-przeponowo-watrobny'] = kieszen(gw(c[0]-6, tj[:, 1].min()-26, 3.6), gw(c[0]-8, tj[:, 1].min()-2, 2.4), 13., 3., os_a=(1, 0, 0), n=16, m=26)
    G['otwory'] = {i: q[1] for i, q in k.items()}; G.update({i: q[0] for i, q in k.items()}); return G
# ——— miednica
def miednice():
    G = {}; f = zmapa(zd); od = zmapa(np.where(B['p-odbytnica'][:, :, :70].any(2), 1., 0.)); el = lambda x, y: (1-np.sqrt((x/60)**2+((y+79)/53)**2))*40; d = lambda x, y: 7*np.exp(-((np.abs(x)-29)/7.5)**2-((y+44)/11)**2); f2 = lambda x, y: np.minimum(f(x, y), 868)-d(x, y)
    G['miednica'] = mapaz(f2, lambda x, y: np.minimum(el(x, y), (.45-od(x, y))*12), (-62, 62, -132, -24), 2.4, 1.1); G['przyodbytnicze'] = mapaz(lambda x, y: f2(x, y)+1.1, lambda x, y: np.minimum((1-np.sqrt(((np.abs(x)-29)/9)**2+((y+44)/13)**2))*9, (.45-od(x, y))*12), (-62, 62, -132, -10), 1.8, 1.6)
    # otrzewna w płaszczyźnie pośrodkowej: przednia ściana – pęcherz – dno zagłębienia – odbytnica (ryc. 128)
    y = np.arange(-116, -47, 3.); z = np.array([float(f(np.array([0.]), np.array([q]))[0]) for q in y]); ods = Pw(*narz('p-odbytnica')); gz = np.arange(z[-1]+8, 868, 6.); prz_ = np.array([ods.rzut([0, -140, q], [0, 1., 0])[0] if ods.rzut([0, -140, q], [0, 1., 0]) is not None else [0, -48, q] for q in gz]); prz_[:, 1] -= 1.; pz = np.arange(900, max(z[0]+8, 834), -8.); py = [float(przod(np.array([0.]), np.array([q]))[0])+1 for q in pz]
    P = np.vstack([np.c_[0*pz, py, pz], np.c_[0*y, y, z+.6], prz_]); P = krzywa(gf(P, (.7, 0)), 2.); P[:, 0] = 0; G['linia'] = P; G['linia-pas'] = tasma(P, [1., 0, 0], 2.2, 14., 10); print('linia', np.round(P[::12]).tolist())
    F = AR['zenska']; zf = zmapa(F['zF']); jo = zmapa(F['zjo']); el2 = lambda x, y: (1-np.sqrt((x/60)**2+((y+80)/54)**2))*40; mk = lambda x, y: np.minimum(el2(x, y), np.hypot(x, y+22)-13); Z0 = lambda x, y: zf(x, y); G['zen-otrzewna'] = mapaz(Z0, lambda x, y: np.minimum(mk(x, y), -2-x), (-62, 62, -136, -24), 2.4, 1.2)
    # zagłębienia w przekroju pośrodkowym (ryc. 129): linia otrzewnej i wypełnienie kieszeni
    LZ = [(-173, 898), (-167, 881), (-162, 865), (-158, 849), (-149, 835), (-136, 825), (-126, 822), (-112, 825), (-98, 827.5), (-88, 831), (-84.5, 833.5), (-88, 835.5), (-94, 836), (-103, 839.5), (-112, 844), (-119, 850), (-122.5, 858), (-120.5, 866.5), (-113, 872.5), (-101, 873.5), (-89, 869.5), (-80, 863), (-76, 855), (-74.5, 847), (-66, 844.5), (-59, 841), (-54.5, 833), (-50.5, 826.5), (-46.5, 819), (-47, 812), (-47.5, 806.5), (-43, 803.5), (-38, 807), (-35, 815), (-33, 826), (-32, 838), (-34, 850), (-41, 860), (-49, 868)]
    P = krzywa(np.array([[0, a, b] for a, b in LZ], float), 2.); P[:, 0] = 0; G['zen-linia'] = tasma(P, [1., 0, 0], 2.2, 14., 10)
    def klin(W, gr):
        F_ = w_wiel(W, 1.5); W = np.array(W, float); v, t = mapa(lambda x, z: 0*x, F_, (W[:, 0].min()-3, W[:, 0].max()+3, W[:, 1].min()-3, W[:, 1].max()+3), 1.6, gr); return np.c_[v[:, 1], v[:, 0], v[:, 2]], t[:, ::-1]
    G['zen-pm'] = klin([(-86.5, 834), (-94, 834.5), (-103, 838), (-112, 842.5), (-120.5, 849), (-130, 848), (-136, 838), (-134, 827), (-126, 823.5), (-112, 826.5), (-98, 829), (-89, 832)], 30.); G['zen-om'] = klin([(-58, 842), (-53, 833), (-49, 826.5), (-45, 819), (-45.5, 812), (-46, 807), (-43, 805), (-39.5, 808), (-36.5, 815), (-34.5, 826), (-33.5, 838), (-36, 847), (-50, 850)], 30.)
    G['zen-odbytnica'] = cewka([[0, -40, 756], [0, -29, 772], [0, -25, 790], [0, -23, 806], [0, -21, 822], [0, -21, 838], [0, -26, 852], [0, -36, 864], [0, -44, 870]], 11.5, 22, 4.); G['zen-odbytnica-krotka'] = cewka([[0, -40, 756], [0, -29, 772], [0, -25, 790], [0, -23, 806], [0, -21, 822], [0, -21, 834]], 11.5, 22, 4.)
    fo = []; zo = lambda x, y: float(Z0(np.array([float(x)]), np.array([float(y)]))[0])
    for s in (1, -1): A_ = [s*11, -54, 830]; B_ = [s*22, -16, 836]; fo.append(fald(A_, B_, [s*30, -36, 819], [s*17.5, -34, 838], 2.2, 26, 10, brzeg=1.6)[0])
    G['zen-faldy'] = fo
    # więzadło wieszadłowe z naczyniami jajnikowymi, tętnica maciczna wzdłuż brzegu macicy
    W = {}; D = json.load(open(T3+'/dane3d.json'))['e']
    for e in D:
        if e['i'] == 't-jadrowa-t-jajnikowa' and e.get('cz') == 11: P = np.array(e['os']).reshape(-1, 3)/20; W['jajnikowa-'+e['s']] = P[P[:, 2] < 902]
        if e['i'] == 't-nasieniowodu-t-maciczna' and e.get('plec') == 'k': W.setdefault('maciczna-'+e['s'], []).append(np.array(e['os']).reshape(-1, 3)/20)
    G['nacz'] = W; wi = []
    for s in 'LP': P = rown(W['jajnikowa-'+s], 40); wi.append(tasma(P, [0, 1., .3], [4., 9., 12., 9.], [1.6, 2.4, 2.4, 1.6], 10))
    G['wieszadlowe'] = wi; return G
def zamkn(q, z0):
    """zatyka przecięcie płaszczyzną z = z0 wachlarzem"""
    v, t = q; L = brzegi(v, t); V, T = [v], [t]; n = len(v)
    for P in L[:1]: c = P.mean(0); V.append(np.vstack([P, c])); m = len(P); T.append(np.array([[n+i, n+i+1, n+m] for i in range(m-1)])); T.append(np.array([[n+i+1, n+i, n+m] for i in range(m-1)])); n += m+1
    return zgrzej(np.vstack(V), np.vstack(T), 1e-4)
from nar_g import brzegi
# ——— przednia ściana od tyłu: po lewej otrzewna zdjęta
def przednia2():
    E = AR['przednia']; G = {}; NB = E['naczynia']; v, t = E['sciana']; G['sciana'] = przytnij(v, t, 1.5-v[:, 0]) ; baza = lambda x, z: przod(x, z)
    F = w_wiel([[-3, 822], [20, 822], [46, 826], [70, 838], [92, 860], [98, 900], [96, 974], [-3, 974]], 3.); G['powiez'] = mapa(lambda x, z: baza(x, z)-1.6, F, (-6, 100, 814, 978), 2.6, 1.2)
    G['wiezadla'] = [q+[0, 0., 0] for q in E['wiezadla-boczne']]; G['pepek'] = [0, float(baza(np.array([0.]), np.array([PEP]))[0])+1.5, PEP]
    zz = np.arange(PEP+2, 1046, 6.); y = np.array([float(baza(np.array([-1.]), np.array([z]))[0]) for z in zz])+3.2; G['oble'] = cewka(np.c_[0*zz-1, y, zz], 2.6, 10, 6.); return G
# ——— okolice brzucha: same ramki pól na skórze, przez środek widać narządy
def okolice2():
    v, t = paczka('podstawa')['skora', 'S']; q = v[t].mean(1); m = (np.abs(q[:, 0]) < 150) & (q[:, 1] < -90) & (q[:, 2] > 900) & (q[:, 2] < 1190); u, t2 = np.unique(t[m], return_inverse=True); v = v[u]; t = t2.reshape(-1, 3); v, t = zagesc(v, t, 4.)[:2]; n = normalne(v, t); v = v+n*1.5; x, z = v[:, 0], v[:, 2]; luk = lambda x: np.interp(np.abs(x), [0, 12, 30, 55, 80, 105, 130], [1128, 1118, 1088, 1056, 1030, 1012, 1000]); d = z-luk(x); m = np.minimum
    Fn = m(m(-d*.7-1.5, z-988), 84-np.abs(x)); Fp = lambda s: m(m(d*.7-1.5, s*x-16), m(1122-z, m(138-s*x, n[:, 1]*-60-6))); w = 1-np.sqrt((x/58)**2+((z-955)/33)**2); G = {}
    for k, f, sz in (('nadpepcze', Fn, 5.), ('podzebrze-prawe', Fp(-1), 5.), ('podzebrze-lewe', Fp(1), 5.), ('pepkowa', w*30, 5.)): f = gladkie(f, t, 3); a, b = przytnij(v, t, f); fa = przytnij(np.c_[v[:, 0], v[:, 1], v[:, 2]], t, f); T_ = cKDTree(v); g = f[T_.query(a)[1]]; G[k] = grubo(*przytnij(a, b, gladkie(sz-g, b, 1)), 1.4)
    return G
def krezki():
    G = []; 
    for p, i, c in (('pok-zoladek-2', 'p-krezka-jelita', 1100), ('pok-grube-2', 'p-krezka-okreznicy-poprzecznej', 460), ('pok-grube-2', 'p-krezka-okreznicy-esowatej', 360), ('pok-grube-2', 'p-krezeczka-wyrostka', 120)):
        try: v, t = ob(p, i); v = v+normalne(v, t)*.6; G.append(lekko(v, t, c))
        except KeyError: print('brak', p, i)
    return dict(razem=lacz(G))
def polozenia2():
    v, t = narz('p-dwunastnica'); f = 1056-v[:, 2]; o = .5; return dict(dwunastnica=przytnij(v+normalne(v, t)*o, t, f), opuszka=przytnij(v+normalne(v, t)*o, t, -f))
if __name__ == '__main__':
    A = pickle.load(open(KO+'popr.pkl', 'rb')) if os.path.exists(KO+'popr.pkl') else {}
    for n_ in (sys.argv[1:] or ['sasiedzi', 'wiez', 'tylna_sciana', 'zachylki2', 'miednice', 'przednia2', 'okolice2', 'krezki', 'polozenia2']):
        try: A[n_] = globals()[n_](); print(n_, 'dobrze', {k: len(v[1]) for k, v in A[n_].items() if isinstance(v, tuple) and np.ndim(v[1]) == 2})
        except Exception as e: import traceback; print(n_, 'BŁĄD'); traceback.print_exc(limit=-3)
    pickle.dump(A, open(KO+'popr.pkl', 'wb'), -1)
