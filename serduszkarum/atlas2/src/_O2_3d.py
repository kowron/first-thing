"""O2 – mały silnik 3D do krtani: bryły z pola odległości (siatka z pola), płaty, rury, wstęgi -> raster C -> malowanie w stylu atlasu.
Układ świata (cm): x = lewa strona ciała, y = do góry, z = do przodu. Wynik: kolor, mapa id i mapa położeń (z nich obszary)."""
import sys, os, ctypes, subprocess, math
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
from atlaslib import _hex, _smo, rozmyj
ROB = A+'/robocze/O2'; os.makedirs(ROB, exist_ok=True)
_c, _so = os.path.dirname(os.path.abspath(__file__))+'/_O2_raster.c', ROB+'/raster.so'
if not os.path.exists(_so) or os.path.getmtime(_so) < os.path.getmtime(_c):
    subprocess.run(['gcc', '-O3', '-march=native', '-ffast-math', '-shared', '-fPIC', '-o', _so, _c], check=True)
_lib = ctypes.CDLL(_so)
F32 = np.float32

# ------------------------------------------------------------------ siatki
class Siatka:
    def __init__(s, v, n, uv, t): s.v, s.n, s.uv, s.t = np.asarray(v, F32), np.asarray(n, F32), np.asarray(uv, F32), np.asarray(t, np.int32)
    def lustro(s):
        m = np.array([-1, 1, 1], F32); return Siatka(s.v*m, s.n*m, s.uv, s.t)
    def __add__(s, o): return Siatka(np.vstack([s.v, o.v]), np.vstack([s.n, o.n]), np.vstack([s.uv, o.uv]), np.vstack([s.t, o.t+len(s.v)]))
    def para(s): return s+s.lustro()
    def ruch(s, M=None, d=(0, 0, 0), o=(0, 0, 0)):
        """Obrót macierzą M wokół punktu o, potem przesunięcie d."""
        o = np.array(o, F32); M = np.eye(3, dtype=F32) if M is None else np.asarray(M, F32)
        return Siatka((s.v-o)@M.T+o+np.array(d, F32), s.n@M.T, s.uv, s.t)

def probka(F, o, h, P):
    """Trójliniowa próbka pola F (nx, ny, nz) w punktach P."""
    q = (P-np.asarray(o, F32))/h; q = np.clip(q, 0, np.array(F.shape)-1.001); i = q.astype(np.int32); f = q-i; r = 0
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                w = (f[:, 0] if a else 1-f[:, 0])*(f[:, 1] if b else 1-f[:, 1])*(f[:, 2] if c else 1-f[:, 2])
                r = r+w*F[i[:, 0]+a, i[:, 1]+b, i[:, 2]+c]
    return r

def z_pola(F, o, h):
    """Gładka siatka powierzchni F=0 (F<0 wewnątrz) – „surface nets”."""
    F = F.astype(F32); S_ = F < 0; nx, ny, nz = F.shape
    m = np.zeros((nx-1, ny-1, nz-1), np.uint8)
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1): m += S_[a:nx-1+a, b:ny-1+b, c:nz-1+c]
    I, J, K = np.nonzero((m > 0) & (m < 8)); nr = np.full(m.shape, -1, np.int32); nr[I, J, K] = np.arange(len(I))
    sm = np.zeros((len(I), 3), F32); ile = np.zeros(len(I), F32)
    R = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)]
    for p in R:
        for ax in range(3):
            if p[ax]: continue
            q = list(p); q[ax] = 1
            f0 = F[I+p[0], J+p[1], K+p[2]]; f1 = F[I+q[0], J+q[1], K+q[2]]; w = (f0 < 0) != (f1 < 0)
            t = np.where(w, f0/(f0-f1+1e-12), 0); P = np.tile(np.array(p, F32), (len(I), 1)); P[:, ax] = t
            sm += P*w[:, None]; ile += w
    V = (np.stack([I, J, K], 1)+sm/ile[:, None])*h+np.asarray(o, F32)
    T = []
    for ax in range(3):
        s0 = [slice(1, -1)]*3; s0[ax] = slice(0, -1); s1 = [slice(1, -1)]*3; s1[ax] = slice(1, None)
        a, b = S_[tuple(s0)], S_[tuple(s1)]; e = np.argwhere(a != b).astype(np.int32)
        if not len(e): continue
        o_ = [1, 1, 1]; o_[ax] = 0; e = e+np.array(o_, np.int32); u, w = [k for k in range(3) if k != ax]
        def n_(du, dw):
            q = e.copy(); q[:, u] -= du; q[:, w] -= dw; return nr[q[:, 0], q[:, 1], q[:, 2]]
        a0, a1, a2, a3 = n_(0, 0), n_(1, 0), n_(1, 1), n_(0, 1); T += [np.stack([a0, a1, a2], 1), np.stack([a0, a2, a3], 1)]
    T = np.vstack(T); e = h*.8; N = np.zeros_like(V)
    for ax in range(3):
        d = np.zeros(3, F32); d[ax] = e; N[:, ax] = probka(F, o, h, V+d)-probka(F, o, h, V-d)
    N /= np.linalg.norm(N, axis=1, keepdims=True)+1e-9
    return Siatka(V, N, np.zeros((len(V), 2)), T)

