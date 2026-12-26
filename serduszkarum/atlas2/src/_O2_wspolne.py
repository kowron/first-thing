"""O2 – wspólna geometria krtani (cm). Wymiary i kształty wg Bochenka t. IV s. 26–66 (mężczyzna: kąt chrząstki tarczowatej ok. 90°, szpara głośni ok. 23 mm).
Układ: x = lewa strona ciała, y = do góry (0 = fałdy głosowe), z = do przodu. Bryły liczą się raz i leżą w robocze/O2/*.npz."""
from _O2_3d import *
from _O2_3d import _norm, _siec, _smo, _hex
import hashlib, inspect

def z_pamieci(f):
    """Siatka zapisana na dysku; zmiana kodu funkcji = ponowne liczenie."""
    def g(*a, **k):
        klucz = hashlib.md5((inspect.getsource(f)+(inspect.getsource(_platy)+inspect.getsource(_gardlo)+repr((FNN, WK, WG)) if f.__name__ == 'sluzowka' else '')+repr(a)+repr(sorted(k.items()))).encode()).hexdigest()[:10]; p = '%s/s_%s_%s.npz' % (ROB, f.__name__, klucz)
        if os.path.exists(p):
            q = np.load(p); return Siatka(q['v'], q['n'], q['uv'], q['t'])
        import glob
        m = f(*a, **k); np.savez(p, v=m.v, n=m.n, uv=m.uv, t=m.t); return m
    g.surowa = f; return g

# ------------------------------------------------------------------ chrząstka tarczowata
ZT = 1.62                       # położenie kąta (z) na wysokości głośni – powierzchnia środkowa płytki
S_T = 3.7                       # długość płytki wzdłuż łuku
def _luk_plytki(n=75):
    s = np.linspace(0, S_T, n); f = np.radians(43+26*s/S_T); ds = s[1]; x = np.r_[0, np.cumsum(np.cos(f[:-1])*ds)]; z = -np.r_[0, np.cumsum(np.sin(f[:-1])*ds)]; return s, x, z
LUK = _luk_plytki()
def pochyl(y, z): return .20*np.clip(y, -2, 2.2)*np.clip((z+1.5)/3.1, 0, 1)       # chrząstka pochylona nieco do przodu
def tarcz(s, y, odl=0.):
    """Punkt powierzchni środkowej lewej płytki: s = odległość od kąta wzdłuż płytki, y = wysokość, odl = w bok na zewnątrz."""
    x = np.interp(s, LUK[0], LUK[1]); z = ZT+np.interp(s, LUK[0], LUK[2]); f = np.radians(43+26*np.asarray(s)/S_T); x = x+odl*np.sin(f); z = z+odl*np.cos(f); return np.stack(np.broadcast_arrays(x, y, z+pochyl(y, z)), -1)
GORNY = [(0, .92), (.10, .96), (.24, 1.22), (.46, 1.66), (.85, 1.98), (1.35, 2.06), (1.9, 1.92), (2.5, 1.66), (3.0, 1.52), (3.4, 1.58), (3.66, 1.78)]
TYLNY = [(3.72, 1.7), (3.62, 1.1), (3.57, .4), (3.6, -.3), (3.7, -.95), (3.72, -1.25)]
DOLNY = [(3.62, -1.3), (3.4, -1.02), (3.05, -.98), (2.75, -1.2), (2.45, -1.44), (2.15, -1.32), (1.6, -1.12), (.9, -1.02), (0, -1.0)]
G_G, G_D = (3.2, 1.30), (2.46, -1.32)          # guzki tarczowe górny i dolny (s, y)
def _kresa(n=30): return krzywa([G_G, (3.06, .8), (2.86, .1), (2.64, -.6), G_D], .1)
KRESA = _kresa()
ROG_G = [(2.02, 1.2, -1.16), (2.05, 1.9, -1.22), (2.02, 2.55, -1.38), (1.9, 3.15, -1.56)]
ROG_D = [(2.03, -.85, -1.34), (2.0, -1.3, -1.33), (1.86, -1.72, -1.16), (1.70, -1.95, -.98)]

def _tnij(F, X, Y, Z, c):
    if c == 'polowa': return np.maximum(F, -X)
    if c == 'gora': return np.maximum(F, np.minimum(Y-(1.55+1.35*(Z+1.9)), np.maximum(np.abs(X)-1.32, -.9-Z)))
    if c == 'prawa': return np.maximum(F, X-.22)
    if isinstance(c, tuple) and c[0] == 'czolowy': return np.maximum(F, c[1]-Z)
    if isinstance(c, tuple) and c[0] == 'poprzeczny': return np.maximum(F, Y-c[1])
    return F
@z_pamieci
def tarczowata(h=.03, ciecie=None):
    """ciecie: None = cała; 'polowa' = tylko lewa (przekrój pośrodkowy); 'bez_lewej' = lewa płytka odcięta tuż przy kącie; ('czolowy', z) = część przed płaszczyzną z."""
    o, (X, Y, Z) = siatka_osi((-2.7, 2.7), (-2.35, 3.45), (-2.1, 2.35), h); XA = np.abs(X); Zp = Z-pochyl(Y, Z)
    gx, gz = np.meshgrid(np.arange(-.3, 3.0, .02, dtype=F32), np.arange(-2.4, 2.6, .02, dtype=F32), indexing='ij')
    D = np.full(gx.shape, 1e9, F32); Sg = np.zeros(gx.shape, F32); s, lx, lz = LUK; lz = lz+ZT
    lx2, lz2, s2 = np.r_[-.3, lx, lx[-1]+.5*math.cos(math.radians(69))], np.r_[ZT, lz, lz[-1]-.5*math.sin(math.radians(69))], np.r_[-.3, s, S_T+.5]
    for a in range(len(s2)-1):
        dx, dz = lx2[a+1]-lx2[a], lz2[a+1]-lz2[a]; L2 = dx*dx+dz*dz; t = np.clip(((gx-lx2[a])*dx+(gz-lz2[a])*dz)/L2, 0, 1); ex, ez = gx-lx2[a]-t*dx, gz-lz2[a]-t*dz; q = np.hypot(ex, ez); w = q < np.abs(D)
        D = np.where(w, q*np.sign(-ex*dz+ez*dx), D); Sg = np.where(w, s2[a]+t*(s2[a+1]-s2[a]), Sg)
    i0 = 15; Dm = np.concatenate([D[i0+1:i0+60][::-1], D[i0:]], 0); Dm = rozmyj(Dm, 6.5); w_ = np.clip(1-gx[i0:]/.55, 0, 1); D[i0:] = D[i0:]*(1-w_)+Dm[59:]*w_; D[:i0] = D[i0:i0+1]
    P = np.stack([XA.ravel(), np.zeros(XA.size, F32), Zp.ravel()], 1); g3 = lambda T: probka(np.repeat(T[:, None], 2, 1), (-.3, 0, -2.4), .02, P).reshape(X.shape)
    d, ss = g3(D), g3(Sg)
    # obrys w układzie (s, y)
    ob = krzywa([(-.5, .92)]+GORNY, .05)[:-1]+krzywa(TYLNY, .05)[:-1]+krzywa(DOLNY+[(-.5, -1.0)], .05)
    gs, gy = np.meshgrid(np.arange(-.4, 4.4, .02, dtype=F32), np.arange(-2.4, 3.6, .02, dtype=F32), indexing='ij'); O2 = wielokat_odl(ob, gs, gy)
    kr = np.full(gs.shape, 1e9, F32); K_ = np.array(KRESA)
    for a, b in zip(K_, K_[1:]): e = b-a; t = np.clip(((gs-a[0])*e[0]+(gy-a[1])*e[1])/(e@e), 0, 1); kr = np.minimum(kr, np.hypot(gs-a[0]-t*e[0], gy-a[1]-t*e[1]))
    gz_ = lambda p, r: np.exp(-((gs-p[0])**2+(gy-p[1])**2)/r**2)
    zew = .13*np.exp(-(kr/.08)**2)+.17*gz_(G_G, .20)+.14*gz_(G_D, .17); gr = .115+.075*np.clip((gs-3.05)/.6, 0, 1)**1.5+.03*np.exp(-(gs/.3)**2)
    P = np.stack([ss.ravel(), np.zeros(ss.size, F32), Y.ravel()], 1); g2 = lambda T: probka(np.repeat(T[:, None], 2, 1), (-.4, 0, -2.4), .02, P).reshape(X.shape)
    ob3, z3, gr3 = g2(O2), g2(zew), g2(gr); r = .085
    q1, q2 = ob3+r, np.where(d > 0, d-z3, -d)-gr3+r; F = np.minimum(np.maximum(q1, q2), 0)+np.hypot(np.maximum(q1, 0), np.maximum(q2, 0))-r
    F = gmin(F, lancuch(XA, Y, Z, ROG_G, [.15, .19, .165, .15]), .16); F = gmin(F, lancuch(XA, Y, Z, ROG_D, [.15, .19, .18, .165]), .14)
    if ciecie == 'bez_lewej': F = np.maximum(F, np.where(X > 0, np.minimum(ss-.30, np.maximum(Y+1.36, 2.8-ss)), -1.))
    if ciecie == 'bez_lewej_calej': F = np.maximum(F, np.where(X > 0, ss-.26, -1.))
    F = _tnij(F, X, Y, Z, ciecie)
    return z_pola(F, o, h)

