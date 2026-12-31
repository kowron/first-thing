#!/usr/bin/env python3
"""MALARZ: zamienia kształty z pliku danych na obraz prawdziwej tkanki (WIZJA.md, p. 20). Woła go podklady.mjs; autor schematu nie musi tu zaglądać.

  python3 malarz.py zadania.json      # [{ do, px, granice: [x0, y0, x1, y1], ziarno, warstwy: [{ m, k, o }] }]   m – tkanka z TKANKI, k – [[[x, y], …], …] obwody (parzysto-nieparzyste), o – opcje

Każda warstwa daje barwę, wypukłość i połysk; na końcu jedno światło z góry z lewej pada na cały preparat. Nie ma tu żadnych obrazów z zewnątrz: tekstury są liczone."""
import io, json, sys, time, zlib
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from numba import njit, prange

def rgb(h): return np.array([int(h[i:i+2], 16) for i in (1, 3, 5)], 'f4')/255
gauss = lambda a, s: nd.gaussian_filter(a, s) if np.max(s) > .05 else a


@njit(parallel=True, fastmath=True, cache=True)
def _smugi(sz, dx, dy, kroki, h):
    """szum rozciągnięty wzdłuż kierunku – włókna"""
    H, W = sz.shape; o = np.zeros_like(sz)
    for y in prange(H):
        for x in range(W):
            s = sz[y, x]; n = 1.
            for zn in (1., -1.):
                fx, fy, px, py = float(x), float(y), zn*dx[y, x], zn*dy[y, x]
                for i in range(kroki):
                    ix, iy = int(fx+.5), int(fy+.5)
                    if ix < 0 or iy < 0 or ix >= W or iy >= H: break
                    a, b = dx[iy, ix], dy[iy, ix]
                    if a*px+b*py < 0: a, b = -a, -b
                    px, py = a, b; fx += h*a; fy += h*b; jx, jy = int(fx), int(fy)
                    if jx < 0 or jy < 0 or jx >= W-1 or jy >= H-1: break
                    u, v = fx-jx, fy-jy; g = 1-(i/kroki)**2
                    s += g*((sz[jy, jx]*(1-u)+sz[jy, jx+1]*u)*(1-v)+(sz[jy+1, jx]*(1-u)+sz[jy+1, jx+1]*u)*v); n += g
            o[y, x] = s/n
    return o


class Pole:
    """wycinek obrazu, na którym maluje się jedną warstwę; długości w jednostkach rysunku"""
    def __init__(s, ob, sl, maska, rng, o): s.ob, s.sl, s.m, s.rng, s.o, s.px, s.ks = ob, sl, maska, rng, o, ob.px, maska.shape; s.gr = o.get('gran', 1); s._d = s._z = None
    @property
    def d(s):
        """odległość od brzegu w głąb"""
        if s._d is None: s._d = nd.distance_transform_edt(np.pad(s.m > .5, 1))[1:-1, 1:-1].astype('f4')/s.px
        return s._d
    def szum(s, wiel, wiel2=None):
        """gładki szum o plamkach tej wielkości, odchylenie 1"""
        k = max(.6, wiel*s.gr*s.px/2.2); z = max(1, int(k)); m = [int(np.ceil(t/z))+8 for t in s.ks]; a = gauss(s.rng.standard_normal(m).astype('f4'), k/z)
        if z > 1: a = nd.zoom(a, z, order=1)
        a = a[4:4+s.ks[0], 4:4+s.ks[1]]; return (a-a.mean())/max(a.std(), 1e-6)
    def kier(s, w=None):
        """kierunek włókien: kąt · 'wzdluz' brzegu · 'promien' (od brzegu w głąb) · [x, y] promieniście z punktu · { linie: [[[x, y], …], …] } wzdłuż narysowanych linii"""
        w = s.o.get('wl', 'wzdluz') if w is None else w; k = (json.dumps(w),); H, W = s.ks
        if s._z and s._z[0] == k: return s._z[1]
        y0, x0 = s.sl[0].start, s.sl[1].start; X = (np.arange(W, dtype='f4')[None]+x0)/s.px+s.ob.x0; Y = (np.arange(H, dtype='f4')[:, None]+y0)/s.px+s.ob.y0
        if isinstance(w, (int, float)): kt = np.full(s.ks, np.deg2rad(w), 'f4')
        elif isinstance(w, list): kt = np.arctan2(Y-w[1], X-w[0])*np.ones(s.ks, 'f4')
        elif isinstance(w, dict):
            P, T = [], []
            for L in w['linie']:
                L = np.asarray(L, 'f4'); q = np.concatenate([np.linspace(a, b, max(2, int(np.hypot(*(b-a))/2)))[:-1] for a, b in zip(L[:-1], L[1:])]+[L[-1:]]); t = np.gradient(q, axis=0); P.append(q); T.append(t/np.maximum(np.hypot(*t.T), 1e-6)[:, None])
            P, T = np.concatenate(P), np.concatenate(T); c = 4; XX, YY = np.broadcast_to(X, s.ks)[::c, ::c], np.broadcast_to(Y, s.ks)[::c, ::c]; dd, ii = cKDTree(P).query(np.stack([XX, YY], -1), k=min(24, len(P))); g = 1/(dd+1.5)**2; a = T[ii]; C, S = (g*(a[..., 0]**2-a[..., 1]**2)).sum(-1), (g*2*a[..., 0]*a[..., 1]).sum(-1); kt = np.arctan2(*[nd.zoom(gauss(v, 1.5), c, order=1)[:H, :W] for v in (S, C)])/2; kt = np.pad(kt, [(0, H-kt.shape[0]), (0, W-kt.shape[1])], mode='edge')
        else:
            q = gauss(np.where(s.m > .5, s.d, -nd.distance_transform_edt(s.m <= .5)/s.px).astype('f4'), 2.2*s.px); gy, gx = np.gradient(q); C, S = gx*gx-gy*gy, 2*gx*gy; n = np.maximum(np.hypot(C, S), 1e-9); C, S = gauss(C/n, 2.5*s.px), gauss(S/n, 2.5*s.px); kt = np.arctan2(S, C)/2+(np.pi/2 if w == 'wzdluz' else 0)
        kt = kt+np.deg2rad(s.o.get('chwiej', 5))*s.szum(14/s.gr); r = np.cos(kt).astype('f4'), np.sin(kt).astype('f4'); s._z = k, r; return r
    def neurony(s, c, gest):
        """rozrzucone ciała komórek z krótkimi wypustkami – jądro pod lupą"""
        H, W = s.ks; N = 3; im = Image.new('L', (W*N, H*N)); dr = ImageDraw.Draw(im); K = np.argwhere(gauss((s.m > .5).astype('f4'), 1.2*s.px) > .8); wl = s.o.get('neuron', .75)*s.px*N; ile = int(len(K)/s.px**2*gest*.02)
        zaj = []
        for y, x in K[s.rng.integers(0, max(1, len(K)), ile*3)] if len(K) else []:
            if len(zaj) >= ile: break
            if any((y-a)**2+(x-b)**2 < (3.1*wl/N)**2 for a, b in zaj): continue
            zaj.append((y, x)); r = wl*s.rng.uniform(.75, 1.25); n = int(s.rng.integers(4, 7)); a0 = s.rng.uniform(0, 6.28); P = []
            for k in range(2*n): q = r*(s.rng.uniform(1.15, 2.) if k % 2 == 0 else .72); a = a0+np.pi*k/n+s.rng.uniform(-.15, .15); P.append((x*N+q*np.cos(a), y*N+q*np.sin(a)))
            dr.polygon(P, fill=int(s.rng.uniform(150, 235)))
        m = gauss(np.asarray(im.resize((W, H), Image.BOX), 'f4')/255, .16*s.px); return mieszaj(c, rgb(s.o.get('neuron_barwa', '#6E4238')), m*.58)
    def wlokna(s, grub, dl, w=None):
        """włókna o tej grubości i długości"""
        dx, dy = s.kier(w); kr = 26; a = _smugi(s.szum(grub), dx, dy, kr, max(.7, dl*s.gr*s.px/kr)); return (a-a.mean())/max(a.std(), 1e-6)
    def komorki(s, wiel, nier=.8, w=None, splaszcz=1):
        """wielokąty: (odległość od środka, odległość od granicy, numer), w jednostkach wielkości komórki"""
        g = wiel*s.gr*s.px; H, W = s.ks; Y, X = np.mgrid[:H, :W].astype('f4')
        if splaszcz != 1: a = np.deg2rad(w or 0); X, Y = X*np.cos(a)+Y*np.sin(a), (-X*np.sin(a)+Y*np.cos(a))*splaszcz
        fx, fy = s.szum(wiel*1.2)*g*.10, s.szum(wiel*1.2)*g*.10; X, Y = X+fx, Y+fy; a, b = np.arange(X.min()-2*g, X.max()+2*g, g), np.arange(Y.min()-2*g, Y.max()+2*g, g*.87); A, B = np.meshgrid(a, b); A = A+(np.arange(len(b))%2)[:, None]*g/2; P = np.stack([A, B], -1).reshape(-1, 2)+s.rng.uniform(-.5, .5, (A.size, 2))*g*nier; d, i = cKDTree(P).query(np.stack([X, Y], -1), k=2, workers=-1)
        return (d[..., 0]/g).astype('f4'), ((d[..., 1]-d[..., 0])/g).astype('f4'), i[..., 0], s.rng.uniform(0, 1, len(P)).astype('f4')


