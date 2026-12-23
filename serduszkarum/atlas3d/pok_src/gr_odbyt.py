"""Odbytnica: model otwarty od przodu (ryc. 191), warstwy ściany, zwieracze, mięśnie, sploty żylne, otoczenie i otrzewna."""
from gr_cewa import *; from gr_wnetrza import _g, lata_g; from nar_g import tasma, polacz, Pw, grubo; import json; PI = np.pi
def nad(h): """wysokość nad odbytem w książce [mm] → s na modelu"""; return ODBYT-(h*28/30 if h < 30 else 28+(h-30)*82/135)
def dodaj(E):
    R, B1, B2, L_, wid = E['R'], E['B1'], E['B2'], E['L_'], E['wid']; rg = np.random.default_rng(8)
    # ————————————————— model otwarty
    s0, s1 = ESI_K-4, ODBYT+7.5; s = np.arange(s0, s1+.01, .55); ns = len(s); P, T, A, B = oś(np.minimum(s, LC)); P = P+T*np.maximum(s-LC, 0)[:, None]; hw = np.interp(s, [s0, s0+3, s0+12, ODBYT-40, ODBYT-24, ODBYT, s1], [1.0, 1.0, 1.0, 1.02, 1.12, 1.2, 1.25]); m = 128; u = np.linspace(0, 1, m); K = hw[:, None]+(2*PI-2*hw[:, None])*u[None]; ss = s[:, None]
    fo = lambda k: np.concatenate([k, k[:, :1]], 1); Ro = R_zew(np.minimum(s, LC), KAT(180), False); q = K/(2*PI)*180; i = np.floor(q).astype(int) % 180; Ro = np.take_along_axis(fo(Ro), i, 1)*(1-(q-np.floor(q)))+np.take_along_axis(fo(Ro), i+1, 1)*(q-np.floor(q)); kan = sm(ODBYT-36, ODBYT-24, ss); Ro = np.maximum(Ro, 13.6)*kan+Ro*(1-kan); lej = sm(ODBYT+.5, s1, ss); Ro = Ro+lej*9.5      # lejek skóry
    tz = .95*(1-sm(ODBYT-3, ODBYT, ss)); tc = 1.15+2.3*sm(ODBYT-21, ODBYT-15, ss); tc = tc*(1-sm(ODBYT-2.4, ODBYT-.4, ss)); ts = 1.15; R1 = Ro-tz-.02; R2 = R1-tc-.02
    WY = np.zeros_like(K); FO = {}
    for nid, hh, kd, H in (('p-fald-poprzeczny-gorny', 95, -90, 10.), ('p-fald-kohlrauscha', 70, 90, 12.5), ('p-fald-poprzeczny-dolny', 47, -90, 7.6)):
        d = np.angle(np.exp(1j*(K-np.radians(kd)))); f = H*np.clip(np.cos(d*.80), 0, 1)**.6*np.exp(-np.abs((ss-nad(hh)-1.6*np.cos(d))/1.75)**2.2); FO[nid] = f; WY = np.maximum(WY, f)
        tc = tc+1.1*np.clip(np.cos(d*.8), 0, 1)*np.exp(-((ss-nad(hh))/2.4)**2)      # grubsza okrężna u podstawy (zwieracz trzeci)
    R2 = R1-tc-.02
    # zmarszczki podłużne części miednicznej, słupy, fałdziki, pierścień, promieniste fałdy skóry
    zm = .55*np.abs(np.sin(K*4.5+.5*np.sin(ss/7.)))**3*(1-sm(ODBYT-34, ODBYT-28, ss))*sm(s0+4, s0+14, ss); NS = 9; fa = np.angle(np.exp(1j*(K*NS)))/NS; sz = np.interp(ss, [ODBYT-27, ODBYT-11], [.085, .16]); slup = np.interp(ss, [ODBYT-27.5, ODBYT-23, ODBYT-13, ODBYT-10.6, ODBYT-9], [0, 1.2, 2.9, 2.8, 0])*np.exp(-np.abs(fa/sz)**2.6)
    sv = ODBYT-10.4+1.5*(1-np.abs(fa)*NS/PI)-1.5*.0; fd = 2.2*np.exp(-np.abs((ss-(ODBYT-10.6)-1.7*(np.abs(fa)*NS/PI-1.))/.75)**2.2); zat = -.9*np.exp(-((ss-(ODBYT-13.4))/1.6)**2)*np.clip(np.abs(fa)*NS/PI, 0, 1)
    pier = 1.7*np.exp(-np.abs((ss-(ODBYT-5.2))/3.2)**2.6)+.45*np.abs(np.sin(K*13))**2*sm(ODBYT-9, ODBYT-5, ss)*(1-sm(ODBYT+1, ODBYT+3, ss)); prom = 1.2*np.abs(np.sin(K*10.5+.4*np.sin(ss)))**1.6*sm(ODBYT-1, ODBYT+2, ss)*(1-.6*sm(s1-3, s1, ss)); br = sm(0, .04, u)*sm(0, .04, 1-u)
    W2 = (np.maximum(np.maximum(WY, zm), np.maximum(np.maximum(slup, fd), 0)+zat*(slup < .5))+pier+prom)*br[None]; R3 = np.maximum(R2-ts-W2, 1.2); f = lambda R_: P[:, None]+R_[..., None]*(np.cos(K)[..., None]*A[:, None]+np.sin(K)[..., None]*B[:, None]); G0, G1, G1b, G2, G2b, G3 = f(Ro), f(Ro-tz), f(R1), f(R2+.02), f(R2), f(R3)
    j = lambda x: int(np.argmin(abs(s-x))); jz, jk, jw0, jl = j(ODBYT-1.2), j(ODBYT-.6), j(ODBYT-20), j(ODBYT-10)
    wd = [0, 8]; UK = ['p-odbytnica', 'p-odb-pasmo-przednie', 'p-odb-pasmo-tylne', 'p-zwieracz-odbytu-zewnetrzny', 'p-zw-zewn-podskorna', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-gleboka', 'p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-odb-otoczenie', 'p-m-odbytniczo-pecherzowy', 'p-m-odbytniczo-cewkowy', 'p-m-odbytniczo-guziczny', 'p-okreznica-esowata', 'p-splot-odbytniczy-zewnetrzny', 'p-odb-miedniczna', 'p-odb-kroczowa', 'p-banka-odbytnicy', 'p-zgiecie-krzyzowe', 'p-zgiecie-kroczowe', 'p-wygiecia-boczne-odbytnicy', 'p-odbyt', 'p-karb-odbytu', 'p-krezka-okreznicy-esowatej', 'p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa', 'p-przyczepki-sieciowe']+E['CIEN']
    SC = ['odb-otw-podluzna', 'odb-otw-okrezna', 'odb-otw-zw-wewn', 'odb-otw-sluzowka', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']; sc = lambda mm, w=wd, **k: dict(mm=mm, widok=w, ukryj=UK, pokaz=SC, **k); E['scOd'] = sc; E['UKod'] = UK; E['SCod'] = SC
    B2('odb-otw-podluzna', *plyta(G0[:jz], G1[:jz]), 'miesien', i='p-odb-warstwa-podluzna', cel=850, bl=.35, lt=1, p=3, widok=wd, sc=sc(118)); B2('odb-otw-okrezna', *plyta(G1b[:jw0+1], G2[:jw0+1]), 'miesien', i='p-odb-warstwa-okrezna', cel=850, bl=.35, lt=1, p=3, widok=wd, sc=sc(118)); B2('odb-otw-zw-wewn', *plyta(G1b[jw0:jk], G2[jw0:jk]), 'miesien', i='p-zwieracz-odbytu-wewnetrzny', cel=520, bl=.25, lt=1, p=3, widok=wd, sc=sc(58)); B2('odb-otw-sluzowka', *plyta(G2b, G3), 'sluzowka', i='p-odb-wnetrze', cel=6200, bl=.45, lt=1, p=3, widok=wd, sc=sc(118))
    Go = f(np.maximum(R3-.25, .9)); O = P
    def lt(i, F, cel, mm, w=wd): a, b = lata_g(Go, 0, ns, 0, m); a, b = przytnij(a, b, np.asarray(np.broadcast_to(F, K.shape), float).ravel()); n_ = normalne(a, b); k_ = O[cKDTree(O).query(a)[1]]-a; b = b if (n_*k_).sum() > 0 else b[:, ::-1]; B2(i, a, b, 'obszar', cel=cel, bl=.25, lt=1, p=3, widok=w, sc=sc(mm, w))
    for i, w in (('p-fald-poprzeczny-gorny', [-24, -4]), ('p-fald-kohlrauscha', [24, 2]), ('p-fald-poprzeczny-dolny', [-24, 4])): lt(i, FO[i]-1.6, 420, 80, w)
    lt('p-slupy-odbytnicze', np.where(ss < ODBYT-9.6, slup-.75, -1), 900, 46); lt('p-zatoki-odbytnicze', np.where((ss > ODBYT-15.4) & (ss < ODBYT-11.), .5-slup, -1.), 500, 46); lt('p-faldziki-polksiezycowate', fd-.95, 700, 46)
    gr_ = lambda a, b: np.minimum(ss-(ODBYT+a), (ODBYT+b)-ss); lt('p-pas-faldow-odbytniczych', gr_(-26.6, -10), 700, 52); lt('p-pas-posredni', gr_(-9.4, -.6), 420, 46); lt('p-pas-skorny', gr_(0, 7.2), 520, 52, [0, -24]); lt('p-faldy-kolodbytowe', np.where(ss > ODBYT+.6, prom-.62, -1), 700, 52, [0, -30])
    ln = lambda js, od=0., co=2: np.array([G3[a, c]+(O[a]-G3[a, c])/np.linalg.norm(O[a]-G3[a, c])*(.3+od) for a, c in js])
    L_('p-linia-zazebiona', ln([(j(ODBYT-27+(1.1 if (c//3) % 2 else -1.1)), c) for c in range(1, m-1, 3)]), .35, p=3, widok=wd, sc=sc(56)); L_('p-pierscien-odbytniczy', ln([(j(ODBYT-5.2), c) for c in range(1, m-1, 3)]), .6, p=3, widok=wd, sc=sc(46))
    # kieszonki Morgagniego i gruczoły kołoodbytowe
    KM = []; dol = [c for c in range(6, m-6)]; mid = [c for c in dol if abs(abs(fa[j(ODBYT-11.5), c])*NS-PI) < .16*1.2]; mid = [c for n_, c in enumerate(mid) if n_ == 0 or c-mid[n_-1] > 3][:7]
    for n_, c in enumerate(mid[::2]):
        a = j(ODBYT-11.4); p = Go[a, c]; o_ = norma(G0[a, c]-O[a]); KM.append(rurka(krzywa([p, p+o_*2.2+T[a]*1.2, p+o_*(3.4+n_ % 2)+T[a]*(3.4+n_ % 2), p+o_*(3.8+n_ % 2)+T[a]*5.6], .7), [.62, .5, .55, .95][0:4] if False else np.interp(np.linspace(0, 1, len(krzywa([p, p+o_*2.2+T[a]*1.2, p+o_*(3.4+n_ % 2)+T[a]*(3.4+n_ % 2), p+o_*(3.8+n_ % 2)+T[a]*5.6], .7))), [0, .3, .7, .9, 1], [.7, .55, .7, 1., .5]), 8))
    B2('p-kieszonki-morgagniego', *lacz(KM), 'gruczol', cel=500, bl=.15, lt=1, p=3, widok=wd, sc=dict(sc(46), pokaz=[x for x in SC if 'sluzowka' not in x and 'wewn' not in x], ukryj=UK)); GK = [elipsoida(G2b[j(ODBYT+4.5), c]-T[j(ODBYT+4)]*1.2, (1.1, 1.1, 1.5), T[-1], 0) for c in range(4, m-3, 9)]; B2('p-gruczoly-kolodbytowe', *lacz(GK), 'gruczol', cel=400, bl=.2, lt=1, p=3, widok=[0, -24], sc=dict(sc(52), pokaz=[x for x in SC if 'sluzowka' not in x]))
    # zwieracz trzeci: pasma okrężne u podstaw fałdów
    TZ = []
    for hh, kd, g in ((70, 90, 1.7), (95, -90, 1.2), (47, -90, 1.)):
        k = np.radians(kd)+np.linspace(-1.75, 1.75, 25); k = k[(k % (2*PI) > 1.06) & (k % (2*PI) < 2*PI-1.06)]; a = j(nad(hh)); q = np.array([P[a]+(np.interp(x % (2*PI), K[a], R1[a])-1.)*(np.cos(x)*A[a]+np.sin(x)*B[a]) for x in k]); TZ.append(tasma(q, norma(q-P[a]), 4.2*g/1.3, 1.9*g/1.2, 6))
    B2('p-zwieracz-odbytu-trzeci', *lacz(TZ), 'miesien', cel=500, bl=.2, lt=1, p=3, widok=[10, 4], sc=dict(sc(90, [10, 4]), pokaz=['odb-otw-podluzna', 'odb-otw-zw-wewn', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']))
    # ————————————————— zwieracz zewnętrzny: trzy części jako pierścienie (całe i przecięte od przodu)
    def pierscien(a, b, r0, r1, otw=None, spl=1., wydl=0.):
        """pierścień mięśnia między s=a i s=b, od promienia r0 do r1; wydl – ciągnie się do kości guzicznej (tył) i środka krocza (przód)"""
        k = np.linspace(0, 2*PI, 41) if otw is None else np.linspace(otw, 2*PI-otw, 34); pp, t_, a_, b_ = oś(np.array([min((a+b)/2, LC)])); pp = pp[0]+t_[0]*max((a+b)/2-LC, 0); prz = np.linspace(0, 2*PI, 13); U = []
        for x in k: d_ = np.cos(x)*a_[0]+np.sin(x)*b_[0]; e = np.abs(np.cos(x))**10*wydl; rr = (r0(x)+r1(x))/2+e*.5; hr = (r1(x)-r0(x))/2+e*.5; hs = (b-a)/2*(1-.45*np.abs(np.cos(x))**12*(wydl > 0)); U.append([pp+d_*(rr+hr*np.sign(np.cos(y))*np.abs(np.cos(y))**.75)+t_[0]*hs*np.sign(np.sin(y))*np.abs(np.sin(y))**.75 for y in prz[:-1]])
        U = np.array(U); zam = otw is None
        if zam: U = U[:-1]; U2 = np.transpose(U, (1, 0, 2)); n_, m_ = U.shape[:2]; I = np.arange(n_*m_).reshape(n_, m_); J = np.roll(I, -1, 0); I2, J2 = np.roll(I, -1, 1), np.roll(J, -1, 1); v = U.reshape(-1, 3); t = np.concatenate([np.c_[I.ravel(), J.ravel(), J2.ravel()], np.c_[I.ravel(), J2.ravel(), I2.ravel()]]); t = t if objetosc(v-v.mean(0), t) > 0 else t[:, ::-1]; return v, t
        return (lambda q: zgrzej(q[0], q[1], 1e-3))(zamknij(U, True))
    rz = lambda x, a: float(np.interp(0, [0], [RS(np.array([a]))[0]]))+.5; Z3 = (('p-zw-zewn-gleboka', 'odb-otw-zz-1', -19.5, -13.2, 5.6, 0.), ('p-zw-zewn-powierzchowna', 'odb-otw-zz-2', -13., -6.4, 5.2, 7.5), ('p-zw-zewn-podskorna', 'odb-otw-zz-3', -6.2, -.6, 4.6, 0.)); szz = dict(mm=70, widok=[20, -14], ukryj=['p-dol-kulszowo-odbytniczy', 'p-odb-otoczenie']+E['CIEN'])
    for i, ob, a, b, g, wy in Z3:
        r0 = lambda x, a=a, b=b: rz(x, ODBYT+(a+b)/2); B2(i, *pierscien(ODBYT+a, ODBYT+b, r0, lambda x, g=g: r0(x)+g, None, 1., wy), 'miesien', cel=560, bl=.2, lt=0, p=4, widok=[20, -14], sc=szz); B2(ob, *pierscien(ODBYT+a, ODBYT+b, lambda x: 13.9, lambda x, g=g: 13.9+g, 1.16), 'miesien', i='p-zwieracz-odbytu-zewnetrzny', cel=420, bl=.2, lt=1, p=4, widok=wd, sc=sc(58))
    # ————————————————— pasma podłużne, zgięcia, granice, części
    for i, k0, w in (('p-odb-pasmo-przednie', 0., [6, 10]), ('p-odb-pasmo-tylne', PI, [176, 8])):
        q = np.linspace(ESI_K-1, ESI_K+38, 12); p_, n_ = na_pow(q, k0, .2); B2(i, *tasma(p_, n_, np.interp(q, [ESI_K, ESI_K+38], [11., 5.]), np.interp(q, [ESI_K, ESI_K+38], [1.5, .5]), 6), 'wiezadlo', cel=99999, bl=.1, lt=1, p=3, widok=w, sc=dict(mm=110, ukryj=E['CIEN']))
    def lo(i, a, b, w, mm, cel=360, **k): B2(i, *lata(a, b, od=.55, m=31, ds=2.), 'obszar', cel=cel, bl=.5, lt=1, p=3, widok=w, sc=dict(mm=mm, ukryj=E['CIEN'], **k))
    lo('p-odb-miedniczna', ESI_K+.5, MIE_K, [66, 4], 140, 520); lo('p-odb-kroczowa', MIE_K+.3, ODBYT-.3, [66, 0], 90, 240); lo('p-banka-odbytnicy', ODBYT-60, MIE_K-3, [40, 4], 110, 360)
    def li(i, a, b, k, w, mm, r=1.): q = np.linspace(a, b, 24); p_, _ = na_pow(q, k, .9); L_(i, p_, r, p=3, widok=w, sc=dict(mm=mm, ukryj=E['CIEN']))
    li('p-zgiecie-krzyzowe', ESI_K+6, ODBYT-40, PI, [86, 0], 130); li('p-zgiecie-kroczowe', ODBYT-40, ODBYT-13, 0., [86, 0], 100); li('p-wygiecia-boczne-odbytnicy', ESI_K+18, ODBYT-30, PI/2, [0, 4], 120, .8); li('p-wygiecia-boczne-odbytnicy', ESI_K+18, ODBYT-30, -PI/2, [0, 4], 120, .8)
    # granica otrzewnej: podkowa – z przodu ok. 7,5 cm nad odbytem, po bokach skośnie ku tyłowi do początku odbytnicy
    k = np.linspace(-2.62, 2.62, 41); q = np.interp(np.abs(k), [0, .5, 1.1, 1.9, 2.62], [nad(75), nad(77), nad(92), nad(130), ESI_K+1]); p_, _ = na_pow(q, k, .8); L_('p-granica-otrzewnej-odbytnicy', p_, .9, p=3, widok=[56, 10], sc=dict(mm=120, ukryj=E['CIEN']))
    kon, _, a_, b_ = [x[0] for x in oś(np.array([LC]))]; tt = np.linspace(0, 2*PI, 25); L_('p-odbyt', np.array([kon+T0[-1]*.6+8.2*(np.cos(x)*a_+np.sin(x)*b_) for x in tt]), .7, p=3, widok=[0, -40], sc=dict(mm=80, ukryj=E['CIEN'])); R.punkt('p-odbyt', 'S', kon+T0[-1]*.8, n=T0[-1], r=3.2, lt=1, p=3, widok=[0, -40])
    vs, ts_ = wczytaj('Skin'); SK = E['skora'] = Pw(vs, ts_); KA = []
    for x in np.radians(np.linspace(-28, 96, 24)): c0 = np.array([0, -28, 790.]); tr = SK.rzut(c0, [0, np.sin(x), -np.cos(x)]); KA.append(tr[0]+np.array([0, np.sin(x), -np.cos(x)])*.6 if len(tr) else None)
    KA = np.array([x for x in KA if x is not None and np.linalg.norm(x-c0) < 75]); L_('p-karb-odbytu', rowno(krzywa(KA, 1.), 3.), .9, p=3, widok=[180, -18], sc=dict(mm=130, ukryj=E['CIEN']))
    otoczenie(E)
def otoczenie(E):
    R, B2, L_ = E['R'], E['B2'], E['L_']; C = E['CIEN']; bz = lambda *n: wczytaj(list(n))
    # dźwigacz odbytu (baza: trzy części, obie strony)
    v, t = bz('Left iliococcygeus', 'Right iliococcygeus', 'Left pubococcygeus', 'Right pubococcygeus', 'Left puborectalis', 'Right puborectalis'); szm = dict(mm=110, widok=[36, 26], ukryj=C+['p-dol-kulszowo-odbytniczy']); B2('p-dzwigacz-odbytu', v, t, 'miesien', cel=2400, bl=.6, lt=1, p=3, widok=[36, 26], sc=szm)
    G = lambda s_, k_, od: na_pow([s_], [k_], od)[0][0]
    # mięsień odbytniczo-guziczny, odbytniczo-pęcherzowy, odbytniczo-cewkowy
    L = []
    for z in (-1, 1): a = np.array([z*3., -17.5, 795.]); b = G(MIE_K-14, PI+z*.34, .3); c = G(MIE_K-5, PI+z*.95, .5); L.append(tasma(krzywa([a, (a+b)/2+[0, -.5, -1.5], b, c], 1.2), [0, 0, 1.], [4.6, 3.4, 2.2], [1.5, 1.3, .7], 8))
    B2('p-m-odbytniczo-guziczny', *polacz(*L), 'miesien', cel=420, bl=.2, lt=1, p=3, widok=[112, 10], sc=dict(mm=80, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pelne=['kosc-krzyzowa'])); PE = Pw(*bz('Urinary bladder')); PR = Pw(*bz('Prostate')); L = []
    for z in (-1, 1): a = G(ODBYT-50, z*-.6, .2); b = PE.naj([a+[0, -14, 3]])[0][0]; L.append(tasma(krzywa([a, (a+b)/2+[z*1.5, 0, 1.5], b], 1.), [0, 0, 1.], [3.4, 2.6, 3.4], [1.2, 1.2, 1.], 8))
    PZ = ['p-odbytnica']; PM = ['pecherz-moczowy', 'prostata', 'pecherzyk-nasienny', 'cewka-moczowa']; spz = lambda mm, w: dict(mm=mm, widok=w, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-powiez-srodmiedniczna'], pelne=PM)
    B2('p-m-odbytniczo-pecherzowy', *polacz(*L), 'miesien', cel=360, bl=.2, lt=1, p=3, widok=[70, 12], sc=spz(85, [70, 12])); a = G(ODBYT-24, 0, .2); B2('p-m-odbytniczo-cewkowy', *tasma(krzywa([a, a+[0, -9, -1.5], [0, -66, 773.], [0, -80, 771.]], 1.), [0, 0, 1.], [5., 3.4, 2.6], [1.8, 1.6, 1.4], 8), 'miesien', cel=240, bl=.2, lt=1, p=3, widok=[80, 2], sc=spz(85, [80, 2]))
    # przegrody: płat między przednią ścianą odbytnicy a narządami przed nią
    s_ = np.linspace(ODBYT-62, ODBYT-22, 18); k_ = np.linspace(-1.02, 1.02, 15); SP = np.array([[G(a, b, 1.1) for b in k_] for a in s_]); dz = np.array([[0, -1., 0]]); prz = Pw(*bz('Urinary bladder', 'Prostate', 'Left seminal vesicle', 'Right seminal vesicle')); Q = SP.copy()
    for i in range(18):
        for j in range(15): h = prz.rzut(SP[i, j], [0, -1, 0]); d = np.linalg.norm(h[0]-SP[i, j]) if len(h) else 6.; Q[i, j] = SP[i, j]+np.array([0, -1., 0])*min(d*.5, 5.)
    Q = gf(Q, (1.4, 1.4, 0)); n = norma(np.cross(np.gradient(Q, axis=0), np.gradient(Q, axis=1))); B2('p-przegroda-odbytniczo-pecherzowa', *plyta(Q+n*.45, Q-n*.45), 'blona', cel=420, bl=.4, lt=1, p=3, widok=[60, 10], sc=spz(90, [60, 10])); Q = gf(SP[7:]+[0, -1.6, 0], (1., 1., 0)); n = norma(np.cross(np.gradient(Q, axis=0), np.gradient(Q, axis=1))); B2('p-przegroda-odbytniczo-pochwowa', *plyta(Q+n*.45, Q-n*.45), 'blona', cel=320, bl=.4, lt=1, p=3, widok=[60, 6], sc=dict(mm=90, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy']))
    # trójkąt na dnie pęcherza, powięź śródmiedniczna
    T3K = []
    for a in np.linspace(0, 1, 9):
        z = 797+a*13; T3K.append([(lambda h: h[0]+np.array([0, .7, 0]) if len(h) else np.array([x, -60, z]))(PE.rzut([x, -20, z], [0, -1, 0])) for x in np.linspace(-1, 1, 9)*(1.5+a*11)])
    B2('p-trojkat-odbytniczo-pecherzowy', *lata_g(np.array(T3K), 0, 9, 0, 9), 'obszar', cel=140, bl=.2, lt=1, p=3, widok=[166, 14], sc=dict(spz(80, [166, 14]), szklo=PZ))
    from scipy.spatial import ConvexHull; pts = np.vstack([bz('Prostate', 'Left seminal vesicle', 'Right seminal vesicle')[0], bz('Urinary bladder')[0], odcinek(ESI_K+30, MIE_K, 24, 2.)[0]]); PI2 = []
    v, t = zagesc(*bz('Urinary bladder'), 3.)[:2]; pts = np.vstack([pts, v])
    for z in np.linspace(776, 816, 11):
        q = pts[np.abs(pts[:, 2]-z) < 4][:, :2]; c = np.array([0, -58.]); H = ConvexHull(q); eq = H.equations; row = []
        for x in np.linspace(0, 2*PI, 40, endpoint=False): d = np.array([np.sin(x), -np.cos(x)]); den = eq[:, :2]@d; num = -(eq[:, 2]+eq[:, :2]@c); r = np.min(num[den > 1e-6]/den[den > 1e-6]); row.append([*(c+d*(r+1.8)), z])
        PI2.append(row)
    PI2 = np.array(PI2); PI2 = gf(PI2, (1.2, 0, 0)); PI2 = g1(PI2, 1.2, axis=1, mode='wrap'); PI2 = np.concatenate([PI2, PI2[:, :1]], 1); n = norma(np.cross(np.gradient(PI2, axis=0), np.gradient(PI2, axis=1))); B2('p-powiez-srodmiedniczna', *plyta(PI2+n*.4, PI2-n*.4), 'blona', cel=700, bl=.4, lt=1, p=3, widok=[60, 16], sc=dict(mm=110, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pelne=PM))
    # tłuszcz dołu kulszowo-odbytniczego: pod dźwigaczem, między zwieraczem a kością kulszową (woksele)
    S = Siatka3((6, -66, 750), (62, -2, 806), 1.5); X = S.punkty(); lev, _ = bz('Left iliococcygeus', 'Left pubococcygeus', 'Left puborectalis'); D = cKDTree(lev[:, :2]); d, i_ = D.query(X[..., :2].reshape(-1, 2), k=6); zl = lev[:, 2][i_].min(-1).reshape(X.shape[:3]); d = d[:, 0].reshape(X.shape[:3]); zl = np.where(d < 6, zl, np.minimum(zl+d*.6, 806)); sk = E['skora']
    F = np.maximum(X[..., 2]-(zl-2.), 0*X[..., 2]-50); pp, tt, aa, bb = oś(np.linspace(MIE_K-6, LC, 20)); F = np.maximum(F, 14.8-cKDTree(pp).query(X.reshape(-1, 3))[0].reshape(X.shape[:3])); K = np.zeros(X.shape[:3], bool)
    for n_ in ('Left hip bone', 'Left obturator internus', 'Left gluteus maximus', 'Sacrum'):
        try: K |= S.bryla(*wczytaj(n_))
        except KeyError: pass
    F = np.maximum(F, 1.6-S.odl(K)); F = np.maximum(F, 756.5+.12*np.abs(X[..., 1]+30)-X[..., 2]); F = np.maximum(F, X[..., 0]*.0+np.linalg.norm((X-[27, -32, 772])/[1.05, 1.25, 1.], axis=-1)-25); v, t = S.pow(gf(F, 1.1)); v, t = bez_okruchow(v, t, .3); print('dół kulszowo-odbytniczy', v.min(0).round(), v.max(0).round()); v = np.vstack([v, v*[-1, 1, 1]]); t = np.vstack([t, t[:, ::-1]+len(v)//2]); B2('p-dol-kulszowo-odbytniczy', v, t, 'tluszcz', cel=1100, bl=.8, lt=1, p=3, widok=[14, -14], sc=dict(mm=110, ukryj=C+['p-odb-otoczenie']))
    # sploty żylne: zewnętrzny z żył atlasu, wewnętrzny w słupach, kłębki u ich podstaw
    n_ = 0
    for c in json.load(open(T3+'/dane3d_zyly.json'))['e']:
        if c['i'] == 'z-splot-odbytniczy' and 1 <= (c.get('cz') or 0) <= 49:
            P = np.array(c['os'], float).reshape(-1, 3)/20; q = rowno(P, 5.) if dl(P)[-1] > 8 else P[[0, -1]]; R.naczynie('p-splot-odbytniczy-zewnetrzny', 'S', q, [.95, .95], 'z', lt=1, p=3, widok=[50, 6], sc=dict(mm=100, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-krezka-okreznicy-esowatej'])); n_ += 1
    scv = dict(mm=56, widok=[0, 2], ukryj=E['UKod'], pokaz=['odb-otw-podluzna', 'odb-otw-okrezna', 'odb-otw-zw-wewn', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']); KL = []
    for c in range(9):
        x = c*2*PI/9
        if np.cos(x) > .42: continue
        s_ = np.linspace(ODBYT-33, ODBYT-5, 24); pp, tt, aa, bb = oś(s_); dz = np.cos(x+.10*np.sin(s_*1.3+c))[:, None]*aa+np.sin(x+.10*np.sin(s_*1.3+c))[:, None]*bb; r = np.interp(s_, [ODBYT-33, ODBYT-28, ODBYT-5], [10.4, 8.6, 7.9]); q = pp+dz*r[:, None]; R.naczynie('p-splot-odbytniczy-wewnetrzny', 'S', q, [.5, .7, .8, .6], 'z', lt=1, p=3, widok=[0, 2], sc=scv)
        for u, rr in ((ODBYT-9.6, 1.5), (ODBYT-6.4, 1.35)): j = np.argmin(abs(s_-u)); R.naczynie('p-klebki-zylne', 'S', np.array([q[j]-tt[j]*1.7, q[j]-tt[j]*.9, q[j], q[j]+tt[j]*.9, q[j]+tt[j]*1.7]), [.45, rr*.9, rr, rr*.9, .45], 'z', lt=1, p=3, widok=[0, 2], sc=scv)
    for u in (ODBYT-12, ODBYT-4.6): pp, tt, aa, bb = [y[0] for y in oś(np.array([u]))]; x = np.linspace(1.2, 2*PI-1.2, 40); q = pp+(7.9+.35*np.sin(x*9))[:, None]*(np.cos(x)[:, None]*aa+np.sin(x)[:, None]*bb); R.naczynie('p-splot-odbytniczy-wewnetrzny', 'S', q, [.5, .5], 'z', lt=1, p=3, widok=[0, 2], sc=scv)
    # węzły odbytnicze, krzyżowe, podbrzuszne
    wz = lambda L: lacz([elipsoida(c, (r, r*.8, r*1.35), k, 1) for c, r, k in L]); g = np.random.default_rng(2)
    B2('p-wezly-odbytnicze', *wz([(G(ESI_K+a, k, 2.4), r, T0[-60]) for a, k, r in ((10, 2.7, 1.7), (17, 3.5, 2.), (26, 2.8, 1.8), (34, 3.45, 1.7), (44, 2.5, 1.6), (46, 3.8, 1.6), (58, .35, 1.4), (58, -.4, 1.4))]), 'wezel', cel=560, bl=.3, lt=1, p=3, widok=[120, 8], sc=dict(mm=120, ukryj=C)); SA = E['W']
    pz = lambda x, z: (lambda h: h[0]-np.array([0, 2.4, 0]) if len(h) else np.array([x, -14, z]))(SA.rzut([x, -120, z], [0, 1, 0])); B2('p-wezly-krzyzowe', *wz([(pz(x, z), r, (0, 0, 1)) for x, z, r in ((-13, 868, 2.), (14, 866, 2.1), (-15, 852, 1.9), (15, 850, 1.8), (-12, 836, 1.7), (12, 834, 1.8))]), 'wezel', cel=420, bl=.3, lt=1, p=3, widok=[0, 12], sc=dict(mm=120, ukryj=C+['p-krezka-okreznicy-esowatej'], szklo=['p-odbytnica', 'p-okreznica-esowata']))
    W_ = []; 
    for c in json.load(open(T3+'/dane3d.json'))['e']:
        if c['i'] == 't-biodrowa-wewnetrzna' and not c.get('cz'): P = np.array(c['os'], float).reshape(-1, 3)/20; W_ += [(P[int(f*(len(P)-1))]+np.array([np.sign(P[0, 0])*2.6*(-1)**k, -2.6, 0]), 2.1-.15*k, (0, .3, 1)) for k, f in enumerate((.25, .55, .85))]
    B2('p-wezly-podbrzuszne', *wz(W_), 'wezel', cel=420, bl=.3, lt=1, p=3, widok=[16, 14], sc=dict(mm=130, ukryj=C, szklo=['p-odbytnica', 'p-okreznica-esowata'])); print('węzłów podbrzusznych', len(W_))