# ------------------------------------------------------------------ chrząstka pierścieniowata
RX, RZ, EP = 1.27, 1.22, .92
def gora_pier(f):   # brzeg górny, f = kąt od przodu (rad, 0..pi)
    q = np.degrees(f); t = _smo(q, 14, 134)**1.25; return -1.88+1.60*t-.09*np.exp(-((q-180)/14)**2)
def dol_pier(f): q = np.degrees(f); return -2.56-.06*np.exp(-(q/30)**2)+.05*np.exp(-((q-90)/30)**2)
def pier(f, y, odl=0.):
    """Punkt powierzchni środkowej pierścienia (f w stopniach od przodu, + = strona lewa)."""
    a = np.radians(f); c, s = np.cos(a), np.sin(a); e = EP; x = (RX+odl)*np.sign(s)*np.abs(s)**e; z = (RZ+odl)*np.sign(c)*np.abs(c)**e; return np.stack(np.broadcast_arrays(x, y, z), -1)
STAW_T = (1.52, -1.86, -.86)      # powierzchnia stawowa dla rogu dolnego
STAW_N = (.78, -.29, -.98)        # powierzchnia stawowa nalewkowa
@z_pamieci
def pierscieniowata(h=.025, ciecie=None):
    o, (X, Y, Z) = siatka_osi((-1.9, 1.9), (-2.85, .05), (-1.75, 1.7), h); e = 2/EP; RXy = RX*(1-.17*_smo(Y, -1.5, -.35)*(1-_smo(Z, -.5, .7))); k = (np.abs(X/RXy)**e+np.abs(Z/RZ)**e)**(1/e); rr = np.hypot(X, Z)
    d = (k-1)*rr/np.maximum(k, .2); f = np.arctan2(np.abs(X), Z); q = np.degrees(f)
    t_ = _smo(q, 60, 140); gr = .17+.055*t_; g, dl = gora_pier(f), dol_pier(f)
    d = np.where(rr < .5, -1., d)
    # tylna powierzchnia płytki: grzebień pośrodkowy i wklęsłe pola
    pas_ = np.clip((-.45-Y)/.4, 0, 1)*np.clip((Y+2.6)/.5, 0, 1); zw = (.085*np.exp(-(X/.11)**2)-.075*np.exp(-((np.abs(X)-.62)/.33)**2))*pas_*(Z < 0)
    zw = zw+.035*np.exp(-((Y+2.42)/.12)**2)
    r = .10; q1 = np.maximum(Y-g, dl-Y)+r; q2 = np.where(d > 0, d-zw, -d)-gr+r; F = np.minimum(np.maximum(q1, q2), 0)+np.hypot(np.maximum(q1, 0), np.maximum(q2, 0))-r
    XA = np.abs(X); M = ujecie((1, -.62, .35), (.55, 1, .1)); F = gmin(F, elip(XA, Y, Z, (STAW_N[0], STAW_N[1]-.07, STAW_N[2]), (.32, .12, .21), M), .10)
    F = gmin(F, elip(XA, Y, Z, (STAW_T[0]-.10, STAW_T[1], STAW_T[2]), (.10, .17, .17)), .08)
    return z_pola(_tnij(F, X, Y, Z, ciecie), o, h)

# ------------------------------------------------------------------ chrząstka nalewkowata (lewa)
NV, NP, NM, NA, NA2 = [np.array(p, float) for p in ((.18, .03, -.10), (.30, -.10, -1.10), (1.10, -.14, -1.12), (.42, .98, -1.10), (.24, 1.12, -1.28))]
def na_scianie(v, m, a): w = v+m+a; return (NV*v+NM*m+NA*a)/w
_u, _w = NM-NV, NA-NV; N_PB = np.cross(_w, _u); N_PB /= np.linalg.norm(N_PB); N_PB *= np.sign(N_PB@np.array([.3, .2, 1.]))      # normalna ściany przednio-bocznej
WZG = na_scianie(.30, .10, .62)
GRZEB = [WZG, na_scianie(.20, .32, .50), na_scianie(.20, .46, .36), na_scianie(.36, .40, .24), na_scianie(.58, .24, .17), na_scianie(.82, .08, .09)]
D_TR, D_PD = na_scianie(.40, .24, .38), na_scianie(.38, .50, .10)
@z_pamieci
def nalewkowata(h=.012, ciecie=None):
    o, (X, Y, Z) = siatka_osi((-.05, 1.42), (-.42, 1.32), (-1.55, .02), h); F = None
    c = (NV+NP+NM+NA)/4
    for a, b, e in ((NV, NP, NA), (NP, NM, NA), (NV, NM, NA), (NV, NP, NM)):
        n = np.cross(b-a, e-a); n /= np.linalg.norm(n); n *= np.sign((a-c)@n); q = (X-a[0])*n[0]+(Y-a[1])*n[1]+(Z-a[2])*n[2]; F = q if F is None else gmax(F, q, .09)
    F = F-.035
    F = gmin(F, kaps(X, Y, Z, (.36, .05, -.58), NV, .14, .04), .08); F = gmin(F, kaps(X, Y, Z, (.78, -.04, -1.0), NM+np.array([.02, 0, -.02]), .20, .15), .10)
    F = gmin(F, lancuch(X, Y, Z, [(.42, .7, -1.03), NA-np.array([0, .04, 0]), NA2], [.17, .115, .075]), .10)
    n = N_PB; M = ujecie(NA-(NV+NM)/2, n); M = M[[0, 2, 1]]
    F = gmax(F, -elip(X, Y, Z, D_TR+n*.05, (.21, .16, .15), M), .05); F = gmax(F, -elip(X, Y, Z, D_PD+n*.13, (.16, .33, .17), M), .05)
    F = gmin(F, lancuch(X, Y, Z, [p+n*.015 for p in GRZEB], [.05]*3+[.045]*3), .05); F = gmin(F, elip(X, Y, Z, WZG+n*.03, (.085, .085, .085)), .05)
    # wklęsła powierzchnia tylna i panewka na podstawie
    F = gmax(F, -elip(X, Y, Z, (NP+NM+NA)/3+np.array([0, 0, -.52]), (.62, .72, .52)), .06); F = gmax(F, -elip(X, Y, Z, (.82, -.52, -.98), (.42, .36, .30)), .05)
    return z_pola(_tnij(F, X, Y, Z, ciecie), o, h)
@z_pamieci
def rozkowata(h=.012):
    o, (X, Y, Z) = siatka_osi((-.1, .6), (.9, 1.6), (-1.75, -1.05), h); return z_pola(lancuch(X, Y, Z, [(.24, 1.17, -1.32), (.19, 1.27, -1.41), (.12, 1.32, -1.50)], [.105, .10, .05]), o, h)

# ------------------------------------------------------------------ chrząstka nagłośniowa
NAGL_OS = [(0, .50, 1.40), (0, .85, 1.24), (0, 1.35, 1.02), (0, 2.0, .86), (0, 2.8, .80), (0, 3.6, .74), (0, 4.3, .56), (0, 4.85, .28)]
NAGL_SZ = [(0, .07), (.05, .12), (.14, .17), (.24, .34), (.36, .64), (.5, .92), (.64, 1.12), (.76, 1.20), (.86, 1.13), (.935, .86), (.98, .46), (1, .02)]
_NS = np.array([p for p in krzywa([(a*4.6, b) for a, b in NAGL_SZ], .02)])
def _szer(v): return np.interp(v, _NS[:, 0]/4.6, _NS[:, 1])
def nagl(u, v, odl=0.):
    """Punkt powierzchni środkowej nagłośni: u -1..1 w poprzek, v 0..1 od szypułki; odl > 0 = do przodu."""
    c = os3(NAGL_OS, 90); q = np.linspace(0, 1, 90); C = np.stack([np.interp(v, q, c[:, k]) for k in range(3)], -1); t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); T_ = np.stack([np.interp(v, q, t[:, k]) for k in range(3)], -1)
    n = np.stack([np.zeros_like(T_[..., 0]), -T_[..., 2], T_[..., 1]], -1); n *= np.where(n[..., 2:3] < 0, -1, 1); w = _szer(v)
    k = .55*np.interp(v, [0, .2, .45, .8, 1], [0, .35, 1, .9, .55]); u = np.asarray(u, float); a = u*1.0; x = w*np.sin(a*1.05)/math.sin(1.05); wgl = -k*w*(1-np.cos(a*1.05))/(1-math.cos(1.05))
    return C+np.stack([x, 0*x, 0*x], -1)+n*(wgl+odl)[..., None]
def naglosniowa(gr=.085, nu=70, nv=150, pogr=0.):
    u, v = np.meshgrid(np.sin(np.linspace(-np.pi/2, np.pi/2, nu)), np.linspace(0, 1, nv), indexing='ij'); G = nagl(u, v); T = (gr*(1-.45*np.abs(u)**2)+pogr)*np.sqrt(np.clip(1-np.abs(u)**7, 0, 1))*np.sqrt(np.clip(np.minimum(v*14, (1-v)*26), 0, 1)); return plat(G, T)

