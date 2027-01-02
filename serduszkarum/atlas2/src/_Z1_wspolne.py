"""Zlecenie Z1 (żyły głowy głębokie i kręgosłupa): teren podstawy czaszki liczony wysokością, wspólne kształty. Jednostka własna: mm."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/lib')
from _T4_wspolne import *
from atlaslib import _hex, _smo
import atlaslib as _al

def odl(X, Y, pts, zamk=False):
    """Odległość pól siatki od łamanej."""
    pts = list(pts)+([pts[0]] if zamk else []); D = np.full(X.shape, 1e9, np.float32)
    for (ax, ay), (bx, by) in zip(pts, pts[1:]):
        dx, dy = bx-ax, by-ay; L = dx*dx+dy*dy or 1e-9
        t = np.clip(((X-ax)*dx+(Y-ay)*dy)/L, 0, 1); D = np.minimum(D, (X-ax-t*dx)**2+(Y-ay-t*dy)**2)
    return np.sqrt(D)

class Teren:
    """Pole wysokości na siatce mm (krok d) i malowanie go jako rzeźby."""
    def __init__(self, x0, y0, x1, y1, d=.33):
        self.x0, self.y0, self.d = x0, y0, d; self.nx, self.ny = int((x1-x0)/d)+1, int((y1-y0)/d)+1
        self.Y, self.X = (a.astype(np.float32)*d+o for a, o in zip(np.mgrid[0:self.ny, 0:self.nx], (y0, x0)))
    def maska(self, pts, rozm=0.):
        im = Image.new('L', (self.nx*2, self.ny*2), 0); ImageDraw.Draw(im).polygon([((x-self.x0)/self.d*2, (y-self.y0)/self.d*2) for x, y in pts], fill=255)
        m = np.asarray(im.reduce(2), np.float32)/255
        return rozmyj(m, rozm/self.d) if rozm else m
    def odl(self, pts, zamk=False): return odl(self.X, self.Y, pts, zamk)
    def maluj(self, P, g, U, h, paleta='kosc', kontrast=1.0, ao=1., ao_r=9., glebia=None, faktura=.12, ziarno=6., kontur=1.6, konturop=.75, plamy=.6, gladz=.45, op=1.):
        """g – kształt w jednostkach tablicy; U – układ (mm -> tablica), h – wysokość [mm] na siatce; glebia – dodatkowe przyciemnienie [-1..1]."""
        if P.sucho: return
        k = P.sk; ok = P._okno(g, 3); X0, Y0, X1, Y1 = ok; m = P.maska(g, ok)
        def okno(pole):
            a = 1/(k*U.s*self.d); bx = (X0/k/U.s+U.x0-self.x0)/self.d; by = (Y0/k/U.s+U.y0-self.y0)/self.d
            return np.asarray(Image.fromarray(pole.astype(np.float32)).transform((X1-X0, Y1-Y0), Image.AFFINE, (a, 0, bx, 0, a, by), Image.BICUBIC), np.float32)
        q = rozmyj(okno(h), gladz*U.s*k)*U.s*k+(P._szum(m.shape, ziarno*k)*.8+P._szum(m.shape, ziarno*.4*k)*.2)*faktura*k
        gy, gx = np.gradient(q); S_ = np.array([-.50, -.62, .60]); S_ /= np.linalg.norm(S_)
        nz = 1/np.sqrt(gx*gx+gy*gy+1); dif = (-gx*S_[0]-gy*S_[1]+S_[2])*nz-S_[2]
        nis = h-rozmyj(h, ao_r/self.d); kol = np.clip(nis/ao_r, -1, .35)*ao*.42+(glebia if glebia is not None else 0)
        r = dif*kontrast*1.15+okno(kol)
        if plamy: r = r+P._szum(m.shape, 26*k)*.05*plamy
        t = np.clip(.55+.50*np.tanh(r/.50), 0, 1)
        c0, c1, c2, ck = (_hex(c) for c in (PALETA[paleta] if isinstance(paleta, str) else paleta)); t = t[..., None]
        kolr = np.where(t < .5, c0+(c1-c0)*_smo(t, -.12, .5), c1+(c2-c1)*_smo(t, .5, 1.))
        if kontur:
            e = np.clip(2*rozmyj(m, max(.7, kontur*k*.8))-1, 0, 1); a = ((1-_smo(e, .0, .62))*konturop)[..., None]; kolr = kolr*(1-a)+ck*a
        al = (m*op)[..., None]; fr = P.im[Y0:Y1, X0:X1]; fr[:] = fr*(1-al)+kolr*al

def smax(k, *a):
    """Gładkie maksimum."""
    m = a[0]
    for b in a[1:]:
        h = np.clip(.5+.5*(m-b)/k, 0, 1); m = b*(1-h)+m*h+k*h*(1-h)
    return m

def popraw(plik):
    """Po zapisie: lżejsze osie i t=1 przy przeciętych tętnicach powtórzonych dla orientacji."""
    p = '%s/tablice/%s.json' % (A, plik); d = json.load(open(p))
    for n in d['nacz']:
        if n['id'].startswith('t-') and n.get('pr') and n['L'] == 0: n['t'] = 1
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); lekkie_osie(plik)

def siec(T, id_, krzywe, r=1.8, do=None, ujscie=None, pole=None, w=None, z=5, g=0, p=1, tlo=False, pod=None, seed=1, zmien=.25, os_=0, u='v', luz=0.):
    """Splot o zadanym układzie (wieniec, drabinka): lista krzywych [(punkty, promień?)…] rysowana jako jedna część z polem dotyku.
    do/ujscie – odpływ jak w T.splot; os_ – numer krzywej, która jest osią (droga krwi); luz – falistość."""
    rnd = random.Random(seed*17+len(id_)); kr = []
    for q in krzywe:
        pts, rr = (q if isinstance(q, tuple) and len(q) == 2 and isinstance(q[1], (int, float)) and isinstance(q[0], list) else (q, r))
        c = krzywa(pts, 3.) if len(pts) > 2 else zageszcz(pts, 3.)
        if luz and len(c) > 6:
            s = dlugosci(c); f1, a1 = rnd.uniform(26, 40), rnd.uniform(0, 6.28); c2 = []
            for i, v in enumerate(c):
                a, b = c[max(0, i-1)], c[min(len(c)-1, i+1)]; l = math.dist(a, b) or 1; e = luz*math.sin(s[i]/f1*6.28+a1)*min(1, s[i]/10, (s[-1]-s[i])/10); c2.append((v[0]-(b[1]-a[1])/l*e, v[1]+(b[0]-a[0])/l*e))
            c = c2
        kr.append((c, rr*rnd.uniform(1-zmien, 1+zmien)))
    ax = kr[os_][0]; rod = None; s_od = 0
    if do is not None:
        q = [do] if isinstance(do, dict) else [c for c in T.czesci if c['id'] == do and c['w'] == w]
        wsz = [v for c, _ in kr for v in c]
        cel = ujscie or min(wsz, key=lambda v: min(T._najbl(c, v)[1] for c in q)); rod = min(q, key=lambda c: T._najbl(c, cel)[1]); i, _ = T._najbl(rod, cel); s_od = rod['s'][i]; ost = rod['c'][i]
        n = min(wsz, key=lambda v: math.dist(v, ost))
        if math.dist(n, ost) > 1: kr.append((krzywa([n, ((n[0]+ost[0])/2+1.5, (n[1]+ost[1])/2+1.5), ost], 3.), r*1.25))
        if math.dist(ax[-1], ost) < math.dist(ax[0], ost): ax = ax[::-1]
        ax = [ost]+list(ax)
    G = pole if pole is not None else unary_union([LineString(c).buffer(max(6, 2.2*q)) for c, q in kr if len(c) > 1])
    c = zageszcz(ax, 4.)
    cz = dict(id=id_, i0=len(T.czesci), u=u, w=w, z=z, g=g, p=p, c=c, s=dlugosci(c), r=np.full(len(c), float(r)), tlo=tlo, kon='siec', pocz='', zk=[], pod=unary_union(pod) if isinstance(pod, (list, tuple)) else pod, siec=kr, pole=G, odw=1)
    if rod: cz['od'] = (rod, s_od)
    T.czesci.append(cz); return cz

def pierscien(x, y, a, b, n=14, fala=.08, seed=1, t0=0., t1=1.):
    """Punkty nierównego pierścienia (eliptycznego), zamkniętego gdy t0=0, t1=1."""
    rnd = random.Random(seed); m = [1+rnd.uniform(-fala, fala) for _ in range(n)]; m.append(m[0])
    i0, i1 = int(round(t0*n)), int(round(t1*n))
    return [(x+a*m[i % n if i != n else 0]*math.cos(2*math.pi*i/n), y+b*m[i % n if i != n else 0]*math.sin(2*math.pi*i/n)) for i in range(i0, i1+1)]

# ---- gładki zapis obrysów: krzywe kwadratowe (q, potem same t) – tyle samo znaków na wierzchołek co wielokąt, a bez kantów po przybliżeniu
def _pierscien(q, naroz=3.4, dl=17.):
    """Dogęszcza okolice ostrych narożników, żeby krzywa ich nie ścinała."""
    out = []; n = len(q)
    for i in range(n):
        a, p, b = q[i-1], q[i], q[(i+1) % n]; la, lb = math.dist(a, p), math.dist(p, b)
        if la < 1e-6: continue
        c = ((p[0]-a[0])*(b[0]-p[0])+(p[1]-a[1])*(b[1]-p[1]))/max(1e-6, la*lb)
        if c < .72:
            if la > dl: out.append((p[0]+(a[0]-p[0])*naroz/la, p[1]+(a[1]-p[1])*naroz/la))
            out.append(p)
            if lb > dl: out.append((p[0]+(b[0]-p[0])*naroz/lb, p[1]+(b[1]-p[1])*naroz/lb))
        else: out.append(p)
    return out

def gladkie_d(g, tol=.4):
    if g.is_empty: return ''
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if not hasattr(p, 'exterior') or p.area < .15: continue
        p = p.simplify(tol)
        if p.is_empty or not hasattr(p, 'exterior'): continue
        for ring in [p.exterior]+[h for h in p.interiors if Polygon(h).area > .8]:
            q = _pierscien(list(ring.coords)[:-1])
            if len(q) < 3: continue
            q = [(x*10, y*10) for x, y in q]; n = len(q); m0 = (round((q[-1][0]+q[0][0])/2), round((q[-1][1]+q[0][1])/2))
            c = (round(q[0][0]), round(q[0][1])); m1 = (round((c[0]+q[1][0])/2), round((c[1]+q[1][1])/2))
            s = 'M%d %dq%d %d %d %dt' % (m0+(c[0]-m0[0], c[1]-m0[1], m1[0]-m0[0], m1[1]-m0[1])); t = []; m_ = m1
            for i in range(1, n):
                c = (2*m_[0]-c[0], 2*m_[1]-c[1])                                  # punkt sterujący, który policzy przeglądarka
                b = q[(i+1) % n]; k = (round((c[0]+b[0])/2), round((c[1]+b[1])/2)) if i < n-1 else m0
                t.append('%d %d' % (k[0]-m_[0], k[1]-m_[1])); m_ = k
            out.append(s+' '.join(t).replace(' -', '-')+'z')
    return ''.join(out)

def zapisz_gladko(T, plik, limit=79.5, bez_l=None, start=.30):
    """T.zapisz() z gładkimi obrysami; dokładność dobierana sama, aż plik zmieści się w limicie [KB]."""
    global _dokl
    p = '%s/tablice/%s.json' % (A, plik)
    for d in (start, .38, .46, .56, .68, .82, 1., 1.15):
        if d < start: continue
        _al._d = lambda g, tol=.14, d=d: gladkie_d(g, d*(1.35 if tol == .24 else 1.7 if tol == .3 else 1.))
        T.zapisz(); D = json.load(open(p))
        for n in D['nacz']:
            if bez_l and bez_l(n): n.pop('l', None)
        json.dump(D, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); popraw(plik)
        if os.path.getsize(p) < limit*1024: print('  gładko, dokładność', d); return