def _siec(nu, nv, zam_u=False):
    i, j = np.meshgrid(np.arange(nu-(0 if zam_u else 1)), np.arange(nv-1), indexing='ij'); i, j = i.ravel(), j.ravel(); i2 = (i+1) % nu
    a, b, c, d = i*nv+j, i2*nv+j, i2*nv+j+1, i*nv+j+1; return np.vstack([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])

def _norm(G, zam_u=False):
    du = (np.roll(G, -1, 0)-np.roll(G, 1, 0)) if zam_u else np.gradient(G, axis=0); dv = np.gradient(G, axis=1)
    n = np.cross(du, dv); return n/(np.linalg.norm(n, axis=2, keepdims=True)+1e-9)

def plat(G, T=.03):
    """Płat: G (nu, nv, 3) = powierzchnia środkowa, T = połowa grubości (liczba albo (nu, nv)); zamknięty z obu stron."""
    G = np.asarray(G, F32); nu, nv = G.shape[:2]; T = np.broadcast_to(np.asarray(T, F32), (nu, nv))[..., None]; N = _norm(G)
    uv = np.stack(np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv), indexing='ij'), -1); t = _siec(nu, nv); out = None
    for z in (1, -1):
        P = G+N*T*z; n = _norm(P)*z; q = Siatka(P.reshape(-1, 3), n.reshape(-1, 3), uv.reshape(-1, 2), t); out = q if out is None else out+q
    return out

