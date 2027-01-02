"""ściana klatki: żż. międzyżebrowe (tylne, górne, podżebrowe, przednie), gg. grzbietowe, piersiowe wewnętrzne z dopływami, nabrzuszne górne, mięśniowo-przeponowe"""
from klatka_nar_z import *
_TT = {}
def tet(id, st='L', cz=0):
    """gotowa tętnica po sklejeniu (właściwa strona)"""
    if not _TT:
        for c in _D_: _TT[c['i'], c['s'], c.get('cz', 0)] = (np.array(c['os'], float).reshape(-1, 3)/20, np.array(c['r'], float)/50)
    q = _TT[id, st, cz]; return q[0].copy(), q[1].copy()
from klatka_nar_z import _D as _D_
def czki(id, st='L'): tet('aorta-piersiowa', 'S'); return sorted(c for i, s, c in _TT if i == id and s == st)
GORA = (0, 0, 1.)
def wzdluz(id, A, ra, r, kier=GORA, odst=.25, od=None, st='L', cz=0, dojscie=(), p0=None, pst=None, pcz=None, **k):
    """żyła wzdłuż tętnicy (oś A, promienie ra) po stronie kier; dojscie = punkty między ujściem a początkiem odcinka towarzyszącego"""
    q = rr(r, len(A)); V = obok(A, ra, q, kier, odstep=odst); P = np.vstack([np.array(dojscie, float).reshape(-1, 3), V[::max(1, int(4/max(np.linalg.norm(A[1]-A[0]), .5)))], V[-1:]])
    k['kier'] = {n: kier for n in k.pop('mijane', ())}
    return zy(id, P, r, od=od, st=st, cz=cz, p0=p0, pst=pst, pcz=pcz, **k)

# ═════════ ŻŻ. MIĘDZYŻEBROWE TYLNE: w bruździe żebra najwyżej żyła, niżej tętnica. Prawe IV–XI → nieparzysta; lewe IV–VIII → dodatkowa, IX–XI → krótka; I–III → międzyżebrowa górna
def odcinek(A, r, zn, x0=21., y0=-58.):
    m = np.where((A[:, 0]*zn > x0) & (A[:, 1] > y0) | (A[:, 0]*zn > 34))[0][0]; return A[m:], r[m:]
VM = {}
RP = {n: 1.2+.07*(n-3) for n in range(3, 13)}
for st, zn in (('P', -1), ('L', 1)):
    M = np.array([zn, 1, 1.]); idt = 'z-miedzyzebrowe-tylne' if zn < 0 else 'z-miedzyzebrowe-tylne-lewe'
    for n in range(4, 13):
        A, ra = tet('tt-miedzyzebrowe-tylne', st, n) if n < 12 else tet('t-podzebrowa', st); A, ra = odcinek(A, ra, zn); g = RP[n]
        od = 'z-nieparzysta' if zn < 0 else 'z-nieparzysta-krotka-dodatkowa' if n < 9 else 'z-nieparzysta-krotka'
        s, rs = wz(od, A[0]+[0, 0, 3.5 if n != 12 else 0], 'S'); B = A[0]+[0, 0, ra[0]+g]; doj = [s*.6+B*.4+[0, 0, .8], s*.25+B*.75+[0, 0, 1.]]
        id = idt if n < 12 else 'z-podzebrowa' if zn < 0 else 'z-podzebrowa-lewa'
        VM[st, n] = wzdluz(id, A[1:], ra[1:], (g, g*.95, g*.85, g*.7, g*.45), od=od, st=st, cz=n if n < 12 else 0, dojscie=doj, p0=s, pst='S', mijane=(f'tt-miedzyzebrowe-tylne|{st}|{n}' if n < 12 else f't-podzebrowa|{st}|0',), o=.3, luz=.2, lustro=False, zr='wlasne', p=2, widok=[150*zn, 8])