# ——— tkanki: każda zwraca (barwa, wypukłość, połysk) ———
def mieszaj(a, b, t): t = np.clip(t, 0, 1)[..., None]; return a*(1-t)+b*t
def _odcien(k, lum): return k*(1+(lum[..., None]-1)*np.array([.90, 1, 1.10], 'f4'))
def nerwowa(p, kol, wl=.5, ziarno=1., plamy=1., kropki=0., dl=16, grub=1.):
    """istota szara i biała: jedna barwa, ziarno, plamki i mniej lub bardziej widoczne włókna"""
    c = np.ones((*p.ks, 3), 'f4')*rgb(kol); du, sr, dr = p.szum(24), p.szum(6), p.szum(.8); si = p.o.get('sila', 1)*wl; lum = 1+plamy*(.014*du+.013*sr)+ziarno*.013*dr; h = .018*dr*ziarno
    if si: f1, f2 = p.wlokna(.75*grub, dl), p.wlokna(2.1*grub, dl*1.7); lum += si*(.021*f1+.019*f2); h = h+si*(.035*f1+.045*f2)
    if kropki:                                                              # pęczki przecięte w poprzek: jaśniejsze środki, ciemniejsze przegródki
        a, b, i, los = p.komorki(2.7*p.o.get('peczki', 1)); sz = np.exp(-(b/.2)**2); lum += kropki*(.022*(los[i]-.5)*2-.05*sz+.012); h = h+kropki*.13*np.clip(b*2, 0, 1)
    c = _odcien(c, lum); c = c+((.35*sr+.45*du)*.35)[..., None]*np.array([.012, .000, -.006], 'f4')*plamy
    ne = p.o.get('neurony', 0)
    if ne: c = p.neurony(c, ne)
    return c, h, .5
def kora_(p, kol):
    """kora: jaśniejsza warstwa zewnętrzna, ciemniejszy środek"""
    c, h, g = nerwowa(p, kol, 0); return c*(1+.06*np.exp(-(p.d/1.2)**2)-.03*np.exp(-((p.d-4)/2)**2))[..., None], h, g
def zbilgotna(p, kol, wl=1., grub=1., dl=22, kontr=1., drugi=None, polysk=.6, falist=0, rel=.8):
    """tkanka z wyraźnych włókien: łączna, mięsień wzdłuż, ścięgno, opona"""
    if falist: p.o.setdefault('chwiej', falist)
    kontr = kontr*p.o.get('sila', 1); c = np.ones((*p.ks, 3), 'f4')*rgb(kol); f1, f2, f3 = p.wlokna(.7*grub, dl), p.wlokna(1.9*grub, dl*1.5), p.wlokna(5*grub, dl*2); du = p.szum(26); lum = 1+kontr*wl*(.045*f1+.055*f2+.035*f3)+.02*du+.012*p.szum(.8)
    if drugi: c = mieszaj(c, rgb(drugi), .5-.42*(.5*f2+.6*f3))
    return _odcien(c, lum), rel*wl*(.22*f1+.38*f2+.35*f3), polysk
def zraziki(p, kol, ciemny, wiel=9, polysk=.8, przegr=None, drobne=0, wyp=1.):
    """zraziki: tłuszcz, gruczoł"""
    a, b, i, los = p.komorki(wiel*p.o.get('peczki', 1), .62); t = np.clip(b/.30, 0, 1); w = np.sqrt(np.clip(1-(1-t)**2, 0, 1))*np.sqrt(np.clip(1-(a/.95)**2, 0, 1)); c = mieszaj(rgb(ciemny), rgb(kol), .25+.75*w); c = c*(1+.075*(los[i]-.5)*2+.02*p.szum(1))[..., None]
    if drobne: a2, b2, i2, l2 = p.komorki(wiel*drobne, .9); c = c*(1-.10*np.exp(-(b2/.2)**2)+.05*(l2[i2]-.5))[..., None]; w = w+.25*np.clip(b2*2, 0, 1)
    if przegr: c = mieszaj(c, rgb(przegr), np.exp(-(b/.06)**2)*.5)
    return c, 1.9*w*wiel/9*wyp, polysk
