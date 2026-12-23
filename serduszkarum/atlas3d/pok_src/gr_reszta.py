"""Części okrężnicy (łatki, linie), krezki, odmiany położenia, węzły, punkty na skórze, wycinki ściany, sceny regionu grube."""
import json; from gr_cewa import *; from nar_g import tasma, grubo, polacz, Pw, plachta; PI = np.pi
def sciana_tylna():
    v, t = [], []
    return Pw(*lacz([wczytaj(n) for n in ('Left iliacus', 'Left psoas major', 'Right iliacus', 'Right psoas major', 'Sacrum', 'Fifth lumbar vertebra', 'Fourth lumbar vertebra')]))
def z_przodu(W, x, z, od=1.5, y0=-190):
    """punkt tylnej ściany brzucha widziany od przodu w (x, z)"""
    q = W.rzut([x, y0, z], [0, 1, 0]); return (q[0] if len(q) else np.array([x, -60., z]))-[0, od, 0]
def czesci(E):
    R, B2, L_ = E['R'], E['B2'], E['L_']; W = E['W'] = sciana_tylna()
    def lt(i, a, b, w, mm, od=.55, k0=0., k1=2*PI, cel=420, m=37, **k): B2(i, *lata(a, b, k0, k1, od, m, 2.), 'obszar', cel=cel, bl=.6, lt=1, p=3, widok=w, sc=dict(mm=mm, **k))
    lt('p-slepe-dno', 1.5, 20, [-24, -12], 95, cel=300); lt('p-zgiecie-okreznicy-prawe', WST_K+2, ZGP_K-6, [-34, 10], 125); lt('p-zgiecie-okreznicy-lewe', POP_K+16, ZGL_K-6, [38, 12], 125)
    lt('p-okr-poprz-ustalona', ZGP_K-26, ZGP_K+24, [-22, 14], 140); lt('p-okr-poprz-ruchoma', ZGP_K+26, POP_K+30, [0, 14], 230, cel=700)
    lt('p-esica-bez-krezki', ZST_K+1, ZST_K+62, [26, 10], 130); lt('p-esica-ramie-okreznicze', ZST_K+1, ZST_K+118, [24, 16], 160, cel=520); lt('p-esica-ramie-odbytnicze', ZST_K+120, ESI_K-1, [-6, 38], 140, cel=520)
    # wypuklenia: łatki na poduszkach; wcięcia: linie w rowkach (okrężnica wstępująca od przodu)
    V = []
    for r, (k0, k1) in enumerate(((.16, 2*PI/3-.16), (2*PI/3+.16, 4*PI/3-.16), (4*PI/3+.16, 2*PI-.16))):
        for e in (WC[r],):
            for a, b in zip(e[:-1], e[1:]):
                if a > 8 and b < ZST_K+30: V.append(lata(a+2.6, b-2.6, k0+.07, k1-.07, .5, 7, 4.))
    B2('p-wypuklenia-okreznicy', *lacz(V), 'obszar', cel=2700, bl=1., lt=1, p=3, widok=[-20, 8], sc=dict(mm=300))
    for r, (k0, k1) in enumerate(((.18, 2*PI/3-.18), (2*PI/3+.18, 4*PI/3-.18), (4*PI/3+.18, 2*PI-.18))):
        for e in WC[r]:
            if 60 < e < GR_P-6: k = np.linspace(k0, k1, 9); q, _ = na_pow(np.full(9, e)+1.1*np.sin(PI*(k-k0)/(k1-k0)*2+np.where(WC[r] == e)[0][0]*1.7), k, .45); L_('p-wciecia-polksiezycowate', q, .55, p=3, widok=[-30, 8], sc=dict(mm=130))
    # granica unaczynienia: 2/3 od prawej na okrężnicy poprzecznej
    s = GR_P+(GR_L-GR_P)*2/3; q, _ = na_pow(np.full(31, s), np.linspace(0, 2*PI, 31), 1.); L_('p-granica-unaczynienia', q, .9, p=2, widok=[14, 14], sc=dict(mm=230))
    # ——— krezka okrężnicy poprzecznej: od przedniego brzegu trzustki do taśmy krezkowej
    v, t = wczytaj('Pancreas'); N = []
    for x in np.linspace(-26, 62, 8): q = v[np.abs(v[:, 0]-x) < 7]; q = q[np.argsort(q[:, 2]*.55+q[:, 1]*1.)[:12]].mean(0); N.append([x, q[1]-1., q[2]])
    N = np.array(N); N[:, 1:] = g1(N[:, 1:], 1., axis=0, mode='nearest'); N = np.vstack([[-40, N[0, 1]+2, N[0, 2]-3], N, [74, N[-1, 1]+6, N[-1, 2]+3]]); N = rowno(krzywa(N, 1.), 2.); E['nasada_pop'] = N; L_('p-nasada-krezki-okr-poprzecznej', N, 1.1, p=2, widok=[4, 10], sc=dict(mm=230, szklo=['p-zoladek', 'p-trzustka', 'p-okreznica-poprzeczna']))
    def krezka(i, N, s0, s1, kat, wyp, w, mm, cel, gr=1.4, **k):
        s = np.linspace(s0, s1, 46); J, _ = na_pow(s, kat(s) if callable(kat) else np.full(len(s), kat), -.4); M = np.stack([np.interp(np.linspace(0, 1, 46), np.linspace(0, 1, len(N)), N[:, j]) for j in range(3)], 1); u = np.linspace(0, 1, 9); G = np.stack([M*(1-q)+J*q+np.asarray(wyp)[None]*np.sin(PI*q)*np.sin(PI*np.linspace(0, 1, 46))[:, None] for q in u], 1); n = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); B2(i, *plyta(G+n*gr/2, G-n*gr/2), 'krezka', cel=cel, bl=1.2, p=2, lt=0, widok=w, sc=dict(mm=mm, **k)); return G
    krezka('p-krezka-okreznicy-poprzecznej', N, ZGP_K+14, POP_K+34, 2*PI/3, [0, 0, -5.], [0, -14], 230, 760, szklo=['p-zoladek'], ukryj=E['CIEN'])
    # ——— krezka esicy: zygzakowata nasada (s. 286) na mięśniu biodrowym, lędźwiowym, na wysokości wzgórka i w dół do S2/S3
    K = [(96, 922), (94, 908), (86, 897), (72, 899), (56, 906), (42, 911), (30, 912), (22, 904), (15, 892), (8, 880), (1, 868)]; N2 = np.array([z_przodu(W, x, z, 2.) for x, z in K]); N2[-1] = P0[np.argmin(abs(S0-ESI_K))]+[0, 14.5, 2]; N2[-2] = (N2[-1]+N2[-3])/2+[0, 1., 1.]; N2 = rowno(krzywa(N2, 1.), 2.); E['nasada_es'] = N2; L_('p-nasada-krezki-esicy', N2, 1.1, p=2, widok=[14, 20], sc=dict(mm=170, szklo=['p-okreznica-esowata', 'p-krezka-okreznicy-esowatej'], ukryj=E['CIEN']))
    krezka('p-krezka-okreznicy-esowatej', N2, ZST_K+62, ESI_K-1, lambda s: np.interp(s, [ESI_K-55, ESI_K], [2*PI/3, PI-.42]), [0, 0, 5.], [8, 40], 170, 700, ukryj=E['CIEN'])
    # ——— krezka okrężnicy wstępującej i zstępującej, krezka jelita ślepego (odmiany): pas otrzewnej do tylnej ściany
    def pas(i, s0, s1, w, mm):
        s = np.linspace(s0, s1, 24); J, _ = na_pow(s, np.full(24, 2*PI/3), -.4); T_ = np.array([z_przodu(W, p[0]+(8 if p[0] < 0 else -8), p[2], .8) for p in J]); T_[:, 1] = np.maximum(T_[:, 1], J[:, 1]+7); T_[:, 1] = g1(T_[:, 1], 2); G = np.stack([J*(1-q)+T_*q for q in np.linspace(0, 1, 5)], 1); n = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); B2(i, *plyta(G+n*.6, G-n*.6), 'krezka', cel=260, bl=1., lt=1, p=3, widok=w, sc=dict(mm=mm))
    pas('p-krezka-jelita-slepego', 20, KON_SL-2, [140, 8], 110)
