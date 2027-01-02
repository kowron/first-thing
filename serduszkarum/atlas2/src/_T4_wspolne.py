"""Wspólne dla tablic T4 (mozg, oczodol, rdzen): kora mózgu z zakrętami liczonymi polem, zakręciki móżdżku, prowadzenie naczyń bruzdami."""
import sys, os, heapq, hashlib
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from atlaslib import *
from atlaslib import _hex, _smo

KORA = ('#8d7264', '#dcc6b3', '#fbefe0', '#5d463c')
KORA2 = ('#7a5f53', '#c6ab9a', '#ecdccd', '#4f3a32')           # móżdżek: nieco chłodniejszy
ISTOTA_B = ('#b9a284', '#f1e6d0', '#fffaf0', '#86705a')         # istota biała na przekroju
ISTOTA_S = ('#8f6f62', '#c9a797', '#e8cfc0', '#6a4c42')         # istota szara na przekroju
PIEN = ('#a48a72', '#eadbc4', '#fff8ea', '#75604c')             # pień mózgu
NERW = ('#9d8238', '#ecd88e', '#fdf4c8', '#6d5a22')
OPONA = ('#9a8f8a', '#dcd6d0', '#fbf8f4', '#6d625d')

class Pole:
    """Pole zakrętów na siatce co d jednostek: u > 0 grzbiet zakrętu, u ~ -1 dno bruzdy.
    bruzdy – ręcznie wskazane bruzdy (lista (punkty, siła)); reszta układa się sama (równanie Swifta–Hohenberga)."""
    def __init__(self, g, bruzdy=(), lam=40., seed=1, d=2., it=260, sciany=True, eps=.62, kw=.18, szer=.16, wij=.16):
        self.g, self.d, self.lam = g, d, lam
        x0, y0, x1, y1 = g.bounds; z = lam*1.2
        self.x0, self.y0 = x0-z, y0-z
        self.nx, self.ny = int((x1-x0+2*z)/d)+1, int((y1-y0+2*z)/d)+1
        klucz = hashlib.md5(repr((g.wkt, bruzdy, lam, seed, d, it, sciany, eps, kw, szer, wij, 'v5')).encode()).hexdigest()[:12]
        plik = '%s/robocze/T4_pole_%s.npy' % (A, klucz)
        self.m = self._rys([g], None)
        if os.path.exists(plik): self.u, self.r = np.load(plik); return
        ss = 3
        im = Image.new('F', (self.nx*ss, self.ny*ss), 0.); dr = ImageDraw.Draw(im)
        for pts, sila in bruzdy:
            c = krzywa(pts, 3); w = max(2, int(lam*szer*sila/d*ss))
            dr.line([((x-self.x0)/d*ss, (y-self.y0)/d*ss) for x, y in c], fill=1., width=w, joint='curve')
        F = np.asarray(im.reduce(ss), np.float32)
        poza = 1-self.m
        rng = np.random.default_rng(seed)
        u = rng.standard_normal((self.ny, self.nx))*.35
        k0 = 2*np.pi/(lam/d)
        qy, qx = np.fft.fftfreq(self.ny)*2*np.pi, np.fft.rfftfreq(self.nx)*2*np.pi
        q2 = (qx[None]**2+qy[:, None]**2)/k0**2
        dt = .5; Lm = 1/(1+dt*((1-q2)**2-eps))
        zw = np.clip(F*1.2, 0, 1)
        for i in range(it):
            nl = kw*u*u-u**3
            u = np.fft.irfft2(np.fft.rfft2(u+dt*nl)*Lm, s=u.shape)
            u = u*(1-zw)-1.05*zw
            if sciany: u = np.where(poza > .5, -.9, u)
        u = u.astype(np.float32)
        # falowanie: przesunięcie próbkowania – zakręty wiją się zamiast biec w równych pasach
        def szum(sk, z): 
            a = np.random.default_rng(z).standard_normal((int(self.ny/sk)+3, int(self.nx/sk)+3)).astype(np.float32)
            return np.asarray(Image.fromarray(a).resize((self.nx, self.ny), Image.BICUBIC), np.float32)
        if wij:
            am = lam/d*wij; yy, xx = np.mgrid[0:self.ny, 0:self.nx].astype(np.float32); sk = lam/d*.85
            X = np.clip(xx+szum(sk, seed+10)*am+szum(sk*.5, seed+12)*am*.35, 0, self.nx-1.01); Y = np.clip(yy+szum(sk, seed+11)*am+szum(sk*.5, seed+13)*am*.35, 0, self.ny-1.01)
            i, j = Y.astype(int), X.astype(int); a, b_ = Y-i, X-j
            u = u[i, j]*(1-a)*(1-b_)+u[i+1, j]*a*(1-b_)+u[i, j+1]*(1-a)*b_+u[i+1, j+1]*a*b_
        self.u = u; self.r = self._odl(u); np.save(plik, np.stack([self.u, self.r]))

    def _odl(self, u):
        """Odległość od osi najbliższej bruzdy (w jednostkach tablicy): szkielet pasa u < -.25, potem odległość."""
        im = Image.fromarray(u).resize((self.nx*2, self.ny*2), Image.BICUBIC)
        mm = np.asarray(Image.fromarray(rozmyj(self.m, self.lam*.16/self.d)).resize((self.nx*2, self.ny*2), Image.BILINEAR))
        s = cienko(np.asarray(im) < -.22) & (mm > .80); big = 1e3; D = np.where(s, 0., big).astype(np.float32)
        n = int(self.lam*.6/self.d*2)
        for _ in range(n):
            for dy, dx, l in ((0, 1, 1.), (0, -1, 1.), (1, 0, 1.), (-1, 0, 1.), (1, 1, 1.414), (1, -1, 1.414), (-1, 1, 1.414), (-1, -1, 1.414)):
                q = np.full_like(D, big); a = slice(max(0, dy), D.shape[0]+min(0, dy)); b_ = slice(max(0, -dy), D.shape[0]+min(0, -dy))
                c = slice(max(0, dx), D.shape[1]+min(0, dx)); e = slice(max(0, -dx), D.shape[1]+min(0, -dx))
                q[a, c] = D[b_, e]+l; D = np.minimum(D, q)
        D = np.minimum(D, self.lam/self.d*2)*self.d/2
        D = rozmyj(D, 1.4)
        return np.asarray(Image.fromarray(D).resize((self.nx, self.ny), Image.BOX), np.float32)

    def _rys(self, geoms, _):
        im = Image.new('L', (self.nx*3, self.ny*3), 0); dr = ImageDraw.Draw(im)
        for g in geoms:
            for p in (g.geoms if hasattr(g, 'geoms') else [g]):
                dr.polygon([((x-self.x0)/self.d*3, (y-self.y0)/self.d*3) for x, y in p.exterior.coords], fill=255)
        return np.asarray(im.reduce(3), np.float32)/255

    def okno(self, P, ok, co='u'):
        """Pole przeliczone na piksele okna płótna."""
        X0, Y0, X1, Y1 = ok; k = P.sk
        im = Image.fromarray(getattr(self, co))
        a, b = (X0/k-self.x0)/self.d, (Y0/k-self.y0)/self.d
        return np.asarray(im.transform((X1-X0, Y1-Y0), Image.AFFINE, (1/k/self.d, 0, a, 0, 1/k/self.d, b), Image.BICUBIC), np.float32)

    def trasa(self, pts, waga=7., rzadko=13., prosto=.0):
        """Najtańsza droga przez kolejne punkty: naczynie trzyma się bruzd (jak w naturze), zakręt przekracza tylko, gdy musi."""
        d = self.d; kr = 2                          # siatka drogi co 2 oczka
        U = self.r[::kr, ::kr]; M = self.m[::kr, ::kr]
        C = 1+waga*np.clip(U/(self.lam*.32), 0, 1)+np.where(M < .5, 6., 0.)
        ny, nx = C.shape; D = d*kr
        idz = lambda p: (min(ny-1, max(0, int(round((p[1]-self.y0)/D)))), min(nx-1, max(0, int(round((p[0]-self.x0)/D)))))
        out = [tuple(pts[0])]
        for a, b in zip(pts, pts[1:]):
            s, t = idz(a), idz(b); best = {s: 0.}; skad = {}; q = [(0., s)]
            while q:
                f, n = heapq.heappop(q)
                if n == t: break
                g0 = best[n]
                for dy, dx, l in ((0, 1, 1), (0, -1, 1), (1, 0, 1), (-1, 0, 1), (1, 1, 1.414), (1, -1, 1.414), (-1, 1, 1.414), (-1, -1, 1.414)):
                    m = (n[0]+dy, n[1]+dx)
                    if not (0 <= m[0] < ny and 0 <= m[1] < nx): continue
                    g1 = g0+l*(C[m]+C[n])*.5
                    if g1 < best.get(m, 1e18):
                        best[m] = g1; skad[m] = n; heapq.heappush(q, (g1+math.hypot(m[0]-t[0], m[1]-t[1]), m))
            w = [t]
            while w[-1] != s: w.append(skad[w[-1]])
            w = [(self.x0+x*D, self.y0+y*D) for y, x in w[::-1]]
            # wygładzenie i rozrzedzenie
            for _ in range(3): w = [w[0]]+[((p[0]+2*q_[0]+r[0])/4, (p[1]+2*q_[1]+r[1])/4) for p, q_, r in zip(w, w[1:], w[2:])]+[w[-1]]
            sl = dlugosci(w); n = max(1, int(sl[-1]/rzadko))
            for j in range(1, n): out.append((float(np.interp(sl[-1]*j/n, sl, [p[0] for p in w])), float(np.interp(sl[-1]*j/n, sl, [p[1] for p in w]))))
            out.append(tuple(b))
        return out

