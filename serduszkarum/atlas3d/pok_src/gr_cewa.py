"""Powierzchnia jelita grubego: jedna funkcja promienia R(s, kąt) – taśmy, wypuklenia, wcięcia (na zewnątrz) i fałdy (od środka). Kąt 0 = taśma swobodna, +120° krezkowa, −120° sieciowa (na odbytnicy 0 = przód, +90° = strona prawa, −90° = lewa)."""
from zol_lib import *; import gr_os
sm = lambda a, b, y: np.clip((np.asarray(y, float)-a)/(b-a), 0, 1)**2*(3-2*np.clip((np.asarray(y, float)-a)/(b-a), 0, 1))
P0, WZ = gr_os.osie(); S0 = dl(P0); LC = S0[-1]
KON_SL, WST_K, ZGP_K, POP_K, ZGL_K, ZST_K, ESI_K, MIE_K, ODBYT = WZ      # granice odcinków wzdłuż osi
GR_P = (WST_K+ZGP_K)/2-4; GR_L = 412.      # środek zgięć = granica wstępująca/poprzeczna i poprzeczna/zstępująca
# ——— fałdy poprzeczne odbytnicy: odległość od odbytu na modelu = książka × (110/165)
ODB_L = ODBYT-ESI_K; F_ODB = [('p-fald-poprzeczny-gorny', ODBYT-.665*95, -90, 8.6), ('p-fald-kohlrauscha', ODBYT-.665*70, 90, 11.), ('p-fald-poprzeczny-dolny', ODBYT-.665*47, -90, 6.6)]
# przesunięcia boczne odbytnicy (wygięcia w płaszczyźnie czołowej)
_x = np.zeros(len(S0))
for _, a, k, h in F_ODB: _x += np.sign(k)*3.6*np.exp(-((S0-a)/11.)**2)      # wcięcie z lewej → oś odsuwa się w prawo
T0 = norma(np.gradient(P0, axis=0)); P0 = P0.copy(); P0[:, 0] += _x*sm(ESI_K-4, ESI_K+12, S0)
BIEG = np.array([2., 3., 1.]); OR_S, OR_K = 31., 1.92;      # ujście wyrostka: ściana tylno-przyśrodkowa, ok. 2,5 cm poniżej zastawki okrężnicy
P0 += BIEG*(np.clip(1-S0/30., 0, 1)**2)[:, None]      # dno wypukla się najniżej z przodu i z boku (s. 271)
def _ramka():
    K = np.zeros_like(P0); w = [0, KON_SL, WST_K-10, ZGP_K+6, (ZGP_K+POP_K)/2, POP_K-8, ZGL_K-8, ZST_K, ZST_K+60, ESI_K-70, ESI_K-14, ESI_K+10, LC]; k = np.array([(0, -1, 0), (0, -1, 0), (.1, -1, 0), (0, -.62, -.8), (0, -.42, -.9), (0, -.62, -.8), (0, -1, 0), (0, -1, 0), (0, -1, -.2), (0, -.75, -.7), (0, -.6, -.8), (0, -1, -.35), (0, -1, 0)], float)
    for j in range(3): K[:, j] = np.interp(S0, w, k[:, j])
    A, B = ku(P0, T0, K, 7); return A, B
A0, B0 = _ramka()
def oś(s): f = lambda X: np.stack([np.interp(s, S0, X[:, j]) for j in range(3)], 1); P, T = f(P0), norma(f(T0)); A = f(A0); A = norma(A-T*(A*T).sum(1)[:, None]); return P, T, A, np.cross(T, A)
# ——— promień średni i kształt przekroju
RS = lambda s: np.interp(s, [0, 26, KON_SL, KON_SL+40, WST_K, ZGP_K, POP_K, ZGL_K, ZST_K, ZST_K+70, ESI_K-40, ESI_K, ESI_K+20, ODBYT-46, ODBYT-32, MIE_K, ODBYT-14, ODBYT], [23., 24.2, 23.2, 22., 21.6, 21.8, 21.8, 21., 19.8, 17.8, 16.2, 15.4, 16.6, 18.6, 17., 11.2, 8.9, 8.5])
WYP = lambda s: np.interp(s, [0, 8, KON_SL, ZGL_K, ZST_K, ZST_K+50, ESI_K-60, ESI_K-15, ESI_K], [.55, 1, 1, 1, .8, .45, .22, .06, 0])      # siła wypukleń; na esicy prawie giną, na odbytnicy brak
rng0 = np.random.default_rng(7)
def _wciecia():
    """położenia wcięć półksiężycowatych w trzech rzędach (między taśmami), rzędy przesunięte względem siebie"""
    W = []
    for k in range(3):
        s = [-6.+[0, 4.5, 9.][k]]; 
        while s[-1] < ESI_K: x = s[-1]; l = np.interp(x, [0, 60, 200, 360, 520, 700], [19.5, 18, 17, 16.5, 16.5, 18])*rng0.uniform(.86, 1.13); s.append(x+l)
        W.append(np.array(s))
    return W
WC = _wciecia()
SZ_T = lambda s: np.interp(s, [0, KON_SL, ZST_K, ESI_K-90, ESI_K-20, ESI_K], [5.2, 5.6, 5.4, 6.2, 9., 12.])      # szerokość taśm [mm], ku dołowi coraz szersze
def sektor(k):
    """kąt [rad] → nr rzędu (0: swobodna–krezkowa, 1: krezkowa–sieciowa, 2: sieciowa–swobodna) i położenie 0–1 między taśmami"""
    q = (k % (2*np.pi))/(2*np.pi/3); return np.floor(q).astype(int) % 3, q-np.floor(q)