def odmiany(E):
    R, B2, L_, wid = E['R'], E['B2'], E['L_'], E['wid']; WO = E['WY_OS']; B0 = E['BIEGUN']; C = E['CIEN']; A3 = lambda f_, i: [np.array(c['os'], float).reshape(-1, 3)/20 for c in json.load(open(T3+'/'+f_))['e'] if c['i'] == i]
    # ——— krezeczka wyrostka: od wyrostka do wolnego brzegu, w którym biegnie tętnica
    OK_ = ['p-jelito-slepe', 'p-wyrostek-robaczkowy', 'p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa', 'p-okreznica-wstepujaca', 'p-jelito-krete-3', 'krezeczka']; skr = dict(mm=95, widok=[168, 18], ukryj=['p-krezka-jelita-slepego'], pokaz=[x for x in OK_ if x != 'krezeczka'])
    J = rowno(WO, 1.); J = J[(dl(J) > 3) & (dl(J) < dl(J)[-1]-5)]; n = 34; J = np.stack([np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(J)), J[:, k]) for k in range(3)], 1); BR = krzywa([(-71, -97, 902), (-62, -108, 906), (-54, -112.5, 901), (-46, -110, 893), (-38, -104, 886), (-30, -95, 880), (-23.5, -87, 874)], 1.); BR = np.stack([np.interp(np.linspace(0, 1, n), dl(BR)/dl(BR)[-1], BR[:, k]) for k in range(3)], 1); u = np.linspace(0, 1, 9); G = np.stack([J*(1-q)+BR*q+np.array([0, 2., 0])*np.sin(PI*q) for q in u], 1); nn = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); B2('p-krezeczka-wyrostka', *plyta(G+nn*.45, G-nn*.45), 'krezka', cel=420, bl=.5, lt=1, p=3, widok=[168, 18], sc=skr)
    for k, P in enumerate(A3('dane3d.json', 't-wyrostka-robaczkowego')): R.naczynie('p-wyrostek-tetnica', 'S', P, [.85, .6] if k == 0 else [.5, .35], 't', lt=1, p=3, widok=[168, 18], sc=dict(skr, pokaz=skr['pokaz']+['p-krezeczka-wyrostka']))
    # ——— punkt McBurneya i Lanza na skórze
    PEP = np.array([0, -196., 958]); KB = np.array([-129.8, -139., 895.8]); KL_ = KB*[-1, 1, 1]; SK = E['skora']; na = lambda p: SK.rzut([p[0], -300, p[2]], [0, 1, 0])[0]+np.array([0, -.8, 0]); kr = norma(PEP-KB); MB = na(KB+kr*60); LZ = na(KB+(KL_-KB)/3); ssk = dict(mm=300, widok=[-14, 4], pokaz=['p-jelito-slepe', 'p-wyrostek-robaczkowy', 'p-okreznica-wstepujaca'], ukryj=C)
    R.punkt('p-punkt-mcburneya', 'S', MB, n=[-.3, -1, 0], r=5, lt=1, p=3, widok=[-14, 4], sc=ssk); R.punkt('p-punkt-lanza', 'S', LZ, n=[-.2, -1, 0], r=5, lt=1, p=3, widok=[-14, 4], sc=ssk)
    for i, a, b in (('p-punkt-mcburneya', KB, PEP), ('p-punkt-lanza', KB, KL_)): L_(i, rowno(np.array([na(a+(b-a)*q) for q in np.linspace(.0, 1, 22)]), 6.), .7, p=3, widok=[-14, 4], sc=ssk)
    # ——— pięć położeń wyrostka
    N6 = np.load(T3+'/cache/pok_zol_petle.npz')['P']; b_ = B0+[1, 0, 0]
    PW = [('plat1', None), ('plat2', [b_, (-73, -127, 870), (-79, -143, 879), (-90, -148, 898), (-95, -147.5, 918), (-97, -144, 936)]), ('plat3', [b_, (-81, -98, 877), (-88, -88.5, 893), (-94, -85, 914), (-96, -85, 938)]), ('plat4', [b_, (-88, -103, 863), (-104, -107, 862), (-118, -110, 873), (-124, -112, 894), (-124.5, -112, 918)]), ('plat5', [b_, (-71, -104, 883), (-64, -99, 898), (-55, -98, 914), (-46, -101, 930)])]; O6 = [f'p-wyrostek-poloz-{k+1}' for k in range(5)]; s6 = lambda w: dict(mm=120, widok=w, ukryj=['p-wyrostek-robaczkowy', 'p-krezeczka-wyrostka', 'p-wyrostek-tetnica', 'p-punkt-mcburneya', 'p-punkt-lanza']+C, pokaz=O6+['p-jelito-slepe', 'p-okreznica-wstepujaca', 'krete-koniec'], szklo=['p-jelito-slepe', 'p-okreznica-wstepujaca'])
    for k, (bar, Q) in enumerate(PW): P = rowno(WO if Q is None else krzywa(Q, 1.), 3.2); B2(O6[k], *rurka(P, np.interp(np.linspace(0, 1, len(P)), [0, .06, .95, 1], [4., 3.4, 3.2, 1.4]), 9), bar, cel=360, bl=.3, lt=1, p=3, widok=[-16, 12] if k != 2 else [-60, 10], sc=s6([-16, 12] if k != 2 else [-70, 10])); 
    R.scena('p-wyrostek-polozenia', **s6([-16, 12]))
    sciany(E)