# ------------------------------------------------------------------ kość gnykowa, chrząstka ziarnowata, tchawica
GN = dict(trzon=(0, 3.72, 1.72), rog=[(.95, 3.78, 1.62), (1.5, 3.95, 1.05), (1.9, 4.12, .1), (2.08, 4.28, -.75), (2.10, 4.38, -1.45)], maly=[(.98, 4.02, 1.6), (1.10, 4.42, 1.42)])
@z_pamieci
def gnykowa(h=.035, ciecie=None):
    o, (X, Y, Z) = siatka_osi((-2.55, 2.55), (2.9, 4.8), (-1.85, 2.3), h); XA = np.abs(X); zc = 1.72-.17*(X/.9)**2; q1 = np.maximum(XA-1.02, np.abs(Y-3.74-.02*X**2)-(.47-.10*(X/1.0)**2))+.13; q2 = np.abs(Z-zc+.16*(Y-3.7))-.19+.13
    F = np.minimum(np.maximum(q1, q2), 0)+np.hypot(np.maximum(q1, 0), np.maximum(q2, 0))-.13; F = F+.035*np.exp(-((Y-3.80)/.07)**2)*(Z > zc)*0-.05*np.exp(-((Y-3.86+.1*XA)/.08)**2)*(Z > zc)
    F = gmin(F, lancuch(XA, Y, Z, GN['rog'], [.27, .20, .15, .14, .20]), .10); F = gmin(F, lancuch(XA, Y, Z, GN['maly'], [.17, .09]), .08); return z_pola(_tnij(F, X, Y, Z, ciecie), o, h)
WTG_B = [(1.9, 3.18, -1.57), (1.97, 3.6, -1.56), (2.05, 4.0, -1.52), (2.1, 4.3, -1.46)]      # więzadło tarczowo-gnykowe boczne
def ziarnowata(): return rura([(1.945, 3.46, -1.58), (1.975, 3.64, -1.575), (2.0, 3.80, -1.555)], [.09, .115, .085], 24, 18)
TCH_R, TCH_Y0, TCH_K = .98, -3.02, .50      # promień, górny brzeg 1. chrząstki, odstęp
def tchawica(dol=-5.2, ch=True):
    """Dwie siatki: chrząstki tchawicy (podkowy) i ściana (więzadła obrączkowate + ściana błoniasta)."""
    f = np.linspace(-138, 138, 90); out = None; j = 0
    while TCH_Y0-j*TCH_K-.34 > dol:
        y = TCH_Y0-j*TCH_K; a = np.linspace(0, 1, 14); F, V = np.meshgrid(np.radians(f), a, indexing='ij'); fal = .025*np.sin(F*3+j*2.1); G = np.stack([(TCH_R+.02)*np.sin(F), y-.34*V+fal, (TCH_R-.02)*np.cos(F)], -1)
        T = .085*np.sqrt(np.clip(1-(2*V-1)**4, 0, 1))*np.sqrt(np.clip((1-np.abs(F)/math.radians(138.01))*12, 0, 1)); m = plat(G, T); out = m if out is None else out+m; j += 1
    F, Y = np.meshgrid(np.radians(np.linspace(-180, 180, 100)), np.linspace(-2.45, dol, 130), indexing='ij'); tyl = np.clip((np.abs(np.degrees(F))-138)/42, 0, 1); fz = ((TCH_Y0-Y)/TCH_K) % 1; r = TCH_R-.10-.12*np.sin(tyl*np.pi/2)**2-.035*np.sin(np.clip(fz/.68, 0, 1)*np.pi)*(Y < TCH_Y0)*(tyl == 0)
    sc = plat(np.stack([r*np.sin(F), Y, r*np.cos(F)], -1), .02); return out, sc

ZOLTA = ('#a5894f', '#ead9a2', '#fffae0', '#6c582a')         # chrząstka sprężysta (żółtawa)
SPREZ = ('#a98d55', '#e9dab0', '#fffbe9', '#75613a')         # więzadła sprężyste
BLONA = ('#b79c7c', '#e8d9bf', '#fdf6e6', '#80694a')
SLUZ = ('#a8574f', '#e2a194', '#f9d3c6', '#7a3a35')          # błona śluzowa

# ------------------------------------------------------------------ pomoc: ujęcia tablic, linie i obszary z modelu
def patrz(kier, gora=(0, 1, 0)):
    """Ujęcie z patrzącym w kierunku „kier” od przedmiotu (np. (1,0,0) = od strony lewej)."""
    t = np.array(kier, float); return ujecie(np.cross(np.asarray(gora, float), t), gora) if abs(t@np.asarray(gora, float)) < 1e-6 else _patrz2(t, np.asarray(gora, float))
def _patrz2(t, g): t = t/np.linalg.norm(t); r = np.cross(g, t); r /= np.linalg.norm(r); return np.stack([r, np.cross(t, r), t])
SUCHO, SZKIC = '--naczynia' in sys.argv, '--szkic' in sys.argv
def ujecie_tablicy(P, nazwa, scena, R, srodek, skala, kadr, cien_p=(7, 11, 9, .20), wygas=None, kolo=None, **k):
    """Maluje scenę na płótnie P i zapamiętuje mapy; w trybie --naczynia wczytuje mapy z dysku."""
    p = '%s/%s.npz' % (ROB, nazwa)
    if SUCHO: return Obraz.wczytaj(p)
    O = (scena() if callable(scena) else scena).maluj(R, srodek, skala, kadr, P.sk, 2, **k); wygas and O.wygas(**wygas); kolo and O.kolo(*kolo); O.wklej(P, cien_p); O.zapisz(p); return O
def widoczna(O, pts3, tol=.09, luz=2, min_=6):
    """Rzut krzywej 3D na tablicę – tylko odcinki, których nic nie zasłania. -> lista list punktów."""
    out, cur = [], []; H, W = O.z.shape
    for p in np.asarray(pts3, float):
        X, Y = O.na(p); j, i = int((X-O.kadr[0])*O.kk), int((Y-O.kadr[1])*O.kk); d = p@O.R[2]
        if 0 <= i < H and 0 <= j < W:
            q = O.z[max(0, i-luz):i+luz+1, max(0, j-luz):j+luz+1]; ok = (np.where(q < -1e8, -1e9, q) <= d+tol).any()
        else: ok = False
        if ok: cur.append((X, Y))
        elif len(cur) > 2: out.append(cur); cur = []
        else: cur = []
    if len(cur) > 2: out.append(cur)
    return [c for c in out if sum(math.dist(a, b) for a, b in zip(c, c[1:])) > min_]
def sy(P):
    """(x, y, z) -> (s, y, strona): miejsce na płytce tarczowatej."""
    x, y, z = np.abs(P[..., 0]), P[..., 1], P[..., 2]-pochyl(P[..., 1], P[..., 2])-ZT; s = LUK[0][::3]; best = np.full(x.shape, 1e9, F32); S_ = np.zeros(x.shape, F32)
    for a, b, c in zip(s, LUK[1][::3], LUK[2][::3]): q = (x-b)**2+(z-c)**2; w = q < best; best[w] = q[w]; S_[w] = a
    return S_, y
def brzeg_tarcz(pts, n=80, odl=0.): c = np.array(krzywa(pts, .04)); return tarcz(c[:, 0], c[:, 1], odl)
def lustro3(c): return np.asarray(c)*np.array([-1, 1, 1])

# ------------------------------------------------------------------ obszary chrząstek wspólne dla wszystkich tablic
def ob(T, O, id_, m, w, z=5, **k):
    """Obszar z maski (mapa położeń); kr = zaokrąglenie narożników, okruchy < okr największego kawałka znikają, zal = szczeliny do tej szerokości zarastają."""
    kr, zal, okr = k.pop('kr', 0), k.pop('zal', 0), k.pop('okr', .04); g = O.obszar(m, **{q: k.pop(q) for q in ('gl', 'uprosc', 'min_') if q in k})
    if zal: g = g.buffer(zal).buffer(-zal)
    if kr:
        c = [q.buffer(-kr) for q in getattr(g, 'geoms', [g])]; g = unary_union([(q.buffer(2*kr).buffer(-kr).intersection(g.buffer(.5)) if not q.is_empty and q.area > 60 else p) for p, q in zip(getattr(g, 'geoms', [g]), c)]).simplify(.3)
    if hasattr(g, 'geoms') and len(g.geoms) > 1: M = max(q.area for q in g.geoms); g = unary_union([q for q in g.geoms if q.area > okr*M])
    return T.obszar(id_, g, w=w, z=z, **k)
def li(T, O, id_, krzywe, w, z=6, tol=.09, para=True, **k):
    """Linia z krzywej (krzywych) 3D – tylko widoczne odcinki; para=True dokłada stronę przeciwną."""
    n = 0
    for c in (krzywe if isinstance(krzywe, list) else [krzywe]):
        for q in ((c, lustro3(c)) if para else (c,)):
            for s_ in widoczna(O, q, tol): T.linia(id_, LineString(s_).simplify(.4), w=w, z=z, **k); n += 1
    if not n: T.bledy.append('linia niewidoczna: %s w %s' % (id_, w))
def twarz_nal(P):
    """Która ściana chrząstki nalewkowatej (lewej): 0 przyśrodkowa, 1 tylna, 2 przednio-boczna, 3 podstawa; oraz odległość od podstawy."""
    c = (NV+NP+NM+NA)/4; q = []; X = P*np.where(P[..., :1] < 0, -1, 1)*np.array([1, 0, 0])+P*np.array([0, 1, 1])
    for a, b, e in ((NV, NP, NA), (NP, NM, NA), (NV, NM, NA), (NV, NP, NM)):
        n = np.cross(b-a, e-a); n /= np.linalg.norm(n); n *= np.sign((a-c)@n); q.append((X-a)@n)
    q = np.stack(q, -1); return np.argmax(q[..., :3], -1), q[..., 3], X

