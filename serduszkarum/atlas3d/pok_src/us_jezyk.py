"""Język: brodawki, mieszki, łatki powierzchni, mięśnie zewnętrzne i wewnętrzne, rozcięgno, przegroda, model z uniesionym językiem. Wołane z usta.py: dodaj(E)."""
from us_pola import *; import modele
from modele import plat_miesnia
def stozek(p, n, r, h, m=3, zg=None):
    """stożek bez podstawy; zg = wektor zagięcia czubka"""
    n = n/np.linalg.norm(n); a = np.cross(n, [1., 0, 0]); a = a/np.linalg.norm(a) if np.linalg.norm(a) > .1 else np.array([0, 1., 0]); b = np.cross(n, a); k = np.arange(m)/m*2*np.pi; P = p+r*(np.cos(k)[:, None]*a+np.sin(k)[:, None]*b)-n*.15; c = p+n*h+(0 if zg is None else np.array(zg)*h*.5); return np.vstack([P, c]), np.array([(i, (i+1) % m, m) for i in range(m)])
def bryla_obr(p, n, prof, m=10):
    """bryła obrotowa: prof = [(promień, wysokość)…] od podstawy do szczytu"""
    n = n/np.linalg.norm(n); a = np.cross(n, [1., 0, 0]); a = a/np.linalg.norm(a) if np.linalg.norm(a) > .1 else np.array([0, 1., 0]); b = np.cross(n, a); k = np.arange(m)/m*2*np.pi; V = []; T = []
    for r, h in prof: V.append(p+n*h+r*(np.cos(k)[:, None]*a+np.sin(k)[:, None]*b))
    for j in range(len(prof)-1):
        for i in range(m): q = (i+1) % m; T += [(j*m+i, j*m+q, (j+1)*m+i), (j*m+q, (j+1)*m+q, (j+1)*m+i)]
    V = np.vstack(V+[p+n*prof[-1][1], p+n*prof[0][1]]); c = len(prof)*m; j = (len(prof)-1)*m; T += [(j+i, j+(i+1) % m, c) for i in range(m)]+[((i+1) % m, i, c+1) for i in range(m)]; return V, np.array(T)