def peczki_(p, kol, ciemny, wiel=8, splaszcz=1, polysk=.6):
    """mięsień albo nerw przecięty w poprzek: pęczki rozdzielone tkanką łączną"""
    a, b, i, los = p.komorki(wiel*p.o.get('peczki', 1), .8, p.o.get('wl') if isinstance(p.o.get('wl'), (int, float)) else 0, splaszcz); a2, b2, i2, l2 = p.komorki(wiel*.19, .9); c = np.ones((*p.ks, 3), 'f4')*rgb(kol); c = c*(1+.10*(los[i]-.5)*2+.09*(l2[i2]-.5)-.10*np.exp(-(b2/.22)**2)+.015*p.szum(18))[..., None]; prz = np.exp(-(b/.085)**2); return mieszaj(c, rgb(ciemny), prz*p.o.get('przegrody', .55)), .10*wiel*np.clip(b/.35, 0, 1), polysk
def gabczasta(p):
    """kość gąbczasta: beleczki i szpik w oczkach"""
    a, b, i, los = p.komorki(6.5*p.o.get('peczki', 1), 1., p.o.get('wl') if isinstance(p.o.get('wl'), (int, float)) else 0, 1.25); g = .17+.05*p.szum(8); be = 1/(1+np.exp((b-g)*26)); sz = mieszaj(rgb('#8C4A3C'), rgb('#B9705A'), .5+.3*p.szum(3)+.5*(los[i]-.5)); gl = np.clip((b-g)*2.2, 0, 1); sz = sz*(1-.30*gl)[..., None]; k = rgb('#EFE2C6')*(1+.03*p.szum(1.1)+.03*p.szum(12))[..., None]; return mieszaj(sz, k, be), 3.2*be, .5
def szklista(p, kol, jasny, warstw=0, polysk=1.):
    """przejrzysta: rogówka, soczewka, ciało szkliste, ciecz"""
    d = p.d; mx = max(float(d.max()), 1e-3); t = np.clip(d/mx, 0, 1); c = mieszaj(rgb(kol), rgb(jasny), t**.7); lum = 1+.010*p.szum(30)
    if warstw: lum = lum+.022*np.sin(d/mx*warstw*np.pi*2+.6*p.szum(20))*(.4+.6*(1-t))
    return c*lum[..., None], 0*d, polysk
def rurka(p, kol, ciemny, polysk=1.3, wl=0, falist=0):
    """naczynie, nerw, włos widziane z boku: okrągły pień"""
    d = p.d; R = gauss(nd.maximum_filter(d, size=max(3, int(2*min(float(d.max()), 14)*p.px)|1)), 1.5*p.px)+1e-3; t = np.clip(d/R, 0, 1); w = np.sqrt(np.clip(1-(1-t)**2, 0, 1)); c = mieszaj(rgb(ciemny), rgb(kol), .15+.85*w); lum = 1+.02*p.szum(9)+.012*p.szum(1); h = w*np.minimum(R, 9)*1.05
    if wl: f = p.wlokna(.8, 20, 'wzdluz'); g = p.wlokna(2.4, 26, 'wzdluz'); lum = lum+wl*(.045*f+.05*g); h = h+wl*(.18*f+.2*g)
    return _odcien(c, lum), h, polysk
def swiatlo(p, dno, sciana, glebia=1., splot=0):
    """wgłębienie: jama, światło przewodu albo naczynia. Dolną ścianę widać w świetle, górna rzuca cień"""
    d = p.d; mx = max(float(d.max()), 1e-3); g = np.gradient(gauss(d, 1.2*p.px)); n = np.maximum(np.hypot(*g), 1e-6); os = np.clip(.42-.62*g[0]/n-.22*g[1]/n, 0, 1); sc = np.exp(-d/max(.8, min(.32*mx, 5))); c = mieszaj(rgb(dno), rgb(sciana), sc*(.10+.90*os)*glebia+.03*p.szum(5)); return c, 0*d, .25
def blona(p, kol, zyly=1.):
    """cienka błona z siatką naczyń (opona miękka, spojówka, tkanka naczyniówkowa)"""
    c, h, g = nerwowa(p, kol, .5, 1, 1.4); a, b, i, l = p.komorki(11, 1.); s = np.exp(-(b/.05)**2)*np.clip(.6+.5*p.szum(9), 0, 1)*zyly; return mieszaj(c, rgb('#A9483E'), .55*s), h+.6*s, .9
def splot_(p):
    """splot naczyniówkowy: kosmki"""
    a, b, i, l = p.komorki(3.6, 1.); a2, b2, i2, l2 = p.komorki(1.5, 1.); w = np.sqrt(np.clip(b*1.5, 0, 1)); c = mieszaj(rgb('#5E2A28'), rgb('#C98378'), .10+.65*w+.35*np.clip(b2, 0, .8)); return c*(1+.10*(l[i]-.5))[..., None], 1.5*w+.5*np.clip(b2*2, 0, 1), 1.4
def naczyniowkowa(p):
    a, b, i, l = p.komorki(3.2, 1.); c = mieszaj(rgb('#4F2A24'), rgb('#93473B'), .30+.5*np.clip(b*1.6, 0, 1)+.12*p.szum(5)); return c, .8*np.clip(b*2, 0, 1), .7
def mozdzek(p):
    """móżdżek na przekroju: gałązki istoty białej (o.galezie: [[punkty, grubość], …]), dookoła każdej kora zwinięta w listki, między listkami szczeliny"""
    H, W = p.ks; y0, x0 = p.sl[0].start, p.sl[1].start; f = lambda q: [((x-p.ob.x0)*p.px-x0, (y-p.ob.y0)*p.px-y0) for x, y in q]; nr = Image.new('I', (W, H), 0); d = ImageDraw.Draw(nr); gr = [0.]; bi = Image.new('L', (W, H), 0); e = ImageDraw.Draw(bi)
    for P, g in sorted(p.o['galezie'], key=lambda q: -q[1]):
        gr.append(g); d.line(f(P), fill=len(gr)-1, width=max(1, int(.5*p.px))); w = max(1, int(round(g*p.px))); e.line(f(P), fill=255, width=w, joint='curve')
        for q in f(P): e.ellipse([q[0]-w/2, q[1]-w/2, q[0]+w/2, q[1]+w/2], fill=255)
    N = np.asarray(nr); bi = gauss(np.asarray(bi, 'f4')/255, .35*p.px); D, ix = nd.distance_transform_edt(N == 0, return_indices=True); N = N[tuple(ix)]; bm = bi > .5; dw = nd.distance_transform_edt(~bm)/p.px
    gx, gy = np.gradient(gauss(dw.astype('f4'), .25*p.px)); grz = np.hypot(gx, gy)*p.px; p.dw = dw; szcz = np.maximum(np.clip((.80-grz)/.45, 0, 1)*np.clip((dw-1.1)/.8, 0, 1), np.clip((dw-p.o.get('kora', 3.1))/.5, 0, 1))                    # grzbiet pola odległości = miejsce, w którym stykają się dwa listki
    zi = 1.25+.18*p.szum(3); mo = np.clip((dw-zi)/.45, 0, 1); c = np.ones((H, W, 3), 'f4')*rgb('#B98C7D'); c = mieszaj(c, rgb('#CFA797'), mo); c = c*(1+.016*p.szum(8)+.02*p.szum(.7))[..., None]; wl = p.wlokna(.5, 12, 'wzdluz') if min(H, W) > 8 else 0; b = rgb('#F6EADC')*(1+.02*wl+.012*p.szum(6))[..., None]; c = mieszaj(c, b, np.clip((bi-.35)/.3, 0, 1)); c = mieszaj(c, rgb('#7A5044'), szcz*.8); return c, .5*bi-1.1*szcz, .5