# ------------------------------------------------------------------ więzadła i błony (Bochenek s. 37–44)
def plat4(dol, gora, przod, tyl, n=(50, 40), T=.018, wyp=0., kier=(1, 0, 0)):
    """Płat Coonsa rozpięty na czterech krzywych: dol, gora (od przodu do tyłu), przod, tyl (z dołu do góry)."""
    a, b, c, d = os3(dol, n[0]), os3(gora, n[0]), os3(przod, n[1]), os3(tyl, n[1]); u = np.linspace(0, 1, n[0])[:, None, None]; v = np.linspace(0, 1, n[1])[None, :, None]
    G = (1-v)*a[:, None]+v*b[:, None]+(1-u)*c[None]+u*d[None]-((1-u)*(1-v)*a[0]+u*(1-v)*a[-1]+(1-u)*v*b[0]+u*v*b[-1])
    if wyp: G = G+np.asarray(kier, float)*(np.sin(np.pi*u)*np.sin(np.pi*v)*wyp)
    return plat(G, T)
KAT_W = 1.44                       # wewnętrzna powierzchnia kąta tarczowatej na wysokości głośni (z)
def kat_wew(y): return np.array([0, y, KAT_W+.20*y+.0])
WG = [(.045, .0, KAT_W+.02), (.10, .015, .8), (.18, .03, -.12)]                 # więzadło głosowe
WK = [(.07, .36, KAT_W+.08), (.24, .42, .75), (.40, .47, .05), tuple(D_TR+np.array([-.05, .03, .03]))]      # więzadło kieszonki krtaniowej (wyżej i bardziej bocznie)
FNN = [tuple(nagl(.97, .72)), (1.12, 2.85, .30), (.80, 1.95, -.42), (.46, 1.32, -.98), (.27, 1.14, -1.22)]   # brzeg górny błony czworokątnej (fałd nalewkowo-nagłośniowy)
def w_glosowe(): return rura(WG, [.05, .06, .05], 40, 16)
def w_kieszonki(): return rura(WK, .042, 40, 14)
def czworokatna(): return plat4(WK, FNN, [WK[0], (.12, .75, 1.34), tuple(nagl(1, .22)), tuple(nagl(1, .42)), tuple(nagl(.98, .60)), FNN[0]], [WK[-1], tuple(na_scianie(.42, .06, .55)), (.36, .95, -1.02), FNN[-1]], (60, 50), .02)
def _dol_stozka(n=30): f = np.linspace(2, 108, n); return pier(f, gora_pier(np.radians(f))-.02, .08*np.exp(-(f/30)**2)-.03)
def stozek():
    d = _dol_stozka(); g = os3(WG, 30); return plat4(d, g, [tuple(d[0]), (.03, -1.0, 1.36), (.035, -.5, 1.40), tuple(g[0])], [tuple(d[-1]), (.72, -.42, -.42), tuple(g[-1])], (60, 40), .022)
def w_piersc_tarczowe():
    v = np.linspace(0, 1, 30); f = lambda st: [(st*(.20+.34*t**1.3), -.96-.92*t, 1.49-.13*t-.14*(st*(.2+.34*t**1.3))**2) for t in (0, .33, .66, 1)]; return wstega(f(-1), f(1), .035, .03, (50, 40), kier=(0, 0, 1))
def _blona_kr(st=1):
    s = np.linspace(0, 3.45, 60); g = np.array(krzywa(GORNY, .04)); d = tarcz(s, np.interp(s, g[:, 0], g[:, 1])-.05); t = os3([(0, 4.08, 1.50), (.92, 4.02, 1.32), (1.42, 3.98, .92), (1.84, 4.08, .08), (2.03, 4.22, -.72), (2.09, 4.34, -1.36)], 60); return d*[st, 1, 1], t*[st, 1, 1]
def blona_tg(st=1):
    d, t = _blona_kr(st); v = np.linspace(0, 1, 40)[None, :, None]; G = d[:, None]*(1-v)+t[:, None]*v; N = _norm(G); N *= np.sign((N*[st, 0, .4]).sum(-1, keepdims=True).mean()); G = G-N*.10*np.sin(np.pi*v); return plat(G, .016)
OTW = (.70, .46)                   # otwór naczyń krtaniowych górnych na błonie: ułamek wzdłuż brzegu i wysokości
def otwor_tg(st=1, r=(.17, .11), n=24):
    d, t = _blona_kr(st); i = int(OTW[0]*59); u = (d[i+3]-d[i-3]); u /= np.linalg.norm(u); w = t[i]-d[i]; w /= np.linalg.norm(w); c = d[i]*(1-OTW[1])+t[i]*OTW[1]; k = np.linspace(0, 2*np.pi, n); return c+u*np.cos(k)[:, None]*r[0]+w*np.sin(k)[:, None]*r[1]
def w_tg_posr(): return wstega([(-.20, .98, 1.80), (-.27, 2.4, 1.72), (-.34, 4.0, 1.52)], [(.20, .98, 1.80), (.27, 2.4, 1.72), (.34, 4.0, 1.52)], .05, .02, (40, 60), kier=(0, 0, 1))
def w_tg_boczne(): return rura(WTG_B, [.10, .085, .085, .10], 40, 16)
def w_piersc_tchaw():
    F, V = np.meshgrid(np.radians(np.linspace(-150, 150, 110)), np.linspace(0, 1, 16), indexing='ij'); a = pier(np.degrees(F), np.full(F.shape, -2.50), .02); b = np.stack([(TCH_R+.05)*np.sin(F), np.full(F.shape, TCH_Y0-.06), (TCH_R+.01)*np.cos(F)], -1); return plat(a*(1-V[..., None])+b*V[..., None], .03)
RD = np.array(ROG_D[-1])
def w_rogowo(k):
    """Więzadła rogowo-pierścienne (strona lewa): 'p' przednie, 'b' boczne, 't' tylne – od końca rogu dolnego po powierzchni chrząstki pierścieniowatej."""
    a = {'p': ((.08, .13, .10), (.04, -.12, .12), (104, -1.80), (104, -2.10), (90, -1.90), (88, -2.24)),
         'b': ((.10, -.06, .06), (.02, -.12, -.12), (112, -2.14), (127, -2.14), (108, -2.44), (130, -2.44)),
         't': ((-.02, -.08, -.17), (.02, .16, -.16), (136, -1.86), (134, -1.58), (153, -1.74), (151, -1.36))}[k]
    f = lambda i: [RD+np.array(a[i]), pier(a[i+2][0], a[i+2][1], .33), pier(a[i+4][0], a[i+4][1], .245)]
    return wstega(f(0), f(1), .035, .02, (24, 30))
def w_pn_tylne(): return wstega([(.34, -.52, -1.44), (.34, -.30, -1.36), (.36, .0, -1.18)], [(.80, -.60, -1.38), (.74, -.32, -1.30), (.66, .02, -1.20)], .03, .03, (30, 24), kier=(0, 0, -1))
WY = (0, -.12, -1.60)              # miejsce połączenia ramion „Y”
def w_rozkowo_gardl(): return rura([(.13, 1.27, -1.53), (.12, .85, -1.52), (.07, .30, -1.56), WY], [.038, .034, .034, .036], 40, 12)
def w_piersc_gardl(): return rura([(0, -.10, -1.60), (0, -.30, -1.57), (0, -.50, -1.52)], [.045, .042, .05], 24, 12)
def w_gnyk_nagl(st=0):
    x = .62; a = 0 if st == 'polowa' else -x; return wstega([(a, 3.68, .82), (a, 3.86, 1.2), (a, 4.02, 1.50)], [(x*.85, 3.60, .72), (x, 3.82, 1.16), (x, 4.0, 1.42)], .05, .0, (40, 30))
def w_tarcz_nagl(): return rura([(0, .60, 1.36), (0, .40, 1.45), (0, .16, 1.47)], [.10, .11, .10], 24, 16)

# ------------------------------------------------------------------ przekrój pośrodkowy (x = 0; pola w układzie (z, y), widok od strony prawej na lewą połowę)
def na_przekroju(g, x=-.006): return wielokat3(g, lambda a, b: (x, b, a), (-1, 0, 0))
def pasek(pts, r): return LineString(krzywa([tuple(p) for p in pts], .05)).buffer(r)
PS = dict(naglosnia=pasek([(z_, y_) for _, y_, z_ in NAGL_OS], .085), tg=pasek([(1.80, .96), (1.72, 2.4), (1.49, 4.0)], .05), pt=pasek([(1.48, -.98), (1.36, -1.86)], .05),
          ptch=pasek([(1.22, -2.52), (1.05, -3.06)], .035), gn=pasek([(.84, 3.64), (1.15, 3.80), (1.46, 3.96)], .055), tn=pasek([(1.38, .56), (1.45, .36), (1.50, .10)], .085), jn=pasek([(.70, 4.12), (1.0, 4.18), (1.42, 4.62)], .045))