BROD_ = ['p-brodawki-stozkowate', 'p-brodawki-nitkowate']
def dodaj(E):
    R, B, D2, Pl, W, pole_ = E['R'], E['B'], E['D2'], E['Pl'], E['W'], E['pole']; J = E['J']; vJ, tJ = J; zJ = Pw(*J); nJ = normalne(*J); trJ = cKDTree(vJ); pr = Pl['profil']; Lp = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; trp = cKDTree(pr[:, 1:]); LG = Pl['LG']
    s_ = lambda v: Lp[trp.query(v[:, 1:])[1]]; gorna = lambda v: nJ[trJ.query(v)[1]]          # długość wzdłuż grzbietu; normalna
    zc = lambda y: np.interp(y, [-171, -158, -140, -126, -119, -113.5, -110], [1454.6, 1456.4, 1456.6, 1453., 1447, 1438, 1433])          # brzeg boczny języka: z(y)
    gr_ = lambda v: LG-np.abs(v[:, 0]-M)*.62-.010*(v[:, 0]-M)**2          # położenie bruzdy granicznej
    G_ = dict(widok=[0, 62], sc=dict(mm=75, ukryj=E['U_GORA'], pokaz=['us-naglosnia']))
    ob = E['ob']; ob('p-trzon-jezyka', J, lambda v: s_(v)-gr_(v)+.5, lambda v: zc(v[:, 1])-4-v[:, 2], cel=420, d=.55, **G_)
    ob('p-nasada-jezyka', J, lambda v: gr_(v)+.5-s_(v), lambda v: 1433-v[:, 2], lambda v: -.02-(gorna(v)[:, 1]*.9+gorna(v)[:, 2]*.45), cel=460, d=.55, widok=[180, 28], sc=dict(mm=70, ukryj=E['U_GORA']+E['U_TYL'], pokaz=['us-naglosnia']))
    ob('p-wierzcholek-jezyka', J, lambda v: v[:, 1]+156.5, cel=240, d=.4, widok=[20, 30], sc=dict(mm=75, ukryj=E['U_GORA']+['p-zeby', 'zeby']))
    ob('p-grzbiet-jezyka', J, lambda v: s_(v)-gr_(v)+.5, lambda v: zc(v[:, 1])-v[:, 2], cel=420, d=.55, **G_)
    ob('p-powierzchnia-dolna-jezyka', J, lambda v: v[:, 1]+143, lambda v: v[:, 2]-zc(v[:, 1])+.3, cel=300, d=.55, widok=[60, -30], sc=dict(mm=70, ukryj=E['U_GORA']+E['U_DOL']))
    brz = np.array([zJ.rzut((M+40, y, zc(y)), (-1, 0, 0))[0] for y in np.arange(-166, -117, 2.)]); R.linia('p-brzeg-boczny-jezyka', 'LP', zJ.linia(np.vstack([[[M, -169.8, 1455]], brz]), 1., .4), .6, l=LU, lt=1, p=3, widok=[60, 18], sc=dict(mm=75, ukryj=E['U_GORA']+E['U_DOL']))
    bg = Pl['bg']; q = np.vstack([(bg*[-1, 1, 1]+[LU, 0, 0])[:0:-1], bg]); R.linia('p-bruzda-graniczna', 'S', zJ.linia(q, .8, .3), .6, lt=1, p=3, **G_); R.linia('p-bruzda-posrodkowa-jezyka', 'S', zJ.linia(Pl['bpo'], 1., .3), .55, lt=1, p=3, **G_); os_ = Pl['oslepy']; no = zJ.naj([os_])[2][0]; R.punkt('p-otwor-slepy', 'S', os_, n=[0, .35, .94], r=2.1, p=3, lt=1, widok=[0, 66], sc=dict(mm=40, ukryj=E['U_GORA'], pokaz=['us-naglosnia']))
    # ——— brodawki i mieszki (naturalna wielkość)
    rng = np.random.default_rng(7); Fi = []; Co = []; Gz = []; Ok = []; Wk = []; Ms = []; oko = Pl['oko']; oko = np.vstack([oko, oko[1:]*[-1, 1, 1]+[LU, 0, 0]]); do = cKDTree(oko); SB = dict(widok=[0, 55], sc=dict(mm=34, ukryj=E['U_GORA'], pokaz=['us-naglosnia']))
    def pkt(y, x): q = zJ.rzut((M+x, y, 1485), (0, 0, -1)); return (q[0], zJ.naj([q[0]])[2][0]) if len(q) else None
    n = 0; YB = np.arange(-168, -118, 1.32)
    for j, y in enumerate(YB):
        for x in np.arange(-19, 19, 1.32):
            a = pkt(y+rng.uniform(-.3, .3), x+(j % 2)*.66+rng.uniform(-.3, .3))
            if a is None: continue
            p, nn = a; s = float(s_(p[None])[0]); lim = float(gr_(p[None])[0])
            if s > lim-1.6 or abs(p[0]-M) < .8 or do.query(p)[0] < 2.7 or p[2] < zc(p[1])-1.5: continue
            u = rng.random(); wl = .55+.85*np.clip((s-10)/38, 0, 1)
            if u < .035+.08*(s < 16)+.045*(p[2] < zc(p[1])+3.5): Gz.append(bryla_obr(p, nn, [(.34, -.1), (.62, .55), (.42, 1.)], 4))
            elif u < .16: Co.append(stozek(p, nn, .34, wl*1.15, 4, [0, .55, 0]))
            else: Fi.append(stozek(p, nn, .27, wl, 3, [rng.uniform(-.1, .1), .22, 0]))
    print('nitkowate', len(Fi), 'stożkowate', len(Co), 'grzybowate', len(Gz))
    for p in oko:
        nn = zJ.naj([p])[2][0]; p = p+nn*.1; Ok.append(bryla_obr(p, nn, [(1.15, -.3), (1.25, .35), (1.55, .7), (1.42, 1.15), (.9, 1.3)], 11)); Wk.append(bryla_obr(p, nn, [(3.15, -.35), (2.62, .52), (2.3, .66), (2.02, .5), (1.86, .14), (1.2, .12)], 13)[0:2])          # wał z dnem rowka: jedna ciągła powierzchnia dokoła brodawki
    # wał kolisty bez pokrywy (pierścień)
    Wk = [(v[:-2], t[(t < len(v)-2).all(1)]) for v, t in Wk]
    kw = dict(p=4, cel=GOT_, bl=.01, sw=1)
    B('p-brodawki-nitkowate', 'S', polacz(*Fi), 'plat1', p2=1, **kw, **SB); B('p-brodawki-stozkowate', 'S', polacz(*Co), 'zebina', p2=1, **kw, **SB); B('p-brodawki-grzybowate', 'S', polacz(*Gz), 'miazga', p2=1, **kw, widok=[0, 40], sc=dict(mm=40, ukryj=E['U_GORA']+['p-zeby', 'zeby'])); B('p-brodawki-okolone', 'S', polacz(*Ok), 'warga', p2=1, **kw, widok=[0, 66], sc=dict(mm=38, ukryj=E['U_GORA'], pokaz=['us-naglosnia']))
    B('p-wal-kolisty', 'S', polacz(*Wk), 'jezyk', p2=1, lt=0, **kw, widok=[0, 58], sc=dict(mm=30, ukryj=E['U_GORA'], pokaz=['us-naglosnia', 'p-brodawki-okolone']))
    lis = []
    for k in range(6): y = -128.4+k*1.55; a = zJ.rzut((M+40, y, 1457.6-k*.25), (-1, 0, 0))[0]; b = zJ.rzut((M+40, y+.35, 1449.6-k*.3), (-1, 0, 0))[0]; q = zJ.linia([a, (a+b)/2, b], .8, .25); lis.append(tasma(q, zJ.naj(q)[2], [.5, .95, .95, .5], [.5, 1.5, 1.5, .5], 6))
    B('p-brodawki-lisciaste', 'LP', polacz(*lis), 'warga', p2=1, p=3, cel=240, bl=.05, widok=[72, 14], sw=1, sc=dict(mm=42, ukryj=E['U_GORA']+E['U_DOL']+E['U_BOK']+BROD_))
    pn = [pr[int(k)] for k in np.linspace(np.searchsorted(Lp, LG+3), len(pr)-6, 8)]
    for i, c in enumerate(pn):
        for x in np.arange(-13.5, 13.6, 3.5):
            x = x+(i % 2)*1.7+rng.uniform(-1., 1.); jz = rng.uniform(-1., 1.); q = zJ.rzut((M+x, c[1]+22+jz*.6, c[2]+17+jz), (0, -22, -17)); 
            if not len(q): continue
            p = q[0]; nn = zJ.naj([p])[2][0]
            if float(s_(p[None])[0]) < float(gr_(p[None])[0])+3 or abs(x) > 15 or p[2] < 1439.6: continue
            r = rng.uniform(.95, 1.95); f_ = rng.uniform(0, 1); c_, s1 = np.cos(f_), np.sin(f_); mv, mt = bryla_obr(np.zeros(3), nn, [(r, -.25), (r*.80, r*.30), (r*.24, r*.44), (r*.11, -r*.12)], 7); ax_ = nn/np.linalg.norm(nn); mv = mv*c_+np.cross(ax_, mv)*s1+np.outer(mv@ax_, ax_)*(1-c_); Ms.append((mv*[rng.uniform(.9, 1.12), 1, rng.uniform(.9, 1.1)]+p, mt[mt.max(1) < len(mv)-1]))
    B('p-mieszki-jezykowe', 'S', polacz(*Ms), 'dziaslo', p2=1, p=3, cel=GOT_, bl=.01, sw=1, widok=[180, 34], sc=dict(mm=48, ukryj=E['U_GORA']+E['U_TYL'], pokaz=['us-naglosnia']))
    sk_, sm_ = float(Lp[-1]), .5*(LG+float(Lp[-1])); ob('p-migdalek-jezykowy', J, lambda v: gr_(v)+2.2-s_(v), lambda v: np.abs(v[:, 0]-M)-16.2*np.sqrt(np.clip(1-np.abs((s_(v)-LG-6)/(sk_-LG-3))**3.2, .02, 1)), lambda v: 1437-v[:, 2], lambda v: -.02-(gorna(v)[:, 1]*.9+gorna(v)[:, 2]*.45), cel=300, d=.45, widok=[180, 34], sc=dict(mm=55, ukryj=E['U_GORA']+E['U_TYL'], pokaz=['us-naglosnia', 'p-mieszki-jezykowe']))
    # ——— gruczoły języka: grudki pod powierzchnią
    ik = __import__('trimesh').creation.icosphere(0, 1.); gru = lambda P, r: polacz(*[(ik.vertices*[a*1.1, a, a*.85]+p, np.array(ik.faces, 'i8')) for p, a in zip(P, r)])
    gp = np.array([(M+3.4+.9*np.cos(a)*(1+i % 2), -162.5+i*.85, 1451.6-.42*i+.6*np.sin(a*2)) for i, a in enumerate(np.linspace(0, 9, 13))]); B('p-gruczol-jezykowy-przedni', 'LP', gru(gp, 1.15+.25*np.sin(np.arange(13)*2.1)), 'gruczol', p2=1, lt=1, p=3, cel=620, bl=.12, widok=[62, -28], sc=dict(mm=48, ukryj=E['U_GORA']+E['U_DOL'], szklo=['p-jezyk']))
    gt = []
    for p in np.vstack([bg[2:]+[0, -1.6, .5], [pr[k] for k in range(int(np.searchsorted(Lp, LG+5)), len(pr)-14, 8)]]): gt.append(p-zJ.naj([p])[2][0]*2.1)
    for k in range(0, 7, 2): q = zJ.rzut((M+40, -127.5+k*1.7, 1450-k), (-1, 0, 0))[0]; gt.append(q-zJ.naj([q])[2][0]*2.)
    for c in pn[1:8:2]:
        for x in (5, 9.5): q = zJ.rzut((M+x, c[1]+22, c[2]+17), (0, -22, -17))[0]; gt.append(q-zJ.naj([q])[2][0]*2.2)
    B('p-gruczoly-jezykowe-tylne', 'LP', gru(np.array(gt), rng.uniform(1.1, 1.7, len(gt))), 'gruczol', p2=1, lt=1, p=3, cel=1000, bl=.15, widok=[150, 38], sc=dict(mm=62, ukryj=E['U_GORA']+E['U_TYL']+['p-mieszki-jezykowe', 'p-brodawki-nitkowate', 'p-brodawki-stozkowate'], szklo=['p-jezyk'], pokaz=['us-naglosnia']))
    # ——— rozcięgno, przegroda
    grz = tnij(vJ, tJ, lambda v: zc(v[:, 1])+.6-v[:, 2], lambda v: 1441-v[:, 2]); gl = lambda d: (odsun(*grz, -d, nJ[trJ.query(grz[0])[1]]), grz[1]); SM = dict(mm=70, ukryj=['p-jezyk']+E['U_GORA']+E['U_DOL']+E['BROD'])
    B('p-rozciegno-jezyka', 'S', grubo(*gl(1.2), .55), 'wiezadlo', p2=1, lt=1, p=3, cel=520, bl=.35, widok=[35, 32], sc=dict(SM, pokaz=E['M_ZEW']))
    import shapely; from shapely.geometry import Polygon
    pg = Polygon([(-159, 1454.6), (-152, 1458.2), (-143, 1460.4), (-133, 1460), (-125, 1455.6), (-121.6, 1449), (-126, 1444.4), (-136, 1446.8), (-147, 1449.4)]).buffer(1.5).buffer(-1.5).buffer(1); S2 = Siatka3((M-1.6, -162, 1441), (M+1.6, -118, 1464), .4); q = S2.punkty(); g2 = q[0][..., 1:].reshape(-1, 2); pp = shapely.points(g2); d2 = (np.where(shapely.contains(pg, pp), -1, 1)*shapely.distance(pg.exterior, pp)).reshape(q.shape[1:3])[None]; v, t = S2.pow(np.maximum(d2, np.abs(q[..., 0]-M)-.42)); B('p-przegroda-jezyka', 'S', (v, t), 'wiezadlo', p2=1, lt=1, p=3, cel=260, bl=.2, widok=[62, 14], sc=dict(SM, pokaz=['us-brodkowo-prawy'], ukryj=SM['ukryj']+['p-m-brodkowo-jezykowy']))
    E['kot']('p-przegroda-jezyka', (v, t), (M+3, -142, 1452.5), 'S')
    # ——— mięśnie zewnętrzne (własne wachlarze z włóknami)
    x_ = lambda L: [(M+a, b, c) for a, b, c in L]; MZ = dict(mm=95, ukryj=['p-jezyk', 'p-dziaslo-dolne', 'p-dziaslo-gorne']+E['U_GORA']+E['BROD'], szklo=['zuchwa', 'p-zeby', 'zeby', 'szczeka', 'slinianka', 'p-slinianki', 'p-m-zuchwowo-gnykowy'], pokaz=E['M_ZEW']+['p-m-podluzny-dolny'])
    GEN = plat_miesnia([(0, x_([(2.2, -160.6, 1434.6), (2.4, -160.8, 1432.6), (2.2, -160.6, 1430.6)])), (.45, x_([(2.8, -160.5, 1447), (3.4, -151.5, 1449.6), (3.6, -143, 1447), (3.6, -139.5, 1440.5), (3.4, -141, 1434.4), (3., -143, 1431.4)])), (1, x_([(2.6, -165.4, 1454.6), (3.4, -153, 1460.6), (3.8, -138, 1462.4), (4., -124.4, 1456.6), (3.8, -117.4, 1445), (3.2, -122.6, 1432.6)]))], 5.4, n=30, m=30, kraw=.35, kon=.4, sc=(.10, .02), seed=21)
    B('p-m-brodkowo-jezykowy', 'LP', GEN, 'miesien', p2=1, p=3, cel=700, bl=.25, sw=1, widok=[78, 8], sc=MZ); E['kot']('p-m-brodkowo-jezykowy', GEN, (M+7, -148, 1443))
    lu_ = lambda m: (m[0]*[-1, 1, 1]+[LU, 0, 0], np.asarray(m[1])[:, ::-1], *m[2:]); B('us-brodkowo-prawy', 'S', lu_(GEN), 'miesien', p2=1, tlo=1, cel=700, bl=.25); E['GEN'] = GEN
    HYO = plat_miesnia([(0, x_([(16.6, -99.5, 1438.4), (15.8, -107, 1436.4), (13.4, -116, 1435), (9., -124, 1433.6)])), (.5, x_([(17., -108.5, 1447.6), (17.2, -117, 1447.6), (15.4, -127, 1446.6), (11.8, -138, 1444.6)])), (1, x_([(16., -118, 1457.6), (17., -127, 1459), (16.4, -138, 1458.4), (13.4, -152, 1455.4)]))], 2.6, n=26, m=26, sc=(.04, .04), seed=22); B('p-m-gnykowo-jezykowy', 'LP', HYO, 'miesien', p2=1, p=3, cel=420, bl=.25, sw=1, widok=[80, 0], sc=MZ); E['kot']('p-m-gnykowo-jezykowy', HYO, (M+20, -117, 1444))
    a, b = tnij(HYO[0], HYO[1], lambda v: v[:, 2]-1448+.45*(v[:, 1]+110), lambda v: -121-v[:, 1]); a = odsun(a, b, .35); B('p-trojkat-pirogowa', 'LP', (a, b), 'obszar', p2=1, lt=1, p=3, cel=200, bl=.15, widok=[100, 0], sc=dict(MZ, mm=60))
    st = [(38.6, -87.6, 1480.6), (30, -99.5, 1468.6), (22.8, -110.5, 1460.6), (19.2, -121, 1456.8), (18.6, -134, 1456.6), (15.4, -149, 1456), (8.6, -162.5, 1455.4), (1.4, -167.6, 1455)]; sr = [1.4, 2., 2.6, 3.2, 3.4, 3., 2., .8]; P_ = krzywa([(M+a, b, c) for a, b, c in st], 1.5); up = np.array([0, 0, 1.]); T0 = np.linspace(0, 1, len(P_)); w0 = np.interp(T0, np.linspace(0, 1, 8), sr)[:, None]*up; STY = plat_miesnia([(i/(len(P_)-1), np.array([P_[i]-w0[i], P_[i], P_[i]+w0[i]])) for i in range(0, len(P_), 3)]+([(1, np.array([P_[-1]-w0[-1], P_[-1], P_[-1]+w0[-1]]))] if (len(P_)-1) % 3 else []), 2.4, n=14, m=54, kraw=.3, kon=.3, sc=(.06, .02), seed=23)
    md = krzywa([(M+a, b, c) for a, b, c in ((21.6, -112.4, 1459.8), (16.6, -118.4, 1456.2), (12, -124.6, 1453.6), (7.4, -130.6, 1452.4))], 1.); STM = plat_miesnia([(i/(len(md)-1), np.array([md[i]-up*q, md[i], md[i]+up*q])) for i, q in zip((0, len(md)//2, len(md)-1), (1.6, 1.9, 1.2))], 1.7, n=10, m=18, sc=(.0, .06), seed=24)
    polw = lambda *Q: (np.concatenate([q[0] for q in Q]), np.concatenate([q[1]+o for q, o in zip(Q, np.r_[0, np.cumsum([len(q[0]) for q in Q])[:-1]])]), np.concatenate([q[2] for q in Q]), Q[0][3], Q[0][4]); B('p-m-rylcowo-jezykowy', 'LP', polw(STY, STM), 'miesien', p2=1, p=3, cel=480, bl=.25, sw=1, widok=[88, 6], sc=dict(MZ, mm=115)); E['kot']('p-m-rylcowo-jezykowy', STY, (M+26, -112, 1460))
    lsb = krzywa([(M+a, b, c) for a, b, c in ((6.4, -163.4, 1452.6), (9.2, -152, 1448.6), (10.2, -140, 1447), (10., -128, 1447.4), (9.2, -118.6, 1445.6))], 1.4); PDO = plat_miesnia([(i/(len(lsb)-1), np.array([lsb[i]-up*q, lsb[i], lsb[i]+up*q])) for i, q in zip(np.linspace(0, len(lsb)-1, 6).astype(int), (.9, 2., 2.4, 2.3, 1.9, 1.))], 3.2, n=14, m=30, sc=(.03, .03), seed=25)
    # ——— mięśnie wewnętrzne: przekrój czołowy trzonu (płat grubości 7 mm) w prawdziwym miejscu
    Y0 = -147.; o = E['S_']; Jp = E['Jp']; YY = o['Y']; ZZ = o['Z']; S_ = o['S']; CI = Y0-YY          # CI < 0: za płaszczyzną przekroju
    zd = np.interp(o['oy'], [-171, -160, -140, -124, -114, -109], [1455.4, 1457, 1457.4, 1454, 1444, 1436])[None, :, None]; gr3 = np.interp(o['oy'], [-168, -150, -125, -112], [3.8, 3.4, 2.4, 1.6])[None, :, None]; PG = np.maximum(np.maximum(np.maximum(Jp+1.7, -(Jp+1.7+gr3)), zd-ZZ), 1437-ZZ)
    def poz(F, gl, wg=.6, prog=.3): v, t = S_.pow(gf(F, gl)); k, l = skladowe(v, t); c = np.bincount(l, minlength=k); v, t = zwarta(v, t[c[l] >= prog*c.max()]); return (wygladz(v, t, wg) if wg else v), t
    wPG = lambda v: np.stack([np.clip((v[:, 1]+170)/62, 0, 1)*255, np.clip((v[:, 0]-M+20)/40, 0, 1)*255, np.clip((v[:, 2]-1436)/32, 0, 1)*255, 0*v[:, 0]], 1); PEL = ['p-m-podluzny-gorny', 'p-m-podluzny-dolny', 'p-m-brodkowo-jezykowy', 'p-m-gnykowo-jezykowy', 'p-m-rylcowo-jezykowy', 'p-rozciegno-jezyka', 'p-przegroda-jezyka']
    WEW = dict(mm=50, ukryj=['p-jezyk', 'p-m-zuchwowo-gnykowy', 'p-m-brodkowo-gnykowy']+E['BROD']+E['U_WN']+PEL+E['U_GORA']+E['U_DOL'], pokaz=['p-m-poprzeczny-jezyka', 'p-m-pionowy-jezyka', 'us-wew-podluzny', 'us-wew-blona', 'us-wew-rozciegno', 'us-wew-przegroda', 'us-wew-miesnie', 'us-wew-tlo']); E['WEW'] = WEW
    v, t = poz(PG, .7, .7); B('p-m-podluzny-gorny', 'S', (v, t, wPG(v), 40, 62), 'miesien', sw=1, p2=1, p=3, cel=850, bl=.3, widok=[40, 34], sc=dict(MZ, pokaz=['p-m-podluzny-dolny', 'p-m-brodkowo-jezykowy'], ukryj=MZ['ukryj']+['p-m-rylcowo-jezykowy', 'p-m-gnykowo-jezykowy'])); B('p-m-podluzny-dolny', 'LP', PDO, 'miesien', p2=1, p=3, cel=420, bl=.15, sw=1, widok=[70, -4], sc=dict(MZ, szklo=MZ['szklo']+['p-m-gnykowo-jezykowy'])); E['kot']('p-m-podluzny-dolny', PDO, (M+14, -142, 1447))
    v, t = poz(np.maximum(PG, CI), .35, .3); B('us-wew-podluzny', 'S', (v, t, wPG(v), 40, 62), 'miesien', p2=1, tlo=1, cel=900, bl=.25)
    B('us-wew-blona', 'S', poz(np.maximum(np.maximum(Jp, -(Jp+.95)), CI), .3, .2), 'sluzowka', p2=1, tlo=1, cel=1500, bl=.2); B('us-wew-rozciegno', 'S', poz(np.maximum(np.maximum(np.maximum(Jp+.95, -(Jp+1.75)), zd-ZZ), CI), .25, .2), 'wiezadlo', p2=1, tlo=1, cel=800, bl=.2)
    B('us-wew-tlo', 'S', poz(np.maximum(Jp+1.8, -142.8-YY), .5, .4), 'jezyk', p2=1, tlo=1, cel=600, bl=.35); pz = E['G']['p-przegroda-jezyka']; clo = lambda m: poz(np.maximum(bry(m[0], m[1], .35), CI), .3, .2, .15); B('us-wew-przegroda', 'S', (lambda S9, q: S9.pow(gf(np.maximum(np.maximum(d2, np.abs(q[..., 0]-M)-.5), Y0-q[..., 1]), .4)))(S2, S2.punkty()), 'wiezadlo', p2=1, tlo=1, cel=200, bl=.15)
    E['PRZW'] = (GEN, HYO, STY, PDO); cu = polacz(*[clo(m) for m in (GEN, HYO, STY, PDO)]); B('us-wew-miesnie', 'LP', cu, 'miesien', p2=1, tlo=1, cel=900, bl=.25)
    sekc = lambda y, X_, z: float(Jp[int(round((M+X_-S_.x0[0])/S_.h)), int(round((y-S_.x0[1])/S_.h)), int(round((z-S_.x0[2])/S_.h))])
    PO, PI_ = [], []; zs = np.arange(1436, 1468, .25)
    for w in range(2):
        y = -146.4+w*1.9
        for z in np.arange(1441.8, 1462, 1.9):          # poprzeczny: od przegrody łukiem do brzegu
            z = z+w*.9; xs = [x for x in np.arange(.8, 20, .4) if sekc(y, x, z+.012*(x-6)**2-.4) < -2.2-(3.2 if z > 1457 else 0)]
            if len(xs) < 6: continue
            P = np.array([(M+x, y, z+.012*(x-6)**2-.4) for x in xs[::2]]); PO.append(tasma(P, (0, 1, 0), [.7, 1.2, 1.2, .6], [.7, 1.1, 1.1, .6], 5))
        for x in np.arange(1.9, 18, 1.9):          # pionowy: od grzbietu do powierzchni dolnej
            x = x+w*.9; q = [z for z in zs if sekc(y+.95, x, z) < -1.9 and z > 1441]
            if len(q) < 14: continue
            P = np.array([(M+x+.5*np.sin((z-q[0])/(q[-1]-q[0])*np.pi)*.8, y+.95, z) for z in np.linspace(q[0], q[-1], 7)]); PI_.append(tasma(P, (0, 1, 0), [.55, 1., 1., .55], [.55, .95, .95, .55], 5))
    B('p-m-poprzeczny-jezyka', 'S', E['oba'](polacz(*PO)), 'plat1', p2=1, p=3, cel=1800, bl=.1, widok=[8, 8], sc=WEW); B('p-m-pionowy-jezyka', 'S', E['oba'](polacz(*PI_)), 'plat2', p2=1, p=3, cel=1100, bl=.1, widok=[8, 8], sc=WEW); print('włókna: poprzeczne', len(PO), 'pionowe', len(PI_))
    nP = normalne(PDO[0], np.asarray(PDO[1], 'i8')); trP = cKDTree(PDO[0]); ob('p-bruzda-jezykowa-boczna', (PDO[0], np.asarray(PDO[1], 'i8')), lambda v: .25-nP[trP.query(v)[1]][:, 0], lambda v: -158-v[:, 1], lambda v: v[:, 1]+121.5, cel=420, bl=.2, d=.3, st='LP', widok=[70, 6], sc=dict(MZ, mm=70, szklo=MZ['szklo']+['p-m-gnykowo-jezykowy', 'p-m-rylcowo-jezykowy'], ukryj=MZ['ukryj']+['p-m-podluzny-gorny'])); E['kot']('p-bruzda-jezykowa-boczna', PDO, (M+15, -140, 1447))          # rowek: jego dno to m. podłużny dolny, przyśrodkowo m. bródkowo-, bocznie gnykowo-językowy (szklisty)
    # ——— język uniesiony: zgięcie przodu ku górze wokół osi poprzecznej (tylko do sceny dna jamy ustnej)
    def zgnij(v):
        v = np.array(v, float); s0, z0 = -143., 1452.; k = np.radians(96)/25; s = np.clip(s0-v[:, 1], 0, None); f = k*np.minimum(s, 26.); h = v[:, 2]-z0; m = s > 0; w = v.copy(); w[:, 1] = np.where(m, s0-np.sin(f)/k+h*np.sin(f)+6.5*np.clip(s/13, 0, 1), v[:, 1]); w[:, 2] = np.where(m, z0+(1-np.cos(f))/k+h*np.cos(f), v[:, 2]); return w
    E['zgnij'] = zgnij; vu = zgnij(vJ); B('us-jezyk-uniesiony', 'S', (vu, tJ), 'jezyk', p2=1, tlo=1, cel=1600, bl=.3); zU = Pw(vu, tJ); prz = lambda x, z: (lambda q: q[0] if len(q) else np.array([x, np.nan, z]))(zU.rzut((x, -230, z), (0, 1, 0)))
    PU = dict(mm=58, widok=[0, 20], ukryj=['p-jezyk', 'p-m-dwubrzuscowy', 'p-m-brodkowo-gnykowy', 'p-m-zuchwowo-gnykowy']+E['U_GORA']+E['BROD']+E['U_WN'], pokaz=['us-jezyk-uniesiony', 'us-dno', 'p-fald-podjezykowy', 'p-brodawka-podjezykowa', 'p-wedzidelko-jezyka', 'p-faldy-strzepiaste']); E['PU'] = PU
    dol = np.array([prz(M, z) for z in np.linspace(1446.5, 1461.5, 12)]); dol = dol[~np.isnan(dol[:, 1])]; print('spód uniesionego języka', dol[0].round(1), dol[-1].round(1)); nd = len(dol); dn = np.array([[M, dol[0, 1]+1-(dol[0, 1]+1+160.8)*u, 1443.+.4*(1-u)] for u in np.linspace(0, 1, nd)]); sr_ = (dol+dn)/2+np.array([0, 1.8, -.8])*np.sin(np.linspace(0, 1, nd)*np.pi/2)[:, None]
    B('p-wedzidelko-jezyka', 'S', plachta([dol+[0, .5, 0], sr_, dn], 1.1, 1.), 'warga', p2=1, lt=1, p=3, cel=300, bl=.12, widok=[24, 14], sc=dict(PU, mm=44)); U = np.linspace(0, 1, 16)
    fsp = np.array([prz(M+9.4-5.4*u**.8, 1449.5+14.5*u) for u in U]); fsp = fsp[~np.isnan(fsp[:, 1])]; nf = zU.naj(fsp)[2]; fr = fsp+nf*(1.15+.55*np.cos(np.arange(len(fsp))*2.4))[:, None]; B('p-faldy-strzepiaste', 'LP', grubo(*pasek_(fsp-nf*.4, fr), .7), 'warga', p2=1, lt=1, p=3, cel=200, bl=.05, widok=[12, 14], sc=dict(PU, mm=44))
    zyl = np.array([prz(M+4.4-2.*u, 1447.5+16*u) for u in U]); zyl = zyl[~np.isnan(zyl[:, 1])]; zyl = zyl+[0, 0, 0]; zyl[:, 0] += .45*np.sin(np.arange(len(zyl))*.9); zyl = zyl-zU.naj(zyl)[2]*.12; R.naczynie('p-zyla-gleboka-jezyka', 'LP', krzywa(zyl[::3], .8), [.5, .46, .26], 'z', l=LU, lt=1, p=3, widok=[12, 14], sc=dict(PU, mm=44))
GOT_ = 1e7
def pasek_(A, B_):
    n = len(A); return np.vstack([A, B_]), np.array([(i, i+1, n+i) for i in range(n-1)]+[(i+1, n+i+1, n+i) for i in range(n-1)])
