"""Jelito ślepe i okrężnica wstępująca otwarte od przodu (ryc. 179, 184), zastawka okrężnicy w całości i w przekroju, ujście wyrostka."""
from gr_cewa import *; from gr_popr import *; from nar_g import polacz; import nar_g; PI = np.pi; _scena0 = nar_g.scena; _TLO = {}      # zacienienie zastawki liczone razem ze ścianą, na której leży
def _scena(v, t): return _scena0(*lacz([(v, t), _TLO[len(v)]])) if len(v) in _TLO else _scena0(v, t)
nar_g.scena = _scena
def _g(s, K, R): P, T, A, B = oś(s); return P[:, None]+R[..., None]*(np.cos(K)[..., None]*A[:, None]+np.sin(K)[..., None]*B[:, None])
def R_siatki(s, K, m=180):
    """R_zew na siatce kątów zależnych od s (interpolacja po kącie)"""
    k = KAT(m); Z = R_zew(s, k); Z = np.concatenate([Z, Z[:, :1]], 1); q = (K % (2*PI))/(2*PI)*m; i = np.floor(q).astype(int) % m; u = q-np.floor(q); r = np.arange(len(s))[:, None]; return Z[r, i]*(1-u)+Z[r, i+1]*u
def na_siatke(F, K, m=180):
    F = np.concatenate([F, F[:, :1]], 1); q = (K % (2*PI))/(2*PI)*m; i = np.floor(q).astype(int) % m; u = q-np.floor(q); r = np.arange(len(F))[:, None]; return F[r, i]*(1-u)+F[r, i+1]*u
def norm_baz(s, K):
    """normalna gładkiej powierzchni (bez wypukleń) – kierunek grubości ściany"""
    H = 17.; r = RS(s)*np.sqrt(np.clip(1-(1-np.clip(s/H, 0, 1))**2, 1e-3, 1)); G = _g(s, K, np.broadcast_to(r[:, None], K.shape)); n = norma(np.cross(np.gradient(G, axis=0), np.gradient(G, axis=1))); P = oś(s)[0]; z = np.sign(((G-P[:, None])*n).sum(-1).mean()); return n*z
def lata_g(G, a, b, c, d):
    H = G[a:b, c:d]; n, m = H.shape[:2]; I = np.arange(n*m).reshape(n, m); x, y, z, w = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, 1:].ravel(), I[1:, :-1].ravel(); return H.reshape(-1, 3), np.concatenate([np.c_[x, y, z], np.c_[x, z, w]])
