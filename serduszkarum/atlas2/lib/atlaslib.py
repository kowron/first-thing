"""ATLAS 2 – biblioteka rysownika. Opis formatu: A/KONTRAKT.md, jak pracować: A/BRIEF_RYSOWNIK.md.
Dwie części:
  Plotno   – malarz podkładu (raster): bryły ze światłem z lewej-góry, mięśnie z włóknami, kości, ścięgna, skóra, narządy.
  Tablica  – naczynia, podpisy, przejścia -> JSON gotowy dla przeglądarki.
Jednostki: tablica ma zawsze 1000 szerokości, y rośnie w dół."""
import json, math, os, sys, random
import numpy as np
from PIL import Image, ImageDraw
from shapely.geometry import Polygon, LineString, Point, MultiPolygon, MultiPoint, box
from shapely.ops import unary_union
from shapely import affinity

A = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S = os.path.dirname(A)
DANE = '/home/user/first-thing/serduszkarum/data/mapa_tetnic.json'
DRZEWA = {'t': 'mapa_tetnic.json', 'z': 'mapa_zyl.json', 'o': 'mapa_odd.json'}      # układ -> plik danych
KONC = {'t': '', 'z': '.zyly', 'o': '.odd'}                                          # układ -> końcówka pliku tablicy
sys.path.insert(0, S + '/brz56/ryc')          # ryclib: cr_pts, smooth, organ… (Svg do rysunków narządów)