def cienko(s):
    """Szkielet (Zhang–Suen) maski logicznej."""
    s = s.astype(np.uint8); s[0] = s[-1] = 0; s[:, 0] = s[:, -1] = 0
    while True:
        zm = 0
        for kr in (0, 1):
            p2, p4, p6, p8 = np.roll(s, 1, 0), np.roll(s, -1, 1), np.roll(s, -1, 0), np.roll(s, 1, 1)
            p3, p5, p7, p9 = np.roll(p2, -1, 1), np.roll(p6, -1, 1), np.roll(p6, 1, 1), np.roll(p2, 1, 1)
            c = [p2, p3, p4, p5, p6, p7, p8, p9, p2]; B_ = sum(c[:8]); A_ = sum(((a == 0) & (b_ == 1)).astype(np.uint8) for a, b_ in zip(c, c[1:]))
            w = (p2*p4*p6 == 0) & (p4*p6*p8 == 0) if kr == 0 else (p2*p4*p8 == 0) & (p2*p6*p8 == 0)
            us = (s == 1) & (B_ >= 2) & (B_ <= 6) & (A_ == 1) & w
            zm += int(us.sum()); s[us] = 0
        if not zm: return s.astype(bool)

def kop(m, s):
    u = np.clip(2*rozmyj(m, s)-1, 0, 1); return np.sqrt(np.clip(1-(1-u)**2, 0, 1))

