"""Jelito ślepe i okrężnica wstępująca otwarte od przodu (ryc. 179, 184), zastawka okrężnicy w całości i w przekroju, ujście wyrostka."""
from gr_cewa import *; from nar_g import polacz; import nar_g; PI = np.pi; _scena0 = nar_g.scena; _TLO = {}      # zacienienie zastawki liczone razem ze ścianą, na której leży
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
    R, B2, L_, wid = E['R'], E['B2'], E['L_'], E['wid']; JK = np.array([-74.1, -111.4, 924.3]); rg = np.random.default_rng(3)
    # ——— siatka otwartego modelu: s od ujścia wyrostka (biegun) do połowy okrężnicy wstępującej
    H = 17.; ro = np.linspace(.14, .985, 34); s = np.concatenate([H*(1-np.sqrt(1-ro**2)), np.arange(14.6, 128, .62)]); s = np.unique(np.round(s, 4)); kO = np.radians(-50); hw = np.interp(s, [0, 1.2, 5, 16, 30, 128], [.12, .35, .85, 1.08, 1.12, 1.12]); m = 132; u = np.linspace(0, 1, m); K = kO+hw[:, None]+(2*PI-2*hw[:, None])*u[None]
    Pj, Tj, Aj, Bj = oś(s); jv = int(np.argmin(np.linalg.norm(Pj-JK*[0, 0, 1]-Pj*[1, 1, 0], axis=1))); sv = float(s[jv]); d = JK-Pj[jv]; kv = float(np.arctan2(d@Bj[jv], d@Aj[jv])); print('zastawka: s', round(sv, 1), 'kąt', round(np.degrees(kv)), 'odległość końca jelita krętego od osi', round(np.linalg.norm(d), 1))
    Rz = R_siatki(s, K); G = _g(s, K, Rz); n = norm_baz(s, K); br = sm(0, .05, u)*sm(0, .05, 1-u); ss = s[:, None]
    # zastawka: dwie wargi z poziomą szczeliną, na końcach wędzidełka
    U = np.angle(np.exp(1j*(K-kv)))*RS(sv); w = ss-sv; el = np.sqrt(np.clip(1-(U/12.5)**2, 0, 1)); wal = 3.*np.exp(-((U/13.5)**2+(w/7.5)**2)**1.6); war = lambda z: 8.2*el**.8*np.exp(-np.abs((w-z*3.5)/2.3)**2.6); szcz = np.exp(-np.abs(w/1.55)**3.)*np.clip(el*1.6, 0, 1)*(np.abs(U) < 11.8); G_, D_ = war(1), war(-1); wed = 3.6*np.exp(-np.abs(w/1.7)**2.2)*sm(8.5, 12, np.abs(U))*np.clip(1-(np.abs(U)-11)/15, 0, 1)
    ZA = np.maximum(np.maximum(G_, D_), np.maximum(wal, wed)); ZA = ZA*(1-szcz)+.75*szcz; maska = np.exp(-((U/17.)**2+(w/11.)**2)**2)
    F = na_siatke(FALDY(s, KAT(180), 5.6), K)*(1-maska)*sm(6, 12, ss); F = gf(F, (.7, .7))
    # zastawka wyrostka: sierpowaty fałd od lewej i od góry ujścia
    q = np.angle(np.exp(1j*(K-np.radians(120)))); dl_ = np.linalg.norm(G-(G[0].mean(0)), axis=-1); ZW = 2.6*np.exp(-((dl_-6.4)/1.15)**2)*np.clip(1-(np.abs(q)/1.45)**2, 0, 1)**.6
    mars = .22*np.sin(ss*.9+3*np.sin(K*3))*np.sin(K*7+ss*.13); WY = (np.maximum(np.maximum(F, ZW), 0)*(1-maska)+np.maximum(ZA, 0)*1.+mars)*br[None]; wm, wsl = 1.35, 1.15; Gm = G-n*wm; WB = (np.maximum(np.maximum(F, ZW), 0)*(1-maska)+np.clip(ZA, 0, .28)+mars)*br[None]; Gs = G-n*(wm+wsl+WY)[..., None]; Gb = G-n*(wm+wsl+WB)[..., None]; pole_z = np.maximum(np.maximum(G_, D_), np.maximum(wal, wed))      # Gb – ściana pod zastawką, sama zastawka jest osobną bryłą
    Gm2 = G-n*(wm-.02)
    c = int(np.searchsorted(s, KON_SL+20)); wd = [-46, 8]; UK = ['kosc-miedniczna', 'p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-jelito-krete', 'p-jelito-czcze', 'p-punkt-mcburneya', 'p-punkt-lanza', 'p-tasma-swobodna', 'p-tasma-krezkowa', 'p-tasma-sieciowa', 'p-przyczepki-sieciowe', 'p-slepe-dno', 'p-wypuklenia-okreznicy', 'p-wciecia-polksiezycowate', 'p-krezka-jelita-slepego', 'p-krezeczka-wyrostka']; PO = ['zastawka-otw', 'slepe-otw-miesnie', 'slepe-otw-sluzowka', 'okr-otw-miesnie', 'okr-otw-sluzowka']; E['PO'] = PO; E['UK'] = UK; sc = lambda mm, w=wd, **k: dict(mm=mm, widok=w, ukryj=UK, pokaz=PO+['p-wyrostek-robaczkowy', 'krete-koniec'], szklo=['p-okreznica-poprzeczna'], **k); E['scO'] = sc
    for ob, i, a, b, c1, c2, mm in (('slepe', 'p-slepe-wnetrze', 0, c+1, 1000, 3000, 105), ('okr', 'p-okreznica-wnetrze', c, len(s), 800, 2100, 105)):
        B2(ob+'-otw-miesnie', *plyta(G[a:b], Gm[a:b]), 'miesien', i=i, cel=c1, bl=.5, lt=1, p=3, widok=wd, sc=sc(mm)); B2(ob+'-otw-sluzowka', *plyta(Gm2[a:b], Gb[a:b]), 'sluzowka', i=i, cel=c2, bl=.5, lt=1, p=3, widok=wd, sc=sc(mm))
    # łatki na śluzówce
    Go = Gs-n*.28; M = lambda F_: (lambda a, b: przytnij(a, b, F_.ravel()))(*lata_g(Go, 0, len(s), 0, m)); nz = lambda a, b: (a, b) if np.einsum('ij,ij->i', normalne(a, b), Pj[cKDTree(Pj).query(a)[1]]-a).sum() > 0 else (a, b[:, ::-1])
    def lt(i, F_, cel, mm, wd_=wd, **k): a, b = nz(*M(F_)); B2(i, a, b, 'obszar', cel=cel, bl=.25, lt=1, p=3, widok=wd_, sc=sc(mm, wd_)); return a
    wz = wid(-(np.cos(kv)*Aj[jv]+np.sin(kv)*Bj[jv])); wz = [int(np.clip(wz[0], -85, -40)), 8]; war_ = np.maximum(G_, D_)
    a, b = nz(*(lambda g_: przytnij(g_[0]+(n*.34).reshape(-1, 3), g_[1], (pole_z*br[None]-.62).ravel()))(lata_g(Go, 0, len(s), 0, m))); _TLO[len(a)] = lata_g(Gb, 0, len(s), 0, m); B2('zastawka-otw', a, b, 'sluzowka', i='p-zastawka-okreznicy', cel=1100, bl=.2, lt=0, p=4, widok=wz)      # własna bryła: po wyborze zastawki wargi mają podpisy, ale nie są zamalowane
    lt('p-warga-gorna-zastawki', np.where(w > .7, G_-2.6, -1.), 380, 46, wz); lt('p-warga-dolna-zastawki', np.where(w < -.7, D_-2.6, -1.), 380, 46, wz); prz = np.sign(np.angle(np.exp(1j*(0-kv)))) or 1      # przód = ku taśmie swobodnej (kąt 0)
    for i, z in (('p-wedzidelko-przednie', prz), ('p-wedzidelko-tylne', -prz)): lt(i, np.where(U*z > 9.5, wed-.9, -1.), 160, 46, wz)
    lt('p-zastawka-wyrostka', ZW-1.0, 180, 40, [-34, 26]); lt('p-faldy-polksiezycowate', F-1.6, 1100, 105)
    # ujścia: obwódka szczeliny zastawki i pierścień ujścia wyrostka
    t = np.linspace(0, 2*PI, 41); jj = lambda s_, k_: (int(np.argmin(abs(s-s_))), k_); O_ = []
    for a in t: s_ = sv+2.0*np.sin(a); k_ = kv+10.4*np.cos(a)/RS(sv); j = int(np.argmin(abs(s-s_))); c_ = int(np.argmin(np.abs(np.angle(np.exp(1j*(K[j]-k_)))))); O_.append(Gs[j, c_]-n[j, c_]*.35)
    O_ = np.array(O_); O_ = np.stack([g1(O_[:, k], 1., mode='wrap') for k in range(3)], 1); L_('p-ujscie-jelita-kretego', np.vstack([O_, O_[:1]]), .32, p=3, widok=wz, sc=sc(50, wz)); E['ujscie_kretego'] = O_.mean(0)
    x0 = Gs[0].mean(0); nb = norma(oś(np.array([.5, 6.]))[0][1]-oś(np.array([.5, 6.]))[0][0]+np.array([0, 0, .6])); R.punkt('p-ujscie-wyrostka', 'S', x0+nb*.8, n=nb, r=2.6, lt=1, p=3, widok=[-34, 30], sc=sc(50, [-34, 30])); E['ujscie_wyrostka'] = x0
    # koniec jelita krętego dochodzący do zastawki od zewnątrz
    PP = np.load(T3+'/cache/pok_zol_petle.npz')['P']; LP = dl(PP); x = G[jv, int(np.argmin(np.abs(np.angle(np.exp(1j*(K[jv]-kv))))))]; e = lambda q_: PP[np.argmin(abs(LP-(LP[-1]-q_)))]; me = norma((x-Pj[jv])*[1, 1, 0]); Q = krzywa([x-me*.5, x+me*7+[0, 0, -.5], x+me*15+[0, -1, -5], (x+me*18+e(30))/2+[2, 0, -4], e(38), e(52)], 1.5); B2('krete-koniec', *rurka(Q, np.interp(np.linspace(0, 1, len(Q)), [0, .1, 1], [8.6, 9.2, 10.]), 14), 'krete', cel=420, bl=.4, tlo=1)
    ZS = sc(60, wz); ZS['ukryj'] = ZS['ukryj']+['p-zwieracz-zastawki-okreznicy']; R.scena('p-zastawka-okreznicy', **ZS); R.scena('p-slepe-wnetrze', **sc(105))
    przekroj_zastawki(E, G[jv, int(np.argmin(np.abs(np.angle(np.exp(1j*(K[jv]-kv))))))], -(np.cos(kv)*Aj[jv]+np.sin(kv)*Bj[jv]))