# ---------------------------------------------------------------- geometria
def krzywa(pts, krok=3.0, zamknieta=False):
    """Gładka krzywa (Catmull-Rom centripetalny) przez punkty, próbkowana co ~krok jednostek."""
    P = [tuple(map(float, p[:2])) for p in pts]
    if len(P) < 3 and not zamknieta:
        return zageszcz(P, krok)
    Q = [P[-1]] + P + [P[0], P[1]] if zamknieta else \
        [(2*P[0][0]-P[1][0], 2*P[0][1]-P[1][1])] + P + [(2*P[-1][0]-P[-2][0], 2*P[-1][1]-P[-2][1])]
    out = []
    for i in range(1, len(Q)-2):
        p0, p1, p2, p3 = (np.array(q) for q in Q[i-1:i+3])
        t0 = 0.; t1 = t0+max(1e-3, np.linalg.norm(p1-p0))**.5
        t2 = t1+max(1e-3, np.linalg.norm(p2-p1))**.5; t3 = t2+max(1e-3, np.linalg.norm(p3-p2))**.5
        n = max(2, int(np.linalg.norm(p2-p1)/krok)+1)
        for t in np.linspace(t1, t2, n, endpoint=False):
            a1 = (t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1; a2 = (t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2
            a3 = (t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
            b1 = (t2-t)/(t2-t0)*a1+(t-t0)/(t2-t0)*a2; b2 = (t3-t)/(t3-t1)*a2+(t-t1)/(t3-t1)*a3
            c = (t2-t)/(t2-t1)*b1+(t-t1)/(t2-t1)*b2
            out.append((float(c[0]), float(c[1])))
    if not zamknieta:
        out.append(P[-1])
    return out

def zageszcz(P, krok=3.0):
    out = [P[0]]
    for a, b in zip(P, P[1:]):
        n = max(1, int(math.dist(a, b)/krok))
        out += [(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n) for i in range(1, n+1)]
    return out

def dlugosci(c):
    s = [0.]
    for a, b in zip(c, c[1:]):
        s.append(s[-1]+math.dist(a, b))
    return s

def ksztalt(pts, krok=3.0):
    """Gładki zamknięty wielokąt przez punkty -> shapely."""
    g = Polygon(krzywa(pts, krok, True))
    return g if g.is_valid else g.buffer(0)

def szereg(pts, promienie, krok=4.0):
    """Kształt o zmiennej grubości wzdłuż osi (palec, kończyna, jelito): promienie – lista w punktach albo jedna liczba."""
    c = krzywa(pts, krok)
    s = dlugosci(c)
    if not isinstance(promienie, (list, tuple)):
        promienie = [promienie]*len(pts)
    # położenie punktów węzłowych na krzywej
    kn = [s[min(range(len(c)), key=lambda i: math.dist(c[i], p[:2]))] for p in pts]
    kn[0], kn[-1] = 0, s[-1]
    r = np.interp(s, kn, promienie)
    if len(r) > 6:
        rr = np.convolve(np.pad(r, 3, mode='edge'), np.ones(7)/7, 'valid')
        r = rr
    return pas(c, r)

def pas(c, r):
    """Suma otoczek kolejnych kół – odporny na ostre zakręty obrys o zmiennej szerokości."""
    kola = [Point(p).buffer(max(.05, float(q)), 6) for p, q in zip(c, r)]
    return unary_union([MultiPoint(list(a.exterior.coords)+list(b.exterior.coords)).convex_hull
                        for a, b in zip(kola, kola[1:])] or kola)

def gladko(g, r):
    """Zaokrągla wklęsłe i wypukłe narożniki sumy kształtów promieniem r."""
    return g.buffer(r, 12).buffer(-2*r, 12).buffer(r, 12)

def kosc_dluga(a, b, rb, rt, rg, krzyw=0., klykcie=True, seed=0):
    """Kość długa od podstawy a do głowy b; połowy szerokości: rb podstawa, rt trzon, rg głowa. krzyw = wygięcie trzonu (+ w lewo od kierunku)."""
    rnd = random.Random(seed)
    L = math.dist(a, b); ux, uy = (b[0]-a[0])/L, (b[1]-a[1])/L; nx, ny = uy, -ux
    prof = [(0.0, .62*rb), (.035, .93*rb), (.09, rb), (.17, .84*rb), (.28, (.55*rt+.45*rb)*.88), (.42, rt), (.6, rt*1.0), (.74, rt*1.08),
            (.84, .62*rg+.38*rt), (.905, rg*.98), (.955, rg*.97), (.99, rg*.72)]
    lew, pra = [], []
    for t, w in prof:
        bend = krzyw*math.sin(math.pi*t)
        for lst, zn in ((lew, 1), (pra, -1)):
            q = w*(1+rnd.uniform(-.045, .045))
            lst.append((a[0]+ux*L*t+nx*(bend+zn*q), a[1]+uy*L*t+ny*(bend+zn*q)))
    pod = [(a[0]+ux*L*.012, a[1]+uy*L*.012)]
    gl = [(b[0]-ux*(L*.012 if klykcie else -L*.004), b[1]-uy*(L*.012 if klykcie else -L*.004))]
    return ksztalt(pod+lew+gl+pra[::-1])

# ---------------------------------------------------------------- malarz podkładu
def _hex(c):
    if isinstance(c, str):
        c = c.lstrip('#'); return np.array([int(c[i:i+2], 16) for i in (0, 2, 4)], np.float32)/255
    return np.array(c, np.float32)

# palety: cień, środek, światło, kreska konturu
PALETA = {
    'kosc':    ('#a88c62', '#eadcbb', '#fffaea', '#6f5636'),
    'chrzastka': ('#8fa3a6', '#d3dfdd', '#f8fdfb', '#5c7173'),
    'miesien': ('#7d3c38', '#c98a7d', '#efc3b2', '#5e2b29'),
    'sciegno': ('#a89a7c', '#e4dcc4', '#fffdf2', '#776a4e'),
    'skora':   ('#d9b699', '#f4dfcb', '#fdf2e5', '#9c7458'),
    'narzad':  ('#8f4f45', '#d59c88', '#f6d3c0', '#613029'),
    'blona':   ('#bb8f86', '#ecd0c4', '#fdf0e8', '#85564d'),
    'mozg':    ('#ad8a80', '#e6cdbf', '#fbeee3', '#7b574d'),
    'nerw':    ('#9d8238', '#e3cd7c', '#fbf0bd', '#6d5a22'),
    'gruczol': ('#a97f49', '#e3c08c', '#fbe6c2', '#75532a'),
    'tluszcz': ('#c7a45e', '#f0dba2', '#fdf4d3', '#8c6d33'),
}
SWIATLO = np.array([-.50, -.62, .60], np.float32); SWIATLO /= np.linalg.norm(SWIATLO)

def _box1(a, r, os_):
    if r < 1: return a
    n = 2*r+1
    pad = [(0, 0), (0, 0)]; pad[os_] = (r+1, r)
    c = np.cumsum(np.pad(a, pad, mode='edge'), axis=os_, dtype=np.float64)
    if os_ == 0: return ((c[n:]-c[:-n])/n).astype(np.float32)
    return ((c[:, n:]-c[:, :-n])/n).astype(np.float32)

def rozmyj(a, s):
    """Rozmycie ~gaussowskie o sigma s pikseli (3 przejścia pudełkowe)."""
    r = max(1, int(round(s*.98))) if s > .6 else 0
    for _ in range(3):
        a = _box1(_box1(a, r, 0), r, 1)
    return a

def _smo(x, a, b):
    t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)

class Plotno:
    """Malowany podkład. sk = piksele na jednostkę (2.0 -> obraz 2000 px). Kolejność wywołań = kolejność warstw (od najgłębszej)."""
    def __init__(self, h, sk=2.0, tlo=('#fdfaf1', '#f6eedd'), sucho=False):
        self.h, self.sk, self.sucho = h, sk, sucho      # sucho=True: tylko liczy kształty (szybkie próby samych naczyń)
        if sucho: return
        self.W, self.H = int(1000*sk), int(h*sk)
        yy, xx = np.mgrid[0:self.H, 0:self.W].astype(np.float32)
        u, v = 2*xx/self.W-1, 2*yy/self.H-1
        t = (1-(1-u*u)*(1-v*v))[..., None]
        self.im = _hex(tlo[0])*(1-t)+_hex(tlo[1])*t
        self.rng = np.random.default_rng(7)
        self.maska_wsz = None

    # -- pomocnicze
    def _okno(self, g, zapas):
        x0, y0, x1, y1 = g.bounds; k = self.sk
        X0, Y0 = max(0, int((x0-zapas)*k)), max(0, int((y0-zapas)*k))
        X1, Y1 = min(self.W, int((x1+zapas)*k)+2), min(self.H, int((y1+zapas)*k)+2)
        return X0, Y0, X1, Y1

    def maska(self, g, okno):
        X0, Y0, X1, Y1 = okno; ss = 3; k = self.sk*ss
        im = Image.new('L', (max(1, (X1-X0)*ss), max(1, (Y1-Y0)*ss)), 0); d = ImageDraw.Draw(im)
        for p in (g.geoms if hasattr(g, 'geoms') else [g]):
            if not hasattr(p, 'exterior') or p.is_empty: continue
            d.polygon([(x*k-X0*ss, y*k-Y0*ss) for x, y in p.exterior.coords], fill=255)
            for h in p.interiors:
                d.polygon([(x*k-X0*ss, y*k-Y0*ss) for x, y in h.coords], fill=0)
        im = im.reduce(ss)
        return np.asarray(im, np.float32)/255

    def _szum(self, shape, skala):
        a = self.rng.standard_normal((max(2, int(shape[0]/skala)+2), max(2, int(shape[1]/skala)+2))).astype(np.float32)
        im = Image.fromarray(a).resize((shape[1], shape[0]), Image.BICUBIC)
        return np.asarray(im, np.float32)

    def cien(self, g, dx=5, dy=8, r=7, moc=.28, kolor='#4a2d1c', w=None):
        """Miękki cień rzucony przez kształt g na to, co już namalowane (w = tylko wewnątrz tego kształtu)."""
        if self.sucho: return
        ok = self._okno(g, r*3+max(dx, dy)); X0, Y0, X1, Y1 = ok
        m = self.maska(affinity.translate(g, dx, dy), ok)
        m = rozmyj(m, r*self.sk)*moc
        if w is not None: m = m*self.maska(w, ok)
        fr = self.im[Y0:Y1, X0:X1]
        fr *= 1-(1-_hex(kolor))*m[..., None]

    def bryla(self, g, paleta='kosc', r=12, wyp=1.0, faktura=.0, ziarno=4., kontur=1.3, konturop=.75, op=1.0, cien=None,
              wlokna=None, w_moc=.5, plamy=0., swiatlo=1.0, wtop=None):
        """Bryła: g – shapely; r – promień zaokrąglenia brzegu (≈ połowa grubości kształtu: wałek; mało = płaska płytka);
        wyp – siła wypukłości; faktura – chropowatość powierzchni; kontur – grubość kreski; cien=(dx,dy,rozmycie,moc);
        wlokna – lista linii (włókna) zmieniających światło i barwę; plamy – nierówny koloryt; wtop – (kształt, rozmycie): miękkie zniknięcie."""
        if self.sucho: return
        if g.is_empty: return
        if cien: self.cien(g, *cien)
        ok = self._okno(g, 3); X0, Y0, X1, Y1 = ok; k = self.sk
        if X1 <= X0 or Y1 <= Y0: return
        # zapas na rozmycie: liczymy na większym oknie, gdy kształt wychodzi za brzeg płótna – brzeg nie dostaje fałszywego cienia
        m = self.maska(g, ok)
        R = max(1., r*k)
        def kop(s):
            u = np.clip(2*rozmyj(m, s)-1, 0, 1); return np.sqrt(np.clip(1-(1-u)**2, 0, 1))
        h = (kop(R*.62)*.62+kop(R*.3)*.38)*R*.62*wyp
        h = rozmyj(h, max(.7, R*.05))
        if faktura:
            h = h+(self._szum(m.shape, ziarno*k)*.75+self._szum(m.shape, ziarno*k*.45)*.14)*faktura*k*.55
        kol = np.zeros_like(m)
        if wlokna:
            ss = 2
            im = Image.new('F', ((X1-X0)*ss, (Y1-Y0)*ss), 0.); d = ImageDraw.Draw(im)
            rnd = random.Random(5)
            for ln in wlokna:
                v = rnd.uniform(-1, 1); sz = max(1, int(round(rnd.uniform(.7, 2.2)*k*ss*.55)))
                d.line([((x*k-X0)*ss, (y*k-Y0)*ss) for x, y in ln], fill=v, width=sz, joint='curve')
            wl = rozmyj(np.asarray(im.resize((X1-X0, Y1-Y0), Image.BOX), np.float32), .7)
            h = h+wl*w_moc*k*.9
            kol = kol+wl*w_moc*.30
        gy, gx = np.gradient(h)
        nz = 1/np.sqrt(gx*gx+gy*gy+1)
        dif = (-gx*SWIATLO[0]-gy*SWIATLO[1]+SWIATLO[2])*nz
        dif = np.clip(dif, 0, 1)
        t = (dif-SWIATLO[2])*1.15*swiatlo+.52+kol
        if plamy: t = t+self._szum(m.shape, 26*k)*.05*plamy
        # światło odbite na brzegu cienia
        t = t+np.clip(.55-nz, 0, 1)*.22
        c0, c1, c2, ck = (_hex(c) for c in (PALETA[paleta] if isinstance(paleta, str) else paleta))
        t = np.clip(t, 0, 1)[..., None]
        kolr = np.where(t < .5, c0+(c1-c0)*_smo(t, 0, .5), c1+(c2-c1)*_smo(t, .5, 1.))
        if kontur:
            e = np.clip(2*rozmyj(m, max(.7, kontur*k*.8))-1, 0, 1)
            a = (1-_smo(e, .0, .62))*konturop
            # kreska mocniejsza po stronie cienia
            a = a*np.clip(1.15-1.1*(dif-SWIATLO[2]+.25), .45, 1.15)
            a = np.clip(a, 0, 1)[..., None]
            kolr = kolr*(1-a)+ck*a
        al = m*op
        if wtop is not None:
            al = al*(1-rozmyj(self.maska(wtop[0], ok), wtop[1]*k))
        al = al[..., None]
        fr = self.im[Y0:Y1, X0:X1]
        fr[:] = fr*(1-al)+kolr*al

    def miesien(self, L, P, paleta='miesien', n=26, sciegna=(0, 0), r=None, op=1.0, cien=(4, 6, 6, .25), w_moc=.55, wyp=1.0, faktura=0., wtop=None, kontur=1.1):
        """Mięsień rozpięty między dwiema krawędziami L i P (obie od przyczepu początkowego do końcowego).
        Włókna biegną same zgodnie z krawędziami. sciegna=(a, b): część długości przy początku/końcu przechodząca w ścięgno."""
        a, b = krzywa(L), krzywa(P); N = 60
        def rs(c):
            s = dlugosci(c); t = np.linspace(0, s[-1], N)
            return np.stack([np.interp(t, s, [p[0] for p in c]), np.interp(t, s, [p[1] for p in c])], 1)
        a, b = rs(a), rs(b)
        g = Polygon([tuple(p) for p in a]+[tuple(p) for p in b[::-1]]).buffer(0)
        g = gladko(g, 2.0) if g.area > 200 else g
        if g.is_empty: return g
        rnd = random.Random(int(abs(a[0][0]*7+b[-1][1]*3)))
        wl = []
        for i in range(n*6):
            q = rnd.random(); s0 = rnd.uniform(-.1, .75); s1 = min(1, s0+rnd.uniform(.25, .7)); s0 = max(0, s0)
            i0, i1 = int(s0*(N-1)), max(int(s0*(N-1))+2, int(s1*(N-1)))
            wl.append([tuple(a[j]*(1-q)+b[j]*q) for j in range(i0, min(N, i1+1))])
        szer = float(np.median(np.linalg.norm(a-b, axis=1)))
        r = r or max(3, szer*.42)
        self.bryla(g, paleta, r=r, wlokna=wl, w_moc=w_moc, op=op, cien=cien, wyp=wyp, faktura=faktura, wtop=wtop, kontur=kontur)
        for f, zn in ((sciegna[0], 0), (sciegna[1], 1)):
            if f <= 0: continue
            j = int((1-f)*(N-1)) if zn else int(f*(N-1))
            daleko = Polygon([tuple(p) for p in (a[:j+1] if zn else a[j:])]+[tuple(p) for p in (b[:j+1] if zn else b[j:])[::-1]]).buffer(1.5)
            self.bryla(g, 'sciegno', r=r, wlokna=wl, w_moc=w_moc*.6, op=op, wyp=wyp, wtop=(daleko, szer*.28), kontur=kontur)
        return g

    def kreska(self, pts, kolor='#6f5636', sz=1.2, op=.6, gladka=True):
        """Pojedyncza kreska rysunkowa (bruzda, szew, granica)."""
        if self.sucho: return
        c = krzywa(pts) if gladka else pts
        n = len(c)
        r = [sz/2*(.35+.65*math.sin(math.pi*min(1, max(0, (i+.5)/n)))) for i in range(n)]
        g = pas(c, r); ok = self._okno(g, 2); m = self.maska(g, ok)*op
        fr = self.im[ok[1]:ok[3], ok[0]:ok[2]]; fr[:] = fr*(1-m[..., None])+_hex(kolor)*m[..., None]

    def plama(self, g, kolor, op=.3, rozm=0):
        """Płaska barwna plama (podbarwienie, przezroczysta warstwa), z miękkim brzegiem gdy rozm > 0."""
        if self.sucho: return
        ok = self._okno(g, rozm*3+2); m = self.maska(g, ok)
        if rozm: m = rozmyj(m, rozm*self.sk)
        m = (m*op)[..., None]; fr = self.im[ok[1]:ok[3], ok[0]:ok[2]]; fr[:] = fr*(1-m)+_hex(kolor)*m

    def dolek(self, g, moc=.35, rozm=4, kolor='#5b3f25'):
        """Zagłębienie w już namalowanej bryle: ciemniej od lewej-góry, jaśniejsza krawędź z prawej-dołu."""
        if self.sucho: return
        ok = self._okno(g, rozm*3+2); m = self.maska(g, ok); k = self.sk
        cie = m*(1-rozmyj(self.maska(affinity.translate(g, rozm*.8, rozm), ok), rozm*k*.6))
        fr = self.im[ok[1]:ok[3], ok[0]:ok[2]]
        d = (np.clip(cie*1.1+m*.25, 0, 1)*moc)[..., None]
        fr[:] = fr*(1-d)+_hex(kolor)*d
        ja = np.clip(rozmyj(self.maska(affinity.translate(g, 1.2, 1.6), ok), k*.8)-m, 0, 1)[..., None]*moc
        fr[:] = fr*(1-ja)+_hex('#fffaf0')*ja

    def svg(self, svg_tekst, x=0, y=0, skala=1.0):
        """Wkleja rysunek SVG (np. narząd z brz56/ryc/src) – jednostki SVG * skala, lewy górny róg w (x, y). Zmienne CSS strony podstaw wcześniej na kolory."""
        if self.sucho: return
        import subprocess, tempfile
        d = tempfile.mkdtemp(); p = d+'/a.svg'; open(p, 'w').write(svg_tekst)
        subprocess.run(['node', A+'/lib/svg2png.js', p, d+'/a.png', str(self.sk*skala)], check=True)
        im = np.asarray(Image.open(d+'/a.png').convert('RGBA'), np.float32)/255
        X, Y = int(x*self.sk), int(y*self.sk)
        h, w = min(im.shape[0], self.H-Y), min(im.shape[1], self.W-X); im = im[:h, :w]
        fr = self.im[Y:Y+h, X:X+w]; al = im[..., 3:]; fr[:] = fr*(1-al)+im[..., :3]*al

    def wygas(self, gora=0, dol=0, lewo=0, prawo=0, kolor='#f6eedd'):
        """Miękkie zniknięcie rysunku przy brzegu tablicy (ucięta kończyna, tułów). Wołać na końcu."""
        if self.sucho: return
        k = self.sk; yy = np.arange(self.H, dtype=np.float32)[:, None]/k; xx = np.arange(self.W, dtype=np.float32)[None, :]/k
        m = np.ones((self.H, self.W), np.float32)
        for sz, d in ((gora, yy), (dol, self.h-yy), (lewo, xx), (prawo, 1000-xx)):
            if sz: m = m*_smo(d, 2, sz)
        self.im[:] = self.im*m[..., None]+_hex(kolor)*(1-m[..., None])

    def zapisz(self, id_, jakosc=80):
        if self.sucho: return
        """-> A/tablice/<id>.tlo-1000.webp i <id>.tlo-2000.webp (jakość sama maleje, aż duży < 245 KB)."""
        a = np.clip(self.im, 0, 1); a = (a*255+self.rng.uniform(0, 1, a.shape[:2]+(1,)).astype(np.float32)).clip(0, 255).astype(np.uint8)
        im = Image.fromarray(a, 'RGB'); os.makedirs(A+'/tablice', exist_ok=True)
        for w in (2000, 1000):
            q = jakosc; o = im.resize((w, int(self.h*w/1000)), Image.LANCZOS); p = '%s/tablice/%s.tlo-%d.webp' % (A, id_, w)
            while True:
                o.save(p, 'WEBP', quality=q, method=5)
                if os.path.getsize(p) < (245_000 if w == 2000 else 110_000) or q < 40: break
                q -= 5
            print('  %s: %d KB (q=%d)' % (os.path.basename(p), os.path.getsize(p)//1024, q))

# ---------------------------------------------------------------- dane atlasu
_drzewo = None
def drzewo(plik=DANE):
    """id -> {'n','la','rodzic','c':[...],'ukl':'t'|'z'|'o', ...}: tętnice, żyły i układ oddechowy razem (id się nie powtarzają)."""
    global _drzewo
    if _drzewo is None:
        _drzewo = {}
        def w(n, p, u):
            assert n['id'] not in _drzewo, 'id powtarza się w drzewach: '+n['id']
            _drzewo[n['id']] = dict({k: v for k, v in n.items() if k != 'c'}, rodzic=p, ukl=u, c=[c['id'] for c in n.get('c', [])])
            for c in n.get('c', []): w(c, n['id'], u)
        for u, f in DRZEWA.items(): w(json.load(open(os.path.join(os.path.dirname(plik), f), encoding='utf-8'))['drzewo'], None, u)
    return _drzewo

# ---------------------------------------------------------------- tablica
LX, LY = -.62, -.78      # kierunek światła na płaszczyźnie

def _d(g, tol=.14):
    """shapely -> zwarta ścieżka w jednostkach 0.1 (przeglądarka rysuje ją w <g transform="scale(.1)">)."""
    if g.is_empty: return ''
    out = []
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if not hasattr(p, 'exterior') or p.area < .15: continue
        p = p.simplify(tol)
        for ring in [p.exterior]+[h for h in p.interiors if Polygon(h).area > .6]:
            q = [(round(x*10), round(y*10)) for x, y in ring.coords][:-1]
            s = 'M%d %dl' % q[0]; t = []
            for a, b in zip(q, q[1:]): t.append('%d %d' % (b[0]-a[0], b[1]-a[1]))
            out.append(s+' '.join(t).replace(' -', '-')+'z')
    return ''.join(out)

class Tablica:
    def __init__(self, id_, n, h, okolica, la=None, skad='', uklad='t'):
        """uklad: 't' tętnice -> <id>.json, 'z' żyły -> <id>.zyly.json, 'o' oddechowy -> <id>.odd.json (podkład zawsze <id>.tlo-*.webp)."""
        assert 700 <= h <= 1500, 'wysokość 700–1500'
        self.id, self.n, self.h, self.okolica, self.la, self.skad = id_, n, h, okolica, la, skad
        self.wid, self.czesci, self.podp, self.tlop, self.prz, self.bledy = [], [], [], [], [], []
        self.uklad, self.obsz, self.lin, self.pkt, self.zest = uklad, [], [], [], {}

    def widok(self, id_, n, x, y, w, h, opis='', napis=None):
        """Pole jednego ujęcia (np. strona dłoniowa / grzbiet). (x, y, w, h) służy do przybliżania; n + opis = napis „skąd patrzymy”,
        napis=(x, y, k) – gdzie go postawić (k jak w podpisach)."""
        self.wid.append(dict(id=id_, n=n, o=opis, x=x, y=y, w=w, h=h, **({'np': list(napis)} if napis else {})))

    # ---- naczynia
    def _najbl(self, czesc, p):
        c = czesc['c']; i = min(range(len(c)), key=lambda j: math.dist(c[j], p)); return i, math.dist(c[i], p)

    def os(self, id_, w=None, nr=None):
        """Lista części (osi) naczynia o danym id już dodanych (w = tylko w tym widoku)."""
        q = [c for c in self.czesci if c['id'] == id_ and (w is None or c['w'] == w)]
        return q if nr is None else q[nr]

    def naczynie(self, id_, pts, r, od=None, do=None, w=None, z=5, g=0, p=1, u='a', zakryte=(), koniec='cienki', poczatek=None,
                 kret=0., klin=True, tlo=False, seed=1, pod=None):
        """Dodaje jedną oś naczynia id_ (to samo id można dodać wiele razy: naczynia mnogie, dwa widoki).
        pts – punkty od serca ku obwodowi; r=(promień na początku, na końcu) albo lista promieni w punktach;
        od – id (albo część zwrócona przez naczynie()) pnia: pierwszy punkt przesuwa się dokładnie na jego oś;
        do – id/część naczynia, z którym się łączy na końcu (zespolenie): ostatni punkt trafia na jego oś;
        z – warstwa rysowania (większe = bliżej patrzącego; pień i jego gałąź muszą mieć TO SAMO z, krzyżujące się – różne);
        g – głębokość 0 (powierzchownie, żywa czerwień) … 2 (głęboko, ciemniej i ciszej);
        p – 1/2 widać zawsze, 3 = drobiazg, widać dopiero od przybliżenia 1.6×;
        zakryte – odcinki schowane za kością/mięśniem: pary ułamków długości (0.2, 0.4) albo pary punktów ((x,y),(x,y));
        pod – kształt (shapely, np. wynik P.miesien(...) albo lista), POD którym naczynie przechodzi: część zakryta liczy się sama (najlepszy sposób);
        koniec/poczatek – 'cienki' | 'przeciety' (owalne światło naczynia, też gdy wychodzi za kadr) | 'laczy';
        kret – naturalna falistość (0.5–2 jednostki); tlo=True – powtórzenie z innej tablicy (wyciszone, nie wymagane)."""
        pts = [tuple(map(float, q[:2])) for q in pts]
        rod = cel = None
        def czesc(x, pt):
            if isinstance(x, dict): return x
            q = [c for c in self.czesci if c['id'] == x and c['w'] == w]
            if not q: self.bledy.append('%s: brak narysowanego wcześniej „%s” w widoku %s' % (id_, x, w)); return None
            return min(q, key=lambda c: self._najbl(c, pt)[1])
        if od is not None:
            rod = czesc(od, pts[0])
            if rod:
                i, d = self._najbl(rod, pts[0])
                if d > 14: self.bledy.append('%s: początek o %.0f jedn. od osi „%s”' % (id_, d, rod['id']))
                pts[0] = rod['c'][i]; s_od = rod['s'][i]; r_od = rod['r'][i]
        if do is not None:
            cel = czesc(do, pts[-1])
            if cel:
                i, d = self._najbl(cel, pts[-1])
                if d > 14: self.bledy.append('%s: koniec o %.0f jedn. od osi „%s”' % (id_, d, cel['id']))
                pts[-1] = cel['c'][i]; s_do = cel['s'][i]
        c = krzywa(pts, 2.0); s = dlugosci(c); L = s[-1]
        rr = list(r) if isinstance(r, (list, tuple)) else [r, r]
        if len(rr) == len(pts) and len(rr) > 2:
            kn = [s[self._najbl(dict(c=c), q)[0]] for q in pts]; kn[0], kn[-1] = 0, L
            R = np.interp(s, kn, rr)
        else:
            R = np.interp(s, np.linspace(0, L, len(rr)), rr)
        if kret:
            rnd = random.Random(seed*97+len(id_)); f1, f2 = rnd.uniform(70, 110), rnd.uniform(34, 52); a1, a2 = rnd.uniform(0, 6.28), rnd.uniform(0, 6.28)
            c2 = []
            for i, q in enumerate(c):
                a, b = c[max(0, i-1)], c[min(len(c)-1, i+1)]; l = math.dist(a, b) or 1
                e = min(1, s[i]/14, (L-s[i])/14)*kret*(math.sin(s[i]/f1*6.28+a1)*.8+math.sin(s[i]/f2*6.28+a2)*.3)
                c2.append((q[0]-(b[1]-a[1])/l*e, q[1]+(b[0]-a[0])/l*e))
            c = c2; s = dlugosci(c); L = s[-1]
        R = np.array(R, float)
        if rod and klin:                       # rozwidlenie gładkie: gałąź rozszerza się u nasady
            R = R+np.minimum(.55*R[0], max(0, r_od-R[0]))*np.exp(-np.maximum(0, np.array(s)-r_od*.55)/(1.0*R[0]+1.5))
        cz = dict(id=id_, i0=len(self.czesci), u=u, w=w, z=z, g=g, p=p, c=c, s=s, r=R, tlo=tlo, kon=koniec, pocz=poczatek or ('gałąź' if rod else 'przeciety'))
        if rod: cz['od'] = (rod, s_od)
        if cel: cz['do'] = (cel, s_do)
        zk = []
        for a, b in zakryte:
            a, b = (s[self._najbl(cz, q)[0]] if isinstance(q, (tuple, list)) else q*L for q in (a, b))
            zk.append((min(a, b), max(a, b)))
        cz['zk'] = zk; cz['pod'] = unary_union(pod) if isinstance(pod, (list, tuple)) else pod
        self.czesci.append(cz)
        return cz

    def galazki(self, cz, n=4, dl=16, od=.15, do=.9, strona=0, r=None, p=3, seed=1):
        """Drobne bezimienne gałązki (mięśniowe, skórne) – naturalny wygląd. To samo id co pień; strona: 0 obie, 1 / -1 jedna."""
        rnd = random.Random(seed*31+cz['i0'])
        if cz.get('odw'): od, do = 1-do, 1-od
        for j in range(n):
            t = od+(do-od)*(j+rnd.uniform(.2, .8))/n; i = min(len(cz['c'])-2, int(t*(len(cz['c'])-1))); a, b = cz['c'][i], cz['c'][min(len(cz['c'])-1, i+3)]
            l = math.dist(a, b) or 1; ux, uy = (b[0]-a[0])/l, (b[1]-a[1])/l; zn = strona or (1 if j % 2 else -1); L = dl*rnd.uniform(.7, 1.25)
            q = lambda s_, w_: (a[0]+ux*s_*L-uy*zn*w_*L, a[1]+uy*s_*L+ux*zn*w_*L)
            r0 = r or min(1.3, .3*float(cz['r'][i])+.25)
            g = self.naczynie(cz['id'], [a, q(.35, .30), q(.62, .72+rnd.uniform(-.1, .1)), q(1.0, .95+rnd.uniform(-.2, .2))], (r0, .45), od=cz, w=cz['w'], z=cz['z'], g=cz['g'], p=p, u=cz['u'], tlo=cz['tlo'], pod=cz['pod'])
            if dl > 12 and rnd.random() < .4:
                c = self.punkt(g, .5); self.naczynie(cz['id'], [c, (c[0]+ux*L*.28+uy*zn*L*.05, c[1]+uy*L*.28-ux*zn*L*.05), (c[0]+ux*L*.5, c[1]+uy*L*.5)], (r0*.7, .4), od=g, w=cz['w'], z=cz['z'], g=cz['g'], p=p, u=cz['u'], tlo=cz['tlo'], pod=cz['pod'])

    def kropka(self, id_, x, y, r, w=None, z=6, g=0, p=1, u='a', tlo=False):
        """Naczynie przecięte w poprzek (na przekrojach): kółko ze światłem naczynia."""
        cz = dict(id=id_, u=u, w=w, z=z, g=g, p=p, c=[(x, y), (x+.2, y)], s=[0., .2], r=np.array([r, r], float), tlo=tlo, kon='kolko', pocz='', zk=[], pod=None)
        self.czesci.append(cz); return cz

    def punkt(self, id_, t=.5, w=None, nr=0):
        """Punkt na osi naczynia (t = ułamek długości) – wygodny jako cel podpisu albo początek gałęzi."""
        c = id_ if isinstance(id_, dict) else self.os(id_, w)[nr]
        if c.get('odw'): t = 1-t          # żyła: ułamek liczony z prądem krwi, od obwodu do ujścia
        j = min(range(len(c['c'])), key=lambda i: abs(c['s'][i]-t*c['s'][-1])); return c['c'][j]

    # ---- żyły (A/KONTRAKT_2.md)
    def zyla(self, id_, pts, r, do=None, zp=None, koniec=None, poczatek='cienki', zakryte=(), u='v', **kw):
        """Żyła: pts od OBWODU do UJŚCIA, r=(na obwodzie, przy ujściu) albo lista w punktach; do – żyła, do której uchodzi (narysowana wcześniej:
        najpierw pień, potem dopływy; ostatni punkt trafia na jej oś); zp – żyła, z którą łączy się na początku (zespolenie).
        koniec – przy ujściu, gdy brak do ('przeciety' domyślnie); poczatek – na obwodzie ('cienki' | 'przeciety' | 'laczy'); reszta jak naczynie()."""
        zk = [tuple(1-q if not isinstance(q, (tuple, list)) else q for q in (b, a)) for a, b in zakryte]
        cz = self.naczynie(id_, list(pts)[::-1], list(r)[::-1] if isinstance(r, (list, tuple)) else r, od=do, do=zp, poczatek=koniec, koniec=poczatek, zakryte=zk, u=u, **kw)
        cz['odw'] = 1; return cz

    @staticmethod
    def wzdluz(tet, bok=0, a=0., b=1.):
        """Punkty równoległe do osi narysowanej tętnicy (część albo lista części od serca ku obwodowi), od obwodu ku sercu – gotowe pts dla zyla().
        bok – odsunięcie od osi: + w prawo na rysunku (przy pionowym biegu), a przy poziomym biegu w dół; − w lewo / w górę; a, b – ułamki długości liczone od serca."""
        c = [q for t in (tet if isinstance(tet, list) else [tet]) for q in t['c']]; s = dlugosci(c); L = s[-1]
        c = [q for q, z in zip(c, s) if a*L-.01 <= z <= b*L+.01]; g = LineString(c).simplify(.6); out = []
        dx, dy = c[-1][0]-c[0][0], c[-1][1]-c[0][1]; zn = 1 if (dy if abs(dy) >= abs(dx) else -dx) >= 0 else -1
        g = g.offset_curve(-bok*zn, join_style=1) if bok else g      # w układzie y w dół
        if g.geom_type != 'LineString': g = max(g.geoms, key=lambda q: q.length)
        n = max(3, int(g.length/26)); out = [g.interpolate(i/n, normalized=True).coords[0] for i in range(n+1)]
        if math.dist(out[0], c[0]) < math.dist(out[-1], c[0]): out = out[::-1]
        return out

    def towarzyszace(self, id_, tet, r, do=None, odst=1.4, a=0., b=1., mostki=None, ujscie=None, seed=1, **kw):
        """Żyły towarzyszące: para po obu stronach tętnicy tet (część z Z.tet.os('t-…')[0] albo lista części od serca ku obwodowi) + poprzeczne połączenia.
        r=(na obwodzie, przy ujściu); a, b – jaki odcinek tętnicy (ułamki od serca); do – żyła albo id (przy parze każda wybiera najbliższą); ujscie=(x, y) – wspólny punkt końcowy.
        Zwraca [lewa, prawa] (lewa/prawa na rysunku; przy biegu poziomym górna/dolna)."""
        T_ = tet if isinstance(tet, list) else [tet]; ra = float(np.mean([t['r'][len(t['r'])//2] for t in T_])); r = r if isinstance(r, (list, tuple)) else (r, r); out = []
        for i, bok in enumerate((-1, 1)):
            p = self.wzdluz(T_, bok*(ra+sum(r)/2+odst), a, b); d = do
            if ujscie: p.append(tuple(ujscie))
            if d is not None:
                q = [d] if isinstance(d, dict) else [c for c in self.czesci if c['id'] == d and c['w'] == kw.get('w')]
                if q:
                    d = min(q, key=lambda c: self._najbl(c, p[-1])[1]); j, dl = self._najbl(d, p[-1])
                    if 3 < dl < 70: p.append(d['c'][j])
            out.append(self.zyla(id_, p, r, do=d, seed=seed+i, **kw))
        L = min(c['s'][-1] for c in out); n = max(1, round(L/95)) if mostki is None else mostki; rnd = random.Random(seed*7+len(id_)); kw = {k: v for k, v in kw.items() if k not in ('kret', 'pod', 'zakryte')}
        for j in range(n):
            t = (j+rnd.uniform(.15, .85))/n; sk = rnd.choice((-1, 1))*rnd.uniform(5, 13)/L; p, q = self.punkt(out[0], min(.98, max(.02, t-sk))), self.punkt(out[1], min(.98, max(.02, t+sk)))
            l = math.dist(p, q) or 1; e = rnd.choice((-1, 1))*.16; m = ((p[0]+q[0])/2-(q[1]-p[1])*e, (p[1]+q[1])/2+(q[0]-p[0])*e); self.zyla(id_, [p, m, q], min(r)*.72, do=out[1], zp=out[0], **{**kw, 'z': kw.get('z', 5), 'pod': None, 'koniec': None, 'klin': False})
        return out

    def splot(self, id_, ksztalt, r=1.6, oczko=24, do=None, ujscie=None, w=None, z=5, g=0, p=1, u='v', seed=1, luz=.32, tlo=False, pod=None):
        """Splot żylny jako siatka naczyń w polu ksztalt (wielokąt shapely albo lista punktów pola; dla splotu ciągnącego się wzdłuż czegoś: LineString(...).buffer(szer)).
        r – promień oczek, oczko – średnia odległość węzłów; do – żyła, do której splot uchodzi (dołącza najkrótszym odcinkiem; ujscie=(x, y) wskazuje miejsce). Jedna część = mały plik."""
        G = ksztalt if hasattr(ksztalt, 'area') else globals()['ksztalt'](ksztalt); rnd = random.Random(seed*13+len(id_)); a, b, c_, d_ = G.bounds; W = []
        y = b+oczko*.3; j = 0
        while y < d_:
            x = a+(oczko*.5 if j % 2 else 0)+oczko*.2
            while x < c_:
                q = (x+rnd.uniform(-luz, luz)*oczko, y+rnd.uniform(-luz, luz)*oczko)
                if G.contains(Point(q)): W.append(q)
                x += oczko
            y += oczko*.87; j += 1
        if len(W) < 4: self.bledy.append('%s: splot ma tylko %d węzłów – zmniejsz oczko' % (id_, len(W))); return None
        from shapely.ops import triangulate
        E = set(); ix = {q: i for i, q in enumerate(W)}; kl = lambda q: min(range(len(W)), key=lambda i: math.dist(W[i], q))
        for t in triangulate(MultiPoint(W)):
            q = [ix.get(tuple(v)) if tuple(v) in ix else kl(v) for v in list(t.exterior.coords)[:3]]
            for i in range(3):
                e = tuple(sorted((q[i], q[(i+1) % 3])))
                if math.dist(W[e[0]], W[e[1]]) < oczko*1.75 and G.buffer(oczko*.15).contains(LineString([W[e[0]], W[e[1]]])): E.add(e)
        st = {i: 0 for i in range(len(W))}
        for e in E: st[e[0]] += 1; st[e[1]] += 1
        for e in sorted(E, key=lambda e: rnd.random()):            # rozrzedź: prawdziwa siatka ma oczka 4–6-boczne
            if st[e[0]] > 2 and st[e[1]] > 2 and (st[e[0]] > 3 or st[e[1]] > 3 or rnd.random() < .12):
                E.discard(e); sas = {}; [(sas.setdefault(i, []).append(j), sas.setdefault(j, []).append(i)) for i, j in E]; bylo, h = {e[0]}, [e[0]]
                while h: h2 = [j for i in h for j in sas.get(i, []) if j not in bylo]; bylo |= set(h2); h = h2
                if e[1] in bylo: st[e[0]] -= 1; st[e[1]] -= 1
                else: E.add(e)                                    # siatka zostaje w jednym kawałku
        rod = None; s_od = 0; ost = None
        if do is not None:
            q = [do] if isinstance(do, dict) else [c for c in self.czesci if c['id'] == do and c['w'] == w]
            if not q: self.bledy.append('%s: brak narysowanego wcześniej „%s” w widoku %s' % (id_, do, w))
            else:
                cel = ujscie or min(W, key=lambda v: min(self._najbl(c, v)[1] for c in q)); rod = min(q, key=lambda c: self._najbl(c, cel)[1]); i, _ = self._najbl(rod, cel); s_od = rod['s'][i]; ost = rod['c'][i]
        k0 = kl(ost or ujscie or W[0]); kr = []
        for i, j in sorted(E):
            p1, p2 = W[i], W[j]; l = math.dist(p1, p2); e = rnd.choice((-1, 1))*rnd.uniform(.10, .24)*l; na = lambda t, q: (p1[0]+(p2[0]-p1[0])*t-(p2[1]-p1[1])/l*q, p1[1]+(p2[1]-p1[1])*t+(p2[0]-p1[0])/l*q)
            kr.append((krzywa([p1, na(.3, e*.9), na(.68, e*(1 if rnd.random() < .6 else -.5)), p2], 3.), r*rnd.uniform(.7, 1.4)))
        if ost: kr.append((krzywa([W[k0], ((W[k0][0]+ost[0])/2+2, (W[k0][1]+ost[1])/2+1), ost], 3.), r*1.5))
        import heapq; D_ = {k0: 0.}; P_ = {}; h = [(0., k0)]; sas = {}       # oś splotu: od ujścia do najdalszego węzła
        for i, j in E: sas.setdefault(i, []).append(j); sas.setdefault(j, []).append(i)
        while h:
            q, i = heapq.heappop(h)
            for j in sas.get(i, []):
                n = q+math.dist(W[i], W[j])
                if n < D_.get(j, 1e9): D_[j] = n; P_[j] = i; heapq.heappush(h, (n, j))
        i = max(D_, key=D_.get); os_ = [W[i]]
        while i in P_: i = P_[i]; os_.append(W[i])
        os_ = ([ost] if ost else [])+os_[::-1]
        if len(os_) < 2: os_.append(W[-1])
        c = zageszcz(os_, 4.); cz = dict(id=id_, i0=len(self.czesci), u=u, w=w, z=z, g=g, p=p, c=c, s=dlugosci(c), r=np.full(len(c), float(r)), tlo=tlo, kon='siec', pocz='', zk=[], pod=unary_union(pod) if isinstance(pod, (list, tuple)) else pod, siec=kr, pole=G, odw=1)
        if rod: cz['od'] = (rod, s_od)
        self.czesci.append(cz); return cz

    # ---- obszary, linie, punkty (układ oddechowy; rysunek jest w podkładzie)
    def _czyst(self, g):
        g = unary_union(g) if isinstance(g, (list, tuple)) and len(g) and hasattr(g[0], 'area') else (g if hasattr(g, 'area') else ksztalt(g))
        return g if g.is_valid else g.buffer(0)

    def obszar(self, id_, g, w=None, z=5, p=1, pod=None, r=0):
        """Dotykalny obszar struktury (chrząstka, mięsień, fałd, powierzchnia, płat, otwór…): g – TEN SAM kształt shapely, którym malujesz podkład
        (albo lista kształtów, albo punkty gładkiego wielokąta). To samo id można dodać kilka razy (inne ujęcia, części parzyste).
        pod – kształt(y) namalowane NAD nim (odejmują się, zostaje część widoczna); z – większe = bliżej patrzącego; r – poszerzenie (cienkie struktury)."""
        G = self._czyst(g)
        if r: G = G.buffer(r)
        if pod is not None: G = G.difference(self._czyst(pod))
        G = G.intersection(box(0, 0, 1000, self.h))
        if G.is_empty or G.area < 4: self.bledy.append('obszar „%s” jest pusty (cały zakryty albo poza tablicą)' % id_); return G
        self.obsz.append(dict(id=id_, w=w, z=z, p=p, g=G)); return G

    def linia(self, id_, pts, w=None, z=6, p=1, rys=None, gladka=True):
        """Brzeg, kresa, granica, linia orientacyjna: podświetla się jako linia, trafia się w nią jak w cienkie naczynie. pts – lista punktów albo LineString.
        rys – rysuj ją stale w przeglądarce (ostra przy każdym powiększeniu): ('#2d6f7a', 3) albo ('#2d6f7a', 3, 'kreski'); bez rys widać ją tylko w podkładzie."""
        c = list(pts.coords) if hasattr(pts, 'coords') else krzywa(pts, 3.) if gladka else [tuple(q) for q in pts]
        self.lin.append(dict(id=id_, w=w, z=z, p=p, c=c, rys=rys)); return c

    def znak(self, id_, x, y, r=7, w=None, z=8, p=1):
        """Punkt: kąt, guzek, wyrostek, mały otwór (kółko o promieniu r pokazuje się po wybraniu)."""
        self.pkt.append(dict(id=id_, x=round(x, 1), y=round(y, 1), r=r, z=z, p=p, **({'w': w} if w else {}))); return (x, y)

    def zestaw(self, id_, *ids):
        """Struktura bez własnego kształtu, która na tej tablicy = suma innych (np. warstwa, grupa). Rodzic, którego DZIECI są narysowane, nie wymaga wpisu – sumuje się sam."""
        self.zest[id_] = [i for q in ids for i in ([q] if isinstance(q, str) else q)]

    def _srodki(self, id_, w):
        """Miejsca struktur bez osi (obszar, linia, punkt) – dla podpisów."""
        for o in self.obsz:
            if o['id'] == id_ and (w is None or o['w'] == w): yield o['w'], o['g']
        for o in self.lin:
            if o['id'] == id_ and (w is None or o['w'] == w): yield o['w'], LineString(o['c'])
        for o in self.pkt:
            if o['id'] == id_ and (w is None or o.get('w') == w): yield o.get('w'), Point(o['x'], o['y'])

    # ---- napisy
    def podpis(self, id_, x, y, k='l', cel=None, p=1, n=None, w=None):
        """Podpis naczynia: (x, y) – punkt zaczepienia tekstu (pionowo środek), k – tekst: 'l' zaczyna się w x, 'p' kończy się w x, 's' środek;
        cel – punkt na naczyniu, do którego idzie odnośnik (domyślnie najbliższy); p – od którego przybliżenia: 1 od razu, 2 od 1.6×, 3 od 2.9×; n – inna treść niż nazwa z danych."""
        q = [c for c in self.czesci if c['id'] == id_ and (w is None or c['w'] == w)]
        if not q:                                          # obszar, linia, punkt albo rodzic narysowanych części
            D = drzewo(); kto = [id_]; s_ = list(self._srodki(id_, w))
            while not s_ and kto: kto = [c for i in kto for c in self.zest.get(i, D.get(i, {}).get('c', []))]; s_ = [v for i in kto for v in self._srodki(i, w)]
            if not s_: self.bledy.append('podpis: „%s” nie jest narysowane' % id_); return
            pt = Point(cel or (x, y)); ww, G = min(s_, key=lambda v: v[1].distance(pt))
            if cel is None:                                # domyślnie punkt we wnętrzu obszaru, trochę od brzegu bliższego napisowi
                from shapely.ops import nearest_points
                I = G.buffer(-min(9, .3*math.sqrt(G.area))) if G.geom_type.endswith('Polygon') else G; c = nearest_points(G if I.is_empty else I, pt)[0].coords[0]
            else: c = cel if G.geom_type.endswith('Polygon') and G.buffer(1).contains(pt) else G.interpolate(G.project(pt)).coords[0] if G.geom_type == 'LineString' else (G.x, G.y) if G.geom_type == 'Point' else None
            if c is None:
                from shapely.ops import nearest_points
                if G.distance(pt) > 12: self.bledy.append('podpis „%s”: cel leży %.0f jedn. poza obszarem' % (id_, G.distance(pt)))
                c = nearest_points(G, pt)[0].coords[0]
            self.podp.append(dict(id=id_, x=round(x), y=round(y), k=k, p=p, c=[round(c[0], 1), round(c[1], 1)], **({'n': n} if n else {}), **({'w': ww} if ww else {}))); return
        pt = cel or (x, y); c = min(q, key=lambda c: self._najbl(c, pt)[1]); cel = c['c'][self._najbl(c, pt)[0]]
        self.podp.append(dict(id=id_, x=round(x), y=round(y), k=k, p=p, c=[round(cel[0], 1), round(cel[1], 1)], **({'n': n} if n else {}), **({'w': c['w']} if c['w'] else {})))

    def napis_tla(self, n, x, y, k='l', cel=None, la=None, p=2):
        """Podpis kości, mięśnia, narządu (dyskretny, szary)."""
        self.tlop.append(dict(n=n, x=round(x), y=round(y), k=k, p=p, **({'la': la} if la else {}), **({'c': [round(cel[0], 1), round(cel[1], 1)]} if cel else {})))

    def przejscie(self, tablica, id_, x, y, kier, n):
        """Naczynie idzie dalej na innej tablicy. (x, y) – miejsce przycisku; kier: 'g','d','l','p' – strzałka; n – nazwa („Przedramię”)."""
        self.prz.append(dict(t=tablica, id=id_, x=round(x), y=round(y), k=kier, n=n))

    # ---- zapis
    def _obrys(self, cz, s0, s1, f=1., przes=0., lo=0., hi=0.):
        """Obrys odcinka [s0, s1]: promień*f, oś przesunięta ku światłu o przes*r; lo/hi – skrócenie na końcach."""
        s = cz['s']; idx = [i for i in range(len(s)) if s0+lo <= s[i] <= s1-hi]
        if len(idx) < 2: return Polygon()
        c = cz['c']; C, Rr = [], []
        for i in idx:
            a, b = c[max(0, i-1)], c[min(len(c)-1, i+1)]; l = math.dist(a, b) or 1; nx, ny = -(b[1]-a[1])/l, (b[0]-a[0])/l
            q = (nx*LX+ny*LY)*cz['r'][i]*przes; C.append((c[i][0]+nx*q, c[i][1]+ny*q))
            e = 1.
            if przes and f < .5: e = min(1, (s[i]-s0-lo)/(3*cz['r'][i]+2)+.05, (s1-hi-s[i])/(4*cz['r'][i]+2)+.05)
            Rr.append(cz['r'][i]*f*e)
        # rzadsze próbki dla grubych i prostych odcinków
        return pas(C, Rr)

    def zapisz(self):
        global _wczytane
        if _wczytane is not None: _wczytane.append(self); return      # tablica tylko wczytywana przez zyly()
        cz = self.czesci; D = drzewo(); nacz = []
        for i, k in enumerate(cz): k['i'] = i
        for k in cz:
            if k['kon'] == 'kolko':
                (x, y), r = k['c'][0], float(k['r'][0]); n = dict(id=k['id'], z=k['z'], os=[x, y, x+.2, y], r=[r, r], L=0, d=_d(Point(x, y).buffer(r, 16)), m=_d(Point(x, y).buffer(r*.86, 16)), l='', pr=[[x, y, r, 0, 1]])
                for q in 'gpw':
                    if k[q] not in (None, 0) and not (q == 'p' and k[q] == 1): n[q] = k[q]
                if k['u'] != 'a': n['u'] = k['u']
                if k['tlo']: n['t'] = 1
                nacz.append(n); continue
            if k['kon'] == 'siec':
                f_ = lambda f, prz=0.: unary_union([pas([(x+LX*prz*q, y+LY*prz*q) for x, y in c], [q*f]*len(c)) for c, q in k['siec']]); za = lambda g, q: g.buffer(q, 4).buffer(-q, 4); rz = float(k['r'][0]); d0, d1, d2 = za(f_(1.), rz*1.5), za(f_(.76, .14), rz*1.4), f_(.26, .40); zc = Polygon()
                if k['pod'] is not None: zc = d0.intersection(k['pod']); d0, d1, d2 = (q.difference(k['pod']) for q in (d0, d1, d2))
                pl = k['pole'].buffer(2).simplify(2.5); n = dict(id=k['id'], z=k['z'], os=[round(v, 1) for q in LineString(k['c']).simplify(.8).coords for v in q], r=[round(float(k['r'][0]), 1)]*2, L=round(k['s'][-1]), d=_d(d0, .2), m=_d(d1, .24), l=_d(d2, .3),
                    pl=[[round(v) for q in list(a.exterior.coords)[:-1] for v in q] for a in (pl.geoms if hasattr(pl, 'geoms') else [pl])])
                if not zc.is_empty: n['c'] = _d(zc, .25)
                for q in 'gpw':
                    if k[q] not in (None, 0) and not (q == 'p' and k[q] == 1): n[q] = k[q]
                if k['u'] != 'a': n['u'] = k['u']
                if k['tlo']: n['t'] = 1
                if 'od' in k: n['od'] = [k['od'][0]['i'], round(k['od'][1])]
                nacz.append({a: b for a, b in n.items() if b != ''}); continue
            L = k['s'][-1]; zk = sorted(k['zk']); wid = []; s0 = 0.
            for a, b in zk:
                if a-s0 > 1: wid.append((s0, a))
                s0 = b
            if L-s0 > 1: wid.append((s0, L))
            r0 = k['r'][0]
            d0 = unary_union([self._obrys(k, a, b) for a, b in wid]) if wid else Polygon()
            d1 = unary_union([self._obrys(k, a, b, .80, .17) for a, b in wid]) if wid else Polygon()
            pn = k['od'][0]['r'][min(range(len(k['od'][0]['s'])), key=lambda j: abs(k['od'][0]['s'][j]-k['od'][1]))] if 'od' in k else 0
            d2 = unary_union([self._obrys(k, a, b, .30, .42, lo=(pn*1.15 if a == 0 else k['r'][0]*.3), hi=k['r'][-1]*.6) for a, b in wid]) if wid else Polygon()
            zc = unary_union([self._obrys(k, a, b, .92) for a, b in zk]) if zk else Polygon()
            if k['pod'] is not None:
                zc = unary_union([zc, d0.intersection(k['pod'])]); d0, d1, d2 = (q.difference(k['pod']) for q in (d0, d1, d2))
            os_ = LineString(k['c']).simplify(.5)
            if float(k['r'].max()) < 1.35: d1 = d2 = Polygon()      # gałązki: bez światła, lżejszy plik
            n = dict(id=k['id'], z=k['z'], os=[round(v, 1) if v % 1 else int(v) for q in os_.coords for v in q],
                     r=[round(float(k['r'][len(k['r'])//2]), 1), round(float(k['r'][-1]), 1)], L=round(L), d=_d(d0, .15), m=_d(d1, .2), l=_d(d2, .24))
            for q in 'ml':
                if not n[q]: del n[q]
            if not zc.is_empty: n['c'] = _d(zc, .22)
            for q in 'gpw':
                if k[q] not in (None, 0) and not (q == 'p' and k[q] == 1): n[q] = k[q]
            if k['u'] != 'a': n['u'] = k['u']
            if k['tlo']: n['t'] = 1
            if 'od' in k: n['od'] = [k['od'][0]['i'], round(k['od'][1])]
            if 'do' in k: n['do'] = [k['do'][0]['i'], round(k['do'][1])]
            pr = []
            for kt, j, jj in ((k['pocz'], 0, min(4, len(k['c'])-1)), (k['kon'], -1, -min(5, len(k['c'])))):
                if kt == 'przeciety':
                    a, b = k['c'][j], k['c'][jj]; pr.append([round(a[0], 1), round(a[1], 1), round(float(k['r'][j]), 1), round(math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])))])
            if pr: n['pr'] = pr
            nacz.append(n)
        out = dict(v=1, id=self.id, n=self.n, okolica=self.okolica, w=1000, h=self.h, skad=self.skad,
                   tlo=['%s.tlo-1000.webp' % self.id, '%s.tlo-2000.webp' % self.id], widoki=self.wid, nacz=nacz, podp=self.podp, tlop=self.tlop, przej=self.prz)
        if self.la: out['la'] = self.la
        if self.uklad != 't': out['uklad'] = self.uklad
        bez = lambda o: {k: v for k, v in o.items() if v is not None and not (k == 'p' and v == 1)}
        if self.obsz: out['obsz'] = [bez(dict(id=o['id'], z=o['z'], p=o['p'], w=o['w'], b=[round(v) for v in o['g'].bounds], a=round(o['g'].area), d=_d(o['g'], .25))) for o in self.obsz]
        if self.lin: out['lin'] = [bez(dict(id=o['id'], z=o['z'], p=o['p'], w=o['w'], rys=o['rys'], os=[round(v, 1) for q in LineString(o['c']).simplify(.4).coords for v in q])) for o in self.lin]
        if self.pkt: out['pkt'] = [bez(o) for o in self.pkt]
        if self.zest: out['zest'] = self.zest
        for k in cz+self.obsz+self.lin+self.pkt+[dict(id=i) for q in self.zest.items() for i in [q[0]]+q[1]]:
            if k['id'] not in D: self.bledy.append('nieznane id: '+k['id'])
        im = self.id+KONC[self.uklad]; p = '%s/tablice/%s.json' % (A, im)
        json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        print('  %s.json: %d KB, części naczyń: %d, id: %d%s' % (im, os.path.getsize(p)//1024, len(nacz), len({k['id'] for k in cz}), ', obszarów %d, linii %d, punktów %d' % (len(self.obsz), len(self.lin), len(self.pkt)) if self.uklad == 'o' or self.obsz else ''))
        for b in self.bledy: print('  BŁĄD', b)
        json.dump(self.bledy, open('%s/tablice/%s.bledy.json' % (A, im), 'w'), ensure_ascii=False)
        return out

# ---------------------------------------------------------------- żyły na podkładzie gotowej tablicy tętnic
_wczytane = None
def zyly(tablica, n=None):
    """Nowa warstwa żył dla istniejącej tablicy: wczytuje A/src/<tablica>.py (bez malowania i zapisu) i zwraca Tablica(uklad='z') z tym samym rozmiarem i ujęciami.
    Z.m – moduł tamtego skryptu (kształty Z.m.K, układy współrzędnych, stałe), Z.tet – jego Tablica tętnic: Z.tet.os('t-lokciowa', w='dlon')[0] = część z osią."""
    global _wczytane
    import importlib.util, contextlib, io
    arg = list(sys.argv); sys.argv = [arg[0], '--naczynia']; _wczytane = []; sys.path[:0] = [A+'/src']
    try:
        sp = importlib.util.spec_from_file_location('tab_'+tablica.replace('-', '_'), '%s/src/%s.py' % (A, tablica)); m = importlib.util.module_from_spec(sp)
        # skrypt mógł zrobić „from atlaslib import *” – to ten sam moduł, więc zapisz() trafia tutaj
        with contextlib.redirect_stdout(io.StringIO()):
            sp.loader.exec_module(m)
            if not _wczytane:
                m.podklad(); T = m.naczynia(); _wczytane = [T[0] if isinstance(T, tuple) else T]
        T = _wczytane[0]
    finally: sys.argv = arg; _wczytane = None
    Z = Tablica(T.id, n or T.n, T.h, T.okolica, T.la, T.skad, uklad='z'); Z.wid = [dict(q) for q in T.wid]; Z.m, Z.tet = m, T
    return Z