# żż. międzyżebrowe górne: pionowy pieniek przed głowami żeber; lewa krzyżuje od przodu łuk aorty, t. podobojczykową i szyjną wspólną lewą
PION = [(22.6, -54.6, 1301), (24.6, -50.5, 1309), (27, -47, 1318), (29.4, -45.8, 1326), (31.4, -48.5, 1334.5), (33.4, -55, 1342.5), (35.6, -62, 1349)]
for st, zn in (('L', 1), ('P', -1)):
    M = np.array([zn, 1, 1.]); id = 'z-miedzyzebrowa-gorna-'+('lewa' if zn > 0 else 'prawa'); T1, r1 = tet('t-miedzyzebrowa-najwyzsza', st, 1); T2, r2 = tet('t-miedzyzebrowa-najwyzsza', st, 0); T3_, r3 = tet('tt-miedzyzebrowe-tylne', st, 3)
    doj = [(20.5, -117, 1327), (23.5, -110, 1320), (27, -101, 1315), (31, -91, 1312.5), (32.5, -81, 1310), (31, -70, 1306), (26.5, -60, 1301)] if zn > 0 else [(-21, -64, 1290), (-21.8, -58, 1296)]
    j = 8; Q = zy(id, doj+[tuple(np.array(p)*M) for p in PION[0 if zn > 0 else 1:]]+list(obok(T1[j:], r1[j:], np.full(len(T1)-j, .9), GORA)[::3]), (2, 1.9, 1.75, 1.6, 1.3, .9, .5) if zn > 0 else (1.9, 1.7, 1.5, 1.2, .8, .5), od='z-ramienno-glowowa-lewa' if zn > 0 else 'z-nieparzysta', st=st, cz=0, p0=(17.5, -122, 1333.5) if zn > 0 else (-20.5, -71, 1284.5), pst='L' if zn > 0 else 'S', o=.35, luz=.3, lustro=False, zr='baza', p=2, widok=[75, 20] if zn > 0 else [-75, 15], n=18)
    a, ra = odcinek(T2, r2, zn, 36, -90); wzdluz(id, a[2:], ra[2:], (1.2, 1.05, .85, .5), od=id, st=st, cz=2, dojscie=[(np.array([33, -53, 1335.5]))*M], p0=np.array([30, -46, 1328])*M, pst=st, pcz=0, mijane=('t-miedzyzebrowa-najwyzsza|L|0', 't-miedzyzebrowa-najwyzsza|P|0'), o=.3, luz=.2, lustro=False, zr='baza', p=2)
    a, ra = odcinek(T3_, r3, zn, 23, -52); wzdluz(id, a[1:], ra[1:], (1.3, 1.15, .9, .55), od=id, st=st, cz=3, p0=np.array([28.2, -46.2, 1322])*M, pst=st, pcz=0, mijane=(f'tt-miedzyzebrowe-tylne|{st}|3',), o=.3, luz=.2, lustro=False, zr='baza', p=2)
# gg. grzbietowe: silne, przy trzonach, z mięśni i skóry grzbietu (obie strony)
for st, zn in (('P', -1), ('L', 1)):
    for n in range(2, 13):
        od = ('z-miedzyzebrowa-gorna-'+('prawa' if zn < 0 else 'lewa')) if n < 4 else ('z-podzebrowa' if zn < 0 else 'z-podzebrowa-lewa') if n == 12 else 'z-miedzyzebrowe-tylne' if zn < 0 else 'z-miedzyzebrowe-tylne-lewe'
        i = 'z-miedzyzebrowe-tylne--gg-grzbietowe'; A, ra = tet('g-grzbietowa', 'L', n); A2, ra2 = tet('g-grzbietowa', 'L', 20+n); A, A2 = A*[zn, 1, 1], A2*[zn, 1, 1]; j = 4
        P = wzdluz(i, A[j:], ra[j:], (1.1, 1, .8, .45), GORA if n != 10 else (0, 0, -1.), od=od, st=st, cz=n, p0=A[2]+[0, 0, 3 if n != 10 else 1], pst=st, pcz=None if n not in (2, 3) else n, S_=KRG, o=.1, luz=.15, stale=2.5, lustro=False, p=3, widok=[180, 5], mijane=(f'g-grzbietowa|{st}|{n}',))
        wzdluz(i, A2[2:], ra2[2:], (.8, .7, .4), od=i, st=st, cz=20+n, p0=A2[0], pst=st, pcz=n, S_=KRG, o=.1, luz=.15, stale=1.5, lustro=False, p=3, mijane=(f'g-grzbietowa|{st}|{20+n}',))