def przekroj_zastawki(E, x, d):
    """tylna połowa zastawki po cięciu czołowym (ryc. 179, dolna część): warstwa okrężna wchodzi w wargi, podłużna przechodzi wprost na okrężnicę"""
    B2 = E['B2']; d = norma(np.array([d[0], 0, 0])); g = np.array([0, 0, 1.]); ty = np.array([0, 1., 0]); fi = np.linspace(0, PI, 25); x = np.asarray(x, float)-d*1.5
    def bryla(a_, b_, m=40):
        a_, b_ = [krzywa([(p[0], p[1], 0) for p in q], .25)[:, :2] for q in (a_, b_)]; a_, b_ = [np.stack([np.interp(np.linspace(0, 1, m), dl(q)/dl(q)[-1], q[:, k]) for k in range(2)], 1) for q in (a_, b_)]
        f = lambda q: x+q[None, :, :1]*d+q[None, :, 1:]*(np.cos(fi)[:, None, None]*g+np.sin(fi)[:, None, None]*ty); return plyta(f(a_), f(b_))
    C = 26.; sl_w = [(-30, 5.4), (-8, 5.3), (0, 4.2), (5, 2.5), (9.6, 1.4), (11.4, 2.4), (10.4, 4.8), (6, 7.6), (2.4, 10.4), (1.4, 14), (1.2, 20), (1.2, C)]; sl_z = [(-30, 6.5), (-8, 6.4), (0, 5.3), (5, 3.7), (8.8, 2.7), (10., 3.), (9.2, 4.2), (5.2, 6.8), (1.4, 9.7), (.3, 14), (.1, 20), (.1, C)]; ps_z = [(-30, 7.2), (-8, 7.1), (0, 6.1), (5, 4.5), (7.8, 3.6), (8.8, 3.6), (8.1, 4.1), (4.4, 6.2), (.6, 9.2), (-.4, 14), (-.6, 20), (-.6, C)]
    ok_w = ps_z[:5]+[(8.3, 3.7)]; ok_z = [(-30, 8.7), (-9, 8.9), (-1.8, 9.6), (.2, 9.1), (4.2, 6.35), (8.3, 3.95)]; oo_w = [(-.4, 9.4), (-.5, 14), (-.65, 20), (-.65, C)]; oo_z = [(-1.75, 9.6), (-1.7, 14), (-1.8, 20), (-1.8, C)]; po_w = [(-30, 8.75), (-9, 8.95), (-2.4, 9.8), (-1.8, 14), (-1.85, 20), (-1.85, C)]; po_z = [(-30, 9.7), (-9, 9.9), (-3.8, 10.8), (-2.7, 14), (-2.7, 20), (-2.7, C)]; su_z = [(-30, 10.1), (-9, 10.3), (-4.3, 11.2), (-3.1, 14), (-3.1, 20), (-3.1, C)]
    UK = E['UK']+['p-wyrostek-robaczkowy', 'p-zastawka-okreznicy', 'p-warga-gorna-zastawki', 'p-warga-dolna-zastawki', 'p-wedzidelko-przednie', 'p-wedzidelko-tylne', 'p-ujscie-jelita-kretego']; OBZ = ['zast-surowicza', 'zast-podluzna', 'p-zwieracz-zastawki-okreznicy', 'zast-okrezna-okr', 'zast-podsluzowa', 'zast-sluzowka']; sc = dict(mm=62, widok=[-8, 10], ukryj=UK, pokaz=OBZ); kw = dict(lt=1, p=4, widok=[-8, 10], sc=sc)
    B2('zast-sluzowka', *bryla(sl_w, sl_z, 60), 'sluzowka', cel=1300, bl=.14, tlo=1); B2('zast-podsluzowa', *bryla(sl_z, ps_z, 60), 'tluszcz', cel=900, bl=.14, tlo=1); B2('p-zwieracz-zastawki-okreznicy', *bryla(ok_w, ok_z, 34), 'miesien', cel=760, bl=.2, **kw); B2('zast-okrezna-okr', *bryla(oo_w, oo_z, 14), 'miesien', cel=300, bl=.2, tlo=1); B2('zast-podluzna', *bryla(po_w, po_z, 34), 'miesien', cel=500, bl=.2, tlo=1); B2('zast-surowicza', *bryla(po_z, su_z, 34), 'blona', cel=440, bl=.2, tlo=1)