# preparat mikroskopowy: jądra komórkowe fiołkowe, reszta różowa
def mikro(p, kol, jadro='#7A5785', wiel=5., gest=1., rozm=.26, blony=.25, splaszcz=1., kat=0, slupki=0):
    a, b, i, l = p.komorki(wiel*p.o.get('peczki', 1), .62, p.o.get('wl') if isinstance(p.o.get('wl'), (int, float)) else kat, splaszcz); c = np.ones((*p.ks, 3), 'f4')*rgb(kol); c = c*(1+.03*p.szum(2.2)+.012*p.szum(.7)+.06*(l[i]-.5)-blony*.45*np.exp(-(b/.11)**2))[..., None]; r = rozm*(.8+.4*l[i]); jadro = p.o.get('jadro', jadro); j = 1/(1+np.exp((a-r)*30))*(l[i] < gest); jj = mieszaj(rgb(jadro)*.86, rgb(jadro)*1.14, .5+.4*p.szum(.55)); return mieszaj(c, jj, p.o.get('jadra', .8)*j), .5*j+.25*np.clip(b*2, 0, 1), .15

def komorka(p, kol, jadro='#6A4A74'):
    """pojedyncza komórka: ciało i jedno jądro w najgrubszym miejscu każdego kształtu"""
    d = p.d; e, n = nd.label(d > 0); mx = np.concatenate([[1.], np.atleast_1d(nd.maximum(d, e, np.arange(1, n+1)))]) if n else np.ones(1); R = np.maximum(mx[e], .2); c = np.ones((*p.ks, 3), 'f4')*rgb(kol)*(1+.04*p.szum(1.2)+.02*p.szum(.5))[..., None]; t = d/R; c = mieszaj(c, rgb(kol)*.78, np.exp(-(d/.5)**2)*.7); j = 1/(1+np.exp((.50-t)*18)); jj = mieszaj(rgb(p.o.get('jadro', jadro))*.9, rgb(p.o.get('jadro', jadro))*1.25, np.clip((t-.6)*2, 0, 1)); return mieszaj(c, jj, .85*j), .5*np.minimum(d, 2), .25

def cialo(p, kol):
    """komórka bez jądra: ciemniejsza błona, jaśniejszy środek, drobne ziarno; jądra rysuje się osobno (m-jadro), więc stoją tam, gdzie trzeba"""
    d = p.d; c = np.ones((*p.ks, 3), 'f4')*rgb(kol)*(1+.035*p.szum(1.3)+.025*p.szum(.45)+.02*p.szum(6))[..., None]; c = mieszaj(c, rgb(kol)*.80, np.exp(-(d/.42)**2)*.55); return c, .55*np.minimum(d, 2.2), .22
def jadro_(p, kol):
    """jądro komórkowe: grudki chromatyny, ciemniejsza otoczka, jaśniejszy środek"""
    d = p.d; k = rgb(p.o.get('jadro', kol)); g = p.szum(.42); c = np.ones((*p.ks, 3), 'f4')*k*(1.10+.10*g+.05*p.szum(1.1))[..., None]; c = mieszaj(c, k*.72, np.exp(-(d/.30)**2)*.7); return c, .5*np.minimum(d, 1.4), .2