def fala(s, kat):
    """[n,m]: poduszka wypuklenia 0–1 i odległość do najbliższego wcięcia [mm]"""
    r, f = sektor(kat); X = np.zeros((len(s), len(kat))); D = np.zeros_like(X)
    for k in range(3):
        j = np.where(r == k)[0]
        for c in j:
            e = WC[k]+1.1*np.sin(np.pi*f[c]*2+np.arange(len(WC[k]))*1.7); i = np.clip(np.searchsorted(e, s), 1, len(e)-1); a, b = e[i-1], e[i]; u = (s-a)/(b-a); X[:, c] = 1-np.abs(2*u-1)**2.4; D[:, c] = np.minimum(s-a, b-s)
    return X, np.abs(D), f
def owal(kat, a, b): return 1/((np.abs(np.cos(kat))/b)**2.3+(np.abs(np.sin(kat))/a)**2.3)**(1/2.3)      # a – na boki, b – przód–tył
def R_zew(s, kat, kopula=True):
    """promień powierzchni zewnętrznej"""
    s = np.asarray(s, float); kat = np.asarray(kat, float); X, D, f = fala(s, kat); r0 = RS(s)[:, None]; w = WYP(s)[:, None]; lob = np.sin(np.pi*np.clip((f-.045)/.91, 0, 1))[None]**.62; ob = r0*(1-.155*w*(1-lob)-.13*w*lob*(1-X)); ob = ob-w*lob*2.4*np.exp(-(D/2.1)**2)
    o = sm(ESI_K-8, ESI_K+16, s)[:, None]; k_ = sm(ODBYT-38, ODBYT-22, s)[:, None]; e = owal(kat, 1.12, .86)[None]*(1-k_)+owal(kat, 1., 1.)[None]*k_; ob = ob*((1-o)+o*e)
    for _, a, k, h in F_ODB: d = np.angle(np.exp(1j*(kat-np.radians(k)))); ob = ob-2.6*np.exp(-((s[:, None]-a)/4.6)**2)*(1-sm(np.pi*.15, np.pi*.58, np.abs(d)))[None]      # wcięcia boczne odbytnicy
    # zgięcia: po stronie wklęsłej promień ograniczony promieniem krzywizny
    kk = g1(np.gradient(T0, axis=0)/np.gradient(S0)[:, None], 3, axis=0)*(S0 < ESI_K)[:, None]; K = np.stack([np.interp(s, S0, kk[:, j]) for j in range(3)], 1); _, _, A, B = oś(s); c = (K*A).sum(1)[:, None]*np.cos(kat)[None]+(K*B).sum(1)[:, None]*np.sin(kat)[None]; lim = np.where(c > 1e-3, .93/np.maximum(c, 1e-3), 1e3); ob = np.minimum(ob, lim+.18*np.maximum(ob-lim, 0))
    if kopula: H = 17.; ob = ob*np.sqrt(np.clip(1-(1-np.clip(s/H, 0, 1))**2, 1e-3, 1))[:, None]      # dno jelita ślepego
    return ob
def FALDY(s, kat, wys=5.2):
    """fałdy półksiężycowate od środka: na wcięciach, 1/3 obwodu"""
    X, D, f = fala(s, kat); lob = np.clip(np.sin(np.pi*f), 0, 1)[None]**.5; return WYP(s)[:, None]*lob*wys*np.exp(-np.abs(D/1.6)**2.4)
def siatka_(s, kat, od=0., R=None): P, T, A, B = oś(s); R = (R_zew(s, kat) if R is None else R)+od; return P[:, None]+R[..., None]*(np.cos(kat)[None, :, None]*A[:, None]+np.sin(kat)[None, :, None]*B[:, None])
def KAT(m, o=0.): return np.linspace(0, 2*np.pi, m, endpoint=False)+o
def odcinek(a, b, m=45, ds=1.5):
    """zamknięta bryła odcinka jelita"""
    s = np.linspace(a, b, max(4, int(round((b-a)/ds))+1)); G = siatka_(s, KAT(m)); return zamknij(G, True, oś(s[:1])[0][0], oś(s[-1:])[0][0])
def lata(a, b, k0=0., k1=2*np.pi, od=.5, m=31, ds=2.2):
    s = np.linspace(a, b, max(4, int(round((b-a)/ds))+1)); k = np.linspace(k0, k1, m); G = siatka_(s, k, od); n, m = G.shape[:2]; I = np.arange(n*m).reshape(n, m); x, y, z, w = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, 1:].ravel(), I[1:, :-1].ravel(); return na_zewn(G.reshape(-1, 3), np.concatenate([np.c_[x, y, z], np.c_[x, z, w]]), P0)
def wklesle(p):
    """R·krzywizna po stronie wklęsłej zgięcia dla punktów p (≥ ok. 0,8 = ściana złożona w fałd)"""
    s = S0[cKDTree(P0).query(p)[1]]; kk = g1(np.gradient(T0, axis=0)/np.gradient(S0)[:, None], 3, axis=0); K = np.stack([np.interp(s, S0, kk[:, j]) for j in range(3)], 1); return ((p-oś(s)[0])*K).sum(1)
def na_pow(s, kat, od=0.):
    """punkt(y) na powierzchni: s i kąt [rad] tej samej długości"""
    s = np.atleast_1d(np.asarray(s, float)); kat = np.broadcast_to(np.atleast_1d(np.asarray(kat, float)), s.shape); P, T, A, B = oś(s); R = np.array([R_zew(np.array([a]), np.array([k]))[0, 0] for a, k in zip(s, kat)]); d = np.cos(kat)[:, None]*A+np.sin(kat)[:, None]*B; return P+(R+od)[:, None]*d, d
KT = {'p-tasma-swobodna': 0., 'p-tasma-krezkowa': 2*np.pi/3, 'p-tasma-sieciowa': -2*np.pi/3}