PS['jezyk'] = ksztalt([(1.16, 4.30), (1.22, 4.62), (1.42, 5.05), (1.75, 5.5), (2.9, 5.6), (3.0, 4.42), (2.2, 4.28), (1.6, 4.16)], .06)
PS['tluszcz'] = Polygon([(.86, 3.62), (1.46, 3.92), (1.70, 2.4), (1.74, 1.0), (1.42, .60), (1.24, .92), (1.02, 1.4), (.90, 2.0), (.84, 2.8)]).difference(unary_union([PS['naglosnia'], PS['tg'], PS['gn']]))
def pierscienie_ps(dol=-4.3):
    out = []; j = 0
    while TCH_Y0-j*TCH_K-.34 > dol: out.append(affinity.scale(Point(1.05, TCH_Y0-j*TCH_K-.17).buffer(1), .085, .17)); j += 1
    return unary_union(out)

# ------------------------------------------------------------------ błona śluzowa krtani i gardła (jedna bryła: płaty -> gęstość -> powierzchnia)
def coons(dol, gora, przod, tyl, n):
    a, b, c, d = os3(dol, n[0]), os3(gora, n[0]), os3(przod, n[1]), os3(tyl, n[1]); u = np.linspace(0, 1, n[0])[:, None, None]; v = np.linspace(0, 1, n[1])[None, :, None]
    return (1-v)*a[:, None]+v*b[:, None]+(1-u)*c[None]+u*d[None]-((1-u)*(1-v)*a[0]+u*(1-v)*a[-1]+(1-u)*v*b[0]+u*v*b[-1])
def zszyj(kr, n=(200, 200)):
    """Płat przez listę krzywych (każda = punkty w poprzek); gładko między krzywymi."""
    K = [os3(k, n[1]) for k in kr]; return np.stack([os3([k[j] for k in K], n[0]) for j in range(n[1])], 1)
def x_plytki(z, y=0.):
    """x wewnętrznej strony lewej płytki tarczowatej dla danego z."""
    zz = LUK[2][::-1]+ZT; return np.interp(np.asarray(z)-pochyl(y, np.asarray(z)), zz, LUK[1][::-1])-.16
FNS = [np.array(p) for p in FNN]
KLIN = os3(FNN, 101)[66]            # guzek klinowaty – w fałdzie, do przodu od rożkowatego
ROZK = np.array([.20, 1.27, -1.40])
def _platy():
    out = []
    # błona czworokątna = ściana boczna przedsionka; dolny brzeg = fałd kieszonki, górny = fałd nalewkowo-nagłośniowy
    q = coons(WK, FNN, [WK[0], (.12, .75, 1.34), tuple(nagl(1, .22)), tuple(nagl(1, .42)), tuple(nagl(.98, .60)), FNN[0]], [WK[-1], tuple(na_scianie(.42, .06, .55)), (.36, .95, -1.02), FNN[-1]], (300, 260)); out.append((q-np.array([.02, 0, 0]), 1.15))
    f = np.linspace(2, 108, 30); a = np.radians(f); d = np.stack([1.02*np.sin(a), gora_pier(a)+.02, 1.0*np.cos(a)], -1); g = os3(WG, 30)-np.array([.015, 0, 0])
    out.append((coons(d, g, [tuple(d[0]), (.03, -1.0, 1.30), (.035, -.5, 1.37), tuple(g[0])], [tuple(d[-1]), (.70, -.42, -.40), tuple(g[-1])], (260, 200)), 1.))
    out.append((zszyj([[(0, -2.0, 1.02), (0, -1.5, 1.18), (0, -.9, 1.31), (0, -.4, 1.38), (0, .1, 1.41), (0, .5, 1.36)], [(.16, -2.0, 1.0), (.16, -1.5, 1.15), (.14, -.9, 1.27), (.10, -.4, 1.33), (.08, .1, 1.38), (.12, .5, 1.33)]], (60, 160)), 1.))
    out.append((zszyj([[(.18, -.02, -.12), (.23, -.12, -.52), (.18, -.28, -.87), (0, -.38, -.91)], [(.46, -.24, -.22), (.40, -.32, -.58), (.28, -.42, -.90), (0, -.52, -.95)], [(.93, -.70, -.30), (.67, -.60, -.52), (.40, -.64, -.84), (0, -.70, -.98)]], (140, 140)), 1.))
    # kieszonka: dno (warga głosowa), ściana boczna, strop
    k = []
    for t in np.linspace(0, 1, 11):
        e, f = os3(WG, 50)[int(t*49)], os3(WK, 50)[int(t*46)]; z = 1.36-1.50*t; s = .06+.62*np.sin(np.pi*np.clip(t*.92+.04, 0, 1))**.75; z1 = e[2]*.5+f[2]*.5
        mx = max(float(x_plytki(z1))-.16, e[0]+.05); g = lambda q: min(e[0]+q, mx); k.append([(e[0], e[1]+.01, e[2]), (g(s*.7), .055, z1), (g(s), .19, z1), (g(s*.86), .33, z1), (max(f[0], .02), f[1]-.01, f[2])])
    out.append((zszyj(k, (220, 120)), 1.))
    # powierzchnia przyśrodkowa nalewkowatych i okolica międzynalewkowa (wcięcie międzynalewkowe u góry)
    k = []
    for t in np.linspace(0, 1, 7):
        g = lambda a, b: a+(b-a)*t
        k.append([(.175, g(-.02, .20), g(-.12, -.42)), (.225, g(-.10, .55), g(-.5, -.75)), (.20, g(-.25, 1.10), g(-.84, -1.0)), (.17, g(-.32, 1.22), g(-.88, -1.14)), (.09, g(-.36, .92), g(-.90, -1.12)), (0, g(-.38, .74), g(-.90, -1.10))])
    out.append((zszyj(k, (160, 200)), 1.))
    for a, b in (((.19, .02, -.12), (.24, .52, -.42)),): pass
    out.append((coons([WG[-1], (.22, -.02, -.4), (.20, -.1, -.7)], [WK[-1], (.34, .7, -.8), (.24, 1.1, -1.0)], [WG[-1], (.22, .22, -.18), WK[-1]], [(.20, -.1, -.7), (.21, .5, -.86), (.24, 1.1, -1.0)], (120, 120)), 1.))
    # jama podgłośniowa i tchawica
    f = np.linspace(0, 180, 160); v = np.linspace(0, 1, 260); F, V = np.meshgrid(f, v, indexing='ij'); gor = gora_pier(np.radians(F))+.02; Y = -4.35+(gor+4.35)*V; w = _smo(Y, -3.0, -2.4); rx = .86+(1.02-.86)*w; rz = .86+(1.0-.86)*w; rx = rx*(1-.19*_smo(Y, -1.6, -.5)*(1-_smo(np.cos(np.radians(F)), -.5, .6))); tyl = np.clip((F-138)/42, 0, 1)
    a = np.radians(F); out.append((np.stack([rx*np.sin(a), Y, rz*np.cos(a)+.13*(1-w)*np.sin(tyl*np.pi/2)**2], -1), 1.))
    # nagłośnia: dwie powierzchnie i guzek
    u, v = np.meshgrid(np.linspace(0, .985, 150), np.linspace(.03, .985, 300), indexing='ij')
    for o in (-.085, .075): out.append((nagl(u, v, o*(1-.6*u**4)), .95))
    t = np.linspace(-1, 1, 60); G = np.stack(np.meshgrid(np.linspace(0, .30, 60), t, indexing='ij'), -1); b = np.stack([G[..., 0], .92+.36*G[..., 1], 0*G[..., 0]], -1); c = np.array(NAGL_OS); b[..., 2] = np.interp(b[..., 1], c[:, 1], c[:, 2])-.20+.9*(b[..., 0])**2+.10*G[..., 1]**2; out.append((b, 1.3))
    # zachyłek gruszkowaty: od fałdu nalewkowo-nagłośniowego w dół i w bok na płytkę tarczowatą i ścianę boczną gardła
    fn = os3(FNN, 101); st = []
    for i, dn in ((0, 3.25), (4, 2.45), (26, 1.35), (44, .55), (60, .05), (76, -.35), (90, -.75), (100, -1.25)):
        c = fn[i]; z = c[2]+.02; xo = float(x_plytki(max(z, -1.05), .5)); zl = z-.10-.35*(i/100); xf = (c[0]*.35+xo*.65) if i > 10 else 1.42
        st.append([c+(.05, .02, 0), (c[0]*.75+xf*.25+.02, c[1]*.55+dn*.45, z), (xf-.10, dn+.10, z-.03), (xf+.10, dn+.08, z-.04), (xo-.01, dn+.62, zl), (xo+.02, max(1.7, dn+1.0), zl), (1.92, 3.95, zl+.05)])
    out.append((zszyj(st, (340, 380)), 1.05))
    # przednia ściana części krtaniowej gardła (za nalewkowatymi i płytką pierścieniowatej)
    s2 = []
    for y, zz in ((None, -1.42), (.55, -1.60), (-.2, -1.66), (-1.2, -1.70), (-2.2, -1.70), (-3.1, -1.66)):
        s2.append([(0, .74 if y is None else y, -1.16 if y is None else zz), (.20, 1.33 if y is None else y, -1.47 if y is None else zz), (.55, 1.05 if y is None else y-.02, -1.32 if y is None else zz+.03), (1.0, .55 if y is None else y-.1, zz+.10), (1.38, .0 if y is None else y-.2, zz+.26), (1.72, -.35 if y is None else y-.25, zz+.52), (1.92, .3 if y is None else y-.05, zz+.60)])
    out.append((zszyj(s2, (260, 180)), .9))
    out.append((zszyj([[(.20, 1.24, -1.12), (.19, 1.33, -1.32), (.20, 1.33, -1.47)], [(.0, .74, -1.12), (0, .76, -1.14), (0, .74, -1.18)]], (60, 60)), 1.))
    return out