def maluj_h(P, g, H, paleta, kol=None, kontur=1.3, konturop=.75, op=1., cien=None, ao=.0, ao_r=8., kontrast=1.15, wtop=None, plamy=0.):
    """Jak Plotno.bryla, ale z gotowym polem wysokości H(ok, maska) w pikselach; ao – ściemnienie zagłębień."""
    if P.sucho or g.is_empty: return
    if cien: P.cien(g, *cien)
    ok = P._okno(g, 3); X0, Y0, X1, Y1 = ok; k = P.sk
    if X1 <= X0 or Y1 <= Y0: return
    m = P.maska(g, ok); h = H(ok, m)
    gy, gx = np.gradient(h); nz = 1/np.sqrt(gx*gx+gy*gy+1)
    S = np.array([-.50, -.62, .60]); S /= np.linalg.norm(S)
    dif = np.clip((-gx*S[0]-gy*S[1]+S[2])*nz, 0, 1)
    t = (dif-S[2])*kontrast+.52
    if ao: t = t+np.clip((h-rozmyj(h, ao_r*k))/(ao_r*k), -1, .22)*ao
    if plamy: t = t+P._szum(m.shape, 26*k)*.05*plamy
    if kol is not None: t = t+kol(ok, m)
    t = t+np.clip(.5-nz, 0, 1)*.18
    c0, c1, c2, ck = (_hex(c) for c in (PALETA[paleta] if isinstance(paleta, str) else paleta))
    t = np.clip(t, 0, 1)[..., None]
    kolr = np.where(t < .5, c0+(c1-c0)*_smo(t, 0, .5), c1+(c2-c1)*_smo(t, .5, 1.))
    if kontur:
        e = np.clip(2*rozmyj(m, max(.7, kontur*k*.8))-1, 0, 1); a = (1-_smo(e, .0, .62))*konturop
        a = np.clip(a*np.clip(1.15-1.1*(dif-S[2]+.25), .45, 1.15), 0, 1)[..., None]; kolr = kolr*(1-a)+ck*a
    al = m*op
    if wtop is not None: al = al*(1-rozmyj(P.maska(wtop[0], ok), wtop[1]*k))
    al = al[..., None]; fr = P.im[Y0:Y1, X0:X1]; fr[:] = fr*(1-al)+kolr*al