def os3(pts, n=60):
    """Gładka krzywa 3D przez punkty (Catmull-Rom centripetalny), n próbek równo rozłożonych."""
    P = np.asarray(pts, float)
    if len(P) == 2: return P[0]+(P[1]-P[0])*np.linspace(0, 1, n)[:, None]
    Q = np.vstack([2*P[0]-P[1], P, 2*P[-1]-P[-2]]); out = []
    for i in range(1, len(Q)-2):
        p0, p1, p2, p3 = Q[i-1:i+3]; t0 = 0; t1 = t0+max(1e-3, np.linalg.norm(p1-p0))**.5; t2 = t1+max(1e-3, np.linalg.norm(p2-p1))**.5; t3 = t2+max(1e-3, np.linalg.norm(p3-p2))**.5
        t = np.linspace(t1, t2, 24, endpoint=False)[:, None]
        a1 = (t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1; a2 = (t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2; a3 = (t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
        b1 = (t2-t)/(t2-t0)*a1+(t-t0)/(t2-t0)*a2; b2 = (t3-t)/(t3-t1)*a2+(t-t1)/(t3-t1)*a3; out.append((t2-t)/(t2-t1)*b1+(t-t1)/(t2-t1)*b2)
    c = np.vstack(out+[P[-1:]]); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; q = np.linspace(0, s[-1], n)
    return np.stack([np.interp(q, s, c[:, k]) for k in range(3)], 1)

def wstega(L, P, gr=.05, wyp=0., n=(40, 60), brzeg=.18, konce=.04, kier=None):
    """Wstęga (więzadło, mięsień) między krawędziami L i P (obie od początku do końca przyczepu); gr = połowa grubości, wyp = wybrzuszenie płata (cm) wzdłuż normalnej."""
    a, b = os3(L, n[1]), os3(P, n[1]); u = np.linspace(0, 1, n[0])[:, None, None]; G = a[None]*(1-u)+b[None]*u; v = np.linspace(0, 1, n[1])
    if wyp:
        N = _norm(G)
        if kier is not None: N = N*np.sign((N*np.asarray(kier)).sum(-1, keepdims=True).mean())
        G = G+N*(wyp*np.sin(np.pi*v)[None, :, None]*(1-(2*u-1)**2*.35))
    e = np.minimum(u[:, 0, 0], 1-u[:, 0, 0])/brzeg; k = np.minimum(v, 1-v)/konce; f = lambda x: np.sqrt(np.clip(1-(1-np.clip(x, 0, 1))**2, 0, 1))
    return plat(G, gr*f(e)[:, None]*(.35+.65*f(k))[None])

def rura(pts, r, n=60, m=20, splaszcz=1., gora=(0, 1, 0)):
    """Rura wzdłuż pts; r = lista promieni w punktach albo liczba; splaszcz = stosunek promienia wzdłuż kierunku „gora” do poprzecznego."""
    c = os3(pts, n); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r) if isinstance(r, (list, tuple)) else np.full(n, r)
    t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); g = np.asarray(gora, float); a = np.cross(t, g); a /= np.linalg.norm(a, axis=1, keepdims=True)+1e-9; b = np.cross(a, t)
    k = np.linspace(0, 2*np.pi, m, endpoint=False); e = np.linspace(0, 1, n); z = np.sqrt(np.clip(1-(1-np.clip(np.minimum(e, 1-e)*n/3, 0, 1))**2, .0, 1)); r = r*z
    G = c[None]+(np.cos(k)[:, None, None]*a[None]+np.sin(k)[:, None, None]*b[None]*splaszcz)*r[None, :, None]
    N = _norm(G, True); s = np.sign(((G-c[None])*N).sum(-1).sum()) or 1
    uv = np.stack(np.meshgrid(np.linspace(0, 1, m), e, indexing='ij'), -1)
    return Siatka(G.reshape(-1, 3), (N*s).reshape(-1, 3), uv.reshape(-1, 2), _siec(m, n, True))

def wielokat3(pts2, naP, normalna):
    """Płaskie pole przekroju: pts2 = wielokąt shapely/lista (a, b) w płaszczyźnie; naP(a, b) -> (x, y, z)."""
    from shapely.ops import triangulate
    g = pts2 if hasattr(pts2, 'geoms') or hasattr(pts2, 'exterior') else Polygon(pts2).buffer(0); V, T = [], []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        for t in triangulate(p.segmentize(.12)):
            q = t.intersection(p)
            for w in (q.geoms if hasattr(q, 'geoms') else [q]):
                if not hasattr(w, 'exterior') or w.area < 1e-7: continue
                c = list(w.exterior.coords)[:-1]; b = len(V); V += [naP(*k) for k in c]; T += [(b, b+i, b+i+1) for i in range(1, len(c)-1)]
    V = np.array(V, F32); return Siatka(V, np.tile(np.asarray(normalna, F32), (len(V), 1)), np.zeros((len(V), 2)), T)

# ------------------------------------------------------------------ pola odległości
def siatka_osi(x, y, z, h):
    ax = [np.arange(a, b+h, h, dtype=F32) for a, b in (x, y, z)]; return (ax[0][0], ax[1][0], ax[2][0]), np.meshgrid(*ax, indexing='ij')
def gmin(a, b, k):
    q = np.clip(.5+.5*(b-a)/k, 0, 1); return b*(1-q)+a*q-k*q*(1-q)
def gmax(a, b, k): return -gmin(-a, -b, k)
def kaps(X, Y, Z, a, b, ra, rb=None):
    """Stożek zaokrąglony od a do b."""
    rb = ra if rb is None else rb; a, b = np.array(a, float), np.array(b, float); d = b-a; L = (d*d).sum()
    t = np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/L, 0, 1); return np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)