def stozek_G(a, b): d = _dol_stozka(); g = os3(WG, 30); return coons(d, g, [tuple(d[0]), (.03, -1.0, 1.36), (.035, -.5, 1.40), tuple(g[0])], [tuple(d[-1]), (.72, -.42, -.42), tuple(g[-1])], (a, b))
def _gardlo():
    """Ściana boczna i tylna gardła, nasada języka z dołkami nagłośniowymi."""
    out = []; kr = []
    for y in (6.2, 5.0, 4.2, 3.6, 2.2, .8, -.6, -1.8, -3.0):
        sz = np.interp(y, [-3.0, -1.8, 0, 3.6, 6.2], [.62, 1.0, 1.0, 1.0, 1.0]); zp = np.interp(y, [-3, -2.2, -1, 6.2], [-1.82, -1.98, -2.2, -2.45]); zl = np.interp(y, [-3, -1, 1, 3.6, 4.1, 5, 6.2], [-1.55, -1.40, -1.15, .35, 1.25, 1.7, 2.4])
        kr.append([(1.93*sz, y, zl), (1.93*sz, y, zl*.6+zp*.4), (1.55*sz, y, zp+.28), (.8*sz, y, zp+.04), (0, y, zp)])
    out.append((zszyj(kr, (420, 220)), 1.))
    x = np.linspace(0, 1.95, 150); st = []
    for x0 in np.linspace(0, 1.9, 16):
        d = .42*np.exp(-(x0/.13)**2)+.40*np.exp(-((x0-1.22)/.17)**2)+.30*_smo(x0, 1.3, 1.9); u = min(x0/1.16, .97); p = nagl(u*.98, .86, .16) if x0 < 1.14 else np.array([x0, 3.66, np.interp(x0, [1.14, 1.45, 1.75, 1.92], [.45, .28, -.1, -.45])]); dd = -.25*(x0/1.9)**2
        st.append([p, (x0, 4.10+d*.6 if x0 < 1.14 else 4.0+d*.5, .86+dd), (x0, 3.93+d, 1.12+dd), (x0, 4.12+d*.7, 1.36+dd), (x0, 4.75, 1.60+dd), (x0, 5.45, 1.98+dd*1.6), (x0, 6.1, 2.55+dd*2.2)])
    out.append((zszyj(st, (150, 240)), 1.))
    # fałd gardłowo-nagłośniowy: od brzegu bocznego nagłośni w bok
    e = nagl(.88, .76); out.append((zszyj([[tuple(e), (1.45, 3.62, .28), (1.75, 3.62, -.1), (1.92, 3.72, -.45)], [tuple(e-np.array([0, .45, .02])), (1.45, 3.2, .3), (1.75, 3.2, -.05), (1.92, 3.3, -.45)]], (60, 120)), 1.1))
    # wypełnienie między ścianą boczną gardła a nasadą języka
    return out
@z_pamieci
def sluzowka(ciecie=None, gardlo=False, h=.03, sig=.05, wersja=1):
    """Błona śluzowa: ciecie jak przy chrząstkach; gardlo=True dodaje ściany gardła i nasadę języka."""
    x, y, z = (-2.25, 2.25), (-4.3, 6.1 if gardlo else 5.25), (-2.6, 2.6 if gardlo else 1.8); nx, ny, nz = [int((b-a)/h)+1 for a, b in (x, y, z)]; D = np.zeros((nx, ny, nz), F32); o = (x[0], y[0], z[0])
    kul = [(KLIN+np.array([.02, .03, 0]), .10, 5.), (ROZK, .10, 6.)]
    for G, w in _platy()+(_gardlo() if gardlo else []):
        G = np.asarray(G, float); du, dv = np.gradient(G, axis=0), np.gradient(G, axis=1); ar = np.linalg.norm(np.cross(du, dv), axis=2)*w
        P = G.reshape(-1, 3); A_ = ar.ravel()
        for s in (1, -1):
            q = np.round((P*[s, 1, 1]-o)/h).astype(int); ok = ((q >= 0) & (q < (nx, ny, nz))).all(1); np.add.at(D, tuple(q[ok].T), A_[ok].astype(F32))
    for c, r, w in kul:
        g = np.random.default_rng(1).normal(0, r*.5, (4000, 3)); 
        for s in (1, -1): q = np.round(((c+g)*[s, 1, 1]-o)/h).astype(int); np.add.at(D, tuple(q.T), F32(w*r*r*3.14/4000*1.2))
    D /= h**3; r = max(1, int(round(sig/h*.98)))
    for ax in range(3):
        for _ in range(3):
            c = np.cumsum(np.pad(D, [(r+1, r) if a == ax else (0, 0) for a in range(3)]), axis=ax, dtype=np.float64); n = 2*r+1; D = ((np.take(c, range(n, c.shape[ax]), ax)-np.take(c, range(0, c.shape[ax]-n), ax))/n).astype(F32)
    m = 1/(sig*math.sqrt(2*math.pi)); F = (.50-D/m)*.07; F = np.clip(F, -.05, .05)
    X, Y, Z = np.meshgrid(*[np.arange(n)*h+a for n, a in zip((nx, ny, nz), o)], indexing='ij', sparse=True); return z_pola(np.pad(_tnij(F, X, Y, Z, ciecie), 1, constant_values=.05), tuple(a-h for a in o), h)

_a = math.radians(20); OD_GORY_T = np.array([(1., 0, 0), (0, math.sin(_a), math.cos(_a)), (0, math.cos(_a), -math.sin(_a))])      # z góry i nieco od tyłu, w odbiciu lusterka krtaniowego
def na_poziomie(g, y): return wielokat3(g, lambda a, b: (a, y, b), (0, 1, 0))

# ------------------------------------------------------------------ etykiety: która część błony śluzowej leży w danym miejscu
ETY = ['', 'czwor', 'stozek', 'spoidlo', 'tylna', 'kieszonka', 'miedzynal', 'nal_przysr', 'cewa', 'nagl_t', 'nagl_p', 'guzek_n', 'gruszk', 'zapiersc', 'wciecie', 'gardlo', 'jezyk', 'f_gardl', 'klin', 'rozk']
def etykiety(h=.05):
    kl = hashlib.md5((inspect.getsource(_platy)+inspect.getsource(_gardlo)+repr((FNN, WK, WG))).encode()).hexdigest()[:10]; p = '%s/ety_%s.npz' % (ROB, kl); o = np.array((-.15, -4.6, -2.8))
    if os.path.exists(p): return np.load(p)['L'], o, h
    L = np.zeros((50, 225, 115), np.int8); pl = [g for g, _ in _platy()+_gardlo()]; assert len(pl) == 17, len(pl); rn = np.random.default_rng(1).normal(0, .05, (3000, 3)); pl += [KLIN+rn, ROZK+rn]
    for i in [15, 12, 13, 8, 16, 17, 10, 9, 11, 1, 2, 3, 4, 5, 6, 7, 14, 18, 19]:
        q = np.round((np.asarray(pl[i-1]).reshape(-1, 3)-o)/h).astype(int); ok = ((q >= 0) & (q < L.shape)).all(1); L[tuple(q[ok].T)] = i
    for _ in range(3):
        for ax in range(3):
            for d in (1, -1): r = np.roll(L, d, ax); L = np.where(L == 0, r, L)
    np.savez_compressed(p, L=L); return L, o, h
def ety(O, maska):
    """Mapa etykiet błony śluzowej na ujęciu (0 poza maską)."""
    L, o, h = etykiety(); P = O.poz()*np.array([1, 1, 1]); P[..., 0] = np.abs(P[..., 0]); q = np.clip(np.round((P-o)/h).astype(int), 0, np.array(L.shape)-1); return np.where(maska, L[q[..., 0], q[..., 1], q[..., 2]], 0)
def et(*n): return [ETY.index(k) for k in n]

# ------------------------------------------------------------------ przekroje: poprzeczny (y = Y0, z góry) i czołowy (z = Z0, od tyłu)
Z_GORY = np.array([(-1., 0, 0), (0, 0, 1), (0, 1, 0)])       # prawdziwy widok z góry: przód u góry, strona lewa po lewej
Y0, Z0 = .03, .55
FC = dict(fakt=.16)
def lus2(g): return affinity.scale(g, -1, 1, origin=(0, 0))
def obie(g): return unary_union([g, lus2(g)])
def gl2(pts, k=.05): return ksztalt(pts, k)
PP = dict(                                                    # pola mięśni i więzadeł na przekroju poprzecznym (x, z), strona lewa
    wg=LineString(krzywa([(.075, 1.40), (.115, .85), (.165, .3), (.21, -.10)], .05)).buffer(.045),
    glosowy=gl2([(.16, 1.27), (.18, .85), (.235, .3), (.29, -.08), (.38, -.34), (.50, -.40), (.53, 0), (.47, .5), (.33, .98), (.22, 1.22)]),
    tn_zewn=gl2([(.31, 1.12), (.42, .92), (.545, .5), (.60, 0), (.60, -.42), (.74, -.72), (.92, -.90), (1.02, -.80), (1.0, -.35), (.92, .1), (.76, .56), (.54, .95), (.38, 1.14)]),
    poprz=gl2([(.98, -1.30), (.70, -1.29), (.35, -1.21), (0, -1.19), (-.35, -1.21), (-.70, -1.29), (-.98, -1.30), (-.86, -1.46), (-.4, -1.53), (0, -1.55), (.4, -1.53), (.86, -1.46)]))