def kora(P, pole, g=None, r=50, wyp=.62, wys=.115, paleta=KORA, waskie=.0, cien=None, ao=.10, kontur=1.5, jasnosc=.0, **kw):
    """Kora: kopuła płata (promień r) + zakręty z pola. wys – wysokość zakrętu względem lam."""
    if P.sucho: return
    g = g or pole.g; k = P.sk
    def H(ok, m):
        h = (kop(m, r*k*.62)*.62+kop(m, r*k*.3)*.38)*r*k*.62*wyp
        R = pole.lam*.46; o = np.maximum(0, pole.okno(P, ok, 'r')-1.0)*40/pole.lam; K_['o'] = o; q = np.clip((o-waskie)*pole.lam/40/R, 0, 1)
        z = np.sqrt(np.clip(1-(1-q)**2, 0, 1))*.25+(1-(1-q)**2)*.75
        return h+rozmyj(z, 1.1*k)*pole.lam*wys*k+P._szum(m.shape, 7*k)*.07*k
    K_ = {}
    maluj_h(P, g, H, paleta, cien=cien, ao=ao, ao_r=pole.lam*.16, kontur=kontur, kol=lambda ok, m: jasnosc-.46*np.exp(-(K_['o']/1.5)**2)-.16*np.exp(-K_['o']/4.5), **kw)

def zakreciki(P, g, linie, r=40, wyp=.6, wys=1.7, paleta=KORA2, cien=None, glebokie=6, sz=1.6, **kw):
    """Móżdżek: gęste, prawie równoległe zakręciki. linie – lista krzywych (rowki); co „glebokie” rowek jest szczeliną."""
    if P.sucho: return
    k = P.sk
    def H(ok, m):
        X0, Y0, X1, Y1 = ok; ss = 2
        im = Image.new('L', ((X1-X0)*ss, (Y1-Y0)*ss), 0); d = ImageDraw.Draw(im)
        for i, c in enumerate(linie):
            gl = i % glebokie == 0
            d.line([((x*k-X0)*ss, (y*k-Y0)*ss) for x, y in c], fill=255 if gl else 150, width=max(1, int(sz*(1.7 if gl else 1.)*k*ss)), joint='curve')
        ro = rozmyj(np.asarray(im.reduce(ss), np.float32)/255, .9*k*.8)
        h = (kop(m, r*k*.62)*.62+kop(m, r*k*.3)*.38)*r*k*.62*wyp
        return h-ro*wys*k*1.6
    maluj_h(P, g, H, paleta, cien=cien, ao=.9, ao_r=6, **kw)

def lustro(pts, os_=500.): return [(2*os_-p[0],)+tuple(p[1:]) for p in pts]

# ---- lżejszy zapis: cienkie gałązki dostają rzadsze punkty i nie mają odblasku (limit 80 KB na tablicę)
import atlaslib as _al
_d0 = _al._d
def _d1(g, tol=.14):
    r = g.area/g.length if not g.is_empty and g.length > 0 else 9
    return _d0(g, tol*(2.5 if r < 1.5 else 2.1 if r < 2.6 else 1.6))
_al._d = _d1
class Tablica4(Tablica):
    m_od, l_od = 2.05, 2.75
    def _obrys(self, cz, s0, s1, f=1., przes=0., lo=0., hi=0.):
        rm = float(cz['r'].max())
        if przes and ((f > .5 and rm < self.m_od) or (f < .5 and rm < self.l_od)): return Polygon()
        return super()._obrys(cz, s0, s1, f, przes, lo, hi)

def lekkie_osie(id_):
    """Osie cienkich naczyń: mniej punktów, liczby całkowite (do trafiania i poświaty to wystarcza)."""
    p = '%s/tablice/%s.json' % (A, id_); d = json.load(open(p))
    for n in d['nacz']:
        o = n['os']
        if n['r'][0] < 5 and len(o) > 4 and n['L']:
            q = LineString(list(zip(o[::2], o[1::2]))).simplify(1. if n['r'][0] < 3 else .7).coords
            n['os'] = [round(v, 1) for v in o[:2]]+[int(round(v)) for a in list(q)[1:] for v in a]
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('  %s.json po odchudzeniu: %d KB' % (id_, os.path.getsize(p)//1024))
