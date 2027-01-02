"""Wnętrza i warstwy regionu zoladek: modele otwarte (przełyk, żołądek, dwunastnica, jelito czcze i kręte), warstwy mięśni, przełyk i pętla zdjęte warstwami, powiększony wycinek ściany jelita i śluzówki żołądka, węzły, naczynia mleczowe."""
from zol_lib import *; from nar_g import Pw as nar_g_Pw; from zol_cewy import *; import zol_brzuch as ZB; from nar_g import grubo, polacz
sm = lambda a_, b_, y: np.clip((np.asarray(y, float)-a_)/(b_-a_), 0, 1)**2*(3-2*np.clip((np.asarray(y, float)-a_)/(b_-a_), 0, 1))
def wid(k): k = norma(np.asarray(k, float)); return [int(round(np.degrees(np.arctan2(k[0], -k[1])))), int(round(np.clip(np.degrees(np.arcsin(k[2])), -50, 60)))]
def okna(C, GR):
    """dość proste odcinki pętli leżące z przodu: jeden czczego (75 mm), jeden krętego (75 mm)"""
    P, s = C['P'], C['s']; r = []
    for a0, b0, zak in ((60, GR-120, None), (GR+400, s[-1]-420, None)):
        b = None
        for a in np.arange(a0, b0-76, 6.):
            i = (s >= a) & (s <= a+76); Q = P[i]; c = np.linalg.norm(Q[-1]-Q[0])/76; i2 = np.where(i)[0]; inne = np.delete(P, slice(max(0, i2[0]-12), i2[-1]+12), 0); d = np.array([((inne[:, 1] < q[1]-6) & (np.hypot(inne[:, 0]-q[0], inne[:, 2]-q[2]) < 14)).any() for q in Q[::4]]).mean(); w = c*2.2-d*1.2-Q[:, 1].mean()/60
            if b is None or w > b[0]: b = (w, a, a+76)
        r.append((b[1], b[2]))
    # jelito kręte: brzeg wolny z kępą grudek ma być na ścianie przeciwległej do widza – pętla, na którą patrzy się od strony krezki
    b = None; T = norma(np.gradient(P, axis=0))
    for a in np.arange(GR+420, s[-1]-330, 6.):
        i = (s >= a) & (s <= a+76); Q = P[i]; c = np.linalg.norm(Q[-1]-Q[0])/76
        for zn in (1, -1): d = norma((np.cos(.87)*C['A'][i]+np.sin(.87*zn)*C['B'][i]).mean(0)); w = d@norma(np.array([0, -1., .2]))*1.3+c*1.5
        if b is None or w > b[0]: b = (w, a, a+76)
    r[1] = (b[1], b[2]); return r
def miejsce_uchylka(C, LJ):
    s = np.arange(LJ-560, LJ-330, 6.); w = [punkt_na(C, a, np.pi) for a in s]; P = C['P']; o = [min(np.linalg.norm(P[np.abs(C['s']-a) > 40]-(p+k*d), axis=1).min() for d in (14, 26, 36)) for a, (p, k) in zip(s, w)]; return float(s[int(np.argmax(np.array(o)-np.array([p[1] for p, _ in w])*.15))])
# ——— faldy okrężne na siatce (s, kąt)
def faldy(s, kat, S0, H, gr, rng, obw=(.35, 1.), skos=.05, roz=.45):
    """wysokość fałdów okrężnych na siatce: S0 – położenia, H – wysokości; część obejmuje cały obwód, część 1/3–2/3, końce zwężone albo rozdwojone"""
    W = np.zeros((len(s), len(kat)))
    for j, (x, h) in enumerate(zip(S0, H)):
        kc = rng.uniform(0, 2*np.pi); pel = rng.uniform(*obw); pol = np.pi*pel; d = np.angle(np.exp(1j*(kat-kc))); t_ = np.clip((pol-np.abs(d))/.45, 0, 1) if pel < .93 else np.ones(len(kat)); fala = x+skos*d*6+.55*np.sin(2*kat+rng.uniform(0, 6))+.3*np.sin(5*kat+rng.uniform(0, 6)); w = gr*(1+.25*np.sin(3*kat+j)); F = np.exp(-np.abs((s[:, None]-fala)/w)**2.6)*h*np.sqrt(t_)*(1+.12*np.sin(7*kat+j))
        if rng.random() < roz and pel < .93: F = np.maximum(F, np.exp(-np.abs((s[:, None]-fala-np.clip(d/pol-.35, 0, 1)*5.)/w)**2.6)*h*.85*np.sqrt(t_)*(d > .3*pol))      # rozdwojony koniec
        W = np.maximum(W, F)
    return W
def geste(P, krok, m, start, A0=None, As=None):
    """ten sam przebieg cewy na gęstej siatce, z ramką zgodną z A0"""
    s0 = dl(P); n = int(round(s0[-1]/krok))+1; s = np.linspace(0, s0[-1], n); Q = np.stack([np.interp(s, s0, P[:, k]) for k in range(3)], 1); T = norma(np.gradient(Q, axis=0)); A = np.stack([np.interp(s, s0, A0[:, k]) for k in range(3)], 1); A = norma(A-T*(A*T).sum(1)[:, None]); return Q, T, A, np.cross(T, A), s
def pkt(Q, A, B, kat, R): return Q[:, None]+R[..., None]*(np.cos(kat)[None, :, None]*A[:, None]+np.sin(kat)[None, :, None]*B[:, None])
def otwarta(Q, A, B, r, wys, kat, wm, ws):
    """dwie zamknięte powłoki cewy z oknem (kat – zakres kątów, które zostają): mięśniówka i śluzówka z rzeźbą wys [n,m]"""
    r = np.broadcast_to(np.reshape(r, (-1, 1)), wys.shape); Rz, Rm = r, r-wm; Rs = np.maximum(r-wm-ws-wys, .8); return plyta(pkt(Q, A, B, kat, Rz), pkt(Q, A, B, kat, Rm)), plyta(pkt(Q, A, B, kat, Rm-.02), pkt(Q, A, B, kat, Rs)), pkt(Q, A, B, kat, Rs-.25)
def lata_g(G, a, b, c, d):
    """łatka z siatki punktów G[n,m] (wiersze a:b, kolumny c:d)"""
    H = G[a:b, c:d]; n, m = H.shape[:2]; I = np.arange(n*m).reshape(n, m); x, y, z, w = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, 1:].ravel(), I[1:, :-1].ravel(); return H.reshape(-1, 3), np.concatenate([np.c_[x, y, z], np.c_[x, z, w]])
def kopuly(L, g=1):
    """grudki: lista (środek, normalna, promień, spłaszczenie)"""
    return polacz(*[osmio(c, (r*1.15, r*h*1.2), k) if g < 0 else elipsoida(c, (r, r, r*h), k, g) for c, k, r, h in L])