def scena_poprzeczna():
    c = ('poprzeczny', Y0); s = Scena(); q = lambda n, g, pal, d=0., **k: s.dodaj(n, na_poziomie(g, Y0+d), pal, **k)
    s.dodaj('sluz', sluzowka(c, True), SLUZ, fakt=.2).dodaj('tarczowata', tarczowata(ciecie=c), **FC).dodaj('nalewkowate', nalewkowata(ciecie=c).para(), **FC).dodaj('dno', na_poziomie(Point(0, 0).buffer(.95), -4.2), ('#2a1210', '#3a1a17', '#5a2a25', '#1a0a08'))
    tk = Polygon([(0, 1.62), (.6, 1.12), (1.05, .55), (1.45, -.3), (1.30, -.75), (1.20, -1.2), (1.10, -1.46), (0, -1.62), (0, -.99), (.24, -.92), (.24, -.2), (.14, .6), (.05, 1.42), (0, 1.44)])
    q('tkanka', obie(tk), ('#cf9f8b', '#efd2c1', '#fbeadd', '#a57863'), -.004, fakt=.5)
    q('dno2', obie(Polygon([(0, -1.4), (.9, -1.0), (1.2, -.2), (1.45, -.1), (1.95, -1.1), (1.75, -1.75), (0, -2.05)])), SLUZ, -1.5); q('wg', obie(PP['wg']), SPREZ, .012)
    for n in ('glosowy', 'tn_zewn'): q(n, obie(PP[n]), 'miesien', .010, fakt=.7)
    q('poprz', PP['poprz'], 'miesien', .010, fakt=.7); return s
def kontury(P, O, *nazwy, kolor='#5e2b29', op=.55, plaskie=None):
    """Cienka kreska wokół płaskich pól przekroju."""
    for n in nazwy: g = O.obszar(O.maska(n) if plaskie is None else O.maska(n) & plaskie); P.plama(g.difference(g.buffer(-1.0)), kolor, op)
def przekroj_chrz(P, O, m, *nazwy):
    """Rozjaśnia powierzchnię cięcia chrząstek/kości (m = maska płaszczyzny cięcia)."""
    for n in nazwy:
        g = O.obszar(m & O.maska(n))
        if not g.is_empty: P.plama(g, '#ffffff', .34); P.plama(g.buffer(.4).difference(g.buffer(-1.1)), '#5c7173' if n != 'gnykowa' else '#6f5636', .6)
GRUCZ = unary_union([Point(x, y).buffer(.032) for x, y in [(.42, .74), (.50, .86), (.44, .98), (.55, 1.05), (.50, 1.18), (.60, 1.3), (.56, 1.45), (.66, 1.6), (.62, 1.78), (.72, 1.95), (.74, 2.15), (.70, 1.42), (.62, 1.15), (.52, .68)]])      # skupienia gruczołów w fałdzie kieszonki i pod błoną przedsionka
_SL = {}
def swiatlo_czolowe():
    """Wewnętrzny brzeg błony śluzowej na przekroju czołowym: y -> x (połowa lewa), z mapy samej śluzówki."""
    if not _SL:
        O = Scena().dodaj('s', sluzowka(('czolowy', Z0)), SLUZ).maluj(PRZOD@np.diag([1., 1, -1]) if 0 else TYL, (0, 0, (0, 0, 0)), 100, (-260, -530, 520, 960), 1, 1); P = O.poz(); m = O.maska('s') & (np.abs(P[..., 2]-Z0) < .012) & (P[..., 0] > .02)
        r = [(P[j, 0, 1], P[j][m[j]][:, 0].min(), P[j][m[j]][:, 0].max()) for j in range(m.shape[0]) if m[j].sum() > 2]; r.sort(); _SL['r'] = np.array(r)
    return _SL['r']
PC = dict(                                                    # pola na przekroju czołowym (x, y), strona lewa
    wg=Point(.205, -.035).buffer(.055), wk=Point(.33, .50).buffer(.045),
    glosowy=gl2([(.27, -.10), (.42, -.045), (.56, -.05), (.59, -.25), (.52, -.52), (.45, -.55), (.36, -.32)]),
    tn_zewn=gl2([(.66, -.05), (.76, .02), (.86, -.05), (.86, -.45), (.80, -.70), (.64, -.78), (.56, -.66), (.65, -.30)]),
    pn_boczny=gl2([(.67, -.92), (.80, -.86), (.92, -1.02), (1.02, -1.38), (1.06, -1.66), (.98, -1.68), (.80, -1.3)]),
    pt=gl2([(1.02, -1.07), (1.16, -1.03), (1.36, -1.45), (1.47, -1.9), (1.42, -2.22), (1.35, -1.9), (1.20, -1.5)]),
    woreczek=LineString(krzywa([(.72, .30), (.77, .55), (.82, .95), (.86, 1.45)], .05)).buffer(.042))
def scena_czolowa():
    c = ('czolowy', Z0); s = Scena(); q = lambda n, g, pal, d=0., **k: s.dodaj(n, wielokat3(g, lambda a, b: (a, b, Z0-d), (0, 0, -1)), pal, **k)
    s.dodaj('sluz', sluzowka(c), SLUZ, fakt=.2).dodaj('tarczowata', tarczowata(ciecie=c), **FC).dodaj('pierscieniowata', pierscieniowata(ciecie=c), **FC).dodaj('gnykowa', gnykowa(ciecie=c), 'kosc', fakt=.8)
    r = swiatlo_czolowe(); r = r[(r[:, 0] > -1.75) & (r[:, 0] < 2.95)]; y = r[:, 0]; lat = np.interp(y, [-1.75, -1.2, -.9, 1.7, 2.0, 2.95], [1.05, .98, .94, 1.08, .98, .86]); lat = np.maximum(lat, r[:, 1]+.10); tk = Polygon([(a+.05, b) for b, a in zip(y, r[:, 1])]+[(a, b) for a, b in zip(lat[::-1], y[::-1])]).buffer(0)
    q('tkanka', obie(tk), ('#cf9f8b', '#efd2c1', '#fbeadd', '#a57863'), -.004, fakt=.5)
    q('tg', obie(LineString(krzywa([(1.18, 1.93), (1.36, 2.6), (1.60, 3.3), (1.74, 3.78)], .05)).buffer(.035)), BLONA, .004)
    for n in ('glosowy', 'tn_zewn', 'pn_boczny', 'pt'): q(n, obie(PC[n]), 'miesien', .010, fakt=.7)
    for n in ('wg', 'wk'): q(n, obie(PC[n]), SPREZ, .014)
    # m. kieszonki krtaniowej – rozproszone włókna w fałdzie kieszonki
    rn = random.Random(4); w = unary_union([affinity.rotate(affinity.scale(Point(.46+rn.uniform(-.06, .12)+.05*k*.4, .58+.085*k+rn.uniform(-.02, .02)).buffer(1), .034, .022), rn.uniform(-30, 60)) for k in range(6) for _ in (0, 1)]); q('m_kiesz', obie(w), 'miesien', .014)
    q('gruczoly', obie(GRUCZ), 'gruczol', .013)
    q('woreczek', obie(PC['woreczek']), ('#8a433d', '#b9716a', '#d99a90', '#6b2f2b'), .012); return s

# ------------------------------------------------------------------ mięśnie krtani (strona lewa; Bochenek s. 54–65)
def _dt(s): d = np.array(krzywa(DOLNY[::-1], .04)); return float(np.interp(s, d[:, 0], d[:, 1]))
def _pt(f, y, o=.24): return tuple(pier(f, y, o))
def _gp(f): return float(gora_pier(np.radians(f)))
def miesien3(O_, M_, I_, gr=.09, n=(60, 60), brzeg=.12):
    """Mięsień z trzech krzywych poprzecznych: początek, środek brzuśca, koniec (każda = funkcja u 0..1 albo lista punktów)."""
    u = np.linspace(0, 1, n[0]); k = [np.array([f(a) for a in u]) if callable(f) else os3(f, n[0]) for f in (O_, M_, I_)]; v = np.linspace(0, 1, n[1])[None, :, None]
    G = k[0][:, None]*(2*(v-.5)*(v-1))+k[1][:, None]*(4*v*(1-v))+k[2][:, None]*(2*v*(v-.5)); f = lambda x: np.sqrt(np.clip(1-(1-np.clip(x, 0, 1))**2, 0, 1)); w = v[0, :, 0]
    return plat(G, gr*f(np.minimum(u, 1-u)/brzeg)[:, None]*(.30+.70*f(np.minimum(w, 1-w)/.22))[None])