def elip(X, Y, Z, c, r, M=None):
    P = [X-c[0], Y-c[1], Z-c[2]]
    if M is not None: P = [P[0]*M[i][0]+P[1]*M[i][1]+P[2]*M[i][2] for i in range(3)]
    k = np.sqrt((P[0]/r[0])**2+(P[1]/r[1])**2+(P[2]/r[2])**2); return (k-1)*min(r)
def lancuch(X, Y, Z, pts, r, k=.05):
    c = os3(pts, 14); rr = np.interp(np.linspace(0, 1, 14), np.linspace(0, 1, len(r)), r); d = None
    for i in range(13):
        q = kaps(X, Y, Z, c[i], c[i+1], rr[i], rr[i+1]); d = q if d is None else np.minimum(d, q)
    return d
def wielokat_odl(P, X, Y):
    """Odległość ze znakiem (ujemna wewnątrz) od wielokąta P na siatce 2D."""
    P = np.asarray(P, F32); d = np.full(X.shape, 1e9, F32); s = np.zeros(X.shape, bool)
    for a, b in zip(P, np.roll(P, -1, 0)):
        e = b-a; wx, wy = X-a[0], Y-a[1]; t = np.clip((wx*e[0]+wy*e[1])/((e*e).sum()+1e-12), 0, 1); d = np.minimum(d, (wx-t*e[0])**2+(wy-t*e[1])**2)
        c = (a[1] > Y) != (b[1] > Y); s ^= c & (X < (b[0]-a[0])*(Y-a[1])/(b[1]-a[1]+1e-12)+a[0])
    return np.sqrt(d)*np.where(s, -1, 1)

# ------------------------------------------------------------------ ujęcia
def ujecie(prawo, gora):
    r, u = np.array(prawo, float), np.array(gora, float); r /= np.linalg.norm(r); u -= r*(u@r); u /= np.linalg.norm(u); return np.stack([r, u, np.cross(r, u)])
PRZOD = ujecie((1, 0, 0), (0, 1, 0)); TYL = ujecie((-1, 0, 0), (0, 1, 0)); LEWA = ujecie((0, 0, -1), (0, 1, 0)); OD_SRODKA = ujecie((0, 0, 1), (0, 1, 0))
OD_GORY = np.array([(1., 0, 0), (0, 0, 1), (0, 1, 0)])      # patrzymy z góry „jak w lusterku”: przód u góry, lewa strona ciała po prawej (odbicie)
def obrot(baza, wokol_y=0, wokol_x=0):
    """Obrót kamery: wokol_y – w bok (stopnie), wokol_x – z góry (+) / z dołu (-)."""
    a, b = math.radians(wokol_y), math.radians(wokol_x); Y = np.array([[math.cos(a), 0, -math.sin(a)], [0, 1, 0], [math.sin(a), 0, math.cos(a)]]); X = np.array([[1, 0, 0], [0, math.cos(b), -math.sin(b)], [0, math.sin(b), math.cos(b)]])
    return X@Y@baza

_szum = np.random.default_rng(3).standard_normal((256, 256)).astype(F32)
def szum2(u, v):
    u, v = u % 256, v % 256; i, j = u.astype(np.int32), v.astype(np.int32); f, g = u-i, v-j; f = f*f*(3-2*f); g = g*g*(3-2*g); i2, j2 = (i+1) % 256, (j+1) % 256; i %= 256; j %= 256
    return (_szum[i, j]*(1-f)+_szum[i2, j]*f)*(1-g)+(_szum[i, j2]*(1-f)+_szum[i2, j2]*f)*g