# ═════════ ŻŻ. PIERSIOWE WEWNĘTRZNE: do poziomu m. poprzecznego klatki jeden pień przyśrodkowo od tętnicy, niżej dwie po jej bokach
I0, ri = tet('t-piersiowa-wewnetrzna', 'L'); iz = lambda z: int(np.argmin(abs(I0[:, 2]-z)+(luk(I0) < 30)*99)); SM = Pow(list(CHRZ)+list(MOSTEK)+list(ZEB[:7])+['Left clavicle'], lekko=9000); SMP = lustrz(*CHRZ, *ZEB[:7], 'Left clavicle', wspolne=MOSTEK)
MAL = ('gg-mostkowe', 'gg-grasicze', 'gg-miedzyzebrowe-przednie', 't-piersiowa-wewn--gg-przeszywajace', 't-piersiowa-wewn--gg-srodpiersiowe', 't-piersiowa-wewn--gg-oskrzelowe')
PW, W1, ZR = 'z-piersiowe-wewnetrzne', (-1, 0, 0), 1236.
a0, a1 = iz(1309), len(I0)-1
for st, zn, gora in (('L', 1, [(19, -121.5, 1327), (22.5, -122, 1320), (25.6, -123.5, 1314)]), ('P', -1, [(-22.5, -122.5, 1322), (-24.6, -123, 1317), (-26.4, -124.6, 1312.5)])):
    M = np.array([zn, 1, 1.]); K = dict(st=st, lustro=False, zr='baza', S_=SM if zn > 0 else SMP, o=.5, luz=.3)
    A, ra = I0[a0:]*M, ri[a0:]; V = wzdluz(PW, A, ra, (2.3, 2.2, 2.1, 2, 1.6, 1.4, 1.3), (-zn, 0, 0), bez=MAL, g=1.3, od='z-ramienno-glowowa-'+('lewa' if zn > 0 else 'prawa'), cz=0, dojscie=gora, p0=(18, -122, 1334) if zn > 0 else (-20.4, -123.3, 1327), mijane=('t-piersiowa-wewnetrzna',), p=2, widok=[20*zn, 5], **K)
    b = iz(ZR-15); s, _ = wz(PW, I0[iz(ZR)]*M, st, 0)
    wzdluz(PW, I0[b:]*M, ri[b:], (1.6, 1.5, 1.4, 1.3), (zn, 0, 0), bez=MAL, g=1.3, od=PW, cz=1, dojscie=[I0[iz(ZR-3)]*M+[-1.8*zn, 4, 0], I0[iz(ZR-6)]*M+[.3*zn, 5, 0], I0[iz(ZR-10)]*M+[3*zn, 3.5, 0]], p0=s, pcz=0, p=2, **K)
    for j, z in enumerate((1212, 1190, 1172)):                                                                       # mostki między parzystymi pniami, za tętnicą
        A_, _ = wz(PW, I0[iz(z)]*M, st, 0); B_, _ = wz(PW, I0[iz(z-3)]*M, st, 1); c = I0[iz(z-1.5)]*M+[0, 3.1, 0]; R.dodaj(PW, odpetlij(krzywa([A_, (A_+c)/2+[0, .9, 0], c, (B_+c)/2+[0, .9, 0], B_], .8), 62., petle=False), (.85, .8), gladka=False, od=PW, strona=st, cz=20+j, lustro=False)
def towarzysz(idz, idt, r, kier, rodz, st='L', cz=None, cz0=0, S_=None, o=.4, luz=.2, mno=1., odl=0., **k):
    """po jednej żyle przy każdej gałęzi tętnicy idt; gałąź odchodząca od tej samej tętnicy zaczyna się w żyle o tym samym numerze"""
    G = {c: tet(idt, st, c) for c in (czki(idt, st) if cz is None else cz)}
    for c, (A, ra) in G.items():
        if len(A) < 4: continue
        wl = [(np.linalg.norm(G[e][0]-A[0], axis=1).min(), e) for e in G if e != c and any(x['cz'] == cz0+e for x in szuk(idz, st))]; wl = min(wl) if wl else (9, None); swoj = wl[0] < .8
        q = np.clip(ra*mno, .4, r); q = gladz(np.c_[q, q], None, 1.)[:, 0] if len(q) > 4 else q; j = 1 if len(A) < 9 else 2; ks = kier(c, A) if callable(kier) else kier
        wzdluz(idz, A[j:], ra[j:], q[j:], ks, od=idz if swoj else rodz, st=st, cz=cz0+c, p0=A[0]+np.array(ks)*(ra[0]+q[0]), pst=st, pcz=cz0+wl[1] if swoj else None, S_=S_, o=o, luz=luz, stale=1.6, od_pocz=0. if swoj else odl, mijane=(f'{idt}|{st}|{c}',), **k)