def dodaj(E):
    R, B2, L_, Z, CP, CPg, CD, CJ, GR, LJ, JO, KO, sz, PJ, PK_ = [E[k] for k in ('R', 'B2', 'L_', 'Z', 'CP', 'CPg', 'CD', 'CJ', 'GR', 'LJ', 'JO', 'KO', 'sz', 'PJ', 'PK_')]; rng = np.random.default_rng(11); W = ZB.W
    # ——————————————————————— otwarty przełyk (dolne 45 mm), żołądek i dwunastnica
    z0, z1 = sz(ZB.WPU[2]+44), CP['s'][-1]-6.0; i = (CP['s'] >= z0) & (CP['s'] <= z1); Q, T, A, B, s = geste(CP['P'][i], .9, 40, None, np.broadcast_to(W, CP['P'][i].shape)); kat = np.linspace(np.pi/2, 1.5*np.pi, 34); ra = np.interp(np.linspace(0, 1, len(s)), np.linspace(0, 1, i.sum()), CP['R'][i].mean(1)); ra = np.interp(s, [0, s[-1]-8, s[-1]], [0, 0, 1])*(8.0-ra)+ra
    rz = 1.5*np.abs(np.cos(3.5*kat[None]+.35*np.sin(s[:, None]/9.)))**2.2*sm(.0, .25, np.minimum(kat-kat[0], kat[-1]-kat))[None]; (m_, s_, G_) = otwarta(Q, A, B, ra, rz, kat, 1.5, 1.3); B2('przelyk-otw-miesnie', *m_, 'miesien', cel=300, bl=.5, tlo=1); B2('przelyk-otw-sluzowka', *s_, 'przelyk', i='p-przelyk-faldy-podluzne', cel=700, bl=.4, lt=1, p=3, widok=[-10, 30], sc=dict(mm=80, ukryj=['p-przelyk', 'p-zoladek'], pokaz=['przelyk-otw-miesnie', 'przelyk-otw-sluzowka', 'zoladek-otw-miesnie', 'zoladek-otw-sluzowka']))
    kz = np.linspace(0, len(kat)-1, 15).round().astype(int); zab = [G_[-1-(4 if j % 2 else 1), k] for j, k in enumerate(kz)]; L_('p-linia-zabkowana', rowno(np.array(zab), .8), .34, p=3, widok=[-10, 32], sc=dict(mm=46, ukryj=['p-przelyk', 'p-zoladek'], pokaz=['przelyk-otw-miesnie', 'przelyk-otw-sluzowka', 'zoladek-otw-miesnie', 'zoladek-otw-sluzowka']))
    OTW = ['przelyk-otw-miesnie', 'przelyk-otw-sluzowka', 'zoladek-otw-miesnie', 'zoladek-otw-sluzowka', 'dwun-otw-miesnie', 'dwun-otw-sluzowka']; UK = ['p-zoladek', 'p-przelyk', 'p-dwunastnica']; sO = lambda mm, w, **k: dict(mm=mm, widok=w, ukryj=UK, pokaz=OTW, szklo=['watroba', 'okreznica', 'pecherzyk'], **k)
    q = Z['sciany']; B2('zoladek-otw-miesnie', *q['miesnie'], 'miesien', cel=1600, bl=.6, tlo=1); B2('zoladek-otw-sluzowka', *q['sluzowka'], 'sluzowka', i='p-faldy-zoladka', cel=4500, bl=.5, lt=1, p=3, widok=[-6, 28], sc=sO(175, [-6, 28])); _kf = nar_g_Pw(*q['sluzowka']).naj([[42, -112, 1096]]); R.punkt('p-faldy-zoladka', 'S', _kf[0][0]+_kf[2][0]*.4, n=_kf[2][0], r=.12, p=3, lt=1, widok=[-6, 28], sc=sO(175, [-6, 28]))      # podpis stoi na fałdach trzonu, nie na przełyku
    B2('p-zwieracz-odzwiernika', *q['zwieracz'], 'miesien', cel=480, bl=.5, lt=1, p=3, widok=[-18, 26], sc=sO(58, [-18, 26])); B2('p-banka-powietrzna', *q['banka'], 'jama', cel=450, bl=1., lt=1, p=3, widok=[0, 24], sc=sO(170, [0, 24]))
    v, t = q['sluzowka']; n = normalne(v, t)
    for k, (F, w) in q['laty'].items(): a, b = przytnij(v+n*(1.1 if 'wpustowe' in k else .6), t, F); a, b = bez_okruchow(a, b, .12); B2(k, a, b, 'obszar', cel=1800 if k == 'p-gruczoly-dna' else 600 if k in ('p-gruczoly-odzwiernikowe', 'p-gruczoly-wpustowe') else 420, bl=.3, lt=1, p=3, widok=w, sc=sO(175 if k in ('p-gruczoly-dna', 'p-droga-zoladkowa', 'p-gruczoly-odzwiernikowe') else 75, w))
    # ——— dwunastnica otwarta od przodu
    P, r0, T0, A0, B0, _ = dwunastnica(2., 28); w = norma(np.array([-.05, -.95, .30])); i = dl(P) <= 152; Q, T, A, B, s = geste(P[i], .75, 0, None, norma(np.broadcast_to(w, P[i].shape))); r = np.interp(s, dl(P), r0); hw = np.interp(s, [0, 4, 14, 128, 146, 152], [1.52, 1.45, 1.22, 1.2, .55, .12]); m = 52; u = np.linspace(0, 1, m); K = hw[:, None]+(2*np.pi-2*hw[:, None])*u[None]
    # kierunek przyśrodkowy (ku głowie trzustki) i tylny → kąt fałdu podłużnego
    med = norma(np.array([1., .12, 0])); km = np.arctan2((B*med).sum(1), (A*med).sum(1)) % (2*np.pi); sB, sM = DW['brodawka'], DW['mniejsza']; kB = float(np.interp(sB, s, np.unwrap(km))) % (2*np.pi); med2 = norma(np.array([1., -.22, 0])); jM = int(np.argmin(abs(s-sM))); kM = float(np.arctan2(B[jM]@med2, A[jM]@med2)) % (2*np.pi)
    S0 = []; x = 23.
    while x < 149: S0.append(x); x += rng.uniform(4.6, 6.4)
    S0 = np.array(S0); H = np.interp(S0, [23, 33, 44, 150], [1.8, 4.2, 5.8, 5.6])*rng.uniform(.82, 1.1, len(S0)); kat0 = np.linspace(0, 2*np.pi, 120, endpoint=False); F0 = faldy(s, kat0, S0, H, 1.2, rng, (.5, 1.05)); idx = (K/(2*np.pi)*120).astype(int) % 120; F = np.take_along_axis(F0, idx, 1); F = gf(F, (.8, .8)); rob = .25*np.sin(s[:, None]*1.3+K*3)*np.sin(K*9)
    ss = s[:, None]; dk = np.angle(np.exp(1j*(K-kB)))*r[:, None]; fp = 3.4*np.exp(-(dk/2.6)**2)*sm(50, 58, ss)*(1-sm(sB+1, sB+5, ss)); pap = 6.4*np.exp(-((dk/3.0)**2+((ss-sB)/3.6)**2)**1.4); pok_ = np.exp(-((dk/5.5)**2+((ss-sB)/6.5)**2)); dkm = np.angle(np.exp(1j*(K-kM)))*r[:, None]; pam = 3.0*np.exp(-((dkm/2.0)**2+((ss-sM)/2.2)**2)**1.4); pokm = np.exp(-((dkm/4.)**2+((ss-sM)/4.5)**2))
    WY = np.maximum(F*(1-pok_)*(1-.9*pokm)*(1-.55*np.exp(-(dk/3.2)**2)*sm(50, 58, ss)*(1-sm(sB, sB+6, ss))), 0)+rob*.5; WY = np.maximum(np.maximum(WY, fp), np.maximum(pap, pam)); br = sm(0, .06, u)*sm(0, .06, 1-u); WY = WY*br[None]
    def pktK(Q, R): return Q[:, None]+R[..., None]*(np.cos(K)[..., None]*A[:, None]+np.sin(K)[..., None]*B[:, None])
    Rz = np.broadcast_to(r[:, None], K.shape); Rm = Rz-1.35; Rs = np.maximum(Rm-1.25-WY, 1.); B2('dwun-otw-miesnie', *plyta(pktK(Q, Rz), pktK(Q, Rm)), 'miesien', i='p-dwunastnica-wnetrze', cel=900, bl=.6, lt=1, p=3, widok=[-14, 14], sc=sO(135, [-14, 14])); B2('dwun-otw-sluzowka', *plyta(pktK(Q, Rm-.02), pktK(Q, Rs)), 'sluzowka', i='p-dwunastnica-wnetrze', cel=4000, bl=.7, lt=1, p=3, widok=[-14, 14], sc=sO(135, [-14, 14]))
    Gs = pktK(Q, Rs-.35); Gs2 = pktK(Q, gf(Rs, (1.2, .8))-.75); kol = lambda j, k: int(np.argmin(np.abs(np.angle(np.exp(1j*(K[j]-k)))))); jB = int(np.argmin(abs(s-sB))); cB, cM = kol(jB, kB), kol(jM, kM); dj = lambda mm: int(round(mm/.75))
    widB = wid(-(np.cos(kB)*A[jB]+np.sin(kB)*B[jB])*.75+w*.75)
    for nid, j0, j1, c0, hk in (('p-fald-podluzny-dwunastnicy', int(np.argmin(abs(s-51))), jB-dj(2.5), cB, 3), ('p-brodawka-dwunastnicy-wieksza', jB-dj(4.6), jB+dj(4.6), cB, 4), ('p-brodawka-dwunastnicy-mniejsza', jM-dj(3.4), jM+dj(3.4), cM, 3)):
        g_ = slice(max(0, c0-2*hk), min(m, c0+2*hk+1)); a, b = na_zewn(*lata_g(Gs2, max(0, j0-3), j1+4, g_.start, g_.stop), Q); X_ = (WY-fp*0)[max(0, j0-3):j1+4, g_]; F_ = (pok_ if 'wieksza' in nid else pokm if 'mniejsza' in nid else np.exp(-(dk/2.9)**2)*sm(49, 55, ss)*(1-sm(sB-4, sB-2, ss)))[max(0, j0-3):j1+4, g_].ravel(); 
        if 'fald' in nid: a, b = przytnij(a, b, F_-.5); B2(nid, a, b[:, ::-1], 'obszar', cel=420, bl=.1, lt=1, p=3, widok=widB, sc=sO(62, widB)); continue
        jc, cc, ra_ = (jB, cB, (4.9, 4.3)) if 'wieksza' in nid else (jM, cM, (3.2, 2.9)); om = np.linspace(0, 2*np.pi, 41); da = float(np.interp(s[jc], s, r))*(K[jc, 1]-K[jc, 0]); ps = np.stack([jc+ra_[0]*np.sin(om)/.75, cc+ra_[1]*np.cos(om)/da]); from scipy.ndimage import map_coordinates as mc_; L_(nid, np.stack([mc_(Gs[..., k_], ps, order=1) for k_ in range(3)], 1), .42, p=3, widok=widB, sc=sO(62, widB))
    vB = lambda j, c: norma(Q[j]-Gs[j, c]); R.punkt('p-brodawka-dwunastnicy-wieksza', 'S', Gs[jB, cB]+vB(jB, cB)*.3, n=vB(jB, cB), r=1.0, lt=1, p=4, widok=widB); R.punkt('p-brodawka-dwunastnicy-mniejsza', 'S', Gs[jM, cM]+vB(jM, cM)*.3, n=vB(jM, cM), r=.7, lt=1, p=4, widok=widB)
    # gruczoły dwunastnicze: gronka w tkance podśluzowej od odźwiernika do brodawki większej – widać je na brzegach cięcia i przez ścianę
    GB = []
    for _ in range(50): j = int(rng.integers(6, jB-4)); c = int(rng.integers(1, m-1)); d = norma(np.cos(K[j, c])*A[j]+np.sin(K[j, c])*B[j]); GB.append((Q[j]+d*(r[j]-1.75), d, rng.uniform(.95, 1.4), .6))
    B2('p-gruczoly-dwunastnicze', *kopuly(GB, 0), 'gruczol', cel=1700, bl=.35, lt=1, p=3, widok=[-20, 16], sc=dict(mm=110, widok=[-20, 16], ukryj=UK, pokaz=['zoladek-otw-miesnie', 'zoladek-otw-sluzowka', 'dwun-otw-miesnie'], szklo=['watroba', 'okreznica']))
    # ——————————————————————— otwarte pętle: jelito czcze i kręte
    def petla(ob, a, b, czcze):
        i = (CJ['s'] >= a-1e-6) & (CJ['s'] <= b+1e-6); P = CJ['P'][i]; Q, T, A, B, s = geste(P, .6, 0, None, CJ['A'][i]); r = np.interp(s, dl(P), CJ['R'][i, 0]); L = s[-1]; przod = np.array([0, -1., .15]); pk = np.arctan2(B@przod, A@przod); pk = np.arctan2(np.sin(pk).mean(), np.cos(pk).mean())      # kąt zwrócony do widza (0 = krezka)
        zn = 1 if np.sin(pk) >= 0 else -1; sr = zn*np.clip(abs(pk), 1.0, 1.95 if czcze else 1.32); hw = np.interp(s, [0, 7, L-7, L], [.15, 1.12, 1.12, .15]); m = 64; u = np.linspace(0, 1, m); K = sr+hw[:, None]+(2*np.pi-2*hw[:, None])*u[None]
        if czcze: S0 = np.arange(3.5, L-2, 4.6)+rng.uniform(-.5, .5, len(np.arange(3.5, L-2, 4.6))); H = rng.uniform(4.2, 5.4, len(S0)); F0 = faldy(s, np.linspace(0, 2*np.pi, 128, endpoint=False), S0, H, .95, rng, (.55, 1.), .06, .5); wm, ws = 1.35, 1.1
        else: S0 = np.array([9., 24, 43, 60, 70]); H = rng.uniform(1.5, 2.3, len(S0)); F0 = faldy(s, np.linspace(0, 2*np.pi, 128, endpoint=False), S0, H, 1.0, rng, (.3, .6), .06, .4); wm, ws = 1.0, .9
        idx = (K/(2*np.pi)*128).astype(int) % 128; WY = gf(np.take_along_axis(F0, idx, 1), (.8, .8)); br = sm(0, .06, u)*sm(0, .06, 1-u); aks = .16*np.sin(s[:, None]*4.1+7*np.sin(K*5))*np.sin(K*21+s[:, None]*1.7); WY = (WY+aks)*br[None]; pole = None
        dw = np.angle(np.exp(1j*(K-np.pi)))*r[:, None]      # odległość od brzegu wolnego
        if not czcze: pole = 1-((dw/6.6)**2+((s[:, None]-L*.52)/19.)**2); WY = np.where(pole > -.4, WY*np.clip(-pole/.4, 0, 1), WY)+.45*sm(0, .25, pole)*br[None]
        def pk_(R): return Q[:, None]+R[..., None]*(np.cos(K)[..., None]*A[:, None]+np.sin(K)[..., None]*B[:, None])
        Rz = np.broadcast_to(r[:, None], K.shape); Rm = Rz-wm; Rs = np.maximum(Rm-ws-WY, 1.); bar = 'jelito' if czcze else 'krete'; J = PJ if czcze else PK_; nid = 'p-czcze-wnetrze' if czcze else 'p-krete-wnetrze'; sv = sr if czcze else sr-zn*.45; kO = norma((np.cos(sv)*A+np.sin(sv)*B).mean(0)); wd = wid(kO); print(ob, 'przód', round(float(pk), 2), 'okno', round(float(sr), 2), 'widok', wd)
        res = [PJ, 'p-jelito-czcze-3', PK_, 'p-jelito-krete-3']; sc = dict(mm=62, widok=wd, ukryj=[PJ, PK_], pokaz=[ob+'-miesnie', ob+'-sluzowka']+([J, J+'-3', PK_, PK_+'-2', PK_+'-3', 'p-dwunastnica'] if czcze else ['p-grudki-skupione']), szklo=['okreznica', 'zoladek', 'watroba'])
        B2(ob+'-miesnie', *plyta(pk_(Rz), pk_(Rm)), 'miesien', i=nid, cel=600, bl=.35, lt=1, p=3, widok=wd, sc=sc); B2(ob+'-sluzowka', *plyta(pk_(Rm-.02), pk_(Rs)), 'sluzowka', i=nid, cel=3000 if czcze else 1400, bl=.4, lt=1, p=3, widok=wd, sc=sc); G = pk_(Rs-.1); return dict(G=G, K=K, s=s, Q=Q, A=A, B=B, r=r, pole=pole, sc=sc, wd=wd, L=L, m=m, dw=dw, WY=WY, Rs=Rs)
    j = petla('czcze-otw', *JO, True); k = petla('krete-otw', *KO, False); wn = lambda q, a, c: norma(q['Q'][a]-q['G'][a, c])
    gr = []; i_, tr_ = 0, 0
    while i_ < 18 and tr_ < 4000:
        a, c = int(rng.integers(8, len(j['s'])-8)), int(rng.integers(6, j['m']-6)); tr_ += 1
        if j['WY'][a, c] < .35: gr.append((j['G'][a, c], wn(j, a, c), rng.uniform(.75, 1.05), .8)); i_ += 1
    B2('czcze-grudki', *kopuly(gr, 0), 'wezel', cel=700, bl=.2, tlo=1); j['sc']['pokaz'].append('czcze-grudki')
    PP = np.argwhere(k['pole'] > .06); gr = []; 
    for a, c in PP[rng.permutation(len(PP))]:
        x = k['G'][a, c]
        if all(np.linalg.norm(x-y[0]) > 2.05 for y in gr): gr.append((x-wn(k, a, c)*.30, wn(k, a, c), rng.uniform(.95, 1.2), .62))
    B2('p-grudki-skupione', *kopuly(gr), 'wezel', cel=950, bl=.35, lt=1, p=3, widok=k['wd'], sc=dict(k['sc'], mm=60)); print('grudek w kępie', len(gr))
    # fałdy okrężne: łatka na śluzówce otwartej pętli jelita czczego (te same id co w opisie ogólnym)
    ga, gb = lata_g(j['G'], 3, len(j['s'])-3, 2, j['m']-2); fz = j['WY'][3:-3, 2:-2].ravel(); a, b = przytnij(ga, gb, fz-1.1); B2('p-faldy-okrezne', *(lambda q: (q[0], q[1]))(na_zewn(a, b, j['Q'])), 'obszar', cel=760, bl=.9, lt=1, p=3, widok=j['wd'], sc=j['sc'])
    E.update(j=j, k=k, sO=sO, OTW=OTW, UK=UK); warstwy(E, rng); wycinki(E, rng); reszta(E, rng)
    S = lambda i, **k_: R.scena(i, **k_); BL = lambda i: next(b['sc'] for q_ in R.P for b in q_.b if b['i'] == i and b.get('sc')); PNN = ['p-przelyk-nn-bledne', 'p-zachylek-srodpiersiowo-kregoslupowy', 'p-przelyk-aorta', 'p-przelyk-tchawica', 'p-przelyk-z-nieparzysta', 'p-przelyk-przewod-piersiowy', 'p-przelyk-nn-wsteczne']; PM_ = ['p-m-oskrzelowo-przelykowy', 'p-m-oplucnowo-przelykowy', 'p-m-przeponowo-przelykowy']; WZ_ = ['p-wezly-zoladkowe-dolne', 'p-wezly-trzustkowo-sledzionowe', 'p-wezly-trzewne']
    S('p-przelyk', widok=[35, 6], mm=330, ukryj=PNN+PM_+['p-przelyk-ampulka', 'p-rozwor-przelykowy'], szklo=['serce', 'komory', 'przedsionek', 'pluco']); S('p-przelyk-zwezenia', widok=[35, 6], mm=330, ukryj=PNN+PM_); S('p-przelyk-sciana', **BL('p-przelyk-warstwa-okrezna')); S('p-przelyk-blona-miesniowa', **BL('p-przelyk-warstwa-okrezna'))
    S('p-zoladek', widok=[4, 18], mm=175, ukryj=WZ_+['p-bruzda-posrednia', 'p-banka-powietrzna']); S('p-zoladek-sciana', **sO(175, [-6, 28])); S('p-zoladek-blona-sluzowa', **sO(175, [-6, 28])); S('p-zoladek-blona-miesniowa', **BL('p-wlokna-skosne')); S('p-gruczoly-zoladkowe', **sO(175, [-6, 28]));
    KRZ = ['p-krezka-jelita', 'p-naczynia-mleczowe', 'p-pien-jelitowy', 'p-nasada-krezki', 'p-brzeg-krezkowy', 'p-brzeg-wolny']; JEL = [PJ, PJ+'-2', PJ+'-3', PK_, PK_+'-2', PK_+'-3', 'p-dwunastnica']; S(PJ, widok=[12, 8], mm=230, pokaz=JEL, ukryj=KRZ, szklo=['okreznica', 'zoladek', 'watroba']); S(PK_, widok=[-6, 4], mm=230, pokaz=JEL, ukryj=KRZ, szklo=['okreznica', 'zoladek', 'watroba']); S('p-dwunastnica', widok=[-12, 8], mm=135, ukryj=KRZ+['p-gruczoly-dwunastnicze', 'p-dwunastnica-wnetrze'], szklo=['watroba', 'okreznica']); S('p-jelito-cienkie', widok=[4, 8], mm=300, szklo=['okreznica', 'zoladek', 'watroba'], ukryj=['p-brzeg-krezkowy', 'p-brzeg-wolny', 'p-nasada-krezki', 'p-naczynia-mleczowe', 'p-pien-jelitowy', 'p-krezka-jelita', 'p-m-wieszadlowy-dwunastnicy', 'p-jelito-blona-surowicza', 'p-jelito-warstwa-podluzna', 'p-jelito-warstwa-okrezna', 'p-jelito-tkanka-podsluzowa', 'p-jelito-blona-sluzowa', 'p-kosmki-jelitowe', 'p-gruczoly-jelitowe', 'p-grudki-samotne', 'p-grudki-skupione', 'p-faldy-okrezne']); S('p-jelito-cienkie-sciana', **BL('p-jelito-warstwa-okrezna')); S('p-jelito-blona-miesniowa', **BL('p-jelito-warstwa-okrezna')); S('p-sciana-przewodu', **BL('p-przewod-blona-sluzowa'))
    import json; OJ, DZ = {}, {}
    def _d(n, o): OJ[n['id']] = o; DZ[n['id']] = [c['id'] for c in n.get('c', [])]; [_d(c, n['id']) for c in n.get('c', [])]
    [_d(n, None) for n in json.load(open(T3+'/pok_dane/zoladek.json'))['drzewo']]; OB = {}
    for q_ in R.P:
        for b in q_.b: OB.setdefault(b['i'], set()).add(b['ob'])
    LIN = {e['i'] for q_ in R.P for e in q_.e}
    pot = lambda i: [i]+[x for c in DZ.get(i, []) for x in pot(c)]
    def przytnij_sc(i, sc):
        if not sc.get('pokaz') or i in ('p-uchylek-kretniczy', PJ, PK_) or i.startswith(('p-przelyk-zwez', 'p-przelyk-sas', 'p-przelyk-aor', 'p-przelyk-tch', 'p-przelyk-nn', 'p-przelyk-przew')): return sc
        po_ = set(sc['pokaz']); r = [x for x in DZ.get(OJ.get(i), []) if x != i]+[x for x in pot(i) if x != i]+[OJ.get(i)]; u = [x for x in r if x and (x in OB and not (OB[x] & po_) and OB[x] and x not in LATY_WN or x in LIN and x not in OB)]; return {**sc, 'ukryj': list(dict.fromkeys(sc.get('ukryj', [])+u))}
    LATY_WN = {'p-droga-zoladkowa', 'p-fald-wpustowy', 'p-zastawka-odzwiernika', 'p-gruczoly-wpustowe', 'p-gruczoly-dna', 'p-gruczoly-odzwiernikowe', 'p-fald-podluzny-dwunastnicy', 'p-brodawka-dwunastnicy-wieksza', 'p-brodawka-dwunastnicy-mniejsza'}
    for q_ in R.P:
        for L in (q_.b, q_.e, q_.pk):
            for b in L:
                if b.get('sc'): b['sc'] = przytnij_sc(b['i'], b['sc'])
    for i in list(R.sc): R.sc[i] = przytnij_sc(i, R.sc[i])
    # narząd jako całość: podpisane tylko części widoczne z zewnątrz
    bez = lambda i, zost: [x for x in pot(i) if x != i and x not in zost and (x in OB or x in LIN or x in {p['i'] for q_ in R.P for p in q_.pk})]
    R.sc['p-zoladek']['pokaz'] = ['p-przelyk', 'p-dwunastnica']; R.sc['p-zoladek']['ukryj'] = bez('p-zoladek', {'p-zoladek-sciana-przednia', 'p-krzywizna-mniejsza', 'p-krzywizna-wieksza', 'p-wciecie-katowe', 'p-wpust', 'p-wciecie-wpustowe', 'p-zoladek-czesc-wpustowa', 'p-dno-zoladka', 'p-trzon-zoladka', 'p-kolano-zoladka', 'p-zoladek-czesc-odzwiernikowa', 'p-odzwiernik'})
    R.sc['p-przelyk']['ukryj'] = bez('p-przelyk', {'p-przelyk-czesc-szyjna', 'p-przelyk-czesc-piersiowa', 'p-przelyk-czesc-brzuszna', 'p-przelyk-zwezenie-gorne', 'p-przelyk-zwezenie-srodkowe', 'p-przelyk-zwezenie-dolne'}); R.sc['p-przelyk-zwezenia']['ukryj'] = [x for x in R.sc['p-przelyk']['ukryj']]
    R.sc['p-dwunastnica']['ukryj'] += bez('p-dwunastnica', {'p-dwunastnica-czesc-gorna', 'p-opuszka-dwunastnicy', 'p-dwunastnica-zgiecie-gorne', 'p-dwunastnica-czesc-zstepujaca', 'p-dwunastnica-zgiecie-dolne', 'p-dwunastnica-czesc-pozioma', 'p-dwunastnica-czesc-wstepujaca', 'p-zgiecie-dwunastniczo-jelitowe'})
    R.sc['p-jelito-cienkie']['ukryj'] += bez('p-jelito-cienkie', {'p-dwunastnica', PJ, PK_, 'p-zgiecie-dwunastniczo-jelitowe'})
    for i in ('p-zoladek-sciana', 'p-zoladek-blona-sluzowa'): R.sc[i]['ukryj'] = R.sc[i].get('ukryj', [])+['p-gruczoly-wpustowe', 'p-gruczoly-dna', 'p-gruczoly-odzwiernikowe', 'p-fald-wpustowy', 'p-droga-zoladkowa', 'p-komora-zoladka']
    S('p-krezka-jelita', widok=[152, 8], mm=240, pokaz=JEL[:-1], ukryj=['p-brzeg-krezkowy', 'p-brzeg-wolny', 'p-naczynia-mleczowe', 'p-pien-jelitowy'], szklo=['okreznica', 'zoladek', 'watroba'])
