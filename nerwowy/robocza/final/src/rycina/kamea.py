"""Kamea: rysunek anatomiczny jako biały relief w mlecznym szkle na ametyście.

Rysunek to mapa wysokości złożona z kilku rodzajów klocków (płytka, poduszka, rurka, kulka, rowek, dołek, zakręty). Tam, gdzie biała
warstwa jest cienka, prześwituje fiolet podłoża – jak w szkle kameowym. Wynik jest przezroczysty; owal z porcelanowym rantem dokłada znaki.py.
Rysunki są w znaki.py; ten plik niczego nie zapisuje. Potrzebne: numpy, scipy, numba, pillow.
"""
import numpy as np
from numba import njit
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter, distance_transform_edt
from scipy.interpolate import splprep, splev

SZER, WYS, NAD = 400, 320, 3          # jednostki rysunku i nadpróbkowanie


@njit(cache=True)
def _stempel(H, xs, ys, rs, wys, baza, profil):
    """Rurka jako ciąg kółek; zostaje najwyższa wartość. profil 0 – półkole, 1 – spłaszczona, 2 – ostry grzbiet."""
    h, w = H.shape
    for i in range(len(xs)):
        r = rs[i]
        if r <= .05: continue
        x0, x1 = max(0, int(xs[i] - r - 1)), min(w - 1, int(xs[i] + r + 2)); y0, y1 = max(0, int(ys[i] - r - 1)), min(h - 1, int(ys[i] + r + 2))
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                d = ((x + .5 - xs[i])**2 + (y + .5 - ys[i])**2)/(r*r)
                if d >= 1: continue
                if profil == 0: v = np.sqrt(1 - d)
                elif profil == 1: v = min(1.0, 1.35*np.sqrt(1 - d))
                else: v = 1 - np.sqrt(d)
                v = baza[i] + wys[i]*v
                if v > H[y, x]: H[y, x] = v


def gladko(pkt, n=None, zamknij=False, s=0):
    """Gładka krzywa przez punkty."""
    p = np.array(pkt, float)
    if len(p) == 2 and not zamknij: return np.linspace(p[0], p[1], n or 60)
    if zamknij: p = np.vstack([p, p[:1]])
    k = min(3, len(p) - 1); tck, _ = splprep(p.T, s=s, per=zamknij, k=k)
    dl = np.linalg.norm(np.diff(p, axis=0), axis=1).sum(); n = n or max(24, int(dl*1.6))
    return np.array(splev(np.linspace(0, 1, n), tck)).T


def luk(x, y, rx, ry, a0, a1, n=80, obrot=0):
    t = np.radians(np.linspace(a0, a1, n)); c, s = np.cos(np.radians(obrot)), np.sin(np.radians(obrot)); px, py = rx*np.cos(t), ry*np.sin(t)
    return np.stack([x + px*c - py*s, y + px*s + py*c], 1)


def elipsa(x, y, rx, ry, obrot=0, n=120): return luk(x, y, rx, ry, 0, 360, n + 1, obrot)[:-1]


def odbij(p, os=200):
    """Lustrzane odbicie krzywej względem pionowej osi (kolejność punktów odwrócona, żeby dało się skleić obrys)."""
    p = np.array(p, float).copy(); p[:, 0] = 2*os - p[:, 0]; return p[::-1]