towarzysz('z-piersiowe-wewn--gg-przeszywajace', 't-piersiowa-wewn--gg-przeszywajace', .95, GORA, PW, mno=1.25, odl=16., p=3, S_=SM, o=.25, tet=True)
towarzysz('z-piersiowe-wewn--gg-mostkowe', 'gg-mostkowe', .75, lambda c, A: GORA if c < 10 else (-1, 0, 0), PW, mno=1.3, p=4, S_=SM, o=.1, kon=False)
# żż. nabrzuszne górne i mięśniowo-przeponowe: parzyste
K = dict(S_=SM, o=.3, luz=.25, zr='baza')
E0, re_ = tet('t-nabrzuszna-gorna', 'L', 0); MPA, rm = tet('t-miesniowo-przeponowa', 'L', 0); NG, MP = 'z-nabrzuszne-gorne', 'z-miesniowo-przeponowe'
for c, ks in ((0, (-1, 0, 0)), (1, (1, 0, 0))): wzdluz(NG, E0[2:], re_[2:], (1.3, 1.2, 1.05, .9, .7), ks, od=PW, cz=c, p0=I0[-1]+np.array(ks)*2.6, pcz=c, dojscie=[(32, -199.2, 1158.5), (30.6, -199.8, 1153.5)] if c else (), mijane=() if c else ('t-nabrzuszna-gorna|L|0',), p=2, widok=[12, 0], **K)
for c, ks in ((0, (.3, 0, 1)), (1, (-.3, 0, -1))): wzdluz(MP, MPA[3 if c == 0 else 6:], rm[3 if c == 0 else 6:], (1.25, 1.15, 1, .85, .6), ks, od=PW, cz=c, p0=I0[-1]+[2.6, 0, 4] if c == 0 else I0[-1]+[2.6, 0, 0], pcz=1, mijane=() if c else ('t-miesniowo-przeponowa|L|0',), p=3, widok=[40, -5], **K)
def drabinka(id, st, f, r=.75, cz0=20, lustro=True):
    """poprzeczne połączenia między parą żył towarzyszących"""
    A = ostatnia(id, st, 0)[0]; B = ostatnia(id, st, 1)[0]
    for j, x in enumerate(f):
        a = A[int(x*(len(A)-1))]; b = B[np.argmin(np.linalg.norm(B-a-[0, 0, -2], axis=1))]; t = np.gradient(A, axis=0)[int(x*(len(A)-1))]; n = np.cross(t, a-b); n /= max(np.linalg.norm(n), 1e-6); n *= 1 if n[1] > 0 else -1; m = (a+b)/2+n*2.9; R.dodaj(id, odpetlij(krzywa([a, (a+m)/2+n*.6, m, (b+m)/2+n*.6, b], .8), 62., petle=False), r, gladka=False, od=id, strona=st, cz=cz0+j, lustro=lustro)
drabinka(NG, 'L', (.2, .42, .64, .85)); drabinka(MP, 'L', (.3, .55, .8))
def boczne(idz, idt, cz, r, kier=GORA, pc=None, **k):
    for c in cz:
        A, ra = tet(idt, 'L', c); wzdluz(idz, A[2:], ra[2:], np.clip(ra[2:]*1.25, .4, r), kier(c, A) if callable(kier) else kier, od=idz, cz=30+c, p0=A[0]+(A[2]-A[0])*.5, pst='L', stale=1.2, p=4, S_=SM, o=.2, luz=.2, **k)
boczne(NG, 't-nabrzuszna-gorna', (1, 2, 3, 4), .9, lambda c, A: (0, 0, 1)); boczne(MP, 't-miesniowo-przeponowa', (1, 2, 3, 5, 6, 7), .8, lambda c, A: (.7, -.7, 0))
# żż. międzyżebrowe przednie: 9 (10), z tętnicami; w przestrzeniach 1–6 po jednej, niżej do mięśniowo-przeponowych; stykają się z tylnymi
KP = Pow(list(CHRZ)+list(ZEB), lekko=9000); IP = 'z-miedzyzebrowe-przednie'
for n in range(1, 11):
    A, ra = tet('gg-miedzyzebrowe-przednie', 'L', n); niz = n >= 7
    P = wzdluz(IP, A[2:], ra[2:], (1.2, 1.1, .95, .8) if not niz else (.95, .85, .7), GORA, od=MP if niz else PW, cz=n, p0=A[0]+[0, 0, 2.2], pst='L', pcz=None if niz else 0 if n < 4 else 1, dojscie=[A[0]+[-.5, 3.2, 2.4], A[0]+[2.6, 2.4, 2.4]] if n < 4 else (), S_=KP, o=.25, luz=.2, mijane=(f'gg-miedzyzebrowe-przednie|L|{n}',), p=3, widok=[35, 5]) if len(A) > 6 else None