def sciany(E):
    """powiększone wycinki: ściana okrężnicy zdjęta schodkami (ryc. 185) i przekrój poprzeczny wyrostka (ryc. 182)"""
    R, B2, L_ = E['R'], E['B2'], E['L_']; C = E['CIEN']; o_ = np.array([-62., -186, 958]); ex = np.array([1., 0, 0]); ez = np.array([0, -.26, .966]); en = np.array([0, -.966, -.26]); rg = np.random.default_rng(4); UK = C+E['JEL']+['p-okreznica', 'p-wyrostek-robaczkowy', 'p-jelito-slepe', 'p-okreznica-cechy']
    f = lambda X, Y, Z_: o_+X[..., None]*ex+Y[..., None]*ez+Z_[..., None]*en; ta = lambda x: np.exp(-np.abs((x+8.4)/3.6)**4); fa = lambda x, y: 5.*np.exp(-np.abs((y-1)/2.0)**2.2)*sm(-6, 0, x); OB = []
    def warstwa(i, x0, zd, zg, bar, cel, dz=.55, x1=16., **k):
        x = np.arange(x0, x1+.01, dz); y = np.arange(-11, 11.01, dz); X, Y = np.meshgrid(x, y, indexing='ij'); OB.append(i); return i, plyta(f(X, Y, zg(X, Y)), f(X, Y, zd(X, Y))), bar, cel, k
    pod = lambda x: 1.*0-.45-1.7*ta(x); L = [warstwa('p-okr-surowicza', -16, lambda x, y: pod(x)-.45, lambda x, y: pod(x)-.03, 'blona', 380), warstwa('p-okr-podluzna', -12.4, lambda x, y: pod(x), lambda x, y: 0*x, 'miesien', 380), warstwa('p-okr-okrezna', -4.4, lambda x, y: .03+fa(x, y)*.55, lambda x, y: 1.9+fa(x, y)*.9, 'miesien', 800), warstwa('p-okr-podsluzowa', .6, lambda x, y: 1.93+fa(x, y)*.9, lambda x, y: 3.4+fa(x, y), 'tluszcz', 700), warstwa('p-okr-sluzowa', 5.6, lambda x, y: 3.43+fa(x, y), lambda x, y: 6.4+fa(x, y)*1.02+.12*np.sin(x*2.1)*np.sin(y*1.7), 'sluzowka', 900)]
    sc = dict(mm=52, widok=[-20, 22], ukryj=UK, pokaz=OB); E['sciana_sc'] = sc
    for i, (v, t), bar, cel, k in L: B2(i, v, t, bar, cel=cel, bl=.12, lt=1, p=4, widok=[-20, 22], sc=sc)
    R.scena('p-okreznica-sciana', **sc)
    # przekrój wyrostka
    c = np.array([-46., -152, 872]); k = np.linspace(0, 2*PI, 61); y = np.linspace(-4, 4, 5); ey = np.array([0, -1., 0]); ax, az = np.array([1., 0, 0]), np.array([0, 0, 1.]); OB2 = []
    def pier(i, r1, r0, bar, cel, h=1., **q):
        U = lambda r, hh: np.array([[c+ey*yy*hh+r(a)*(np.cos(a)*ax+np.sin(a)*az) for a in k] for yy in y]); v, t = plyta(U(r1, h), U(r0, h)); v, t = zgrzej(v, t, 1e-4); OB2.append(i); return i, v, t, bar, cel
    gw = lambda a: 3.1+1.5*np.cos(5*a)+.5*np.cos(3*a+1); L = [pier('p-wyrostek-surowicza', lambda a: 17.2, lambda a: 16.6, 'blona', 420, .97), pier('p-wyrostek-podluzna', lambda a: 16.55, lambda a: 14.9, 'miesien', 420), pier('p-wyrostek-okrezna', lambda a: 14.85, lambda a: 12.2, 'miesien', 420, 1.05), pier('p-wyrostek-podsluzowa', lambda a: 12.15, lambda a: 10.2, 'tluszcz', 420, .97), pier('wyrostek-sluzowka', lambda a: 10.15, gw, 'sluzowka', 700, 1.06)]
    sw = dict(mm=66, widok=[14, 14], ukryj=UK, pokaz=OB2+['p-migdalek-jelitowy', 'wyrostek-krezeczka']); 
    for i, v, t, bar, cel in L: B2(i, v, t, bar, cel=cel, bl=.12, **(dict(tlo=1) if i[0] == 'w' else dict(lt=1, p=4, widok=[14, 14], sc=sw)))
    B2('p-migdalek-jelitowy', *lacz([elipsoida(c+ey*4.3*zz+8.0*(np.cos(a)*ax+np.sin(a)*az), (1.75, 1.75, 1.1), ey, 1) for zz in (1,) for a in np.linspace(0, 2*PI, 11, endpoint=False)+.2]), 'wezel', cel=760, bl=.1, lt=1, p=4, widok=[14, 14], sc=sw); a = np.linspace(0, 2*PI, 41); L_('p-wyrostek-swiatlo', np.array([c+ey*4.6+gw(x)*(np.cos(x)*ax+np.sin(x)*az) for x in a]), .22, p=4, widok=[14, 14], sc=sw)
    Uk = np.array([[c+ey*yy+az*(16.9+q*9)+ax*(3.2-1.9*q)*zz for q in np.linspace(0, 1, 5)] for yy in y for zz in (1,)]); Vk = np.array([[c+ey*yy+az*(16.9+q*9)-ax*(3.2-1.9*q) for q in np.linspace(0, 1, 5)] for yy in y]); B2('wyrostek-krezeczka', *plyta(Uk, Vk), 'krezka', cel=99999, bl=.1, tlo=1); R.scena('p-wyrostek-sciana', **sw)