class Kamea:
    def __init__(self, szer=SZER, wys=WYS, nad=NAD, ziarno=1, skala=1.0, srodek=None, kat=0):
        """skala, srodek, kat – cały rysunek można zmniejszyć, przesunąć albo obrócić bez poprawiania punktów."""
        self.w, self.h, self.k, self.s = szer, wys, nad, skala; self.sr = np.array([szer/2, wys/2]); self.do = self.sr if srodek is None else np.array(srodek, float); c, s = np.cos(np.radians(kat)), np.sin(np.radians(kat)); self.ob = np.array([[c, s], [-s, c]]); self.H = np.zeros((wys*nad, szer*nad)); self.los = np.random.default_rng(ziarno)

    # ---- pomocnicze
    def _sk(self, p): return (np.asarray(p, float) - self.sr) @ self.ob*self.s + self.do

    def _okno(self, pkt, zapas):
        p = np.asarray(pkt); k = self.k; x0, y0 = np.floor((p.min(0) - zapas)*k).astype(int); x1, y1 = np.ceil((p.max(0) + zapas)*k).astype(int)
        zakres = lambda a, b, n: slice(min(max(0, a), n - 2), max(min(max(0, a), n - 2) + 2, min(n, b)))      # nigdy pusty, nawet gdy rysunek wychodzi poza kadr
        return zakres(y0, y1, self.h*k), zakres(x0, x1, self.w*k)

    def maska(self, pkt, *dziury):
        im = Image.new('L', (self.w*self.k*2, self.h*self.k*2)); d = ImageDraw.Draw(im); z = self.k*2
        d.polygon([tuple(q) for q in (np.array(pkt)*z).tolist()], fill=255)
        for o in dziury: d.polygon([tuple(q) for q in (np.array(o)*z).tolist()], fill=0)
        return np.asarray(im.resize((self.w*self.k, self.h*self.k), Image.BOX), float)/255

    def _sciezka(self, pkt, r, gladka=True):
        p = self._sk(gladko(pkt) if gladka else np.array(pkt, float))
        d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; n = max(4, int(d[-1]*self.k*.9)); q = np.linspace(0, d[-1], n)
        xs, ys = np.interp(q, d, p[:, 0])*self.k, np.interp(q, d, p[:, 1])*self.k; t = q/max(d[-1], 1e-6)
        r = np.atleast_1d(np.array(r, float))*self.s; rs = np.interp(t, np.linspace(0, 1, len(r)), r)*self.k if len(r) > 1 else np.full(n, r[0]*self.k)
        return xs, ys, rs, t

    # ---- klocki, które dokładają wysokość
    def _brylka(self, pkt, gladka, dziury, dodaj, f):
        p = self._sk(gladko(pkt, zamknij=True) if gladka else np.array(pkt, float)); o = self._okno(p, 2); m = self.maska(p, *[self._sk(q) for q in dziury])[o]
        d = distance_transform_edt(np.pad(m > .5, 1))[1:-1, 1:-1]/self.k/self.s; v = f(d, m)*np.clip(m, 0, 1)
        self.H[o] = self.H[o] + v if dodaj else np.maximum(self.H[o], v); return self

    def plytka(self, pkt, wys, faza=5, *dziury, gladka=True, dodaj=False):
        """Płaska płytka ze ściętym brzegiem. dodaj=True: kładzie się na tym, co już jest."""
        return self._brylka(pkt, gladka, dziury, dodaj, lambda d, m: np.sqrt(np.clip(1 - (1 - np.clip(d/faza, 0, 1))**2, 0, 1))*wys)

    def poduszka(self, pkt, wys, moc=.5, gladka=True, dodaj=False, baza=0):
        """Wypukła jak poduszka: najwyższa w środku."""
        return self._brylka(pkt, gladka, (), dodaj, lambda d, m: np.where(m > .02, baza + wys*np.clip(1 - (1 - d/(d.max() or 1))**2, 0, 1)**moc, 0))

    def rurka(self, pkt, r, wys=.6, baza=.2, gladka=True, profil=0):
        xs, ys, rs, t = self._sciezka(pkt, r, gladka); w = np.interp(t, np.linspace(0, 1, np.size(wys)), np.atleast_1d(np.array(wys, float))); b = np.interp(t, np.linspace(0, 1, np.size(baza)), np.atleast_1d(np.array(baza, float)))
        _stempel(self.H, xs, ys, rs, w, b, profil); return self

    def rurki(self, lista, r, wys=.6, baza=.2, **o):
        for p in lista: self.rurka(p, r, wys, baza, **o)
        return self

    def kulka(self, x, y, r, wys=.6, baza=.2, profil=0):
        k = self.k; x, y = self._sk((x, y)); _stempel(self.H, np.array([x*k]), np.array([y*k]), np.array([r*k*self.s]), np.array([float(wys)]), np.array([float(baza)]), profil); return self

    def nerw(self, pkt, r, n=3, wys=.62, baza=.22, rysa=.26, rozchyl=0):
        """Nerw: rurka z podłużnymi rysami pęczków."""
        self.rurka(pkt, r, wys, baza, profil=1); p = gladko(pkt); q = np.gradient(p, axis=0); q /= np.linalg.norm(q, axis=1)[:, None] + 1e-9; N = np.stack([-q[:, 1], q[:, 0]], 1)
        R = np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, np.size(r)), np.atleast_1d(np.array(r, float)))[:, None]
        for i in range(n): self.rowek(p + N*R*((i + 1)/(n + 1)*2 - 1)*.92, max(.55, float(np.mean(r))*.09), rysa, gladka=False)
        return self

    # ---- klocki, które zdejmują
    def rowek(self, pkt, r, gleb=.3, gladka=True):
        """Rysa."""
        xs, ys, rs, t = self._sciezka(pkt, r, gladka); g = np.interp(t, np.linspace(0, 1, np.size(gleb)), np.atleast_1d(np.array(gleb, float)))
        o = self._okno(np.stack([xs, ys], 1)/self.k, float(np.max(r))*self.s + 1); D = np.zeros((o[0].stop - o[0].start, o[1].stop - o[1].start)); _stempel(D, xs - o[1].start, ys - o[0].start, rs, g, g*0, 0)
        self.H[o] = np.maximum(0, self.H[o] - D); return self

    def rowki(self, lista, r, gleb=.3, **o):
        for p in lista: self.rowek(p, r, gleb, **o)
        return self

    def dolek(self, x, y, r, gleb=.3): return self.rowek([(x - .01, y), (x + .01, y)], r, gleb, gladka=False)

    def wytnij(self, pkt, gladka=True, faza=3):
        p = self._sk(gladko(pkt, zamknij=True) if gladka else np.array(pkt, float)); m = self.maska(p); d = distance_transform_edt(m < .5)/self.k/self.s
        self.H = self.H*np.clip(d/faza, 0, 1)**.5*(m < .5); return self

    def zakrety(self, brzeg, bruzdy, wys=.8, baza=.18, r=13, szer=1.1, moc=.5):
        """Zakręty mózgu: powierzchnia między bruzdami wypiętrza się jak wałeczki. bruzdy – krzywe."""
        k = self.k; p = self._sk(gladko(brzeg, zamknij=True) if len(brzeg) < 120 else np.array(brzeg, float)); m = self.maska(p); L = np.zeros_like(self.H)
        for b in bruzdy:
            xs, ys, rs, t = self._sciezka(b, [szer, szer, szer*.5]); _stempel(L, xs, ys, rs, np.ones(len(xs)), np.zeros(len(xs)), 1)
        d = distance_transform_edt((m > .5) & (L < .05))/k/self.s; v = np.clip(1 - (1 - np.clip(d/r, 0, 1))**2, 0, 1)**moc
        self.H = np.maximum(self.H, np.where(m > .02, baza + wys*v, 0)*np.clip(m, 0, 1)); return self

    def odleglosc(self, krzywe, r=1.0, gladka=False):
        """Odległość (w jednostkach rysunku) od narysowanych krzywych – do płytek, które otulają gałęzie."""
        L = np.zeros_like(self.H)
        for q in krzywe: xs, ys, rs, t = self._sciezka(q, r, gladka); _stempel(L, xs, ys, rs, np.ones(len(xs)), np.zeros(len(xs)), 1)
        return distance_transform_edt(L < .5)/self.k/self.s

    def przygas(self, jasne, ile=.42):
        """Zostawia pełny relief tylko w podanym obszarze; reszta jest niższa, więc bardziej fioletowa."""
        m = gaussian_filter(self.maska(self._sk(gladko(jasne, zamknij=True))), 1.2*self.k); self.H = self.H*(ile + (1 - ile)*m); return self

    def napis(self, tekst, x, y, rozm, wys=.6, baza=.4, faza=4, grub=560, plik=None):
        """Litery w reliefie, krojem strony (Ysabeau). x, y – środek napisu, rozm – wysokość wielkich liter."""
        f = _kroj(plik, round(rozm*1.44*self.k*self.s), grub); im = Image.new('L', (self.w*self.k, self.h*self.k)); d = ImageDraw.Draw(im); x, y = self._sk((x, y))*self.k
        d.text((x, y), tekst, font=f, fill=255, anchor='mm'); m = np.asarray(im, float)/255; e = distance_transform_edt(m > .5)/self.k/self.s
        self.H = np.maximum(self.H, np.where(m > .02, baza + wys*np.sqrt(np.clip(1 - (1 - np.clip(e/faza, 0, 1))**2, 0, 1)), 0)*m); return self

    # ---- światło
    def obraz(self, rozm=1.0, cien=.40, stromo=2.0, gladz=.55, biel=0):
        """Obraz RGBA w rozmiarze rysunku × rozm. biel – o ile rozjaśnić cienie (0–1; na jasnym podłożu)."""
        k = self.k; H = gaussian_filter(self.H, gladz*k); gy, gx = np.gradient(H*stromo*13*k/3); nz = 1/np.sqrt(1 + gx*gx + gy*gy); nx, ny = -gx*nz, -gy*nz
        L = np.array([-.52, -.68, .52]); L /= np.linalg.norm(L); dyf = np.clip(nx*L[0] + ny*L[1] + nz*L[2], 0, 1)/L[2]             # 1 = płasko
        hx, hy, hz = L[0], L[1], L[2] + 1; hn = np.sqrt(hx*hx + hy*hy + hz*hz); poly = np.clip((nx*hx + ny*hy + nz*hz)/hn, 0, 1)**30
        zagl = np.clip(gaussian_filter(H, 3.0*k) - H, 0, .5); szer = np.clip(gaussian_filter(H, 9*k) - H, 0, .4)                    # zagłębienia są ciemniejsze
        gr = np.clip(H, 0, 1.1); krycie = 1 - np.exp(-3.7*gr)                                                                      # cienka warstwa przepuszcza fiolet
        jas = np.clip(.20 + .50*np.clip(dyf, 0, 1.55)**1.1 + .20*np.clip(gr, 0, 1) - zagl*1.4 - szer*.45 + poly*.10, 0, 1); jas = jas + (1 - jas)*biel
        SK = np.array([[0, 70, 46, 120], [.28, 124, 100, 180], [.50, 178, 158, 217], [.70, 219, 208, 239], [.84, 241, 235, 250], [.95, 253, 251, 255], [1, 255, 255, 255]], float)
        rgb = np.dstack([np.interp(jas, SK[:, 0], SK[:, i]) for i in (1, 2, 3)]); al = np.clip(gaussian_filter((self.H > .012).astype(float), .45*k), 0, 1)*np.clip(krycie*1.03, 0, 1)
        c = np.roll(gaussian_filter((self.H > .05)*np.clip(self.H*1.6, 0, 1), 3.0*k), (int(3.2*k), int(2.0*k)), (0, 1)); ca = np.clip(c*cien*1.5, 0, cien)*(1 - al)
        A = al + ca; rgb = (rgb*al[..., None] + np.array([44, 24, 88])*ca[..., None])/np.maximum(A, 1e-4)[..., None]; pre = np.dstack([rgb*A[..., None], A*255])
        rs = (round(self.w*rozm), round(self.h*rozm)); a = np.dstack([np.asarray(Image.fromarray(np.clip(pre[..., i], 0, 255).astype(np.float32)).resize(rs, Image.LANCZOS)) for i in range(4)])
        al = np.clip(a[..., 3:4], 0, 255); return Image.fromarray(np.dstack([np.clip(a[..., :3]*255/np.maximum(al, 1), 0, 255), al]).round().astype(np.uint8), 'RGBA')