def dodaj(E):
    R, B2, L_, wid = E['R'], E['B2'], E['L_'], E['wid']; JK = np.array([-74.1, -111.4, 924.3])
    # ——— siatka otwartego modelu: s od najniższego punktu dna do połowy okrężnicy wstępującej
    H = 17.; ro = np.linspace(.14, .985, 34); s = np.concatenate([H*(1-np.sqrt(1-ro**2)), np.arange(14.6, 128, .62)]); s = np.unique(np.round(s, 4)); kO = np.radians(-50); rd = RS(s)*np.sqrt(np.clip(1-(1-np.clip(s/H, 0, 1))**2, 1e-3, 1)); hw = np.maximum(np.arccos(np.clip(.436*24/rd, 0, 1)), .01); hw = np.minimum(g1(hw, 2, mode='nearest'), 1.12); m = 132; u = np.linspace(0, 1, m); K = kO+hw[:, None]+(2*PI-2*hw[:, None])*u[None]
    Pj, Tj, Aj, Bj = oś(s); jv = int(np.argmin(np.linalg.norm(Pj-JK*[0, 0, 1]-Pj*[1, 1, 0], axis=1))); sv = float(s[jv]); d = JK-Pj[jv]; kv = float(np.arctan2(d@Bj[jv], d@Aj[jv])); print('zastawka: s', round(sv, 1), 'kąt', round(np.degrees(kv)), 'odległość końca jelita krętego od osi', round(np.linalg.norm(d), 1))
    Rz = R_siatki(s, K); G = _g(s, K, Rz); n = norm_baz(s, K); br = sm(0, .05, u)*sm(0, .05, 1-u); ss = s[:, None]
    U = np.angle(np.exp(1j*(K-kv)))*RS(sv); w = ss-sv; maska = np.exp(-((U/19.)**2+(w/11.5)**2)**2)      # pod zastawką ściana bez fałdów
    # ujście wyrostka na ścianie tylno-przyśrodkowej; zastawka wyrostka: sierpowaty fałd od lewej i od góry (s. 273)
    Uo = np.angle(np.exp(1j*(K-OR_K)))*RS(OR_S); wo = ss-OR_S; do = np.hypot(Uo, wo); th = np.arctan2(wo, -Uo); mo = np.exp(-(do/9.)**4); ZW = 2.9*np.exp(-np.abs((do-4.5)/1.25)**2.4)*np.clip(1-(np.angle(np.exp(1j*(th-PI/4)))/1.75)**2, 0, 1)**.6; dziura = 5.4*np.exp(-(do/2.2)**6)
    F = na_siatke(FALDY(s, KAT(180), 5.6), K)*(1-maska)*(1-mo)*sm(6, 12, ss); F = gf(F, (.7, .7)); mars = .22*np.sin(ss*.9+3*np.sin(K*3))*np.sin(K*7+ss*.13)
    WY = (np.maximum(np.maximum(F, ZW), 0)+mars*(1-mo))*br[None]-dziura; wm, wsl = 1.35, 1.15; Gm = G-n*wm; Gm2 = G-n*(wm-.02); Gb = G-n*(wm+wsl+WY)[..., None]
    c = int(np.searchsorted(s, KON_SL+20)); wd = [-46, 8]; UK = ['kosc-miedniczna', 'p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-jelito-krete', 'p-jelito-czcze', 'p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa', 'p-przyczepki-sieciowe']; PO = ['slepe-dno-srodek', 'zastawka-otw', 'slepe-otw-miesnie', 'slepe-otw-sluzowka', 'okr-otw-miesnie', 'okr-otw-sluzowka']; E['PO'] = PO; E['UK'] = UK; sc = lambda mm, w=wd, **k: dict(mm=mm, widok=w, ukryj=UK, pokaz=PO+['p-wyrostek-robaczkowy', 'krete-koniec'], szklo=['p-okreznica-poprzeczna'], **k); E['scO'] = sc
    for ob, i, a, b, c1, c2, mm in (('slepe', 'p-slepe-wnetrze', 0, c+1, 1000, 2900, 105), ('okr', 'p-okreznica-wnetrze', c, len(s), 800, 2100, 105)):
        B2(ob+'-otw-miesnie', *plyta(G[a:b], Gm[a:b]), 'miesien', i=i, cel=c1, bl=.5, lt=1, p=3, widok=wd, sc=sc(mm)); B2(ob+'-otw-sluzowka', *plyta(Gm2[a:b], Gb[a:b]), 'sluzowka', i=i, cel=c2, bl=.5, lt=1, p=3, widok=wd, sc=sc(mm))
    pr_ = Gb[0][::8]; sr_ = pr_.mean(0)-n[0].mean(0)*.0; n_ = len(pr_); v = np.vstack([pr_, sr_]); t = np.array([[i_, (i_+1) % n_, n_] for i_ in range(n_)]); v, t = ku_srodkowi(v, t, Pj[6:]); B2('slepe-dno-srodek', v, t, 'sluzowka', cel=99999, bl=.1, tlo=1)      # sam środek dna
    f = PowG(Gb, s, K); kz = lambda k: kO+(np.asarray(k)-kO) % (2*PI)
    def lt(i, S_, K_, cel, mm, wd_=wd, od=.7, **k): v, t = lata_p(f, S_, K_, od, Pj); B2(i, v, t, 'obszar', cel=cel, bl=.25, lt=1, p=3, widok=wd_, sc=dict(sc(mm, wd_), **k))
    # ——— zastawka okrężnicy: dwie wargi wokół jednej poprzecznej szczeliny, na jej końcach wędzidełka (s. 269–270)
    wz = wid(-(np.cos(kv)*Aj[jv]+np.sin(kv)*Bj[jv])); wz = [int(np.clip(wz[0], -85, -40)), 8]; rw = RS(sv); st = f(sv+np.linspace(-9, 9, 7)[:, None], kz(kv+np.linspace(-13, 13, 9)[None]/rw)); r_in = float(np.median(np.linalg.norm(st-Pj[jv]-((st-Pj[jv])@Tj[jv])[..., None]*Tj[jv], axis=-1)))
    def na(U_, w_, h_): k = kv+np.asarray(U_)/r_in; r = r_in-np.asarray(h_); return Pj[jv]+np.asarray(w_)[..., None]*Tj[jv]+r[..., None]*(np.cos(k)[..., None]*Aj[jv]+np.sin(k)[..., None]*Bj[jv])
    Ug = 13.6*np.sin(np.linspace(-PI/2, PI/2, 41)); el = np.sqrt(np.clip(1-(Ug/13.7)**2, 0, 1)); Hw = 9.*el**.75; Wf = 3.4+7.2*el; gp = 1.7*el**1.1; WG = {}
    for z in (1, -1):
        W_, H_ = [], []
        for x, h_, g_ in zip(Wf, Hw, gp): q = krzywa([(x*1.12, -2.6, 0), (x, -.6, 0), (x*.80, h_*.26, 0), (x*.58, h_*.60, 0), (x*.40, h_*.86, 0), (g_+(x-g_)*.16, h_, 0), (g_, h_*.93, 0), (g_*.72, h_*.66, 0), (g_*.5, h_*.25, 0), (g_*.4, -1.5, 0)], .25); y = np.linspace(0, 1, 22); a_ = dl(q)/dl(q)[-1]; W_.append(np.interp(y, a_, q[:, 0])); H_.append(np.interp(y, a_, q[:, 1]))
        WG[z] = np.array(W_)*z, np.array(H_)
    def pow_(z, a, b, od=0.): W_, H_ = WG[z]; G_ = na(np.broadcast_to(Ug[:, None], W_.shape), W_, H_); v, t = siatka_g(G_); v, t = ku_srodkowi(v, t, Pj); G2 = (v+normalne(v, t)*od).reshape(G_.shape); return ku_srodkowi(*siatka_g(G2[:, a:b]), Pj)
    ZB = [pow_(1, 0, 22), pow_(-1, 0, 22)]; WE = {}
    for z in (1, -1):
        gr_ = min(27., (((kv-kO) % (2*PI)-1.12 if z < 0 else 2*PI-1.12-((kv-kO) % (2*PI)))*r_in)-1.5); U_ = np.linspace(10.5, gr_, 15); hh = np.interp(U_, [10.5, 13, gr_], [3.6, 4.4, .1 if gr_ > 26 else 1.6]); x = np.linspace(-1, 1, 9); W_ = np.broadcast_to(x*3.2, (15, 9)); H_ = hh[:, None]*np.exp(-(x*1.7)**2)[None]-np.abs(x)[None]**4*2.2-.3; WE[z] = (np.broadcast_to(z*U_[:, None], (15, 9)), W_, H_); ZB.append(ku_srodkowi(*siatka_g(na(*WE[z])), Pj))
    v, t = lacz(ZB); _TLO[len(v)] = lata_g(Gb, 0, len(s), 0, m); B2('zastawka-otw', v, t, 'sluzowka', i='p-zastawka-okreznicy', cel=1500, bl=.12, lt=0, p=4, widok=wz)
    B2('p-warga-gorna-zastawki', *pow_(1, 3, 16, .45), 'obszar', cel=420, bl=.2, lt=1, p=3, widok=wz, sc=sc(46, wz)); B2('p-warga-dolna-zastawki', *pow_(-1, 3, 16, .45), 'obszar', cel=420, bl=.2, lt=1, p=3, widok=wz, sc=sc(46, wz)); prz = np.sign(np.angle(np.exp(1j*(0-kv)))) or 1      # przód = ku taśmie swobodnej (kąt 0)
    for i, z in (('p-wedzidelko-przednie', prz), ('p-wedzidelko-tylne', -prz)): U_, W_, H_ = WE[int(z)]; v, t = ku_srodkowi(*siatka_g(na(U_[2:, 2:7], W_[2:, 2:7], H_[2:, 2:7])), Pj); B2(i, v+normalne(v, t)*.45, t, 'obszar', cel=150, bl=.2, lt=1, p=3, widok=wz, sc=sc(46, wz))
    x = np.linspace(-1, 1, 25)*12.6; g_ = 1.7*np.clip(1-(x/13.7)**2, 0, 1)**.55; h_ = 9.*np.clip(1-(x/13.7)**2, 0, 1)**.375*.8; y = np.linspace(-1, 1, 5); B2('p-ujscie-jelita-kretego', *ku_srodkowi(*siatka_g(na(np.broadcast_to(x[:, None], (25, 5)), g_[:, None]*y[None], np.broadcast_to(h_[:, None], (25, 5)))), Pj), 'obszar', cel=190, bl=.1, lt=1, p=3, widok=wz, sc=sc(46, wz)); E['ujscie_kretego'] = na(np.array([0.]), np.array([0.]), np.array([4.]))[0]
    # ——— zastawka i ujście wyrostka, fałdy półksiężycowate
    a = np.linspace(PI/4-1.45, PI/4+1.45, 25); r_ = np.linspace(-1.5, 1.5, 5)*1.; so = OR_S+(4.5+r_[:, None]*np.maximum(np.sin(np.linspace(0, PI, 25)), .15)[None]**.5)*np.sin(a)[None]; ko = OR_K-(4.5+r_[:, None]*np.maximum(np.sin(np.linspace(0, PI, 25)), .15)[None]**.5)*np.cos(a)[None]/RS(OR_S); lt('p-zastawka-wyrostka', so, kz(ko), 190, 40, [-52, 10], .45)
    po = f(np.array([[OR_S]]), kz(np.array([[OR_K]])))[0, 0]; j = int(np.argmin(abs(s-OR_S))); c_ = int(np.argmin(np.abs(Uo[j]))); nb = -n[j, c_]; R.punkt('p-ujscie-wyrostka', 'S', G[j, c_]+nb*(wm+wsl+.8), n=nb, r=2.7, lt=1, p=3, widok=[-52, 10], sc=sc(46, [-52, 10])); E['ujscie_wyrostka'] = G[j, c_]
    FL = []
    for r in range(3):
        for nr, e in enumerate(WC[r]):
            if 10 < e < 124:
                fr = np.linspace(.07, .93, 15); k = kz((r+fr)*2*PI/3); q = (k-K[np.argmin(abs(s-e)), 0])/(2*PI-2*hw[np.argmin(abs(s-e))]); ok = (q > .045) & (q < .955)
                if ok.sum() < 6: continue
                w_ = np.angle(np.exp(1j*(k-kv)))*rw; za = np.exp(-((w_/19)**2+((e-sv)/11.5)**2)**2); wy = np.angle(np.exp(1j*(k-OR_K)))*rw; za = np.maximum(za, np.exp(-(np.hypot(wy, e-OR_S)/9)**4)); ok &= za < .5
                for a_, b_ in _ciagi(ok):
                    if b_-a_ > 5: S_, K_ = soczewka(k[a_:b_], 2.7, e+1.1*np.sin(2*PI*fr[a_:b_]+nr*1.7), 7); FL.append(lata_p(f, S_, K_, .7, Pj))
    B2('p-faldy-polksiezycowate', *lacz(FL), 'obszar', cel=1500, bl=.3, lt=1, p=3, widok=wd, sc=sc(105))
    # koniec jelita krętego dochodzący do zastawki od zewnątrz; wolny koniec otwarty, żeby było widać, że to przecięte jelito
    PP = np.load(T3+'/cache/pok_zol_petle.npz')['P']; LP = dl(PP); x = G[jv, int(np.argmin(np.abs(np.angle(np.exp(1j*(K[jv]-kv))))))]; e = lambda q_: PP[np.argmin(abs(LP-(LP[-1]-q_)))]; me = norma((x-Pj[jv])*[1, 1, 0]); Q = krzywa([x-me*.5, x+me*7+[0, 0, -.5], x+me*15+[0, -1, -5], (x+me*18+e(30))/2+[2, 0, -4], e(36), e(44)], 1.5); r = np.interp(np.linspace(0, 1, len(Q)), [0, .1, 1], [8.6, 9.2, 9.8]); T_, A_, B_ = ramki(Q); kt = KAT(16); sr = lambda q_, r_: q_[:, None]+r_[:, None, None]*(np.cos(kt)[None, :, None]*A_[-len(q_):, None]+np.sin(kt)[None, :, None]*B_[-len(q_):, None]); j = max(2, len(Q)-9); w_ = Q[j:][::-1]; Wn = (w_[:, None]+7.4*(np.cos(kt)[None, :, None]*A_[j:][::-1][:, None]+np.sin(kt)[None, :, None]*B_[j:][::-1][:, None])); B2('krete-koniec', *zamknij(np.concatenate([sr(Q, r), Wn]), True, Q[0], Q[j]), 'krete', cel=620, bl=.3, tlo=1)
    R.scena('p-zastawka-okreznicy', **sc(60, wz), widac=['p-warga-gorna-zastawki', 'p-warga-dolna-zastawki', 'p-wedzidelko-przednie', 'p-wedzidelko-tylne', 'p-ujscie-jelita-kretego']); R.scena('p-slepe-wnetrze', **sc(105), podpisz=['p-ujscie-wyrostka', 'p-faldy-polksiezycowate']); R.scena('p-okreznica-wnetrze', **sc(105), podpisz=['p-faldy-polksiezycowate']); R.scena('p-faldy-polksiezycowate', **sc(105), podpisz=['p-okreznica-wnetrze', 'p-slepe-wnetrze', 'p-zastawka-okreznicy'])
    przekroj_zastawki(E, G[jv, int(np.argmin(np.abs(np.angle(np.exp(1j*(K[jv]-kv))))))], -(np.cos(kv)*Aj[jv]+np.sin(kv)*Bj[jv]))