T = {
    # układ nerwowy
    'biala': (nerwowa, dict(kol='#F8EADD', wl=.75)), 'wlokna': (nerwowa, dict(kol='#F8EDE0', wl=1.35, dl=24)), 'peczek': (nerwowa, dict(kol='#F6EADE', wl=.12, kropki=.8)), 'mieszana': (nerwowa, dict(kol='#DBC6B7', wl=.75, plamy=1.5)), 'siatkowata': (nerwowa, dict(kol='#D3BAAB', wl=.6, plamy=2.2, kropki=.35)),
    'szara': (nerwowa, dict(kol='#BD9B8E', wl=.10, plamy=1.25)), 'szara-jasna': (nerwowa, dict(kol='#CCB0A3', wl=.12, plamy=1.2)), 'galaretowata': (nerwowa, dict(kol='#D8C2B7', wl=.10, ziarno=.6)), 'szara-ruch': (nerwowa, dict(kol='#B48E82', wl=.06, plamy=1.3)), 'szara-czucie': (nerwowa, dict(kol='#AF9C95', wl=.06, plamy=1.3)), 'szara-auto': (nerwowa, dict(kol='#BBA085', wl=.06, plamy=1.3)),
    'czarna': (nerwowa, dict(kol='#5F4C47', wl=.10, plamy=3.2, ziarno=2.4)), 'czerwienne': (nerwowa, dict(kol='#C79C8C', wl=.35, plamy=1.4)), 'sinawe': (nerwowa, dict(kol='#938D9A', wl=0, ziarno=2)), 'kora': (kora_, dict(kol='#BF9C90')), 'splot': (splot_, {}),
    'mozdzek': (mozdzek, {}), 'zwoj': (zraziki, dict(kol='#DDB79E', ciemny='#B98F78', wiel=4, polysk=.5, wyp=.5)), 'nerw': (rurka, dict(kol='#F4E8D2', ciemny='#C4A98C', wl=1.5, polysk=.6)), 'nerw-przekroj': (peczki_, dict(kol='#EAD6B0', ciemny='#FBF3E3', wiel=9)),
    # opony, płyny, jamy
    'twardowka-opona': (zbilgotna, dict(kol='#E2D3C4', kontr=.7)), 'pajecza': (blona, dict(kol='#E8DAD0', zyly=.5)), 'miekka': (blona, dict(kol='#DDB6A8')), 'plyn': (szklista, dict(kol='#A3BAC5', jasny='#BFD0D8', polysk=.45)), 'jama': (swiatlo, dict(dno='#3B2826', sciana='#B58E80')), 'powietrze': (swiatlo, dict(dno='#5A403B', sciana='#D7A698')),
    # naczynia
    'tetnica': (rurka, dict(kol='#C6453B', ciemny='#7E1F1D')), 'zyla': (rurka, dict(kol='#6A7FA8', ciemny='#38466E')), 'chlonne': (rurka, dict(kol='#A9BF8E', ciemny='#6F8757')), 'krew': (swiatlo, dict(dno='#5E1618', sciana='#B84C43')), 'krew-zylna': (swiatlo, dict(dno='#2F2338', sciana='#6D5C86')), 'sciana-tetnicy': (zbilgotna, dict(kol='#D98A78', kontr=.6)), 'sciana-zyly': (zbilgotna, dict(kol='#9BA3BE', kontr=.5)),
    # podpora, ruch, powłoki
    'kosc': (zbilgotna, dict(kol='#EADDC2', kontr=.42, polysk=.35, dl=12)), 'gabczasta': (gabczasta, {}), 'chrzastka': (nerwowa, dict(kol='#D3DCD8', wl=.08, ziarno=.35, plamy=.8)), 'miesien': (zbilgotna, dict(kol='#A9483E', drugi='#C97764', kontr=1.25)), 'miesien-przekroj': (peczki_, dict(kol='#A9524A', ciemny='#D9A495', wiel=5)), 'sciegno': (zbilgotna, dict(kol='#E8E0D2', kontr=.9, polysk=1.)), 'laczna': (zbilgotna, dict(kol='#E6D2C4', kontr=.8, falist=16)), 'powiez': (zbilgotna, dict(kol='#E9E1D6', kontr=.7, polysk=1.)), 'tluszcz': (zraziki, dict(kol='#F1D692', ciemny='#D9AE62', przegr='#F6E6C4', polysk=1.)),
    'skora': (nerwowa, dict(kol='#E2AC90', wl=.05, ziarno=1.4, plamy=1.6)), 'skora-wlasciwa': (zbilgotna, dict(kol='#E2AB9A', drugi='#EDC5B6', kontr=.5, falist=26, dl=14, grub=1.1, polysk=.4, rel=.45)), 'naskorek': (nerwowa, dict(kol='#CF967C', wl=.25, plamy=1.4)), 'rogowa': (zbilgotna, dict(kol='#E9CDB2', kontr=1., dl=14, falist=9)), 'paznokiec': (szklista, dict(kol='#E3B9A6', jasny='#F3DDCF', warstw=2)), 'przewod': (rurka, dict(kol='#D79A85', ciemny='#9A5A49', polysk=.9)), 'mieszek': (rurka, dict(kol='#CF9580', ciemny='#A8695A', polysk=.4)), 'wlos': (rurka, dict(kol='#7A5138', ciemny='#3A2216', wl=.8)),
    'sluz': (nerwowa, dict(kol='#D48D80', wl=.15, plamy=1.8)), 'gruczol': (zraziki, dict(kol='#DDA68C', ciemny='#B5715C', wiel=7, drobne=.3, przegr='#EFD5C6')),
    # oko
    'twardowka': (zbilgotna, dict(kol='#EEE8DC', kontr=.55, polysk=.9)), 'rogowka': (szklista, dict(kol='#B7C8CC', jasny='#DCE7E8', warstw=3)), 'soczewka': (szklista, dict(kol='#CFC19B', jasny='#EFE8CF', warstw=6, polysk=1.6)), 'szkliste': (szklista, dict(kol='#AEBFC0', jasny='#E2EAE7', polysk=.25)), 'ciecz': (szklista, dict(kol='#B2C8D0', jasny='#D6E4E8', polysk=.3)), 'naczyniowka': (naczyniowkowa, {}), 'siatkowka': (nerwowa, dict(kol='#DDB596', wl=.2, plamy=1.4)), 'teczowka': (zbilgotna, dict(kol='#7D5233', drugi='#A97A4C', kontr=1.6)), 'barwnik': (nerwowa, dict(kol='#38251F', wl=0, ziarno=3, plamy=2)),
    # preparat mikroskopowy
    'm-cialo': (cialo, dict(kol='#E6BFC2')), 'm-jadro': (jadro_, dict(kol='#75568A')),
    'm-nablonek': (mikro, dict(kol='#E7B9BC')), 'm-plaski': (mikro, dict(kol='#EBC3BF', wiel=7, splaszcz=2.6, rozm=.2)), 'm-walcowaty': (mikro, dict(kol='#E6B7BC', wiel=9, splaszcz=.42, rozm=.34)), 'm-geste': (mikro, dict(kol='#C9A6BC', wiel=2.6, rozm=.4, blony=.1)), 'm-rzadkie': (mikro, dict(kol='#EBCDCB', wiel=8, gest=.55, rozm=.16, blony=0)), 'm-wlokniste': (zbilgotna, dict(kol='#EAC0C2', drugi='#F4DCDA', kontr=.7, falist=12)), 'm-splotowate': (nerwowa, dict(kol='#EBD0D0', wl=.2, ziarno=1.8)), 'm-komorka': (komorka, dict(kol='#C99BA8')), 'm-duze': (mikro, dict(kol='#E9C8C6', wiel=13, rozm=.26, gest=.8, blony=.35)), 'm-slupki': (mikro, dict(kol='#DDB8C4', wiel=6, splaszcz=.16, gest=0, blony=.9)),
}
# domyślna miękkość brzegu (jedn.), cienka granica [barwa, szerokość, krycie] i uniesienie ponad sąsiada
BRZEG = {'m-cialo': (.25, ('#8F5F70', .42, .42), 0), 'm-jadro': (.22, ('#4B3358', .32, .35), 0), **{k: (1.5, ('#8E6355', .6, .24), 0) for k in ('szara', 'szara-jasna', 'szara-ruch', 'szara-czucie', 'szara-auto', 'czerwienne', 'sinawe')}, 'galaretowata': (1.1, None, 0), 'czarna': (1.6, None, 0), **{k: (1.4, None, .2) for k in ('biala', 'wlokna', 'mieszana', 'siatkowata')}, 'peczek': (1.5, ('#A98672', .8, .20), .12), 'kora': (.9, None, 0), 'splot': (.4, None, 1.6), 'mozdzek': (.3, None, 0), 'jama': (.35, ('#7A5245', .7, .55), -2.5), 'powietrze': (.3, ('#8A5A4B', .6, .45), -2.5), 'krew': (.25, None, -1), 'krew-zylna': (.25, None, -1)}