def sceny(E):
    R = E['R']; S = lambda i, **k: R.scena(i, **k); C = E['CIEN']; J = E['JEL']; TA = ['p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa']; PS = ['p-przyczepki-sieciowe']; ODM = ['p-wciecia-polksiezycowate']
    W3 = ['p-krezka-okreznicy-poprzecznej', 'p-nasada-krezki-okr-poprzecznej', 'p-krezka-okreznicy-esowatej', 'p-nasada-krezki-esicy', 'p-granica-unaczynienia']
    S('p-jelito-grube', mm=360, widok=[0, 6], ukryj=ODM+W3+['p-krezka-jelita-slepego'], szklo=C); S('p-okreznica', mm=330, widok=[0, 6], ukryj=ODM+W3, pokaz=['p-jelito-slepe', 'p-wyrostek-robaczkowy', 'p-odbytnica'], szklo=C)
    S('p-okreznica-cechy', mm=170, widok=[-26, 8], ukryj=['p-wciecia-polksiezycowate', 'p-faldy-polksiezycowate'], pokaz=TA+PS+['p-okreznica-wstepujaca', 'p-jelito-slepe', 'p-okreznica-poprzeczna']); S('p-tasmy-okreznicy', mm=330, widok=[-10, 14], szklo=J, pokaz=J)
    S('p-jelito-slepe', mm=118, widok=[-24, 8], ukryj=['p-krezka-jelita-slepego'], pokaz=TA+PS+['p-wyrostek-robaczkowy', 'p-okreznica-wstepujaca', 'p-jelito-krete-3']); S('p-wyrostek-robaczkowy', mm=120, widok=[-12, 18], ukryj=['p-wyrostek-polozenia', 'p-punkt-mcburneya', 'p-punkt-lanza', 'p-jelito-krete']+[f'p-wyrostek-poloz-{k}' for k in range(1, 6)], pokaz=TA+['p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-krezeczka-wyrostka', 'krete-koniec'])
    S('p-okreznica-wstepujaca', mm=190, widok=[-24, 6], ukryj=['p-okreznica-wnetrze'], pokaz=TA+PS+['p-jelito-slepe', 'p-okreznica-poprzeczna'], szklo=C); S('p-okreznica-poprzeczna', mm=250, widok=[0, 10], ukryj=ODM+['p-nasada-krezki-okr-poprzecznej', 'p-granica-unaczynienia'], pokaz=TA+PS+['p-krezka-okreznicy-poprzecznej', 'p-okreznica-wstepujaca', 'p-okreznica-zstepujaca'], szklo=C); S('p-okreznica-zstepujaca', mm=190, widok=[24, 6], ukryj=['p-krezka-okr-zstepujacej'], pokaz=TA+PS+['p-okreznica-esowata', 'p-okreznica-poprzeczna'], szklo=C); S('p-okreznica-esowata', mm=170, widok=[12, 26], ukryj=ODM+C, pokaz=TA+PS+['p-krezka-okreznicy-esowatej', 'p-okreznica-zstepujaca', 'p-odbytnica'])
    so = E['scOd']; S('p-odbytnica', mm=150, widok=[64, 6], ukryj=['p-odb-otoczenie', 'p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-powiez-srodmiedniczna', 'p-przegroda-odbytniczo-pecherzowa', 'p-przegroda-odbytniczo-pochwowa', 'p-granica-otrzewnej-odbytnicy', 'p-splot-odbytniczy-zewnetrzny', 'p-splot-odbytniczy-wewnetrzny', 'p-klebki-zylne', 'p-m-odbytniczo-pecherzowy', 'p-m-odbytniczo-cewkowy', 'p-trojkat-odbytniczo-pecherzowy', 'p-karb-odbytu', 'p-odb-wnetrze', 'p-odb-warstwa-podluzna', 'p-odb-warstwa-okrezna', 'p-zwieracz-odbytu-wewnetrzny']+C, pokaz=['p-okreznica-esowata', 'p-zw-zewn-gleboka', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-podskorna', 'p-odb-pasmo-przednie', 'p-tasma-swobodna', 'p-tasma-sieciowa', 'p-tasma-krezkowa'])
    S('p-faldy-poprzeczne-odbytnicy', **so(100, [0, 12])); S('p-odb-wnetrze', **so(118)); S('p-odb-kroczowa', **so(58, [0, 6])); S('p-odb-sciana', **so(110, [0, 6])); S('p-sploty-odbytnicze', mm=90, widok=[24, 4], ukryj=E['UKod'], pokaz=['odb-otw-podluzna', 'odb-otw-okrezna']); S('p-odb-otoczenie', mm=130, widok=[60, 10], ukryj=C+['p-dol-kulszowo-odbytniczy', 'p-przegroda-odbytniczo-pochwowa', 'p-powiez-srodmiedniczna', 'p-dzwigacz-odbytu'], pelne=['pecherz-moczowy', 'prostata', 'pecherzyk-nasienny', 'kosc-krzyzowa']); S('p-zwieracz-odbytu-zewnetrzny', mm=72, widok=[24, -16], ukryj=['odb-otw-zz-1', 'p-dol-kulszowo-odbytniczy', 'p-odb-otoczenie']+C)
    tor(E)
def tor(E):
    """osie światła na później (GRA.md)"""
    t_ = lambda a, b: np.arange(a, b, 6.); P = lambda s_: np.round(oś(s_)[0], 1).tolist(); rr = lambda s_: np.round(R_zew(s_, KAT(24), False).mean(1)-2.6, 2).tolist(); pk = lambda s0, s1, L: [dict(s=round((x-s0)/(s1-s0), 3), id=i, n=n) for x, i, n in L]; T = []
    for i, n, a, b, l, L in (('p-jelito-slepe', 'jelito ślepe', 4, KON_SL, ['p-jelito-krete', 'p-okreznica-wstepujaca'], [(55.4, 'p-zastawka-okreznicy', 'zastawka okrężnicy'), (4, 'p-ujscie-wyrostka', 'ujście wyrostka')]), ('p-okreznica-wstepujaca', 'okrężnica wstępująca', KON_SL, GR_P, ['p-jelito-slepe', 'p-okreznica-poprzeczna'], []), ('p-okreznica-poprzeczna', 'okrężnica poprzeczna', GR_P, GR_L, ['p-okreznica-wstepujaca', 'p-okreznica-zstepujaca'], [(GR_P+6, 'p-zgiecie-okreznicy-prawe', 'zgięcie prawe'), (GR_L-6, 'p-zgiecie-okreznicy-lewe', 'zgięcie lewe')]), ('p-okreznica-zstepujaca', 'okrężnica zstępująca', GR_L, ZST_K, ['p-okreznica-poprzeczna', 'p-okreznica-esowata'], []), ('p-okreznica-esowata', 'okrężnica esowata', ZST_K, ESI_K, ['p-okreznica-zstepujaca', 'p-odbytnica'], []), ('p-odbytnica', 'odbytnica', ESI_K, ODBYT, ['p-okreznica-esowata', 'p-odbyt'], [(x, i_, n_) for i_, n_, x in (('p-fald-poprzeczny-gorny', 'fałd najwyższy', ODBYT-67.5), ('p-fald-kohlrauscha', 'fałd Kohlrauscha', ODBYT-52.3), ('p-fald-poprzeczny-dolny', 'fałd najniższy', ODBYT-38.3), ('p-slupy-odbytnicze', 'słupy odbytnicze', ODBYT-18), ('p-zatoki-odbytnicze', 'zatoki odbytnicze', ODBYT-12), ('p-pierscien-odbytniczy', 'pierścień odbytniczy', ODBYT-5))])):
        s_ = np.r_[t_(a, b-3), b]; T.append(dict(id=i, n=n, os=P(s_), r=rr(s_), laczy=l, punkty=pk(a, b, L)))
        if i in ('p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca'): T[-1]['punkty'] += pk(a, b, [(float(e), 'p-faldy-polksiezycowate', 'fałd półksiężycowaty') for r in range(3) for e in WC[r] if a < e < b])
    w = rowno(E['WY_OS'], 4.); T.append(dict(id='p-wyrostek-robaczkowy', n='wyrostek robaczkowy', os=np.round(w, 1).tolist(), r=[1.]*len(w), laczy=['p-jelito-slepe'], punkty=[dict(s=0, id='p-ujscie-wyrostka', n='ujście wyrostka'), dict(s=.5, id='p-migdalek-jelitowy', n='migdałek jelitowy')])); json.dump(dict(tory=T), open(T3+'/pok/tor_grube.json', 'w'), ensure_ascii=False); print('tor', len(T))