def _pt_pocz(t): return np.array(_pt(12+58*t, -2.02-.24*t, .235))
def _pt_kon(t):
    s_ = .42+2.35*(t/.86) if t < .86 else 2.77; p = tarcz(s_, _dt(s_)+.05, .10); r = np.array([1.93, -1.46, -1.02]); return p if t < .86 else p+(r-p)*((t-.86)/.14)
def _pt_sr(t): a, b = _pt_pocz(t), _pt_kon(t); m = (a+b)/2; k = m*[1, 0, 1]; return m+k/np.linalg.norm(k)*(.10+.10*t)
def m_pt(cz):
    """M. pierścienno-tarczowy: 'p' część prosta (przednia, bardziej pionowa), 's' skośna (tylna)."""
    a, b = (0, .40) if cz == 'p' else (.435, 1); w = lambda f: (lambda u: f(a+(b-a)*u)); return miesien3(w(_pt_pocz), w(_pt_sr), w(_pt_kon), .095)
def m_pt_odciety():
    p = lambda d, y: (lambda u: np.array(_pt(12+58*u, y-.24*u, d))); return miesien3(p(.235, -2.02), p(.30, -1.93), p(.32, -1.82), .085)
def m_pn_boczny():
    a = lambda u: np.array(_pt(40+64*u, _gp(40+64*u)-.10-.24*u, .27+.05*u)); b = lambda u: (NM+np.array([-.10, .12, .16]))*(1-u)+(NM+np.array([.05, -.05, .06]))*u
    def m(u): q = (a(u)+b(u))/2; k = q*[1, 0, 1]; return q+k/np.linalg.norm(k)*.17
    return miesien3(a, m, b, .09)
def m_tn_zewn(): return wstega([(.30, .34, 1.20), (.78, .40, .35), (.86, .40, -.45), tuple(na_scianie(.05, .60, .35)+N_PB*.10)], [(.30, -.66, 1.06), (.92, -.42, .34), (1.10, -.20, -.45), tuple(NM+(.02, .06, .12))], .085, .05, (50, 60), kier=(1, 0, 0))
def m_tn_zst(): return wstega([(.20, .98, 1.40), (.74, .74, .66), (1.02, .34, -.35), tuple(NM+(.03, .17, .10))], [(.24, .74, 1.36), (.80, .50, .60), (1.12, .14, -.42), tuple(NM+(.08, .06, .10))], .045, .05, (24, 60), kier=(1, 0, 0))
def m_tnagl(): return wstega([(.34, .56, 1.12), (.66, 1.22, .80), (.92, 1.95, .66), tuple(nagl(.985, .49)+(.05, 0, -.03))], [(.44, .42, .98), (.84, .92, .20), (.96, 1.55, .02), (1.00, 2.10, .06)], .035, .06, (44, 60), kier=(1, 0, 0))
def m_nnagl(): return wstega([(.34, 1.20, -1.26), (.62, 1.72, -.72), (1.06, 2.62, .12), tuple(nagl(.985, .66)+(.05, 0, -.04))], [(.44, .98, -1.12), (.72, 1.38, -.62), (1.06, 2.08, .14), tuple(nagl(.985, .52)+(.05, 0, -.03))], .05, .05, (30, 60), kier=(1, 0, -.4))
def m_pn_tylny(): return wstega([_pt(174, -2.28, .30), _pt(170, -1.5, .32), _pt(157, -.78, .33), tuple(NM+(-.14, .08, -.16))], [_pt(138, -2.40, .28), _pt(128, -1.55, .30), _pt(120, -.78, .34), tuple(NM+(.10, -.05, -.04))], .11, .05, (50, 60), kier=(0, 0, -1))
def m_poprz(): return wstega([(.60, .62, -1.24), (.3, .62, -1.38), (0, .60, -1.42), (-.3, .62, -1.38), (-.60, .62, -1.24)], [(1.04, -.02, -1.28), (.5, -.10, -1.46), (0, -.14, -1.52), (-.5, -.10, -1.46), (-1.04, -.02, -1.28)], .10, .03, (44, 70), kier=(0, 0, -1), konce=.02)
def m_skosny(st):
    """M. nalewkowy skośny: od wyrostka mięśniowego strony st do szczytu nalewkowatej strony przeciwnej."""
    d = -.03 if st > 0 else .03; q = lambda x, y, z: (st*x, y, z+d); return wstega([q(1.00, .10, -1.34), q(.45, .52, -1.50), q(-.05, .84, -1.55), q(-.34, 1.12, -1.40)], [q(1.10, -.06, -1.32), q(.50, .30, -1.52), q(-.05, .60, -1.58), q(-.44, .94, -1.32)], .06, .03, (24, 60), kier=(0, 0, -1), konce=.02)
def woreczek3(): return rura([(.36, .40, 1.12), (.42, .72, 1.14), (.50, 1.08, 1.12), (.54, 1.42, 1.06)], [.10, .14, .15, .10], 40, 18)
# m. głosowy – sieć włókien (schemat): nalewkowo-głosowy i tarczowo-głosowy, m. kieszonki krtaniowej
def _wl(p, r=.034): return rura(p, [r*.8, r, r, r*.55], 30, 10)
def _suma(l):
    o = l[0]
    for m in l[1:]: o = o+m
    return o
def m_nglos():
    g = os3(WG, 101); out = []
    for i in range(9):
        t = i/8; a = np.array([.24, -.06, -.20])*(1-t)+(NM+np.array([-.02, .02, .10]))*t; b = g[int(88-74*t)]+np.array([.045, -.015, 0]); out.append(_wl([a, a*.6+b*.4+np.array([.10+.16*t, -.05-.10*math.sin(math.pi*t), 0]), a*.25+b*.75+np.array([.07+.06*t, -.05, 0]), b]))
    return _suma(out)
def m_tglos(cz):
    g = os3(WG, 101); out = []; n = 7 if cz == 'g' else 5
    for i in range(n):
        t = i/(n-1); a = np.array([.10, .20+.22*t, 1.49]) if cz == 'g' else np.array([.10, -.20-.26*t, 1.37]); b = g[int(14+(62 if cz == 'g' else 52)*t)]+np.array([.05, .02 if cz == 'g' else -.03, 0])
        out.append(_wl([a, a*.62+b*.38+np.array([.10, .03 if cz == 'g' else -.03, 0]), a*.25+b*.75+np.array([.08, .03 if cz == 'g' else -.03, 0]), b], .032 if cz == 'g' else .026))
    return _suma(out)
def m_kiesz():
    g = os3(WK, 101); out = []
    for i in range(5): t = i/4; a = np.array([.40, .92-.10*i, -1.0+.06*i]); b = g[int(70-46*t)]+np.array([.05, .03+.03*(i % 2), 0]); out.append(_wl([a, a*.6+b*.4+np.array([.06, .02, 0]), a*.2+b*.8+np.array([.05, .03, 0]), b], .017))
    for i in range(4): t = i/3; a = np.array([.12, .62+.09*i, 1.50]); b = g[int(26+34*t)]+np.array([.05, .04, 0]); out.append(_wl([a, a*.6+b*.4+np.array([.06, .02, 0]), a*.2+b*.8+np.array([.05, .02, 0]), b], .017))
    return _suma(out)
# ------------------------------------------------------------------ naczynia i nerwy krtani (strona lewa; Bochenek s. 64–66)
TETN, ZYLA, NERW = ('#8e1f1b', '#cf4038', '#f08a77', '#5e1210'), ('#33446e', '#5f76a6', '#9fb1d2', '#24304f'), 'nerw'
def naczynia_boczne():
    c = otwor_tg(1).mean(0); w = lambda *p, r=.05: rura(p, r, 60, 14); tp = lambda s, y, o: tuple(tarcz(s, y, o))
    return dict(t_g=w((2.62, 3.10, -1.45), (2.52, 3.02, -.85), (2.20, 2.95, -.42), tuple(c+(.10, -.04, .02)), tuple(c+(-.12, -.08, .02)), r=.062), z_g=w((2.60, 2.84, -1.42), (2.50, 2.76, -.85), (2.20, 2.76, -.40), tuple(c+(.10, -.12, .06)), tuple(c+(-.12, -.14, .06)), r=.070),
                n_g=w((2.46, 4.05, -1.55), (2.45, 3.62, -.95), (2.22, 3.22, -.48), tuple(c+(.10, .06, .0)), tuple(c+(-.12, .03, .0)), r=.050), n_z=w((2.46, 3.86, -1.53), (2.50, 2.6, -1.30), tp(3.35, 1.0, .34), tp(3.0, -.5, .26), tp(2.72, -1.25, .24), (1.72, -1.72, .02), r=.038),
                g_pt=w((2.56, 2.30, -1.10), tp(2.85, 1.72, .32), tp(2.15, .55, .20), tp(1.35, -.62, .20), tp(.75, -1.16, .16), (.16, -1.30, 1.56), (.06, -1.34, 1.44), r=.050))
def naczynia_dolne(): return dict(n_d=rura([(1.36, -4.0, -1.05), (1.42, -3.2, -1.18), (1.60, -2.45, -1.40), (1.66, -1.7, -1.48), (1.56, -1.0, -1.40)], .050, 60, 14), t_d=rura([(1.62, -4.0, -1.0), (1.62, -3.2, -1.16), (1.78, -2.4, -1.42), (1.80, -1.6, -1.52), (1.50, -.85, -1.46), (1.22, -.60, -1.50)], [.055, .055, .05, .045, .035, .025], 60, 14))