class Scena:
    """Zbiór brył. dodaj(nazwa, siatka, paleta, op, wlokna=(gęstość, moc), barwa=funkcja(pos)->(kolor, maska)). maluj(...) -> Obraz."""
    def __init__(s): s.ob = []
    def dodaj(s, nazwa, m, pal='chrzastka', op=1., wl=None, plamy=1., fakt=0., przes=0., kontur=1., tnij=None, sw=1., kon2=None):
        """przes – przesunięcie głębokości ku patrzącemu (cm); tnij – funkcja(v)->maska wierzchołków do zostawienia."""
        if tnij is not None: ok = tnij(m.v); m = Siatka(m.v, m.n, m.uv, m.t[ok[m.t].all(1)])
        s.ob.append(dict(n=nazwa, m=m, pal=[_hex(c) for c in (PALETA[pal] if isinstance(pal, str) else pal)], op=op, wl=wl, plamy=plamy, fakt=fakt, przes=przes, kontur=kontur, sw=sw)); return s
    def maluj(s, R, srodek, sk_cm, kadr, sk, ss=2, cien=.55, ao=.9, kontur=1.1):
        """R – ujęcie; srodek=(X, Y, (x,y,z)) – punkt świata (x,y,z) trafia w (X, Y) tablicy; sk_cm – jednostek tablicy na cm; kadr (x, y, w, h)."""
        k = sk*ss; W, H = int(kadr[2]*k), int(kadr[3]*k); c = np.asarray(srodek[2], float)@R.T
        def ekran(v):
            q = v@R.T.astype(F32); return np.stack([((q[:, 0]-c[0])*sk_cm+srodek[0]-kadr[0])*k, ((c[1]-q[:, 1])*sk_cm+srodek[1]-kadr[1])*k, q[:, 2]], 1).astype(F32)
        z = np.full((H, W), -1e9, F32); Id = np.zeros((H, W), np.int32); b = np.zeros((H, W, 5), F32)
        def rast(o, i, z, Id, b):
            v = ekran(o['m'].v); v[:, 2] += o['przes']; v = np.ascontiguousarray(v); a = np.ascontiguousarray(np.hstack([o['m'].n@R.T.astype(F32), o['m'].uv]).astype(F32)); t = np.ascontiguousarray(o['m'].t)
            p = lambda q, T: q.ctypes.data_as(ctypes.POINTER(T))
            _lib.raster(len(t), p(t, ctypes.c_int), p(v, ctypes.c_float), p(a, ctypes.c_float), 5, i, W, H, p(z, ctypes.c_float), p(Id, ctypes.c_int), p(b, ctypes.c_float))
        for i, o in enumerate(s.ob):
            if o['op'] >= 1: rast(o, i+1, z, Id, b)
        rgb, al = s._swiatlo(z, Id, b, k, sk_cm, cien, ao, kontur); id2, z2 = Id.copy(), z.copy()
        pol = [i for i, o in enumerate(s.ob) if o['op'] < 1]
        for i in pol:
            z1, i1, b1 = z.copy(), np.zeros_like(Id), b.copy(); rast(s.ob[i], i+1, z1, i1, b1); m = i1 > 0
            if not m.any(): continue
            r1, a1 = s._swiatlo(np.where(m, z1, -1e9), i1, b1, k, sk_cm, cien*.5, ao*.4, kontur); a1 = a1*s.ob[i]['op']
            # na brzegu płata odrobinę gęściej
            rgb = rgb*(1-a1[..., None])+r1*a1[..., None]; al = 1-(1-al)*(1-a1); id2[m] = i1[m]; z2[m] = z1[m]
        rgb = np.where(al[..., None] > 1e-4, rgb/np.maximum(al[..., None], 1e-4) if pol else rgb, rgb) if False else rgb
        def zm(a): return a[:H//ss*ss, :W//ss*ss].reshape((H//ss, ss, W//ss, ss)+a.shape[2:]).mean((1, 3))
        A_ = zm(al); C = zm(rgb*al[..., None])/np.maximum(A_, 1e-4)[..., None]
        O = Obraz(); O.kadr, O.rgb, O.al = kadr, C.astype(F32), A_.astype(F32); O.R, O.c, O.srodek, O.sk_cm = R, c, srodek, sk_cm
        # mapy do obszarów: 2 px na jednostkę
        kr = max(1, int(round(k/2))); O.kk = k/kr; O.id = id2[kr//2::kr, kr//2::kr].astype(np.int16); O.z = z2[kr//2::kr, kr//2::kr]; O.nn = b[kr//2::kr, kr//2::kr, :3].astype(np.float16); O.nazwy = ['']+[o['n'] for o in s.ob]
        return O
    def _swiatlo(s, z, Id, b, k, sk_cm, cien, ao, kontur):
        H, W = z.shape; m = Id > 0; L = np.array([-.50, .62, .60], F32); L /= np.linalg.norm(L); n = b[..., :3].copy(); q = np.sign(n[..., 2:3]); q[q == 0] = 1; n *= q; n /= np.linalg.norm(n, axis=2, keepdims=True)+1e-6
        N = len(s.ob)+1; pal = np.zeros((N, 4, 3), F32); pl = np.zeros(N, F32); kt = np.zeros(N, F32); sw = np.ones(N, F32)
        for i, o in enumerate(s.ob): pal[i+1] = o['pal']; pl[i+1] = o['plamy']; kt[i+1] = o['kontur']; sw[i+1] = o['sw']
        fk = np.zeros(N, F32)
        for i, o in enumerate(s.ob): fk[i+1] = o['fakt']
        if fk.any():
            rng = np.random.default_rng(11); hs = 0
            for g, w in ((9, .7), (4, .35), (1.8, .12)):
                hs = hs+np.asarray(Image.fromarray(rng.standard_normal((H//int(max(2, g*k))+3, W//int(max(2, g*k))+3)).astype(F32)).resize((W, H), Image.BICUBIC))*w*g
            gy, gx = np.gradient(hs); f = fk[Id]*k*.16; n[..., 0] -= gx*f; n[..., 1] += gy*f; n /= np.linalg.norm(n, axis=2, keepdims=True)+1e-6
        dif = np.clip((n*L).sum(-1), -.6, 1); dd = dif-L[2]; t = .54+np.where(dd > 0, dd*.95, dd*.50)*sw[Id]; t += np.clip(.45-n[..., 2], 0, 1)*.10
        px = k*sk_cm; Zp = np.where(m, z, 0)*px           # głębokość w pikselach
        rng = np.random.default_rng(5); sz = np.asarray(Image.fromarray(rng.standard_normal((H//int(24*k)+3, W//int(24*k)+3)).astype(F32)).resize((W, H), Image.BICUBIC)); t += sz*.045*pl[Id]
        sz = np.asarray(Image.fromarray(rng.standard_normal((H//int(5*k)+3, W//int(5*k)+3)).astype(F32)).resize((W, H), Image.BICUBIC)); t += sz*.016*pl[Id]
        for i, o in enumerate(s.ob):
            if not o['wl']: continue
            w = Id == i+1
            if not w.any(): continue
            g, mo = o['wl'][:2]; lv = o['wl'][2] if len(o['wl']) > 2 else 2.2; u, v = b[..., 3][w], b[..., 4][w]; zn = 40*i
            t[w] += (szum2(u*g+zn, v*lv+zn)*.6+szum2(u*g*2.3+zn+90, v*lv*1.7+zn)*.4)*mo
        # zasłonięcie otoczenia i cień rzucony (na mniejszej siatce)
        d = max(1, int(round(k/1.0))); zz = Zp[::d, ::d]/d; mm = m[::d, ::d].astype(F32); occ = np.zeros_like(zz)
        for r in (3, 8, 20):
            sr = rozmyj(zz*mm, r)/np.maximum(rozmyj(mm, r), 1e-3); occ += np.clip((sr-zz)/(r*1.1), 0, 1)*.36
        cs = np.zeros_like(zz); dx, dy = -L[0], L[1]; l = math.hypot(dx, dy); dx, dy = dx/l, dy/l; nach = L[2]/l
        for j in range(1, 34, 2 if d > 1 else 1):
            sx, sy = int(round(dx*j)), int(round(dy*j)); q = np.full_like(zz, -1e9); hh, ww = zz.shape
            q[sy:, sx:] = np.where(mm > 0, zz, -1e9)[:hh-sy, :ww-sx]; dl = math.hypot(sx, sy); g = q-(zz+dl*nach)
            cs = np.maximum(cs, np.clip((g-.6)/2.5, 0, 1)*(1-j/40)*(g < 60))
        cs = rozmyj(cs, 1.3); up = lambda a: np.asarray(Image.fromarray(a.astype(F32)).resize((W, H), Image.BICUBIC))
        ciem = np.clip(up(rozmyj(occ, .8))*ao, 0, 1)*.42+np.clip(up(cs), 0, 1)*cien*.40
        t = np.clip(t-ciem*.75, 0, 1)[..., None]; P = pal[Id]
        kol = np.where(t < .5, P[..., 0, :]+(P[..., 1, :]-P[..., 0, :])*_smo(t, 0, .5), P[..., 1, :]+(P[..., 2, :]-P[..., 1, :])*_smo(t, .5, 1.)); kol = kol*(1-np.clip(ciem, 0, 1)[..., None]*.42)
        # kreska: nieciągłość głębokości (sylwetka) i granica id
        r = max(1, int(round(kontur*k*.62))); za = np.where(m, Zp, -1e6); mn = za.copy(); gr = np.zeros((H, W), bool)
        for sx, sy in [(r, 0), (-r, 0), (0, r), (0, -r)]+[(int(round(.7*r*a)), int(round(.7*r*c))) for a in (1, -1) for c in (1, -1)]:
            q = np.roll(np.roll(za, sx, 1), sy, 0); mn = np.minimum(mn, q); 
            if abs(sx)+abs(sy) <= max(1, r): gr |= np.roll(np.roll(Id, sx//2 or (1 if sx > 0 else -1 if sx < 0 else 0), 1), sy//2 or (1 if sy > 0 else -1 if sy < 0 else 0), 0) != Id
        e = np.clip((za-mn-r*2.2-1.5)/(3.*r+2), 0, 1); e = np.maximum(e, gr*.35)*kt[Id]*np.clip(1.05-.55*(dif-.3), .5, 1.1); e = np.clip(rozmyj(e.astype(F32), .8), 0, 1)[..., None]*.8
        kol = kol*(1-e)+P[..., 3, :]*e
        return kol.astype(F32), m.astype(F32)

class Obraz:
    def poz(s):
        """Położenia świata (H, W, 3) widocznych punktów."""
        H, W = s.id.shape; X = (np.arange(W)+.5)/s.kk+s.kadr[0]; Y = (np.arange(H)+.5)/s.kk+s.kadr[1]; X, Y = np.meshgrid(X, Y)
        a = (X-s.srodek[0])/s.sk_cm+s.c[0]; b = s.c[1]-(Y-s.srodek[1])/s.sk_cm; q = np.stack([a, b, s.z], -1).astype(F32); return q@s.R.astype(F32)
    def na(s, p):
        """Punkt świata -> punkt tablicy."""
        q = np.asarray(p, float)@s.R.T; return (float((q[0]-s.c[0])*s.sk_cm+s.srodek[0]), float((s.c[1]-q[1])*s.sk_cm+s.srodek[1]))
    def maska(s, *nazwy):
        i = [k for k, n in enumerate(s.nazwy) if n in nazwy and k]; return np.isin(s.id, i)
    def obszar(s, m, gl=1.2, uprosc=.35, min_=12):
        """Maska -> gładki wielokąt w jednostkach tablicy (dziury i okruchy < min_ znikają)."""
        m = m.astype(np.int8); b = []
        for y in np.nonzero(m.any(1))[0]:
            d = np.diff(np.r_[0, m[y], 0]); 
            for a, c in zip(np.nonzero(d == 1)[0], np.nonzero(d == -1)[0]): b.append(box(a, y-.01, c, y+1.01))
        if not b: return Polygon()
        g = unary_union(b); g = affinity.affine_transform(g, (1/s.kk, 0, 0, 1/s.kk, s.kadr[0], s.kadr[1])); g = g.buffer(gl).buffer(-2*gl).buffer(gl).simplify(uprosc)
        q = [Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > min_*3]) for p in (g.geoms if hasattr(g, 'geoms') else [g]) if hasattr(p, 'exterior') and p.area > min_]
        return unary_union(q) if q else Polygon()
    def wygas(s, gora=0, dol=0, lewo=0, prawo=0):
        """Miękkie zniknięcie przy brzegu kadru (jednostki tablicy)."""
        h, w = s.al.shape; k = h/s.kadr[3]; y = np.arange(h)[:, None]/k; x = np.arange(w)[None]/k; m = 1.
        for d, q in ((gora, y), (dol, s.kadr[3]-y), (lewo, x), (prawo, s.kadr[2]-x)):
            if d: m = m*_smo(q, 0, d)
        s.al = (s.al*m).astype(F32)
    def kolo(s, cx, cy, r, mgla=5, ry=None):
        """Zostawia tylko wnętrze koła (obraz w lusterku) z miękkim brzegiem."""
        h, w = s.al.shape; k = h/s.kadr[3]; y = np.arange(h)[:, None]/k+s.kadr[1]-cy; x = np.arange(w)[None]/k+s.kadr[0]-cx; f = lambda x, y: (np.abs(x)**2.7+np.abs(y*r/(ry or r))**2.7)**(1/2.7); s.al = (s.al*(1-_smo(f(x, y), r-mgla, r))).astype(F32)
        H, W = s.id.shape; Y = (np.arange(H)[:, None]+.5)/s.kk+s.kadr[1]-cy; X = (np.arange(W)[None]+.5)/s.kk+s.kadr[0]-cx; s.id = np.where(f(X, Y) < r-mgla/2, s.id, 0).astype(np.int16)
    def zapisz(s, p): np.savez_compressed(p, id=s.id, z=s.z, nn=s.nn, m=np.array([repr((s.kadr, s.srodek, s.sk_cm, s.kk, s.nazwy, s.R.tolist(), s.c.tolist()))]))
    @staticmethod
    def wczytaj(p):
        q = np.load(p); O = Obraz(); O.id, O.z, O.nn = q['id'], q['z'], q['nn']; O.kadr, O.srodek, O.sk_cm, O.kk, O.nazwy, R, c = eval(str(q['m'][0]), {'array': np.array, 'np': np}); O.R, O.c = np.array(R), np.array(c); return O
    def wklej(s, P, cien=(7, 11, 9, .20), op=1.):
        """Wkleja obraz na płótno z miękkim cieniem."""
        if P.sucho: return
        X, Y = int(round(s.kadr[0]*P.sk)), int(round(s.kadr[1]*P.sk)); h, w = s.al.shape; x0, y0 = max(0, -X), max(0, -Y); h2, w2 = min(h, P.H-Y), min(w, P.W-X); al = s.al[y0:h2, x0:w2]*op; fr = P.im[Y+y0:Y+h2, X+x0:X+w2]
        if cien:
            q = int((cien[2]*3+max(cien[:2]))*P.sk); a = np.pad(al, q); a = rozmyj(np.roll(np.roll(a, int(cien[0]*P.sk), 1), int(cien[1]*P.sk), 0), cien[2]*P.sk)*cien[3]
            Y1, X1 = Y+y0-q, X+x0-q; u, v = max(0, -Y1), max(0, -X1); f2 = P.im[Y1+u:min(P.H, Y1+a.shape[0]), X1+v:min(P.W, X1+a.shape[1])]; f2 *= 1-(1-_hex('#4a2d1c'))*a[u:u+f2.shape[0], v:v+f2.shape[1], None]
        fr[:] = fr*(1-al[..., None])+s.rgb[y0:h2, x0:w2]*al[..., None]