def _kroj(plik, rozm, grub):
    import io, os; from fontTools.ttLib import TTFont; from PIL import ImageFont
    plik = plik or os.path.join(os.path.dirname(os.path.abspath(__file__)), '../kroje/Ysabeau-latin.woff2')
    if plik not in _KROJE: b = io.BytesIO(); f = TTFont(plik); f.flavor = None; f.save(b); _KROJE[plik] = b.getvalue()
    k = ImageFont.truetype(io.BytesIO(_KROJE[plik]), rozm); k.set_variation_by_axes([grub]); return k
_KROJE = {}


def podloze(szer, wys, jasny=(172, 149, 217), ciemny=(126, 97, 183)):
    """Podgląd owalu, taki jak robi go CSS."""
    y, x = np.mgrid[0:wys*3, 0:szer*3]/3.0; e = np.hypot((x - szer/2)/(szer/2), (y - wys/2)/(wys/2)); t = np.clip((x/szer + y/wys)/2, 0, 1)[..., None]
    rgb = np.array(jasny)*(1 - t) + np.array(ciemny)*t; a = np.clip((1 - e)*min(szer, wys)*1.5 + .5, 0, 1)*255
    return Image.fromarray(np.dstack([rgb, a]).round().astype(np.uint8), 'RGBA').resize((szer, wys), Image.LANCZOS)
