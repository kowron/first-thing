"""Odbytnica: model otwarty od przodu (ryc. 191), warstwy ściany, zwieracze, mięśnie, sploty żylne, otoczenie i otrzewna."""
from gr_cewa import *; from gr_popr import *; from gr_wnetrza import _g, lata_g, _ciagi; from nar_g import tasma, polacz, Pw, grubo; import json; PI = np.pi
def nad(h): """wysokość nad odbytem w książce [mm] → s na modelu"""; return ODBYT-(h*28/30 if h < 30 else 28+(h-30)*82/135)
def dodaj(E):
    R, B1, B2, L_, wid = E['R'], E['B1'], E['B2'], E['L_'], E['wid']; rg = np.random.default_rng(8)
    # ————————————————— model otwarty
    s0, s1 = ESI_K+13, ODBYT+7.5; s = np.arange(s0, s1+.01, .55); ns = len(s); P, T, A, B = oś(np.minimum(s, LC)); P = P+T*np.maximum(s-LC, 0)[:, None]; q_ = np.exp(-((s-MIE_K)/16.)**2)[:, None]; P = P*(1-q_)+np.stack([g1(P[:, i_], 15, mode='nearest') for i_ in range(3)], 1)*q_; T = np.gradient(P, axis=0); T = norma(np.stack([g1(T[:, i_], 16, mode='nearest') for i_ in range(3)], 1)); A = norma(A-T*(A*T).sum(1)[:, None]); B = np.cross(T, A);      # przekroje ustawione łagodnie – na wygięciach bocznych nie nachodzą na siebie
    hw = np.interp(s, [s0, s0+3, s0+12, ODBYT-40, ODBYT-24, ODBYT, s1], [.98, .98, .98, 1.0, 1.06, 1.14, 1.2]); m = 136; u = np.linspace(0, 1, m); K = hw[:, None]+(2*PI-2*hw[:, None])*u[None]; ss = s[:, None]
    fo = lambda k: np.concatenate([k, k[:, :1]], 1); Ro = R_zew(np.minimum(s, LC), KAT(180), False); q = K/(2*PI)*180; i = np.floor(q).astype(int) % 180; Ro = np.take_along_axis(fo(Ro), i, 1)*(1-(q-np.floor(q)))+np.take_along_axis(fo(Ro), i+1, 1)*(q-np.floor(q)); kan = sm(ODBYT-36, ODBYT-24, ss); Ro = np.maximum(Ro, 13.6)*kan+Ro*(1-kan); lej = sm(ODBYT+.5, s1, ss); Ro = Ro+lej*9.5      # lejek skóry
    tz = .95*(1-sm(ODBYT-3, ODBYT, ss)); tc = 1.15+2.3*sm(ODBYT-21, ODBYT-15, ss); tc = tc*(1-sm(ODBYT-2.4, ODBYT-.4, ss)); ts = 1.4; R1 = Ro-tz-.02; R2 = R1-tc-.02; _u = np.minimum(np.arange(m), np.arange(m)[::-1])/(m-1); brf = sm(.035, .2, _u)[None]      # przy brzegu rozcięcia fałdy łagodnie znikają
    WY = np.zeros_like(K); FO = {}
    for nid, hh, kd, H in (('p-fald-poprzeczny-gorny', 95, -90, 10.5), ('p-fald-kohlrauscha', 70, 90, 13.), ('p-fald-poprzeczny-dolny', 47, -90, 9.)):
        d = np.angle(np.exp(1j*(K-np.radians(kd)))); f = H*np.clip(np.cos(d*.62), 0, 1)**.5*np.exp(-np.abs((ss-nad(hh)-1.6*np.cos(d))/1.8)**2.2); f = f*brf; FO[nid] = f; WY = np.maximum(WY, f)
        tc = tc+(1.9 if H > 12 else 1.3)*np.clip(np.cos(d*.62), 0, 1)**.7*np.exp(-np.abs((ss-nad(hh))/3.2)**2.4)*brf      # grubsza okrężna u podstawy (zwieracz trzeci)
    R2 = R1-tc-.02
    # zmarszczki podłużne części miednicznej, słupy, fałdziki, pierścień, promieniste fałdy skóry
    zm = .55*np.abs(np.sin(K*4.5+.5*np.sin(ss/7.)))**3*(1-sm(ODBYT-34, ODBYT-28, ss))*sm(s0+4, s0+14, ss); NS = 9; fa = np.angle(np.exp(1j*(K*NS)))/NS; sz = np.interp(ss, [ODBYT-27, ODBYT-11], [.13, .20]); slup = np.interp(ss, [ODBYT-29, ODBYT-24, ODBYT-13, ODBYT-10.6, ODBYT-9], [0, 1.1, 2.7, 2.6, 0])*np.exp(-np.abs(fa/sz)**2.2)
    sv = ODBYT-10.4+1.5*(1-np.abs(fa)*NS/PI)-1.5*.0; fd = 2.2*np.exp(-np.abs((ss-(ODBYT-10.6)-1.7*(np.abs(fa)*NS/PI-1.))/.75)**2.2); zat = -.9*np.exp(-((ss-(ODBYT-13.4))/1.6)**2)*np.clip(np.abs(fa)*NS/PI, 0, 1)
    pier = 1.7*np.exp(-np.abs((ss-(ODBYT-5.2))/3.2)**2.6)+.45*np.abs(np.sin(K*13))**2*sm(ODBYT-9, ODBYT-5, ss)*(1-sm(ODBYT+1, ODBYT+3, ss)); prom = 1.2*np.abs(np.sin(K*10.5+.4*np.sin(ss)))**1.6*sm(ODBYT-1, ODBYT+2, ss)*(1-.6*sm(s1-3, s1, ss)); KS = 0; u2 = np.clip((np.arange(m)-KS)/(m-1-2*KS), 0, 1); br = sm(0, .04, u2)*sm(0, .04, 1-u2)
    W2 = (np.maximum(np.maximum(WY, zm), np.maximum(np.maximum(slup, fd), 0)+zat*(slup < .5))+pier+prom)*br[None]; tp = .5; R2p = R2-tp; R3 = np.maximum(R2-ts-W2, 1.2); f = lambda R_: P[:, None]+R_[..., None]*(np.cos(K)[..., None]*A[:, None]+np.sin(K)[..., None]*B[:, None]); G0, G1, G1b, G2, G2b, G3 = f(Ro), f(Ro-tz), f(R1), f(R2+.02), f(R2), f(R3); GP, GPb, GZ, GZb = f(R2p+.02), f(R2p), f(Ro+.9), f(Ro+.15)
    j = lambda x: int(np.argmin(abs(s-x))); jz, jk, jw0, jl = j(ODBYT-1.2), j(ODBYT-.6), j(ODBYT-20), j(ODBYT-10)
    wd = [0, 8]; UK = ['p-odbytnica', 'p-odb-pasmo-przednie', 'p-odb-pasmo-tylne', 'p-zwieracz-odbytu-zewnetrzny', 'p-zw-zewn-podskorna', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-gleboka', 'p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-odb-otoczenie', 'p-m-odbytniczo-pecherzowy', 'p-m-odbytniczo-cewkowy', 'p-m-odbytniczo-guziczny', 'p-okreznica-esowata', 'p-splot-odbytniczy-zewnetrzny', 'p-odb-miedniczna', 'p-odb-kroczowa', 'p-banka-odbytnicy', 'p-zgiecie-krzyzowe', 'p-zgiecie-kroczowe', 'p-wygiecia-boczne-odbytnicy', 'p-odbyt', 'p-karb-odbytu', 'p-krezka-okreznicy-esowatej', 'p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa', 'p-przyczepki-sieciowe']+E['CIEN']
    SC = ['odb-otw-sluz-brzeg', 'odb-otw-zewn', 'odb-otw-podsluz', 'odb-otw-podluzna', 'odb-otw-okrezna', 'odb-otw-zw-wewn', 'odb-otw-sluzowka', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']; sc = lambda mm, w=wd, **k: dict(mm=mm, widok=w, ukryj=UK, pokaz=SC, **k); E['scOd'] = sc; E['UKod'] = UK; E['SCod'] = SC
    # warstwy zdjęte schodkami przy brzegach rozcięcia: im bliżej światła, tym dalej ku przodowi sięga warstwa – z przodu widać wszystkie po kolei
    C3, C2, C1, C0 = 4, 8, 13, 18; JZ = j(MIE_K-3); w_ = lambda G, a: G[:, a:m-a]
    B2('odb-otw-zewn', *plyta(w_(GZ, C0)[:JZ], w_(GZb, C0)[:JZ]), 'blona', i='p-odb-zewnetrzna', cel=560, bl=.12, lt=1, p=3, widok=wd, sc=sc(104)); B2('odb-otw-podluzna', *plyta(w_(G0, C1)[:jz], w_(G1, C1)[:jz]), 'miesien', i='p-odb-warstwa-podluzna', cel=850, bl=.3, lt=1, p=3, widok=wd, sc=sc(104)); B2('odb-otw-okrezna', *plyta(w_(G1b, C2)[:jw0+1], w_(G2, C2)[:jw0+1]), 'miesien', i='p-odb-warstwa-okrezna', cel=1200, bl=.12, lt=1, p=3, widok=wd, sc=sc(104)); B2('odb-otw-zw-wewn', *plyta(w_(G1b, C2)[jw0:jk], w_(G2, C2)[jw0:jk]), 'miesien', i='p-zwieracz-odbytu-wewnetrzny', cel=420, bl=.25, lt=1, p=3, widok=wd, sc=sc(58)); B2('odb-otw-podsluz', *plyta(w_(G2b, C3)[:jk], w_(GP, C3)[:jk]), 'tluszcz', i='p-odb-podsluzowa', cel=950, bl=.15, lt=1, p=3, widok=wd, sc=sc(104)); B2('odb-otw-sluzowka', *plyta(GPb, G3), 'sluzowka', i='p-odb-wnetrze', cel=5400, bl=.16, lt=1, p=3, widok=wd, sc=sc(104))
    def schodek(i, G, a, b, j0, j1, od=.35, cel=230, mm=104, bar='obszar', ob=None):
        # pas warstwy odsłonięty po obu stronach rozcięcia – świeci po wyborze
        L = []
        for c0, c1 in ((a, b), (m-1-b, m-1-a)): v, t = od_osi(*lata_g(G, j0, j1, c0, c1+1), P); L.append((v+normalne(v, t)*od, t))
        B2(ob or i+'-lata', *lacz(L), bar, i=i, cel=cel, bl=.12, lt=1, p=3, widok=wd, sc=sc(mm))
    schodek('p-odb-zewnetrzna', GZ, C0, C0+7, 0, JZ); schodek('p-odb-warstwa-podluzna', G0, C1, C0, 0, jz); schodek('p-odb-warstwa-okrezna', G1b, C2, C1, 0, jw0+1); schodek('p-zwieracz-odbytu-wewnetrzny', G1b, C2, C1, jw0, jk, cel=140, mm=58); schodek('p-odb-podsluzowa', G2b, C3, C2, 0, jk); schodek('p-odb-sluzowa', GPb, 0, C3, 0, jk, od=.12, bar='sluzowka', ob='odb-otw-sluz-brzeg')
    v, t = ku_srodkowi(*lata_g(G3, 0, ns, 0, m), P); B2('p-odb-sluzowa', v+normalne(v, t)*.6, t, 'obszar', cel=1300, bl=.5, lt=1, p=3, widok=wd, sc=sc(104))
    Go = f(np.maximum(R3-.6, .9)); fg = PowG(G3[:, KS:m-KS], s, K[:, KS:m-KS]); O = P
    def lt(i, F, cel, mm, w=wd, od_=0): a, b = lata_g(f(np.maximum(R3-od_, .9)) if np.any(od_) else Go, 0, ns, KS+1, m-KS-1); a, b = przytnij(a, b, np.asarray(np.broadcast_to(F, K.shape), float)[:, KS+1:m-KS-1].ravel()); n_ = normalne(a, b); k_ = O[cKDTree(O).query(a)[1]]-a; b = b if (n_*k_).sum() > 0 else b[:, ::-1]; B2(i, a, b, 'obszar', cel=cel, bl=.25, lt=1, p=3, widok=w, sc=sc(mm, w))
    def lp(i, S_, K_, cel, mm, w=wd, od=.7): B2(i, *lata_p(fg, S_, K_, od, P), 'obszar', cel=cel, bl=.2, lt=1, p=3, widok=w, sc=sc(mm, w))
    k_br = lambda s_: (np.interp(s_, s, K[:, KS])+.05, np.interp(s_, s, K[:, m-1-KS])-.05)
    for i, hh, kd, w in (('p-fald-poprzeczny-gorny', 95, 270, [-14, -4]), ('p-fald-kohlrauscha', 70, 90, [14, 2]), ('p-fald-poprzeczny-dolny', 47, 270, [-14, 4])):
        a, b = k_br(nad(hh)); a, b = max(a, np.radians(kd-128)), min(b, np.radians(kd+128)); k = np.linspace(a, b, 41); S_, K_ = soczewka(k, 2.7, nad(hh)+1.6*np.cos(k-np.radians(kd)), 9, .55); lp(i, S_, K_, 520, 80, w)
    lt('p-slupy-odbytnicze', slup-.2, 1500, 46, od_=-.3+.95*np.clip((slup-.2)/.7, 0, 1)**.7); lt('p-zatoki-odbytnicze', np.where((ss > ODBYT-15.4) & (ss < ODBYT-11.), .5-slup, -1.), 500, 46); a, b = k_br(ODBYT-11); k = np.linspace(a, b, 73); x_ = np.abs(np.angle(np.exp(1j*k*NS)))/PI; lp('p-faldziki-polksiezycowate', (ODBYT-10.6+1.7*(x_-1.))[None]+np.linspace(-1.05, 1.05, 5)[:, None], np.broadcast_to(k, (5, 73)), 480, 46, od=.45)
    gr_ = lambda a, b: np.minimum(ss-(ODBYT+a), (ODBYT+b)-ss); lt('p-pas-faldow-odbytniczych', gr_(-26.6, -10), 460, 52); lt('p-pas-posredni', gr_(-9.4, -.6), 420, 46); a, b = k_br(ODBYT+4); S_ = np.linspace(ODBYT+.2, ODBYT+7.2, 9); lp('p-pas-skorny', np.broadcast_to(S_[:, None], (9, 49)), np.broadcast_to(np.linspace(a, b, 49), (9, 49)), 700, 52, [0, -24], .75); lt('p-faldy-kolodbytowe', np.where(ss > ODBYT+.6, prom-.62, -1), 480, 52, [0, -30])
    ln = lambda js, od=0., co=2: np.array([G3[a, c]+(O[a]-G3[a, c])/np.linalg.norm(O[a]-G3[a, c])*(.3+od) for a, c in js])
    L_('p-linia-zazebiona', ln([(j(ODBYT-27+(1.1 if (c//3) % 2 else -1.1)), c) for c in range(KS+1, m-KS-1, 3)]), .35, p=3, widok=wd, sc=sc(56)); S_ = np.linspace(ODBYT-8.4, ODBYT-2., 9); a, b = k_br(ODBYT-5); lp('p-pierscien-odbytniczy', np.broadcast_to(S_[:, None], (9, 61)), np.broadcast_to(np.linspace(a, b, 61), (9, 61)), 760, 46, od=.55)
    # kieszonki Morgagniego i gruczoły kołoodbytowe
    KM = []; dol = [c for c in range(KS+4, m-KS-4)]; mid = [c for c in dol if abs(abs(fa[j(ODBYT-11.5), c])*NS-PI) < .16*1.2]; mid = [c for n_, c in enumerate(mid) if n_ == 0 or c-mid[n_-1] > 3][:7]
    for n_, c in enumerate(mid[::2]):
        a = j(ODBYT-11.4); p = Go[a, c]; o_ = norma(G0[a, c]-O[a]); KM.append(rurka(krzywa([p, p+o_*2.2+T[a]*1.2, p+o_*(3.4+n_ % 2)+T[a]*(3.4+n_ % 2), p+o_*(3.8+n_ % 2)+T[a]*5.6], .7), [.62, .5, .55, .95][0:4] if False else np.interp(np.linspace(0, 1, len(krzywa([p, p+o_*2.2+T[a]*1.2, p+o_*(3.4+n_ % 2)+T[a]*(3.4+n_ % 2), p+o_*(3.8+n_ % 2)+T[a]*5.6], .7))), [0, .3, .7, .9, 1], [.7, .55, .7, 1., .5]), 8))
    lt('p-kieszonki-morgagniego', np.minimum(1.5-np.abs(ss-(ODBYT-12.1)), (.30-np.abs(np.abs(fa)*NS/PI-1))*4), 300, 40, od_=.5);      # wejścia do kieszonek na dnie zatok, tuż nad fałdzikami, na błonie śluzowej
    GK = [elipsoida(G3[j(ODBYT+4.4+.9*(-1)**q_), c]+T[-1]*.25, (1.15, 1.15, .7), T[-1], 1) for q_, c in enumerate(range(KS+5, m-KS-2, 15))]; B2('p-gruczoly-kolodbytowe', *lacz(GK), 'gruczol', cel=99999, bl=.2, lt=1, p=3, widok=[0, -34], sc=sc(52, [0, -34]))
    # zwieracz trzeci: zgrubienie warstwy okrężnej u podstaw fałdów poprzecznych (na modelu bez błony śluzowej)
    fm = PowG(G2[:, C2:m-C2], s, K[:, C2:m-C2]); TZ = []
    for hh, kd in ((95, 270), (70, 90), (47, 270)): a, b = np.interp(nad(hh), s, K[:, C2])+.03, np.interp(nad(hh), s, K[:, m-1-C2])-.03; k = np.linspace(max(a, np.radians(kd-125)), min(b, np.radians(kd+125)), 33); S_, K_ = soczewka(k, 4.6 if hh == 70 else 3.8, nad(hh), 9, .5); TZ.append(lata_p(fm, S_, K_, .4, P))
    BEZ_SL = ['odb-otw-podluzna', 'odb-otw-okrezna', 'odb-otw-zw-wewn', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']; B2('p-zwieracz-odbytu-trzeci', *lacz(TZ), 'obszar', cel=900, bl=.2, lt=1, p=3, widok=[10, 4], sc=dict(sc(90, [10, 4]), pokaz=BEZ_SL))
    # ————————————————— zwieracz zewnętrzny: trzy części jedna nad drugą, bez przerw (IV 403)
    Z3 = (('p-zw-zewn-gleboka', 'odb-otw-zz-1', -20.5, -13.6), ('p-zw-zewn-powierzchowna', 'odb-otw-zz-2', -13.5, -5.9), ('p-zw-zewn-podskorna', 'odb-otw-zz-3', -5.8, -.2)); szz = dict(mm=70, widok=[38, -10], ukryj=['p-dol-kulszowo-odbytniczy']+E['CIEN']); prof = lambda hs, g, m=14: owalny(g/2, hs, m, 4.5)
    def pierscien(a, b, r0, g, otw=None):
        s_ = ODBYT+(a+b)/2; pp, t_, a_, b_ = [x[0] for x in oś(np.array([s_]))]; k = KAT(48) if otw is None else np.linspace(otw, 2*PI-otw, 21); e = np.cos(k)[:, None]*a_+np.sin(k)[:, None]*b_; q = prof((b-a)/2, g, 14 if otw is None else 12); U = pp+e[:, None]*(r0+g/2+q[None, :, :1])+t_*q[None, :, 1:]
        if otw is not None: return zamknij(U, True)
        I = np.arange(U.shape[0]*U.shape[1]).reshape(U.shape[:2]); J = np.roll(I, -1, 0); I2, J2 = np.roll(I, -1, 1), np.roll(J, -1, 1); v = U.reshape(-1, 3); t = np.concatenate([np.c_[I.ravel(), J.ravel(), J2.ravel()], np.c_[I.ravel(), J2.ravel(), I2.ravel()]]); return v, (t if objetosc(v-v.mean(0), t) > 0 else t[:, ::-1])
    rk = float(R_zew(np.array([ODBYT-10]), KAT(24)).mean()); KG = np.array([-.6, -16.5, 785.]); s2 = ODBYT-9.7; p2, t2, a2, b2 = [x[0] for x in oś(np.array([s2]))]; SK_ = p2+a2*(rk+19.)+t2*1.5; E['srodek_krocza'] = SK_      # koniec kości guzicznej, środek ścięgnisty krocza
    for i, ob, a, b in Z3:
        if 'powierz' not in i: v, t = pierscien(a, b, rk+.7, 7.2 if 'gleb' in i else 6.4)
        else:      # połowa prawa i lewa: od kości guzicznej po bokach odbytu do środka ścięgnistego krocza
            L = []
            for z_ in (1, -1):
                k = np.linspace(PI*.90, PI*.10, 17)*z_; Q = np.vstack([[KG+[z_*1.6, -2.5, -4.5]], p2+(np.cos(k)[:, None]*a2+np.sin(k)[:, None]*b2)*(rk+4.6), [SK_+[z_*1.5, 1.5, 0]]]); C_ = krzywa(Q, 1.4); u_ = dl(C_)/dl(C_)[-1]; g = np.interp(u_, [0, .14, .3, .7, .86, 1], [3.6, 5.6, 7.8, 7.8, 5.6, 3.8]); h_ = np.interp(u_, [0, .16, .3, .7, .84, 1], [5., 6.6, 7.6, 7.6, 6.6, 5.]); up = -t2*np.ones((len(C_), 1)); L.append(pas_z_osi(C_, g, h_, up, 4.))
            v, t = lacz(L)
        B2(i, v, t, 'miesien', cel=620, bl=.25, sw=1, lt=0, p=4, widok=[38, -10], sc=szz); B2(ob, *pierscien(a, b, 14.2, 7.4 if 'gleb' in i else 8. if 'pow' in i else 6.8, 1.36), 'miesien', i='p-zwieracz-odbytu-zewnetrzny', cel=99999, bl=.1, lt=1, p=4, widok=wd, sc=sc(58))
    # włókna części podskórnej krzyżują się przed odbytem i za nim
    pp, t_, a_, b_ = [x[0] for x in oś(np.array([ODBYT-1.6]))]; L = []
    for z_ in (1, -1):
        for kon_ in (0., PI):
            k = np.linspace(kon_+z_*.95, kon_-z_*.22, 9); r = np.interp(np.linspace(0, 1, 9), [0, .55, 1], [rk+5., rk+6.6, rk+11.5]); L.append(pas_z_osi(krzywa(pp+(np.cos(k)[:, None]*a_+np.sin(k)[:, None]*b_)*r[:, None]+t_*np.linspace(0, .9, 9)[:, None]*z_*.7, 1.3), 3.2, 1.7, t_, 2.6))
    B2('zw-podskorna-skrzyzowanie', *lacz(L), 'miesien', sw=1, i='p-zw-zewn-podskorna', cel=420, bl=.2, lt=0, p=4, widok=[38, -10], sc=szz)
    C_ = krzywa([KG+[0, .5, .5], (KG+p2-a2*(rk+4))/2+[0, 1.5, -2.], p2-a2*(rk+6.2)], 1.2); B2('p-wiezadlo-odbytowo-guziczne', *pas_z_osi(C_, np.linspace(5.5, 8, len(C_)), 2.6, [0, -.5, .8]), 'wiezadlo', cel=160, bl=.2, lt=1, p=3, widok=[120, -12], sc=dict(szz, widok=[120, -12], pokaz=['p-srodek-sciegnisty-krocza'], widac=['p-srodek-sciegnisty-krocza'], pelne=['kosc-krzyzowa'])); B2('p-srodek-sciegnisty-krocza', *elipsoida(SK_, (6.2, 3., 3.9), (0, 0, 1), 2), 'wiezadlo', cel=240, bl=.3, lt=1, p=3, widok=[38, -10], sc=dict(szz, pokaz=['p-wiezadlo-odbytowo-guziczne'], widac=['p-wiezadlo-odbytowo-guziczne'])); E['szz'] = szz
    for i in ('p-zw-zewn-gleboka', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-podskorna'): R.scena(i, **dict(szz, pokaz=['p-wiezadlo-odbytowo-guziczne', 'p-srodek-sciegnisty-krocza'], widac=['p-wiezadlo-odbytowo-guziczne', 'p-srodek-sciegnisty-krocza'], pelne=['kosc-krzyzowa']))
    # mięsień marszczący skórę odbytu: pasma warstwy podłużnej do skóry wokół odbytu
    L = []
    for c in range(16): x = 2*PI*c/16; e = np.cos(x)*a_+np.sin(x)*b_; p0, t0_, _, _ = [y[0] for y in oś(np.array([ODBYT-7.]))]; L.append(pas_z_osi(krzywa([p0+e*(rk+.6), pp+e*(rk+.9), pp+t_*2.6+e*(rk+4.), pp+t_*3.6+e*(rk+10.5)], 1.6), 1.15, .8, e, 2.4))
    B2('p-m-marszczacy-skore-odbytu', *lacz(L), 'miesien', cel=99999, bl=.1, lt=1, p=3, widok=[24, -34], sc=dict(mm=64, widok=[24, -34], ukryj=['p-dol-kulszowo-odbytniczy', 'p-zwieracz-odbytu-zewnetrzny', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-gleboka', 'p-zw-zewn-podskorna']+E['CIEN']))
    # ————————————————— pasma podłużne, zgięcia, granice, części
    for i, k0, w in (('p-odb-pasmo-przednie', 0., [6, 10]), ('p-odb-pasmo-tylne', PI, [176, 8])):
        q = np.linspace(ESI_K+(5 if k0 == 0 else -1), ESI_K+38, 12); p_, n_ = na_pow(q, k0, .2); B2(i, *tasma(p_, n_, np.interp(q, [ESI_K, ESI_K+38], [11., 5.]), np.interp(q, [ESI_K, ESI_K+38], [1.5, .5]), 6), 'wiezadlo', cel=99999, bl=.1, lt=1, p=3, widok=w, sc=dict(mm=110, ukryj=E['CIEN']))
    def lo(i, a, b, w, mm, cel=360, **k): B2(i, *lata(a, b, od=1., m=31, ds=2.), 'obszar', cel=cel, bl=.5, lt=1, p=3, widok=w, sc=dict(mm=mm, ukryj=E['CIEN'], **k))
    lo('p-odb-miedniczna', ESI_K+.5, MIE_K, [66, 4], 140, 520); lo('p-odb-kroczowa', MIE_K+.3, ODBYT-.3, [66, 0], 90, 240); lo('p-banka-odbytnicy', ODBYT-60, MIE_K-3, [40, 4], 110, 360)
    def li(i, a, b, k, w, mm, r=1.): q = np.linspace(a, b, 24); p_, _ = na_pow(q, k, .9); L_(i, p_, r, p=3, widok=w, sc=dict(mm=mm, ukryj=E['CIEN']))
    li('p-zgiecie-krzyzowe', ESI_K+6, ODBYT-40, PI, [86, 0], 130); li('p-zgiecie-kroczowe', ODBYT-40, ODBYT-13, 0., [86, 0], 100); li('p-wygiecia-boczne-odbytnicy', ESI_K+18, ODBYT-30, PI/2, [0, 4], 120, .8); li('p-wygiecia-boczne-odbytnicy', ESI_K+18, ODBYT-30, -PI/2, [0, 4], 120, .8)
    # granica otrzewnej: podkowa – z przodu ok. 7,5 cm nad odbytem, po bokach skośnie ku tyłowi do początku odbytnicy
    k = np.linspace(-2.62, 2.62, 41); q = np.interp(np.abs(k), [0, .5, 1.1, 1.9, 2.62], [nad(75), nad(77), nad(92), nad(130), ESI_K+1]); p_, _ = na_pow(q, k, .8); L_('p-granica-otrzewnej-odbytnicy', p_, .9, p=3, widok=[56, 10], sc=dict(mm=120, ukryj=E['CIEN']))
    kon, _, a_, b_ = [x[0] for x in oś(np.array([LC]))]; tt = np.linspace(0, 2*PI, 25); L_('p-odbyt', np.array([kon+T0[-1]*.6+8.2*(np.cos(x)*a_+np.sin(x)*b_) for x in tt]), .7, p=3, widok=[0, -40], sc=dict(mm=80, ukryj=E['CIEN'])); R.punkt('p-odbyt', 'S', kon+T0[-1]*.8, n=T0[-1], r=3.2, lt=1, p=3, widok=[0, -40])
    vs, ts_ = wczytaj('Skin'); SK = E['skora'] = Pw(vs, ts_); KA = []
    # pośladki: skóra od tyłu i od dołu; w szczelinie między nimi leży odbyt (s. 295–296)
    vp, tp_ = vs-normalne(vs, ts_)*0, ts_; F = np.minimum.reduce([102-np.abs(vp[:, 0]), vp[:, 1]+60, vp[:, 2]-738, 885-vp[:, 2], np.hypot(np.hypot(vp[:, 0], vp[:, 1]+25.5), vp[:, 2]-753.5)-8.]);  vp, tp_ = przytnij(vp, tp_, F); vp, tp_ = bez_okruchow(vp, tp_, .3); B2('posladki', vp, tp_, 'wiezadlo', cel=1300, bl=.8, tlo=1)
    for y0, z0 in ((-34, 748), (-30, 751), (-24, 754.5), (-18, 757.5), (-12, 761), (-4, 766), (3, 772), (9, 780), (14, 790), (19, 801), (24, 812), (27, 822)):
        q = SK.m.vertices; d_ = np.abs(q[:, 0])+np.hypot(q[:, 1]-y0, q[:, 2]-z0)*1.; k_ = d_ < d_.min()+5; KA.append([0, *q[k_][:, 1:].mean(0)])
    KA = krzywa(np.array(KA), 1.5); KA = np.stack([g1(KA[:, i_], 4, mode='nearest') for i_ in range(3)], 1); KA[:, 0] = 0; E['karb'] = KA; dk = norma(np.stack([0*KA[:, 0], np.gradient(KA[:, 2]), -np.gradient(KA[:, 1])], 1)); dk = dk if dk[len(dk)//2, 1] > 0 else -dk; L_('p-karb-odbytu', KA+dk*1.2, 1.1, p=3, widok=[172, -8]); print('karb', KA[0].round(), KA[-1].round())
    E['odbyt_sc'] = dict(mm=80, ukryj=E['CIEN'])
    otoczenie(E)
def otoczenie(E):
    R, B2, L_ = E['R'], E['B2'], E['L_']; C = E['CIEN']; bz = lambda *n: wczytaj(list(n))
    from siatki import ladna; from nar_g import tnij; pv, pt = ladna(*bz('Urinary bladder'), 3.5, .8); szp = dict(mm=120, widok=[60, 10], ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'])
    def S2(ob, i, v, t, bar, cel, **k): B2(ob, v, t, bar, i=i, cel=cel, bl=.6, lt=1, p=3, widok=[66, 8], sc=szp, **k)
    # sąsiedzi z przodu: pęcherz, gruczoł krokowy przy jego szyi, pęcherzyki nasienne, nasieniowody, cewka z opuszką; u kobiety macica i pochwa
    kr, kt_ = ladna(*bz('Prostate'), 3., .6); kr = (kr-[0, 0, 772])*[1, 1, 1.32]+[0, 0, 772]; ND = []
    for z_ in (1, -1): Q = krzywa([(z_*40, -100, 834), (z_*33, -82, 834), (z_*22, -63, 828), (z_*17, -55.5, 820), (z_*13.5, -54.5, 810), (z_*7.5, -57.5, 802.5), (z_*3, -64, 797), (z_*1.4, -71, 792)], 1.6); ND.append(rurka(Q, np.interp(np.linspace(0, 1, len(Q)), [0, .55, .85, 1], [1.5, 1.6, 2.6, 1.3]), 8))
    S2('sasiad-pecherz', 'p-odb-s-pecherz', pv, pt, 'warga', 420); S2('sasiad-krokowy', 'p-odb-s-krokowy', *lacz([(kr, kt_), ladna(*bz('Left seminal vesicle', 'Right seminal vesicle'), 3., .6)]+ND), 'gruczol', 900)
    CW = krzywa([(0, -83, 792), (0, -82, 782), (0, -81.5, 772), (0, -82, 764), (0, -88, 758), (0, -98, 757), (0, -110, 760)], 1.5); OP = krzywa([(0, -76.5, 763), (0, -82, 758.5), (0, -92, 754.5), (0, -104, 756), (0, -114, 760)], 1.5); S2('sasiad-cewka', 'p-odb-s-cewka', *lacz([rurka(CW, np.full(len(CW), 2.6), 10), rurka(OP, np.interp(np.linspace(0, 1, len(OP)), [0, .1, .3, .7, 1], [2.5, 6.5, 8.2, 6.6, 5.6]), 12)]), 'warga', 460)
    ZN = np.load(T3+'/cialo/zenskie.npz'); S2('sasiad-pochwa', 'p-odb-s-macica', *lacz([((lambda x: (x-x.mean(0))*q_+x.mean(0))(ZN[k+'_S_v'].astype(float)), ZN[k+'_S_t'].astype('i8')) for k, q_ in (('pochwa', 1.), ('szyjka-macicy', 1.05), ('macica-trzon', 1.02))]), 'warga', 760)
    gv, gt = ladna(*bz('Left coccygeus'), 2.5, .6); gv, gt = lacz([(gv, gt), (gv*[-1, 1, 1], gt[:, ::-1])]); S2('sasiad-guziczny', 'p-odb-s-guziczny', gv, gt, 'miesien', 420); SM = ['sasiad-pecherz', 'sasiad-krokowy', 'sasiad-cewka']; E['SM'] = SM
    # dźwigacz odbytu: lejek od ściany miednicy do granicy części miednicznej i kroczowej; z przodu wrota dźwigacza (IV 400–402)
    lv = np.vstack([bz('Left iliococcygeus', 'Left pubococcygeus', 'Left puborectalis')[0], bz('Right iliococcygeus', 'Right pubococcygeus', 'Right puborectalis')[0]*[-1, 1, 1]]); c0, t0, a0, b0 = [x[0] for x in oś(np.array([MIE_K+4.]))]; rl = float(R_zew(np.array([MIE_K+4.]), KAT(24)).mean())+1.; FI = np.radians(np.linspace(27, 180, 30)); br_z = []
    kl = np.degrees(np.arctan2(lv[:, 0], -(lv[:, 1]-c0[1]))); rl_ = np.hypot(lv[:, 0], lv[:, 1]-c0[1])
    for x in np.degrees(FI): q = np.abs(kl-x) < 7; w = lv[q][np.argsort(-rl_[q])[:max(4, int(q.sum()*.02))]]; br_z.append([np.median(rl_[q][np.argsort(-rl_[q])[:max(4, int(q.sum()*.02))]]), np.median(w[:, 2])])
    br_z = np.array(br_z); br_z = np.stack([g1(br_z[:, 0], 1.6, mode='nearest'), g1(br_z[:, 1], 1.6, mode='nearest')], 1); u = np.linspace(0, 1, 11); LE = []
    for z_ in (1, -1):
        G_ = np.zeros((len(FI), 11, 3))
        for n_, (x, (ro, zo)) in enumerate(zip(FI, br_z)): zew = np.array([z_*np.sin(x)*ro, c0[1]-np.cos(x)*ro, zo]); we = c0+rl*(np.cos(x)*a0+z_*np.sin(x)*b0); G_[n_] = zew[None]*(1-u[:, None])+we[None]*u[:, None]-np.array([0, 0, 1.])*(np.sin(PI*u)**1.*ro*.10)[:, None]; G_[n_, -1] = we+t0*3.2
        n__ = norma(np.cross(np.gradient(G_, axis=0), np.gradient(G_, axis=1))); gr = np.interp(u, [0, .6, 1], [.6, 1.1, 1.9])[None, :, None]; LE.append(plyta(G_+n__*gr, G_-n__*gr))
    print('dźwigacz: brzeg', br_z[::6].round().tolist()); szm = dict(mm=120, widok=[34, 34], ukryj=C+['p-dol-kulszowo-odbytniczy']); B2('p-dzwigacz-odbytu', *lacz(LE), 'miesien', cel=1500, bl=.6, sw=1, lt=1, p=3, widok=[34, 34], sc=szm)
    G = lambda s_, k_, od: na_pow([s_], [k_], od)[0][0]
    # mięsień odbytniczo-guziczny, odbytniczo-pęcherzowy, odbytniczo-cewkowy
    L = []
    for z in (-1, 1): a = np.array([z*3., -17.5, 795.]); b = G(MIE_K-14, PI+z*.34, .3); c = G(MIE_K-5, PI+z*.95, .5); L.append(tasma(krzywa([a, (a+b)/2+[0, -.5, -1.5], b, c], 1.2), [z*.95, 0, .35], [6.5, 6., 4.], [1.8, 1.5, .8], 8))
    B2('p-m-odbytniczo-guziczny', *polacz(*L), 'miesien', cel=420, bl=.2, lt=1, p=3, widok=[112, 10], sc=dict(mm=80, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pelne=['kosc-krzyzowa'], pokaz=['p-wiezadlo-krzyzowo-guziczne-przednie'], widac=['p-wiezadlo-krzyzowo-guziczne-przednie'])); KR = Pw(*bz('Sacrum')); W_ = []
    for z__ in np.linspace(824, 787, 14): h = KR.rzut([0, -70, z__], [0, 1, 0]); W_.append(h[0]+np.array([0, -.7, 0]) if len(h) else None)
    W_ = np.array([x for x in W_ if x is not None]); W_ = np.stack([g1(W_[:, i_], 1.2, mode='nearest') for i_ in range(3)], 1); B2('p-wiezadlo-krzyzowo-guziczne-przednie', *tasma(W_, np.tile([0, -1., 0], (len(W_), 1)), np.linspace(9, 5.5, len(W_)), 1.4, 6), 'wiezadlo', cel=170, bl=.2, lt=1, p=3, widok=[100, 6], sc=dict(mm=80, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pelne=['kosc-krzyzowa'], pokaz=['p-m-odbytniczo-guziczny'], widac=['p-m-odbytniczo-guziczny'])); PE = Pw(*bz('Urinary bladder')); PR = Pw(*bz('Prostate')); L = []
    for z in (-1, 1): a = G(ODBYT-50, z*-.6, .2); b = PE.naj([a+[0, -14, 3]])[0][0]; L.append(tasma(krzywa([a, (a+b)/2+[z*1.5, 0, 1.5], b], 1.), [1., 0, 0], [6., 4.4, 5.5], [1.6, 1.5, 1.3], 8))
    PZ = ['p-odbytnica']; PM = ['pecherz-moczowy', 'prostata', 'pecherzyk-nasienny', 'cewka-moczowa']; spz = lambda mm, w, **k: dict(mm=mm, widok=w, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pokaz=SM, **k)
    B2('p-m-odbytniczo-pecherzowy', *polacz(*L), 'miesien', cel=360, bl=.2, lt=1, p=3, widok=[70, 12], sc=spz(85, [70, 12])); a = G(ODBYT-24, 0, .2); B2('p-m-odbytniczo-cewkowy', *tasma(krzywa([a, a+[0, -9, -1.5], [0, -69, 771.], [0, -80, 768.5]], 1.), [1., 0, 0], [6., 4.4, 3.2], [2.4, 2., 1.8], 8), 'miesien', cel=240, bl=.2, lt=1, p=3, widok=[80, 2], sc=spz(85, [80, 2]))
    skob = lambda w, mm: dict(mm=mm, widok=w, ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy'], pokaz=['sasiad-pochwa'], widac=['p-odb-s-macica']); PM_ = Pw(ZN['szyjka-macicy_S_v'].astype(float), ZN['szyjka-macicy_S_t'].astype('i8')); PC_ = Pw(ZN['pochwa_S_v'].astype(float), ZN['pochwa_S_t'].astype('i8')); L = []
    for z_ in (-1, 1): a = G(ODBYT-60, z_*-.8, .2); b = PM_.naj([[z_*9, -44, 826]])[0][0]; L.append(tasma(krzywa([a, (a+b)/2+[z_*2.5, 0, 1.5], b], 1.), [1., 0, 0], [5.5, 4.2, 5.], [1.6, 1.5, 1.3], 8))
    B2('p-m-odbytniczo-maciczny', *polacz(*L), 'miesien', cel=300, bl=.2, lt=1, p=3, widok=[70, 14], sc=skob([70, 14], 90)); a = G(ODBYT-25, 0, .2); b = PC_.naj([[0, -58, 781]])[0][0]; B2('p-m-odbytniczo-pochwowy', *tasma(krzywa([a, (a+b)/2+[0, 0, .8], b], 1.), [1., 0, 0], [6., 5., 5.5], [2.4, 2., 1.8], 8), 'miesien', cel=170, bl=.2, lt=1, p=3, widok=[76, 6], sc=skob([76, 6], 80)); R.scena('p-odb-s-macica', **skob([66, 10], 130))
    # przegrody: płat między przednią ścianą odbytnicy a narządami przed nią
    s_ = np.linspace(ODBYT-62, ODBYT-22, 18); k_ = np.linspace(-1.02, 1.02, 15); SP = np.array([[G(a, b, 1.1) for b in k_] for a in s_]); dz = np.array([[0, -1., 0]]); prz = Pw(*bz('Urinary bladder', 'Prostate', 'Left seminal vesicle', 'Right seminal vesicle')); Q = SP.copy()
    for i in range(18):
        for j in range(15): h = prz.rzut(SP[i, j], [0, -1, 0]); d = np.linalg.norm(h[0]-SP[i, j]) if len(h) else 6.; Q[i, j] = SP[i, j]+np.array([0, -1., 0])*min(d*.5, 5.)
    Q = gf(Q, (1.4, 1.4, 0)); n = norma(np.cross(np.gradient(Q, axis=0), np.gradient(Q, axis=1))); B2('p-przegroda-odbytniczo-pecherzowa', *plyta(Q+n*.45, Q-n*.45), 'blona', cel=420, bl=.4, lt=1, p=3, widok=[60, 10], sc=spz(90, [60, 10])); Q = gf(SP[7:]+[0, -1.6, 0], (1., 1., 0)); n = norma(np.cross(np.gradient(Q, axis=0), np.gradient(Q, axis=1))); B2('p-przegroda-odbytniczo-pochwowa', *plyta(Q+n*.45, Q-n*.45), 'blona', cel=320, bl=.4, lt=1, p=3, widok=[60, 6], sc=skob([60, 6], 90))
    # trójkąt na dnie pęcherza, powięź śródmiedniczna
    T3K = []
    for a in np.linspace(0, 1, 9):
        z = 797+a*13; T3K.append([(lambda h: h[0]+np.array([0, .7, 0]) if len(h) else np.array([x, -60, z]))(PE.rzut([x, -20, z], [0, -1, 0])) for x in np.linspace(-1, 1, 9)*(1.5+a*11)])
    B2('p-trojkat-odbytniczo-pecherzowy', *grubo(*lata_g(gf(np.array(T3K), (.7, .7, 0))+[0, 1.2, 0], 0, 9, 0, 9), .9), 'obszar', cel=200, bl=.2, lt=1, p=3, widok=[150, 24], sc=dict(spz(90, [150, 24]), ukryj=C+PZ+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-powiez-srodmiedniczna', 'p-przegroda-odbytniczo-pecherzowa', 'p-przegroda-odbytniczo-pochwowa', 'p-granica-otrzewnej-odbytnicy']))
    from scipy.spatial import ConvexHull; pts = np.vstack([bz('Prostate', 'Left seminal vesicle', 'Right seminal vesicle')[0], bz('Urinary bladder')[0], odcinek(ESI_K+30, MIE_K, 24, 2.)[0]]); PI2 = []
    v, t = zagesc(*bz('Urinary bladder'), 3.)[:2]; pts = np.vstack([pts, v])
    for z in np.linspace(776, 816, 11):
        q = pts[np.abs(pts[:, 2]-z) < 4][:, :2]; c = np.array([0, -58.]); H = ConvexHull(q); eq = H.equations; row = []
        for x in np.linspace(0, 2*PI, 40, endpoint=False): d = np.array([np.sin(x), -np.cos(x)]); den = eq[:, :2]@d; num = -(eq[:, 2]+eq[:, :2]@c); r = np.min(num[den > 1e-6]/den[den > 1e-6]); row.append([*(c+d*(r+1.8)), z])
        PI2.append(row)
    PI2 = np.array(PI2); PI2 = gf(PI2, (1.2, 0, 0)); PI2 = g1(PI2, 1.2, axis=1, mode='wrap'); PI2 = np.concatenate([PI2, PI2[:, :1]], 1); n = norma(np.cross(np.gradient(PI2, axis=0), np.gradient(PI2, axis=1))); B2('p-powiez-srodmiedniczna', *plyta(PI2+n*.4, PI2-n*.4), 'blona', cel=700, bl=.4, lt=1, p=3, widok=[50, 40], sc=dict(mm=110, widok=[50, 40], ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy', 'p-przegroda-odbytniczo-pochwowa', 'p-przegroda-odbytniczo-pecherzowa'], pokaz=SM))
    # tłuszcz dołu kulszowo-odbytniczego: pod dźwigaczem, między zwieraczem a kością kulszową (woksele)
    S = Siatka3((6, -66, 750), (62, -2, 806), 1.5); X = S.punkty(); lev, _ = bz('Left iliococcygeus', 'Left pubococcygeus', 'Left puborectalis'); D = cKDTree(lev[:, :2]); d, i_ = D.query(X[..., :2].reshape(-1, 2), k=6); zl = lev[:, 2][i_].min(-1).reshape(X.shape[:3]); d = d[:, 0].reshape(X.shape[:3]); zl = np.where(d < 6, zl, np.minimum(zl+d*.6, 806)); sk = E['skora']
    F = np.maximum(X[..., 2]-(zl-2.), 0*X[..., 2]-50); pp, tt, aa, bb = oś(np.linspace(MIE_K-6, LC, 20)); F = np.maximum(F, 14.8-cKDTree(pp).query(X.reshape(-1, 3))[0].reshape(X.shape[:3])); K = np.zeros(X.shape[:3], bool)
    for n_ in ('Left hip bone', 'Left obturator internus', 'Left gluteus maximus', 'Sacrum'):
        try: K |= S.bryla(*wczytaj(n_))
        except KeyError: pass
    F = np.maximum(F, 1.6-S.odl(K)); F = np.maximum(F, 756.5+.12*np.abs(X[..., 1]+30)-X[..., 2]); F = np.maximum(F, X[..., 0]*.0+np.linalg.norm((X-[27, -32, 772])/[1.05, 1.25, 1.], axis=-1)-25); v, t = S.pow(gf(F, 1.1)); v, t = bez_okruchow(v, t, .3); print('dół kulszowo-odbytniczy', v.min(0).round(), v.max(0).round()); v = np.vstack([v, v*[-1, 1, 1]]); t = np.vstack([t, t[:, ::-1]+len(v)//2]); B2('p-dol-kulszowo-odbytniczy', v, t, 'tluszcz', cel=850, bl=1.2, lt=1, p=3, widok=[14, -14], sc=dict(mm=110, ukryj=C, pokaz=['p-zw-zewn-gleboka', 'p-zw-zewn-powierzchowna', 'p-zw-zewn-podskorna', 'zw-podskorna-skrzyzowanie']))
    # sploty żylne (s. 296): zewnętrzny na mięśniówce, wewnętrzny pod błoną śluzową, w słupach; odpływ do żż. odbytniczych górnej, środkowych i dolnych
    ZY = lambda i, q, r, w, sc, **k: R.naczynie(i, 'S', q, r, 'z', lt=1, p=3, widok=w, sc=sc, **k); szew = dict(mm=110, widok=[50, 6], ukryj=C+['p-dzwigacz-odbytu', 'p-dol-kulszowo-odbytniczy']); SE = 'p-splot-odbytniczy-zewnetrzny'; sT, sB, N_ = ODBYT-64, ODBYT-5, 10; fz = lambda j, q: 2*PI*(j+.25)/N_+(.27*np.sin((q-sB)/(sT-sB)*PI*3.5+(j % 2)*PI))
    na_ = lambda q, k, od=1.: na_pow(q, k, od)[0]; q = np.linspace(sB, sT, 34)
    for j in range(N_): ZY(SE, na_(q, fz(j, q)), [.8, 1.05, 1.15], [50, 6], szew)      # sąsiednie żyły stykają się co pół fali – powstaje sieć
    for q0 in (sB, sT): k = np.linspace(0, 2*PI, 41); ZY(SE, na_(np.full(41, q0)+1.6*np.sin(k*5), k), [.95, .95], [50, 6], szew)
    PG = []      # ż. odbytnicza górna: dwa korzenie z boków łączą się z tyłu i idą ku górze
    for z_ in (1, -1): q = np.linspace(sT, ESI_K+16, 12); k = np.linspace(z_*1.55, z_*2.75, 12); PG.append(na_(q, k, 1.6)); 
    kon = na_pow([ESI_K+6], [PI], 2.6)[0][0]; PN = [kon, na_pow([ESI_K-2], [PI], 5.)[0][0], np.array([-2., -37, 876]), np.array([3., -52, 891]), np.array([8., -74, 900])]
    for x in PG: ZY(SE, krzywa(np.vstack([x, [kon]]), 2.), [1.3, 1.7], [50, 6], szew)
    ZY(SE, krzywa(PN, 2.), [2.1, 2.3], [50, 6], szew)
    for z_ in (1, -1):
        a = na_([ODBYT-42], [z_*PI/2])[0]; ZY(SE, krzywa([a, a+[z_*7, 1, 1.5], a+[z_*17, 2, 8], a+[z_*24, 0, 18]], 2.), [1.3, 1.5], [50, 6], szew)      # ż. odbytnicza środkowa
        for q0 in (sB+1, sB+9): a = na_([q0], [z_*PI/2])[0]; ZY(SE, krzywa([a, a+[z_*8, 1, .5], np.array([z_*26, -29, 768.]), np.array([z_*34, -34, 776.])], 2.), [1., 1.2], [50, 6], szew)      # żż. odbytnicze dolne
    BZ = ['odb-otw-podluzna', 'odb-otw-okrezna', 'odb-otw-zw-wewn', 'odb-otw-zz-1', 'odb-otw-zz-2', 'odb-otw-zz-3']; scv = dict(mm=56, widok=[0, 2], ukryj=E['UKod'], pokaz=BZ); NS = 9; SW = 'p-splot-odbytniczy-wewnetrzny'; s_g = ODBYT-25.5
    def wp(s_, x, r): pp, tt, aa, bb = oś(np.atleast_1d(np.asarray(s_, float))); x = np.broadcast_to(x, len(pp)); return pp+(np.cos(x)[:, None]*aa+np.sin(x)[:, None]*bb)*np.broadcast_to(r, len(pp))[:, None]
    rs = lambda s_: np.interp(s_, [ODBYT-26, ODBYT-14, ODBYT-3], [10.4, 10., 9.7])
    X = [2*PI*c/NS for c in range(NS) if np.cos(2*PI*c/NS) < .5]; X = sorted(x % (2*PI) for x in X)
    KB_ = []
    for n_, x in enumerate(X):
        s_ = np.linspace(s_g, ODBYT-3.6, 26); xs = x+.07*np.sin(s_*.75+n_); Q = wp(s_, xs, rs(s_)); ZY(SW, Q, [.75, .85, .8, .7], [0, 2], scv); ZY('p-klebki-zylne', Q[8:], [.8, .8, .7], [0, 2], scv)
        for u_, rr in ((ODBYT-11.2, 2.3), (ODBYT-6., 2.)):      # kłębek: bańkowate rozdęcie tej samej żyły
            Q = wp([u_-.5, u_, u_+.5], np.interp(u_, s_, xs), rs(u_)-.7); KB_.append(elipsoida(Q[1], (rr*.78, rr*.78, rr*1.25), Q[2]-Q[0], 1))
        if n_ < len(X)-1:
            for s0_, a_ in ((s_g, -2.2), (ODBYT-17, 1.4), (ODBYT-3.6, 1.)): y = np.linspace(x, X[n_+1], 11); sy = s0_+a_*np.sin((y-x)/(X[n_+1]-x)*PI); ZY(SW, wp(sy, y+.07*np.sin(s0_*.75+n_+(y-x)/(X[n_+1]-x))*0, rs(sy)), [.6, .55, .6], [0, 2], scv)
        for s0_ in (ODBYT-22,): ZY(SW, np.vstack([wp([s0_], x, rs(s0_)), wp([s0_-.8], x+.03, rs(s0_)+1.5), wp([s0_-1.6], x+.05, rs(s0_)+3.4)]), [.5, .5], [0, 2], scv)      # gałązki przebijające do splotu zewnętrznego
    B2('p-klebki-zylne', *lacz(KB_), 'segment7', cel=99999, bl=.1, lt=1, p=3, widok=[0, 2], sc=scv); R.scena(SE, **dict(szew, pokaz=['p-odbytnica']))