class Obraz:
    def __init__(s, z):
        if z.get('podloze'): im = Image.open(z['podloze']).convert('RGBA'); z['px'] = im.width/(z['granice'][2]-z['granice'][0])
        s.px = z['px']; s.x0, s.y0, s.x1, s.y1 = z['granice']; s.W, s.H = int(np.ceil((s.x1-s.x0)*s.px)), int(np.ceil((s.y1-s.y0)*s.px)); s.kol = np.zeros((s.H, s.W, 3), 'f4'); s.a = np.zeros((s.H, s.W), 'f4'); s.h = np.zeros((s.H, s.W), 'f4'); s.g = np.zeros((s.H, s.W), 'f4'); s.rng = np.random.default_rng(z.get('ziarno', 7)); s.wz = [s.rng.standard_normal((s.H//int(8*s.px)+12, s.W//int(8*s.px)+12)).astype('f4') for _ in (0, 1)]
    def podloz(s, z):
        """gotowe zdjęcie (przekrój z wolumenu, bryła) jako spód"""
        a = np.asarray(Image.open(z['podloze']).convert('RGBA').resize((s.W, s.H)), 'f4')/255; s.kol[:] = a[..., :3]; s.a[:] = a[..., 3]
    def maska(s, K, margin=0, zbior=False):
        """obwody → pokrycie 0–1 (nadpróbkowane 3×) i wycinek"""
        P = [np.asarray(k, 'f4') for k in K if len(k) > 2]; A = np.concatenate(P); lo, hi = (A.min(0)-[s.x0, s.y0])*s.px-margin, (A.max(0)-[s.x0, s.y0])*s.px+margin; x0, y0 = np.maximum(np.floor(lo).astype(int), 0); x1, y1 = np.minimum(np.ceil(hi).astype(int)+1, [s.W, s.H])
        if x1 <= x0+1 or y1 <= y0+1: return None, None
        N = 3; m = np.zeros(((y1-y0)*N, (x1-x0)*N), bool)
        if zbior:                                                               # wiele komórek naraz: każda ma swój numer, na styku zostaje cienka granica, późniejsza zasłania wcześniejszą
            im = Image.new('I', (m.shape[1], m.shape[0])); dr = ImageDraw.Draw(im)
            for i, q in enumerate(P): dr.polygon([tuple(v) for v in (((q-[s.x0, s.y0])*s.px-[x0, y0])*N).tolist()], fill=i+1)
            e = np.asarray(im); g = np.zeros(e.shape, bool)
            for kr in range(1, max(2, int(round(.16*s.px*N)))+1): g[:, kr:] |= e[:, kr:] != e[:, :-kr]; g[kr:] |= e[kr:] != e[:-kr]
            return ((e > 0) & ~g).reshape(y1-y0, N, x1-x0, N).mean((1, 3)).astype('f4'), (slice(y0, y1), slice(x0, x1))
        for q in P:
            im = Image.new('1', (m.shape[1], m.shape[0])); ImageDraw.Draw(im).polygon([tuple(v) for v in (((q-[s.x0, s.y0])*s.px-[x0, y0])*N).tolist()], fill=1); m ^= np.asarray(im)
        return m.reshape(y1-y0, N, x1-x0, N).mean((1, 3)).astype('f4'), (slice(y0, y1), slice(x0, x1))
    def faluj(s, m, sl, ile):
        """brzeg lekko nierówny, jak w preparacie; ten sam szum dla wszystkich warstw, więc sąsiedzi się nie rozchodzą"""
        if not ile: return m
        k = int(8*s.px); f = [nd.zoom(gauss(w, 1.), k, order=1)[k*3:, k*3:][sl]*ile*s.px*1.7 for w in s.wz]; Y, X = np.mgrid[:m.shape[0], :m.shape[1]].astype('f4'); return nd.map_coordinates(m, [Y+f[0][:m.shape[0], :m.shape[1]], X+f[1][:m.shape[0], :m.shape[1]]], order=1, mode='constant')
    def warstwa(s, w):
        o = dict(w.get('o') or {}); n = w['m']
        if n == 'pasma': return s.pasma(w, o)
        if n not in T: raise SystemExit(f'Nie ma tkanki „{n}”. Są: {", ".join(sorted(T))}, pasma.')
        f, dom = T[n]; dom = dict(dom); mk, br, up = BRZEG.get(n, (.5, ('#8E6355', .5, .22), 0)); mk, br, up = o.get('miekko', mk), o.get('brzeg', br), o.get('wys', up)
        if o.get('kol'):
            if 'kol' in dom:
                hx = lambda c: '#%02X%02X%02X' % tuple(int(round(255*float(x))) for x in np.clip(c, 0, 1)); dom['kol'] = o['kol']
                if 'jasny' in dom: dom['jasny'] = hx(rgb(o['kol'])*.5+.5)
                if 'ciemny' in dom and f is not peczki_: dom['ciemny'] = hx(rgb(o['kol'])*[.66, .58, .55])
            else: o['odcien'] = [o['kol'], .55]
        m, sl = s.maska(w['k'], int(3*mk*s.px)+4, bool(o.get('zbior')))
        if m is None: return
        m = s.faluj(m, sl, o.get('fala', w.get('fala', .55))); ob = m
        if o.get('grubosc'): s.bok(m, sl, o['grubosc'], o.get('bok', '#CDB4A4'))
        p = Pole(s, sl, m, np.random.default_rng(zlib.crc32(json.dumps(w['k'][0][:3]).encode())+s.rng.integers(9)*0), o); c, h, g = f(p, **dom); c = c*o.get('jasn', 1)
        if n == 'mozdzek':                                                     # listki zaokrąglone: co leży dalej od istoty białej, niż sięga kora, jest już szczeliną albo tym, co na zewnątrz
            pusto = (p.dw > o.get('kora', 3.1)+.35) | (m < .5); et, _ = nd.label(np.pad(pusto, 1, constant_values=True)); m = m*np.clip(gauss((et != et[0, 0])[1:-1, 1:-1].astype('f4'), .3*s.px)*2-.5, 0, 1); ob = m
        if mk > .05: m = np.clip(gauss(m, mk*s.px*.6), 0, 1)
        if getattr(s, 'krawedz', None) is not None and not o.get('grubosc') and f in (nerwowa, kora_) and not o.get('poza'): m = m*s.krawedz[sl]
        if o.get('odcien'): c = mieszaj(c, rgb(o['odcien'][0]), np.full(p.ks, o['odcien'][1], 'f4'))
        if o.get('obwod'): c = mieszaj(c, rgb(o['obwod'][0]), np.exp(-(p.d/o['obwod'][1]))*o['obwod'][2])          # inna barwa przy brzegu, zanika w głąb
        if br: d2 = nd.distance_transform_edt(ob <= .5)/s.px+nd.distance_transform_edt(ob > .5)/s.px; r = np.exp(-((d2-.3)/br[1])**2)*br[2]
        kr = m*o.get('kryc', 1); K, A = s.kol[sl], s.a[sl]; na = kr+A*(1-kr); K[:] = np.where(na[..., None] > 1e-4, (c*kr[..., None]+K*(A*(1-kr))[..., None])/np.maximum(na, 1e-4)[..., None], K); s.a[sl] = na
        if br: K[:] = mieszaj(K, rgb(br[0]), r*(s.a[sl] > .02))
        if o.get('grubosc'): s.h[sl] *= 1-kr
        s.h[sl] = s.h[sl]*(1-kr*(.5 if o.get('kryc') or mk > 2.5 else 1))+kr*(h*o.get('relief', 1)+up); s.g[sl] = s.g[sl]*(1-kr)+g*o.get('polysk', 1)*kr
    def bok(s, m, sl, gr, barwa):
        """boczna ściana plastra pod jego dolnym brzegiem"""
        n = max(1, int(gr*s.px)); a = np.zeros_like(s.a); a[sl] = m; do, gl = a.copy(), np.zeros_like(a)
        for i in range(1, n+1): q = np.zeros_like(a); q[i:] = a[:-i]; gl[(q > .5) & (do < .5)] = i/n; do = np.maximum(do, q)
        f = gauss(s.rng.standard_normal(a.shape[1]).astype('f4'), 1.1*s.px); f = f/f.std(); c = rgb(barwa)*(1-.36*gl+.05*f[None])[..., None]; c = mieszaj(c, rgb('#7E5044'), np.exp(-((1-gl)*gr/.7)**2)*.6); kr = do*(do > a); A = s.a; na = kr+A*(1-kr); s.kol[:] = np.where(na[..., None] > 1e-4, (c*kr[..., None]+s.kol*(A*(1-kr))[..., None])/np.maximum(na, 1e-4)[..., None], s.kol); s.a[:] = na; s.h *= 1-kr; s.g *= 1-kr; s.krawedz = a
    def pasma(s, w, o):
        """pasma włókien wzdłuż linii: szer – szerokość pasma [początek, koniec], ile – nitek, kol, sila; wachlarz: szerokość zmienia się po drodze"""
        if o.get('zbior'): return s.nitki(w, o)
        L = np.asarray(w['k'][0], 'f4'); sz = np.atleast_1d(o.get('szer', 6)).astype('f4'); ile = int(o.get('ile', 14)); kol = rgb(o.get('kol', '#FBF3E6')); cie = rgb(o.get('cien', '#A98672')); si = o.get('sila', .5); gr = o.get('grub', .5); rng = np.random.default_rng(zlib.crc32(json.dumps(w['k'][0][:3]).encode()))
        t = np.gradient(L, axis=0); t /= np.maximum(np.hypot(*t.T), 1e-6)[:, None]; n = np.stack([-t[:, 1], t[:, 0]], 1); u = np.linspace(0, 1, len(L)); W = np.interp(u, np.linspace(0, 1, len(sz)), sz); N = 2; mar = float(sz.max())+4; lo = np.floor((L.min(0)-mar-[s.x0, s.y0])*s.px).astype(int); hi = np.ceil((L.max(0)+mar-[s.x0, s.y0])*s.px).astype(int); lo = np.maximum(lo, 0); hi = np.minimum(hi, [s.W, s.H])
        if (hi-lo).min() < 2: return
        for znak, barwa in ((-1, cie), (1, kol)):
            im = Image.new('L', tuple(int(v) for v in (hi-lo)*N)); dr = ImageDraw.Draw(im)
            for j in range(ile):
                a = ((j+.5+(.5 if znak < 0 else 0))/ile-.5)+rng.normal(0, .25)/ile; f = gauss(rng.standard_normal(len(L)).astype('f4'), max(1, len(L)/7)); f = f/max(f.std(), 1e-6)*W*.045; Q = L+n*(a*W+f)[:, None]; i0, i1 = (0, len(Q)) if o.get('cale') else sorted((int(rng.uniform(0, .10)*len(Q)), int(rng.uniform(.90, 1)*len(Q)))); q = ((Q[i0:i1]-[s.x0, s.y0])*s.px-lo)*N
                if len(q) > 1:
                    v = rng.uniform(110, 255); sz_ = max(1, int(round(gr*(1 if znak > 0 else .7)*rng.uniform(.6, 1.4)*s.px*N))); n_ = len(q)-1; zan = o.get('zanik', .3); X_ = im.load
                    for i in range(n_): u_ = (i+.5)/n_; f_ = min(1, u_/zan, (1-u_)/zan) if zan and not o.get('cale') else 1; dr.line([tuple(q[i]), tuple(q[i+1]+(q[i+1]-q[i])*.15)], fill=int(v*f_), width=sz_)
            m = np.asarray(im, 'f4')/255; m = gauss(m.reshape(m.shape[0]//N, N, m.shape[1]//N, N).mean((1, 3)), .35*s.px*.4); sl = (slice(lo[1], hi[1]), slice(lo[0], hi[0])); kr = m*si*(1 if znak > 0 else .55)*(1 if o.get('poza') else s.a[sl])
            if o.get('poza'): s.a[sl] = np.maximum(s.a[sl], np.clip(kr*1.6, 0, 1)*(s.a[sl] < .99)+s.a[sl]*(s.a[sl] >= .99))
            s.kol[sl] = mieszaj(s.kol[sl], barwa, kr); s.h[sl] += znak*kr*.5
    def nitki(s, w, o):
        """wiele osobnych włókien naraz: każda linia raz, z cieniem z prawej u dołu; grub – grubość, zwez – ile zostaje na końcu (1 – bez zwężenia)"""
        P = [np.asarray(q, 'f4') for q in w['k'] if len(q) > 1]; A = np.concatenate(P); mar = 3; N = 3; gr = o.get('grub', .8); si = o.get('sila', .9); zw = o.get('zwez', 1); rng = np.random.default_rng(len(P)); lo = np.maximum(np.floor((A.min(0)-mar-[s.x0, s.y0])*s.px).astype(int), 0); hi = np.minimum(np.ceil((A.max(0)+mar-[s.x0, s.y0])*s.px).astype(int), [s.W, s.H])
        if (hi-lo).min() < 2: return
        U = [(rng.uniform(.75, 1.25), rng.uniform(.62, 1)) for _ in P]; sl = (slice(lo[1], hi[1]), slice(lo[0], hi[0]))
        for barwa, dx, si_, g_ in ((rgb(o.get('cien', '#8E6E5A')), .32*gr, .6, 1.15), (rgb(o.get('kol', '#F2E6D4')), 0, 1, 1)):
            im = Image.new('L', tuple(int(v) for v in (hi-lo)*N)); dr = ImageDraw.Draw(im)
            for q, (g, v) in zip(P, U):
                q = ((q+dx-[s.x0, s.y0])*s.px-lo)*N; n = len(q)-1
                for i in range(n): dr.line([tuple(q[i]), tuple(q[i+1])], fill=int(255*v), width=max(1, int(round(gr*g*g_*(1+(zw-1)*(i+.5)/n)*s.px*N))))
            m = np.asarray(im, 'f4')/255; m = m.reshape(m.shape[0]//N, N, m.shape[1]//N, N).mean((1, 3)); kr = m*si*si_*(1 if o.get('poza') else s.a[sl]); s.kol[sl] = mieszaj(s.kol[sl], barwa, kr); s.h[sl] += (.5 if si_ == 1 else -.35)*m*min(gr, 1.4)
            if o.get('poza'): s.a[sl] = np.maximum(s.a[sl], kr)
    def gotowe(s, z):
        """światło, drobne naczynia, krawędź preparatu"""
        px = s.px; a = s.a; rng = np.random.default_rng(3); kol = s.kol; naczynka = z.get('naczynka', 1)
        d = nd.distance_transform_edt(a > .5)/px
        if naczynka:
            K = np.argwhere((d > 3) & (s.g > .3) & (s.g < .55)); ile = int(len(K)/px/px/420*naczynka); X, Y = np.mgrid[-10:11, -10:11].astype('f4')
            for y, x in K[rng.integers(0, max(1, len(K)), ile)] if len(K) else []:
                if not (12 < y < s.H-12 and 12 < x < s.W-12): continue
                r = rng.lognormal(np.log(.34), .3)*px; q = np.hypot(X, Y)/r; mo = rng.uniform(.18, .55)*np.clip(1.5-q, 0, 1); sl = (slice(y-10, y+11), slice(x-10, x+11)); kol[sl] = mieszaj(kol[sl], rgb('#8A4238'), mo); s.h[sl] -= .5*mo
        h = gauss(s.h, .22*px); gy, gx = np.gradient(h); k = z.get('swiatlo', 1)*1.05*px**0; gx, gy = gx*k*1.6, gy*k*1.6; n = 1/np.sqrt(gx*gx+gy*gy+1); L = np.array([-.42, -.62, .66]); L /= np.linalg.norm(L); dif = (-gx*L[0]-gy*L[1]+L[2])*n/L[2]; cien = np.clip(dif, .35, 1.6); kol = kol*(1+(.55*(cien-1))[..., None]*np.array([1.0, 1, 1.0], 'f4'))
        # wilgotny połysk rozbity na ziarnie
        zi = gauss(rng.standard_normal(a.shape).astype('f4'), .5*px*.5); zi /= zi.std(); zy, zx = np.gradient(gauss(rng.standard_normal(a.shape).astype('f4'), .9)); H = L+[0, 0, 1]; H /= np.linalg.norm(H); sp = np.clip(((-gx+zx*.9)*H[0]+(-gy+zy*.9)*H[1]+H[2])/np.sqrt((gx-zx*.9)**2+(gy-zy*.9)**2+1), 0, 1)**38; kol = kol+(sp*s.g*.075)[..., None]*np.array([1, .98, .94], 'f4')*z.get('mokre', 1); kol = kol*(1+.007*zi)[..., None]
        # krawędź cięcia: cienka opona i lekki cień tuż przy brzegu
        if z.get('brzeg', 1):
            if getattr(s, 'krawedz', None) is not None: d = nd.distance_transform_edt(s.krawedz > .5)/px; d = np.where(s.krawedz > .5, d, 99)
            b = rgb(z.get('brzegBarwa', '#8B5A4C')); r = np.exp(-((d-.35)/.55)**2)*.50*z.get('brzeg', 1); kol = mieszaj(kol, b, r); kol = kol*(1-.10*z.get('brzeg', 1)*np.exp(-d/3.2))[..., None]
        ok = z.get('okno')
        if ok:                                                                   # wycinek z zaokrąglonymi rogami zamiast twardo uciętego brzegu
            rg = ok*px; Y, X = np.mgrid[:a.shape[0], :a.shape[1]].astype('f4'); m = 9*px+rg; q = np.hypot(np.maximum(np.maximum(m-X, X-(a.shape[1]-1-m)), 0), np.maximum(np.maximum(m-Y, Y-(a.shape[0]-1-m)), 0)); a = a*np.clip((rg-q)/2+.5, 0, 1)
        ci = z.get('cien', 1)
        if ci: q = gauss(a, 5*px); n = int(6*px); f = np.zeros_like(q); f[n:] = q[:-n]; Y_, X_ = np.mgrid[:a.shape[0], :a.shape[1]]; f = np.clip(f*1.1, 0, 1)*.26*ci*(1-a)*np.clip(np.minimum.reduce([Y_, X_, a.shape[0]-1-Y_, a.shape[1]-1-X_])/(5*px), 0, 1); na = a+f; kol = np.where(na[..., None] > 1e-4, (kol*a[..., None]+rgb('#4A2E88')*f[..., None])/np.maximum(na, 1e-4)[..., None], kol); a = na
        kol = np.clip(kol, 0, 1); o = np.dstack([kol, np.clip(a, 0, 1)]); o[..., :3] = np.where(a[..., None] > .004, o[..., :3], .85); return Image.fromarray((o*255+.5).astype('u1'), 'RGBA')

def maluj(z):
    ob = Obraz(z)
    if z.get('podloze'): ob.podloz(z)
    for w in z['warstwy']: ob.warstwa(w)
    im = ob.gotowe(z); b = io.BytesIO(); im.save(b, 'WEBP', quality=z.get('jakosc', 72), alpha_quality=92, method=6); return im, b.getvalue()

def _jedno(z):
    t = time.time(); im, b = maluj(z); open(z['do'], 'wb').write(b); print(f"  {z.get('nazwa', '')}: {im.size[0]} × {im.size[1]} px, {len(b)/1024:.0f} KB, {time.time()-t:.1f} s", flush=True)
if __name__ == '__main__':
    Z = json.load(open(sys.argv[1])); _smugi(np.zeros((4, 4), 'f4'), np.ones((4, 4), 'f4'), np.zeros((4, 4), 'f4'), 2, 1.)      # kompilacja raz, zanim ruszą procesy
    if len(Z) < 4: [_jedno(z) for z in Z]
    else:
        from multiprocessing import get_context
        with get_context('spawn').Pool(3) as P: P.map(_jedno, Z, chunksize=1)