# ———————————————————————————————————————————— warstwy
def warstwy(E, rng):
    R, B2, L_, Z, CPg, CJ, sz, PJ, PK_, JO = [E[k] for k in ('R', 'B2', 'L_', 'Z', 'CPg', 'CJ', 'sz', 'PJ', 'PK_', 'JO')]
    # przełyk zdejmowany warstwami (od góry ku dołowi odsłaniają się coraz głębsze): dolny koniec obcięty – gwiazdkowate światło
    zz = dict(z=(1262, 1238), pd=(1241, 1226), ok=(1229, 1213), ps=(1216, 1201), bl=(1204, 1194), sl=(1197, 1180)); kat = CPg['kat']; m = len(kat); W = []
    def rurka2(z0, z1, o, w, gwiazda=0, konc=None):
        i = np.where((CPg['s'] >= sz(z0)) & (CPg['s'] <= sz(z1)))[0]; R0 = CPg['R'][i]+.75; f = lambda d, g=0.: np.maximum(R0-d-g*(.5+.5*np.cos(6*kat[None]+.3*np.sin(CPg['s'][i][:, None]/14.)))**.8, .35); p = lambda Rr: pkt(CPg['P'][i], CPg['A'][i], CPg['B'][i], kat, Rr); G, H = p(f(o, gwiazda if gwiazda < 0 else 0)), p(f(w, abs(gwiazda))); return powloka(G, H)
    WR = (('przelyk-w-zewnetrzna', 'p-przelyk-blona-zewnetrzna', 'z', 0, .55, 'blona', 0), ('przelyk-w-podluzna', 'p-przelyk-warstwa-podluzna', 'pd', .57, 1.5, 'miesien', 0), ('przelyk-w-okrezna', 'p-przelyk-warstwa-okrezna', 'ok', 1.52, 2.45, 'miesien', 0), ('przelyk-w-podsluzowa', 'p-przelyk-tkanka-podsluzowa', 'ps', 2.47, 3.3, 'tluszcz', 0), ('przelyk-w-blaszka', 'p-przelyk-blaszka-miesniowa', 'bl', 3.32, 3.75, 'miesien', 0), ('przelyk-w-sluzowka', 'p-przelyk-blona-sluzowa', 'sl', 3.77, 4.6, 'przelyk', 2.6)); obs = [w[0] for w in WR]+['przelyk-gora', 'przelyk-dol']; wd = [32, -22]
    from zol_cewy import siatka_cewy; B2('przelyk-gora', *siatka_cewy(CPg, 0, sz(1259), od=.3, co=2), 'przelyk', cel=400, tlo=1)
    sc = dict(mm=95, widok=wd, ukryj=['p-przelyk'], pokaz=obs[:-1], szklo=['serce', 'komory', 'przedsionek', 'pluco', 'aorta', 'watroba', 'mostek', 'zebr', 'przepona'])
    for ob, nid, k, o, w, bar, g in WR: v, t = rurka2(*zz[k], o, w, g); B2(ob, v, t, bar, i=nid, cel=620 if g else 380, bl=.12, lt=1, p=3, widok=wd, sc=sc)
    zO = {'z': (1259, 1238), 'pd': (1237, 1226), 'ok': (1225, 1213), 'ps': (1212, 1201), 'bl': (1200, 1194), 'sl': (1193, 1181)}
    for ob, nid, k, o, w, bar, g in WR:
        za, zb = zO[k]; pt = lambda z_, a: punkt_na(CPg, sz(z_), a, .75-o+.18)[0]; kk = np.linspace(0, 2*np.pi, 37)
        for z_ in ((za-.6, zb+.6) if k != 'ok' else np.linspace(za-1, zb+1, 5)): L_(nid, np.array([pt(z_, a) for a in kk]), .38, p=3, widok=wd, sc=sc)
        if k == 'pd':
            for a in np.linspace(0, 2*np.pi, 13)[:-1]: L_(nid, np.array([pt(z_, a) for z_ in np.linspace(za-.6, zb+.6, 5)]), .34, p=3, widok=wd, sc=sc)
    B2('przelyk-podsluz-dol', *rurka2(1216, 1124, 2.47, 3.3), 'tluszcz', cel=420, bl=.3, tlo=1)
    # splot żylny w tkance podśluzowej (odsłonięty na warstwie podśluzowej) i gruczoły
    s0, s1 = sz(1262), sz(1130)
    for j in range(7):
        s = np.arange(s0, s1, 4.); kk = j*2*np.pi/7+.32*np.sin(s/11.+j*1.9); P = np.array([punkt_na(CPg, a, b, 0.75-2.75)[0] for a, b in zip(s, kk)]); R.naczynie('p-przelyk-sploty-zylne', 'S', P, [.75, 1.05], 'z', lt=1, p=3, widok=wd, sc=dict(sc, mm=120, ukryj=['p-przelyk'], pokaz=['przelyk-podsluz-dol', 'przelyk-w-okrezna', 'przelyk-w-podluzna', 'przelyk-w-zewnetrzna', 'przelyk-gora', 'p-zoladek']))
        for q in range(3): a = float(s0+30+q*32+j*3); k0 = j*2*np.pi/7+.32*np.sin(a/11.+j*1.9); k1 = (j+1)*2*np.pi/7+.32*np.sin((a+7)/11.+(j+1)*1.9); R.naczynie('p-przelyk-sploty-zylne', 'S', np.array([punkt_na(CPg, a+7*u, k0+((k1-k0+np.pi) % (2*np.pi)-np.pi)*u, 0.75-2.7)[0] for u in np.linspace(0, 1, 6)]), [.55], 'z', lt=1, p=3, widok=wd)
    GP = []
    for z in np.linspace(1213, 1126, 48): k = rng.uniform(0, 6.28); p, d = punkt_na(CPg, sz(z), k, 0.75-2.6); GP.append((p, d, rng.uniform(.75, 1.05), .7))
    B2('p-gruczoly-przelykowe', *kopuly(GP, -1), 'gruczol', cel=700, bl=.3, lt=1, p=3, widok=[30, 5], sc=dict(mm=110, ukryj=['p-przelyk'], pokaz=['przelyk-podsluz-dol', 'przelyk-w-okrezna', 'przelyk-w-podluzna', 'przelyk-w-zewnetrzna', 'przelyk-gora']))
    # ——— żołądek: trzy warstwy mięśni jako kolejne powłoki
    v, t, n = Z['v'], Z['t'], Z['n']; I = Z['I']; hq, hM = ZB.ulamek(v, t, I['M'], I['G']); g = Z['gv']; f = Z['fv']; kat_, nk = Z['F']['od']; rw = np.linalg.norm(v-ZB.WPU, axis=1); m = lambda *a: np.minimum.reduce(a)
    def powl(F, od, gr): a, b = przytnij(v+n*od, t, F); a, b = bez_okruchow(a, b, .05); return grubo(a, b, gr)
    ug = lambda K_: (lambda s_: s_[cKDTree(K_).query(v)[1]]/s_[-1])(dl(K_)); okr = rozmyte(gladkie(.45*((1-hq)*ug(I['M'])+hq*ug(I['G']))+.55*(1-np.clip(g/np.percentile(g, 99), 0, 1)), t, 20), v, 8., 4); E['okr'] = okr
    fala = .025*np.sin(g/9.)+.012*np.sin(g/3.7+hq*9); oknoP = .30-np.hypot((hq-.50)/1., 0)  # pas między krzywiznami, w którym warstwa podłużna jest cienka
    dno = (v-I['wciecie'])@norma(np.array([0, 0, 1.])-W_()*W_()[2]); Fp = np.maximum(.20+fala-hq, hq-.80+fala)*90; Fp = np.where(g < 34, 8., Fp); Fp = gladkie(np.maximum(Fp, 8-rw*.45), t, 3)      # przy odźwierniku obejmuje cały obwód, u góry przechodzi z przełyku
    przod = f > 0; F_ok = np.where(przod, np.hypot((hq-.50)/.27, (g-128)/40.)-1, 1.)*20; F_ok = gladkie(np.where(g < 60, 20, F_ok), t, 6)      # okno w warstwie okrężnej na ścianie przedniej
    dol = norma(np.array([.10, 0, -1.])-W_()*(np.array([.10, 0, -1.])@W_())); bok = norma(np.cross(W_(), dol)); bok = bok if bok[0] > 0 else -bok; r_ = v-I['wciecie']; sko = np.arctan2(r_@bok, r_@dol)/np.pi+.5      # kierunek od wcięcia wpustowego: 0,5 – prosto w dół trzonu, 1 – w lewo ku krzywiźnie większej
    Fs = m((hq-.20-fala)*90, (g-70)*.8, (.97-hq)*90); Fs = gladkie(Fs, t, 3); E['sko'] = sko
    ukM = dict(mm=175, widok=[2, 22], ukryj=['p-zoladek'], pokaz=['zol-m-podluzna', 'zol-m-okrezna', 'zol-m-skosne'], szklo=['watroba', 'okreznica'])
    B2('zol-m-podluzna', *powl(Fp, .55, .9), 'miesien', i='p-zoladek-warstwa-podluzna', cel=900, bl=.8, lt=1, p=3, widok=[2, 22], sc=ukM); B2('zol-m-okrezna', *powl(F_ok, -.55, .9), 'miesien', i='p-zoladek-warstwa-okrezna', cel=1000, bl=.8, lt=1, p=3, widok=[2, 22], sc=ukM); B2('zol-m-skosne', *powl(Fs, -1.75, .9), 'miesien', i='p-wlokna-skosne', cel=900, bl=.8, lt=1, p=3, widok=[2, 22], sc=ukM)
    def wlok(nid, pola, F, od_):
        for q_ in pola:
            for P, z_ in izolinie(v+n*od_, t, q_, 30)[:4]:
                w_ = F[cKDTree(v+n*od_).query(P)[1]] > .6; kr = np.flatnonzero(np.diff(np.r_[0, w_.astype(int), 0]))
                for a, b in zip(kr[::2], kr[1::2]):
                    if b-a > 9: L_(nid, rowno(g1(P[a:b], 2., axis=0, mode='nearest'), 4.), .55, p=3, widok=[2, 22], sc=ukM)
    wlok('p-zoladek-warstwa-podluzna', [hq-c for c in (.06, .13, .87, .94)], Fp, 1.2); wlok('p-zoladek-warstwa-okrezna', [(okr-c)*100 for c in np.arange(.14, .95, .062)], m(m(F_ok, -Fp), (hq-.155)*60), .1); wlok('p-wlokna-skosne', [np.where(np.linalg.norm(r_, axis=1) > 15, sko-c, 1.) for c in np.arange(.45, 1., .05)], m(Fs, -F_ok), -1.1)
    # błona surowicza (z gołymi pasmami wzdłuż krzywizn i siodłem dna) i tkanka podśluzowa
    Fser = m((hq-.035)*90, (.975-hq)*90, -Z['laty']['p-siodlo-dna'][0]+0., rw-9); a, b = przytnij(v+n*1.5, t, rozmyte(Fser, v, 3.)); a, b = bez_okruchow(a, b, .1); B2('p-zoladek-blona-surowicza', *grubo(a, b, .5), 'blona', cel=1150, bl=.5, lt=1, p=3, widok=[2, 18], sc=dict(mm=175, pokaz=['p-zoladek'], ukryj=['p-zoladek-tkanka-podsluzowa', 'p-zoladek-blona-sluzowa', 'p-polka-zoladkowe', 'p-doleczki-zoladkowe'])); 
    # kierunki włókien dla warstw mięśni: [u, a, b, ścięgno]
    E['WL'] = dict(v=v, u_podl=g/260., a_podl=hq, u_okr=hq, a_okr=g/260.)
    # ——— pętla jelita czczego zdjęta warstwami (ogólny plan ściany przewodu): powiększony, prosty odcinek obok siebie w miejscu pętli
    i = (CJ['s'] >= JO[0]-1e-6) & (CJ['s'] <= JO[1]+1e-6); P = CJ['P'][i]; Q, T, A, B, s = geste(P, 1.2, 0, None, CJ['A'][i]); r = np.interp(s, dl(P), CJ['R'][i, 0])+.6; L = s[-1]; kt = np.linspace(0, 2*np.pi, 40, endpoint=False); prz = np.array([0, -1., .1])
    F0 = gf(faldy(s, kt, np.arange(3., L, 4.6), np.full(len(np.arange(3., L, 4.6)), 4.4), 1.0, rng, (.6, 1.), .06, .5), (.6, .6), mode=('nearest', 'wrap')); obw = []; GO = []; x0 = 0.
    for ob, nid, x1, o, w, bar in (('sc-surowicza', 'p-przewod-blona-surowicza', .30, 0, .4, 'blona'), ('sc-podluzna', 'p-przewod-warstwa-podluzna', .47, .42, 1.0, 'miesien'), ('sc-okrezna', 'p-przewod-warstwa-okrezna', .64, 1.02, 1.95, 'miesien'), ('sc-podsluzowa', 'p-przewod-tkanka-podsluzowa', .80, 1.97, 2.6, 'tluszcz'), ('sc-sluzowka', 'p-przewod-blona-sluzowa', 1., 2.62, 3.2, 'sluzowka')):
        q = (s <= L*x1+1e-6) & (s >= L*x0-3.); pz = lambda d: pkt(Q[q], A[q], B[q], kt, np.maximum(r[q][:, None]-d, .8)*np.ones((q.sum(), 40))); GO.append((nid, ob, L*x0+.8, L*x1-.8, o)); H = pz(w) if ob != 'sc-sluzowka' else pz(w+F0[q]); obw.append((ob, nid, bar, *powloka(pz(o), H))); x0 = x1
    kO = -T[len(T)//2]*0+norma(prz); wd2 = wid(norma(T[-1]*.62+prz*.8)); scS = dict(mm=95, widok=wd2, ukryj=[PJ, PK_], pokaz=[o[0] for o in obw]+[PJ, PJ+'-3', PK_, PK_+'-2', PK_+'-3', 'p-dwunastnica'], szklo=['okreznica', 'zoladek', 'watroba'])
    for ob, nid, bar, a, b in obw: B2(ob, a, b, bar, i=nid, cel=760 if ob == 'sc-sluzowka' else 340, bl=.12, lt=1, p=3, widok=wd2, sc=scS)
    for nid, ob, sa, sb, o in GO:
        f = lambda s_, a: (lambda j: Q[j]+(r[j]-o+.25)*(np.cos(a)*A[j]+np.sin(a)*B[j]))(int(np.argmin(np.abs(s-s_)))); kk = np.linspace(0, 2*np.pi, 33)
        for s_ in ((sa, sb) if 'okrezna' not in ob else np.linspace(sa, sb, 5)): L_(nid, np.array([f(s_, a) for a in kk]), .42, p=3, widok=wd2, sc=scS)
        if 'podluzna' in ob:
            for a in np.linspace(0, 2*np.pi, 13)[:-1]: L_(nid, np.array([f(s_, a) for s_ in np.linspace(sa, sb, 6)]), .36, p=3, widok=wd2, sc=scS)
def W_(): return ZB.W
# ———————————————————————————————————————————— powiększone wycinki ściany
def osmio(c, a, k):
    k = norma(np.asarray(k, float)); x = norma(np.cross(k, [.3, .8, .2])); y = np.cross(k, x); v = np.array([x*a[0], y*a[0], -x*a[0], -y*a[0], k*a[1], -k*a[1]])+c; return v, np.array([(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (1, 0, 5), (2, 1, 5), (3, 2, 5), (0, 3, 5)], 'i8')
def slupek(P, r, boki=6): v, t = rurka(P, r, boki); return v, t
def wycinki(E, rng):
    """dwa modele powiększone (ok. 10×): ściana jelita cienkiego z fałdem, kosmkami i grudką; śluzówka i ściana żołądka z pólkami i dołeczkami"""
    B2, R, CJ, PJ, PK_, JO, L_ = [E[k] for k in ('B2', 'R', 'CJ', 'PJ', 'PK_', 'JO', 'L_')]
    def blok(C0, nazwa, warstwy_, wx, wy, wierzch, u, vv, w, sc, wd):
        """warstwy_: (ob, id, barwa, dół, góra) – płyty; góra ostatniej = funkcja wierzch; u (szerokość), vv (w głąb), w (ku światłu) – osie; każda wyższa warstwa krótsza z prawej strony (schodki)"""
        L = lambda a, b, c: C0+u*a[..., None]+vv*b[..., None]+w*c[..., None]; n = len(warstwy_)
        for j, (ob, nid, bar, d0, d1) in enumerate(warstwy_):
            x1 = wx-(wx*.42)*j/max(1, n-1); xx = np.linspace(0, x1, max(6, int(x1/.55))); yy = np.linspace(0, wy, int(wy/.55)); a, b = np.meshgrid(xx, yy, indexing='ij'); f = lambda d: d(a, b) if callable(d) else d+0*a; g0, g1_ = f(d0), f(d1); v, t = plyta(L(a, b, g1_), L(a, b, g0)); B2(ob, v, t, bar, cel=360 if callable(d1) else 100, bl=.1, **(dict(i=nid, lt=1, p=4, widok=wd, sc=sc) if nid else dict(tlo=1)))
            if nid and nid != 'p-polka-zoladkowe':
                xs = wx-(wx*.42)*(j+1)/max(1, n-1) if j < n-1 else 0.; e_ = lambda a, b, h, od_=0.: L(np.atleast_1d(a)*1., np.full(np.size(a), 1.)*b if np.ndim(b) == 0 else b, f(d1)*0+0 if 0 else h)
                gr_ = lambda a, b, c: (lambda a, b: L(a, b, (c(a, b) if callable(c) else np.full(a.shape, float(c)))))(*np.broadcast_arrays(np.asarray(a, float), np.asarray(b, float)))
                yy_ = np.linspace(.15, wy-.15, 40); xx_ = np.linspace(xs+.15, x1-.15, 14); g_ = lambda a, b: (d1(a, b) if callable(d1) else np.full(a.shape, float(d1)))+.14
                L_(nid, rowno(np.vstack([gr_(xx_, .15, g_), gr_(x1-.15, yy_, g_), gr_(xx_[::-1], wy-.15, g_), gr_(xs+.15, yy_[::-1], g_), gr_(xx_[:1], .15, g_)]), .8), .2, p=4, widok=wd, sc=sc)
                xf = np.linspace(.1, x1-.1, 30); L_(nid, rowno(np.vstack([gr_(xf, -.14, d0), gr_(xf[::-1], -.14, d1), gr_(xf[:1], -.14, d0)]), .8), .16, p=4, widok=wd, sc=sc)
        return L
    # ——— jelito: warstwy od surowicy (dół) do śluzówki (góra); fałd okrężny w poprzek
    p0, k0 = punkt_na(CJ, (JO[0]+JO[1])/2, 0); u = np.array([1., 0, 0]); vv = norma(np.array([0, .62, .78])); w = norma(np.cross(u, vv)); w = w if w[1] < 0 else -w; vv = np.cross(w, u); C0 = np.array([p0[0]-18, -232., p0[2]-14]); wx, wy = 38., 26.
    fald = lambda a, b: 9.5*np.exp(-np.abs((b-13.5-1.2*np.sin(a/9.))/3.1)**2.8); grd = lambda a, b: 0*a
    psg = lambda a, b: 5.4+.82*fald(a, b); bmg = lambda a, b: psg(a, b)+.55; slg = lambda a, b: bmg(a, b)+2.3
    wd = wid(norma(np.array([-.22, -1., .12]))); ob = ['w-surowicza', 'w-podluzna', 'w-okrezna', 'w-podsluzowa', 'w-blaszka', 'w-sluzowka', 'w-kosmki', 'w-gruczoly', 'w-grudka']; sc = dict(mm=62, widok=wd, ukryj=[PJ, PK_], pokaz=ob, szklo=['okreznica', 'zoladek', 'watroba', 'skora', 'prosty', 'kresa'])
    LL = blok(C0, 'j', (('w-surowicza', 'p-jelito-blona-surowicza', 'blona', 0, .5), ('w-podluzna', 'p-jelito-warstwa-podluzna', 'miesien', .52, 1.6), ('w-okrezna', 'p-jelito-warstwa-okrezna', 'miesien', 1.62, 3.6), ('w-podsluzowa', 'p-jelito-tkanka-podsluzowa', 'tluszcz', 3.62, psg), ('w-blaszka', None, 'miesien', lambda a, b: psg(a, b)+.02, bmg), ('w-sluzowka', 'p-jelito-blona-sluzowa', 'sluzowka', lambda a, b: bmg(a, b)+.02, slg)), wx, wy, None, u, vv, w, sc, wd)
    x1 = wx*.58; top = lambda a, b: LL(np.array([a]), np.array([b]), np.array([slg(np.array([a]), np.array([b]))[0]]))[0]
    def nrm(a, b): e = .3; da = top(a+e, b)-top(a-e, b); db = top(a, b+e)-top(a, b-e); k = norma(np.cross(da, db)); return k if k@w > 0 else -k
    V = []; ml = []
    for a in np.arange(1.1, x1-.4, 2.75):
        for b in np.arange(1., wy-.4, 2.75):
            a_, b_ = a+rng.uniform(-.3, .3), b+rng.uniform(-.3, .3); p, k = top(a_, b_), nrm(a_, b_); 
            if (a_-7.5)**2+((b_-.8)*.8)**2 < 9.: continue      # nad grudką kosmków brak
            h = rng.uniform(3.0, 3.7); kk = norma(k+rng.normal(0, .10, 3)); V.append(slupek(np.stack([p-k*.3, p+kk*h*.62, p+kk*h*.9, p+kk*h]), [.80, .74, .5, .15], 5))
            if b < 1.6 and len(ml) < 9: ml.append((p, kk, h))
    B2('w-kosmki', *polacz(*V), 'sluzowka', i='p-kosmki-jelitowe', cel=5200, bl=.02, lt=1, p=4, widok=wd, sc=dict(sc, mm=62)); print('kosmków', len(V))
    # gruczoły jelitowe: cewki w śluzówce, widoczne na przedniej ścianie wycinka; grudka samotna w śluzówce i podśluzowej
    GG = [slupek(np.stack([LL(np.array([a]), np.array([-.12]), np.array([bmg(np.array([a]), np.array([0.]))[0]+c]))[0] for c in (.35, 1.2, 2.25)]), [.34, .26, .24], 6) for a in np.arange(.9, x1-.4, 1.05) if abs(a-7.5) > 2.8]; B2('w-gruczoly', *polacz(*GG), 'gruczol', i='p-gruczoly-jelitowe', cel=900, bl=.03, lt=1, p=4, widok=wd, sc=dict(sc, mm=62))
    c = LL(np.array([7.5]), np.array([.7]), np.array([slg(np.array([7.5]), np.array([.7]))[0]-1.1]))[0]; B2('w-grudka', *elipsoida(c, (2.3, 2.3, 1.9), w, 2), 'wezel', i='p-grudki-samotne', cel=320, bl=.03, lt=1, p=4, widok=wd, sc=dict(sc, mm=62))
    # ——— żołądek: śluzówka z pólkami (areae gastricae) i dołeczkami, na przekroju gruczoły i warstwy (jak ryc. 155)
    C0 = np.array([22., -238., 1078.]); wx, wy = 34., 24.; pt = rng.uniform([0, 0], [wx, wy], (400, 2)); K = []
    for x in pt:
        if all(np.linalg.norm(x-y) > 4.6 for y in K): K.append(x)
    Tk = cKDTree(np.array(K)); 
    def polka(a, b): d, _ = Tk.query(np.stack([a+.5*np.sin(b*1.3), b+.5*np.sin(a*1.1)], -1), k=2); return 6.8+1.35*(1-np.exp(-np.clip(d[..., 1]-d[..., 0], 0, 9)/1.0))+.16*np.sin(a*3.1+2*np.sin(b*2.3))*np.sin(b*3.3)
    ob = ['z-surowicza', 'z-podluzna', 'z-okrezna', 'z-skosne', 'z-podsluzowa', 'z-blaszka', 'z-sluzowka', 'z-doleczki', 'z-gruczoly']; wd = wid(norma(np.array([-.25, -1., .22]))); sc = dict(mm=56, widok=wd, ukryj=['p-zoladek'], pokaz=ob, szklo=['watroba', 'okreznica', 'skora', 'prosty', 'kresa', 'zebr', 'chrzastk'])
    LL = blok(C0, 'z', (('z-surowicza', None, 'blona', 0, .45), ('z-podluzna', None, 'miesien', .47, 1.35), ('z-okrezna', None, 'miesien', 1.37, 2.7), ('z-skosne', None, 'miesien', 2.72, 3.5), ('z-podsluzowa', 'p-zoladek-tkanka-podsluzowa', 'tluszcz', 3.52, 4.7), ('z-blaszka', None, 'miesien', 4.72, 5.1), ('z-sluzowka', 'p-polka-zoladkowe', 'sluzowka', 5.12, polka)), wx, wy, None, u, vv, w, sc, wd)
    x1 = wx*.58; D = []; GZ = []; FV = []
    for a in np.arange(.7, x1-.3, 1.6):
        for b in np.arange(.5, wy-.3, 1.6):
            a_, b_ = a+rng.uniform(-.2, .2), b+rng.uniform(-.2, .2); z_ = polka(np.array([a_]), np.array([b_]))[0]; D.append(osmio(LL(np.array([a_]), np.array([b_]), np.array([z_+.03]))[0], (.24, .2), w))
        z_ = polka(np.array([a]), np.array([0.]))[0]; g0 = lambda da, c: LL(np.array([a+da]), np.array([-.14]), np.array([c]))[0]; GZ += [slupek(np.stack([g0(0, z_-.05), g0(0, z_-.75)]), [.24, .16], 6), slupek(np.stack([g0(0, z_-.7), g0(-.16, 6.2), g0(-.2, 5.35)]), [.13, .13, .17], 6), slupek(np.stack([g0(0, z_-.7), g0(.16, 6.2), g0(.2, 5.35)]), [.13, .13, .17], 6)]
    B2('z-doleczki', *polacz(*[(a_, b_[:4]) for a_, b_ in D]), 'miazga', cel=1700, bl=.01, tlo=1); B2('p-doleczki-zoladkowe', *polacz(*[((a_-a_.mean(0))*2.1+a_.mean(0)+w*.06, b_[:4]) for a_, b_ in D]), 'obszar', cel=1700, bl=.01, lt=1, p=4, widok=wd, sc=dict(sc, mm=56)); B2('z-gruczoly', *polacz(*GZ), 'gruczol', cel=520, bl=.12, tlo=1)
    aa, bb = np.meshgrid(np.linspace(.3, x1-.3, 90), np.linspace(.3, wy-.3, 110), indexing='ij'); dd_ = Tk.query(np.stack([aa+.5*np.sin(bb*1.3), bb+.5*np.sin(aa*1.1)], -1), k=2)[0]; GP_ = LL(aa, bb, polka(aa, bb)+.10); pv, pt_ = lata_g(GP_, 0, 90, 0, 110)
    for P, zam in izolinie(pv, pt_, (dd_[..., 1]-dd_[..., 0]-.85).ravel(), 5.): L_('p-polka-zoladkowe', rowno(g1(P, 1.5, axis=0, mode='wrap' if zam else 'nearest'), .7), .14, p=4, widok=wd, sc=sc)
    v, t = np.meshgrid(np.linspace(1.2, x1-1, 46), np.linspace(1.2, 11.5, 30), indexing='ij'); G = LL(v, t, polka(v, t)+.05+.17*np.abs(np.sin(v*3.3+1.4*np.sin(t*2.6)))**2.); a, b = lata_g(G, 0, 46, 0, 30); nb = normalne(a, b); b = b if (nb@w).mean() > 0 else b[:, ::-1]; B2('p-faldy-kosmkowate', a, b, 'obszar', cel=460, bl=.1, lt=1, p=4, widok=wd, sc=dict(sc, mm=52))
# ———————————————————————————————————————————— węzły, chłonne, m. przełyku
def rown_(P, n): s = dl(P); q = np.linspace(0, s[-1], n); return np.stack([np.interp(q, s, P[:, k]) for k in range(3)], 1)
def reszta(E, rng):
    B2, R, Z, CPg, CJ, GR, LJ, sz, PJ, PK_ = [E[k] for k in ('B2', 'R', 'Z', 'CPg', 'CJ', 'GR', 'LJ', 'sz', 'PJ', 'PK_')]; W = ZB.W; M, G_ = Z['M'], Z['G']; v, n = Z['v'], Z['n']; T = cKDTree(v)
    def wz(nid, L, w, mm=150, **k): B2(nid, *polacz(*[elipsoida(c, np.array([a*.72, a*.82, a])*(1+rng.normal(0, .06, 3)), kk, 1) for c, a, kk in L]), 'wezel', cel=46*len(L), bl=.25, lt=1, p=3, widok=w, sc=dict(mm=mm, **k))
    na = lambda L, u, od: (lambda p: p+norma(n[T.query(p, k=6)[1]].mean(0))*od)(np.array([np.interp(u, dl(L)/dl(L)[-1], L[:, k]) for k in range(3)])); st = lambda L, u: norma(np.array([np.interp(min(1, u+.02), dl(L)/dl(L)[-1], L[:, k]) for k in range(3)])-np.array([np.interp(max(0, u-.02), dl(L)/dl(L)[-1], L[:, k]) for k in range(3)]))
    wz('p-wezly-zoladkowe-dolne', [(na(G_, u, 3.4), 2.9+.4*np.sin(u*40), st(G_, u)) for u in (.60, .66, .72, .78, .84, .90, .95)]+[(ZB.PYL+np.array(o, float), 2.7, (0, 0, 1)) for o in ((3, 14, -4), (-3, 16, 3), (7, 13, 5))], [0, 6])
    import json as js_; TS = max((np.array(c['os'], float).reshape(-1, 3)/20 for c in js_.load(open(T3+'/dane3d.json'))['e'] if c['i'] == 't-sledzionowa'), key=len); TS = rowno(TS, 1.); tS = lambda u: TS[int(u*(len(TS)-1))]; wz('p-wezly-trzustkowo-sledzionowe', [(tS(u)+np.array([0, 0, 4.4]), a, tS(min(1, u+.03))-tS(u-.03)) for u, a in ((.30, 3.), (.44, 2.8), (.58, 3.1), (.71, 2.8), (.84, 3.), (.95, 2.7))], [10, 20], ukryj=['p-zoladek'], pokaz=['p-trzustka', 'p-sledziona'], szklo=['watroba']); wz('p-wezly-trzewne', [((x, y, z), a, k) for x, y, z, a, k in ((13, -112, 1087, 3.6, (0, 0, 1)), (-1, -113, 1087, 3.5, (.2, 0, 1)), (14, -118, 1079, 3.3, (1, 0, 0)), (-3, -120, 1080, 3.2, (1, 0, .2)), (6, -111, 1091, 3.4, (1, 0, 0)), (1, -112, 1076, 3.0, (0, 0, 1)))], [0, 12], mm=90, ukryj=['p-zoladek'])
    # pasma mięśniowe przełyku: do oskrzela lewego, opłucnej i przepony
    from nar_g import tasma; pas = lambda s_, k_, kon, sz_=(3.2, 2.2): tasma(krzywa([punkt_na(CPg, s_, k_, .1)[0], (punkt_na(CPg, s_, k_, 1.5)[0]+np.array(kon))/2+np.array([0, 0, -1.5]), kon], 1.2), punkt_na(CPg, s_, k_)[1], sz_, .9, 8)
    kk = lambda z_, d: kat_ku(CPg, sz(z_), d); B2('p-m-oskrzelowo-przelykowy', *polacz(pas(sz(1262), kk(1262, (.45, -1, 0)), (15., -80.5, 1280)), pas(sz(1256), kk(1256, (.75, -1, 0)), (20., -79.5, 1275.))), 'miesien', cel=200, bl=.2, lt=1, p=3, widok=[40, 6], sc=dict(mm=75, pokaz=['sas-tchawica', 'p-przelyk'], szklo=['serce', 'komory', 'przedsionek', 'pluco', 'mostek']))
    from ot_baza import paczka as pcz; LP_ = np.concatenate([zagesc(*zgrzej(*x, 1e-3), 3.)[0] for (k_, s_), x in pcz('podstawa').items() if k_.startswith('pluco') and s_ == 'L']); yg, zg = np.meshgrid(np.linspace(-92, -58, 18), np.linspace(1178, 1228, 26), indexing='ij'); T2 = cKDTree(LP_[LP_[:, 0] < 60][:, 1:]); X2 = LP_[LP_[:, 0] < 60][:, 0]; xg = np.array([[min([X2[q] for q in T2.query_ball_point([y_, z_], 4.)] or [30.]) for y_, z_ in zip(a_, b_)] for a_, b_ in zip(yg, zg)]); xg = gf(np.minimum(xg, 34), 2.)-1.; Gp = np.stack([xg, yg, zg], -1); plo = lambda y_, z_: Gp[int(np.argmin(abs(yg[:, 0]-y_))), int(np.argmin(abs(zg[0]-z_)))]
    B2('sas-oplucna', *grubo(*lata_g(Gp, 0, 18, 0, 26), .8), 'blona', cel=360, bl=.3, tlo=1); B2('p-m-oplucnowo-przelykowy', *polacz(*[pas(sz(z_), kk(z_, (1, -.2, 0)), plo(y_, z_+4), (3.4, 2.6)) for z_, y_ in ((1212, -76), (1202, -79), (1192, -82))]), 'miesien', cel=300, bl=.2, lt=1, p=3, widok=[8, 8], sc=dict(mm=75, pokaz=['sas-oplucna', 'p-przelyk']))
    vP, tP = E['G']['p-rozwor-przelykowy-pierscien', 'S']['v'], E['G']['p-rozwor-przelykowy-pierscien', 'S']['t']; TP = cKDTree(vP); pmP = []
    for a_ in np.linspace(0, 2*np.pi, 9)[:-1]:
        z_ = min(1172., vP[TP.query(punkt_na(CPg, sz(1158), a_, 5.)[0])[1]][2]+13); kon = vP[TP.query(punkt_na(CPg, sz(z_-13), a_, 6.)[0])[1]]; pmP.append(pas(sz(z_), a_, kon, (3.4, 2.4)))
    B2('p-m-przeponowo-przelykowy', *polacz(*pmP), 'miesien', cel=360, bl=.2, sw=1, lt=1, p=3, widok=[14, 24], sc=dict(mm=80, pokaz=['p-przelyk', 'p-rozwor-przelykowy-pierscien']))
    # zachyłek śródpiersiowo-kręgosłupowy: fałd prawej opłucnej między przełykiem a kręgosłupem (s. 165)
    KRP = np.concatenate([zagesc(*zgrzej(*x, 1e-3), 2.)[0] for (k_, s_), x in pcz('podstawa').items() if k_.startswith(('kreg-th', 'krazki'))]); KRP = KRP[(KRP[:, 2] > 1140) & (KRP[:, 2] < 1260) & (KRP[:, 1] < -45)]; Tk2 = cKDTree(KRP[:, [0, 2]]*[1, .6]); yk = lambda x_, z_: KRP[Tk2.query_ball_point([x_, z_*.6], 4.), 1].min()-.8; ZR = []
    for z_ in np.linspace(1168, 1236, 18):
        s_ = sz(z_); pr = [punkt_na(CPg, s_, kk(z_, d), .7)[0] for d in ((-.75, -1, 0), (-1, -.2, 0), (-1, .7, 0), (-.5, 1, 0), (.15, 1, 0))]; x0_ = pr[-1][0]; tyl = [np.array([x_, max(yk(x_, z_), pr[-1][1]+.8), z_]) for x_ in (x0_, x0_-6, x0_-12, x0_-18)]; ZR.append(rown_(krzywa(pr+[(pr[-1]+tyl[0])/2+[1.2, 0, 0]]+tyl, 1.), 30))
    ZR = gf(np.array(ZR), (1.5, .6, 0)); B2('p-zachylek-srodpiersiowo-kregoslupowy', *grubo(*lata_g(ZR, 0, 18, 0, 30), .8), 'blona', cel=420, bl=.3, lt=1, p=3, widok=[-108, 14], sc=dict(mm=105, pokaz=['p-przelyk'], szklo=['pluco']))
    # sąsiedzi przełyku (s. 165–166): aorta i drogi oddechowe z gotowych układów, przewód piersiowy i nn. wsteczne
    import json; czyt = lambda f, i, cz=0: next((np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50) for c in json.load(open(T3+'/'+f))['e'] if c['i'] == i and c.get('cz', 0) == cz); La, ra = czyt('dane3d.json', 'luk-aorty'); Pa, rp = czyt('dane3d.json', 'aorta-piersiowa'); A = np.vstack([La[len(La)//2-1:], Pa[1:]]); rA = np.r_[ra[len(La)//2-1:], rp[1:]]; B2('sas-aorta', *rurka(A[::2], rA[::2], 14), 'miazga', i='p-przelyk-aorta', cel=640, bl=.3, lt=1, p=3, widok=[45, 6], sc=dict(mm=230, pokaz=['sas-tchawica']))
    Pt, rt = czyt('dane3d_odd.json', 'o-tchawica'); Pl, rl = czyt('dane3d_odd.json', 'o-oskrzele-glowne-lewe'); Pr, rr = czyt('dane3d_odd.json', 'o-oskrzele-glowne-prawe'); fal = lambda P, r: r*(1+.045*np.sin(dl(P)*2*np.pi/5.2)); gst = lambda P, r: (lambda Q: (Q, fal(Q, np.interp(dl(Q), dl(P), r))))(rowno(P, 1.7)); B2('sas-tchawica', *polacz(*[rurka(*gst(P, r), 14) for P, r in ((Pt, rt), (Pl, rl), (Pr, rr))]), 'chrzastka', i='p-przelyk-tchawica', cel=620, bl=.5, lt=1, p=3, widok=[45, 6], sc=dict(mm=170, pokaz=['sas-aorta']))
    Pn, rn = czyt('dane3d_zyly.json', 'z-nieparzysta'); R.naczynie('p-przelyk-z-nieparzysta', 'S', Pn[::3], rn[::3], 'z', lt=1, p=3, widok=[160, 5], sc=dict(mm=230)); R.naczynie('p-przelyk-przewod-piersiowy', 'S', krzywa([(-1, -99, 1042), (1, -106, 1062), (0, -105, 1090), (-3, -91, 1125), (-2, -80, 1165), (-1, -72, 1205), (0, -68, 1250), (5, -69, 1288), (9.5, -76, 1318), (12.5, -84, 1346), (15, -90, 1362)], 3.), [1.9, 1.4, 1.5, 1.8], 'l', lt=1, p=3, widok=[165, 5], sc=dict(mm=330, pokaz=['sas-aorta']))
    for P in ([(11.5, -88, 1318), (12, -91, 1350), (11.5, -96, 1378), (12, -99, 1390)], [(-10.5, -88, 1318), (-11, -89, 1350), (-10.5, -94, 1376), (-11.5, -99, 1390)]): R.naczynie('p-przelyk-nn-wsteczne', 'S', krzywa(P, 2.), [1., .8], 'n', lt=1, p=3, widok=[35, 6], sc=dict(mm=130, pokaz=['sas-tchawica']))
    for q_ in R.P:
        for b in q_.b:
            if b['i'] == 'p-przelyk-zwezenie-srodkowe': b['widok'] = [16, 10]; b['sc'] = dict(mm=100, widok=[16, 10], pokaz=['sas-aorta', 'sas-tchawica', 'p-przelyk'], szklo=['serce', 'komory', 'przedsionek', 'pluco', 'mostek', 'zebr', 'pien-plucny', 'zyla'])
    R.scena('p-przelyk-sasiedzi', widok=[42, 8], mm=300, pokaz=['p-przelyk', 'sas-aorta', 'sas-tchawica'], szklo=['serce', 'komory', 'przedsionek', 'pluco', 'mostek', 'zebr', 'pien-plucny'])
    # krezka: węzły i naczynia mleczowe, pień jelitowy do zbiornika mleczu
    from zol_cewy import krezka; K = krezka(CJ, ile=21, co=4); Nn = K.shape[0]; WZ = []
    sK = dict(mm=235, widok=[34, 10], szklo=[PJ, PK_], pokaz=['p-krezka-jelita'])
    for a in np.linspace(5, Nn-8, 24).astype(int): P = K[a, ::-1][1:]+np.array([0, -1.2, 0]); R.naczynie('p-naczynia-mleczowe', 'S', rowno(P, 4.), [.55, .95], 'l', lt=1, p=3, widok=[34, 10], sc=sK)
    R.naczynie('p-pien-jelitowy', 'S', krzywa([(-2, -138, 992), (4, -134, 1008), (7, -126, 1022), (4, -112, 1032), (0, -100, 1038), (-3, -92, 1042)], 3.), [1.6, 2.2], 'l', lt=1, p=3, widok=[25, 8], sc=dict(mm=120, ukryj=[PJ, PK_], szklo=['zoladek', 'watroba', 'trzustka', 'okreznica'])); P = nasada(); R.naczynie('p-pien-jelitowy', 'S', P[::2][::-1]+np.array([0, -1.5, 0]), [.8, 1.5], 'l', lt=1, p=3, widok=[25, 8])