def _ciagi(ok):
    """odcinki [a, b) kolejnych prawd"""
    d = np.diff(np.r_[0, ok.astype(int), 0]); return list(zip(np.where(d == 1)[0], np.where(d == -1)[0]))
def przekroj_zastawki(E, x, d):
    """tylna połowa zastawki po cięciu czołowym (ryc. 179, dolna część): warstwa okrężna wchodzi w wargi, podłużna przechodzi wprost na okrężnicę"""
    B2 = E['B2']; d = norma(np.array([d[0], 0, 0])); g = np.array([0, 0, 1.]); ty = np.array([0, 1., 0]); fi = np.linspace(0, PI, 25); x = np.asarray(x, float)-d*1.5
    def bryla(a_, b_, m=40):
        a_, b_ = [krzywa([(p[0], p[1], 0) for p in q], .25)[:, :2] for q in (a_, b_)]; a_, b_ = [np.stack([np.interp(np.linspace(0, 1, m), dl(q)/dl(q)[-1], q[:, k]) for k in range(2)], 1) for q in (a_, b_)]
        f = lambda q: x+q[None, :, :1]*d+q[None, :, 1:]*(np.cos(fi)[:, None, None]*g+np.sin(fi)[:, None, None]*ty); return plyta(f(a_), f(b_))
    C = 26.; sl_w = [(-30, 5.4), (-8, 5.3), (0, 4.2), (5, 2.5), (9.6, 1.4), (11.4, 2.4), (10.4, 4.8), (6, 7.6), (2.4, 10.4), (1.4, 14), (1.2, 20), (1.2, C)]; sl_z = [(-30, 6.5), (-8, 6.4), (0, 5.3), (5, 3.7), (8.8, 2.7), (10., 3.), (9.2, 4.2), (5.2, 6.8), (1.4, 9.7), (.3, 14), (.1, 20), (.1, C)]; ps_z = [(-30, 7.2), (-8, 7.1), (0, 6.1), (5, 4.5), (7.8, 3.6), (8.8, 3.6), (8.1, 4.1), (4.4, 6.2), (.6, 9.2), (-.4, 14), (-.6, 20), (-.6, C)]
    ok_w = ps_z[:5]+[(8.3, 3.7)]; ok_z = [(-30, 8.7), (-9, 8.9), (-1.8, 9.6), (.2, 9.1), (4.2, 6.35), (8.3, 3.95)]; oo_w = [(-.4, 9.4), (-.5, 14), (-.65, 20), (-.65, C)]; oo_z = [(-1.75, 9.6), (-1.7, 14), (-1.8, 20), (-1.8, C)]; po_w = [(-30, 8.75), (-9, 8.95), (-2.4, 9.8), (-1.8, 14), (-1.85, 20), (-1.85, C)]; po_z = [(-30, 9.7), (-9, 9.9), (-3.8, 10.8), (-2.7, 14), (-2.7, 20), (-2.7, C)]; su_z = [(-30, 10.1), (-9, 10.3), (-4.3, 11.2), (-3.1, 14), (-3.1, 20), (-3.1, C)]
    UK = E['UK']+['p-wyrostek-robaczkowy', 'p-zastawka-okreznicy']; OBZ = ['zast-surowicza', 'zast-podluzna', 'p-zwieracz-zastawki-okreznicy', 'zast-okrezna-okr', 'zast-podsluzowa', 'zast-sluzowka']; sc = dict(mm=62, widok=[-8, 10], ukryj=UK, pokaz=OBZ); kw = dict(lt=1, p=4, widok=[-8, 10], sc=sc)
    B2('zast-sluzowka', *bryla(sl_w, sl_z, 60), 'sluzowka', cel=1300, bl=.14, tlo=1); B2('zast-podsluzowa', *bryla(sl_z, ps_z, 60), 'tluszcz', cel=900, bl=.14, tlo=1); B2('p-zwieracz-zastawki-okreznicy', *bryla(ok_w, ok_z, 34), 'miesien', cel=760, bl=.2, **kw); B2('zast-okrezna-okr', *bryla(oo_w, oo_z, 14), 'miesien', cel=300, bl=.2, tlo=1); B2('zast-podluzna', *bryla(po_w, po_z, 34), 'miesien', cel=500, bl=.2, tlo=1); B2('zast-surowicza', *bryla(po_z, su_z, 34), 'blona', cel=440, bl=.2, tlo=1)
    # po wyborze zwieracza świecą jego przecięte powierzchnie
    LA = []
    a_, b_ = [krzywa([(p[0], p[1], 0) for p in q], .25)[:, :2] for q in (ok_w, ok_z)]; a_, b_ = [np.stack([np.interp(np.linspace(0, 1, 34), dl(q)/dl(q)[-1], q[:, k]) for k in range(2)], 1) for q in (a_, b_)]
    for z in (1, -1):
        P = np.stack([x+q[:, :1]*d+q[:, 1:]*g*z-ty*.35 for q in (a_, a_*.5+b_*.5, b_)], 1); v, t = siatka_g(P); LA.append((v, t if (normalne(v, t)@ty).sum() < 0 else t[:, ::-1]))
    B2('zwieracz-zastawki-lata', *lacz(LA), 'obszar', i='p-zwieracz-zastawki-okreznicy', cel=300, bl=.1, **kw)
