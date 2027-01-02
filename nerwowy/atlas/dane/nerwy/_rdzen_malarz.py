"""Zdjęcia powierzchni cięcia do okolic rdzenia: kość gąbczasta, krążek, więzadła, tłuszcz, istota szara i biała. Wszystko policzone z pól odległości i szumu – żadnych fotografii."""
from _rdzen_osie import *; import scipy.ndimage as nd
from _bryly_wspolne import szum2, rgb
def mies(k, m, b):
    """kładzie barwę b (3 albo obraz) na obraz k z wagą m 0–1"""
    b = rgb(b) if isinstance(b, str) else np.asarray(b, 'f4'); m = np.clip(m, 0, 1)[..., None]; k[:] = k*(1-m)+b*m; return k
def kosc_gabczasta(ks, px, rng, gl, beleczka=.9, kier=None):
    """gl – głębokość pod powierzchnią kości (mm, dodatnia w środku): zbita blaszka z brzegu, w głębi beleczki i szpik"""
    a = szum2(ks, beleczka, px, rng); b = szum2(ks, beleczka*.62, px, rng); c = szum2(ks, beleczka*3.2, px, rng); d = szum2(ks, 9, px, rng)
    if kier is not None: a = nd.gaussian_filter1d(a, 1.1/px*.45, axis=kier); a = (a-a.mean())/a.std()                    # w trzonach przeważają beleczki pionowe
    s = np.minimum(np.abs(a), np.abs(b*1.1+.25)); bel = np.clip(1-s/.42, 0, 1)**.8; szpik = rgb('#BC8069')*(1+.05*d[..., None])*(1+.07*c[..., None]); kol = szpik*(1-bel[..., None])+rgb('#EBD8B6')*bel[..., None]; kol = kol*(1+.03*szum2(ks, .35, px, rng)[..., None])
    z = np.clip((gl-.35)/.75, 0, 1)*np.clip(1+.4*c, .7, 1); zb = rgb('#EFE2C6')*(1+.025*szum2(ks, .5, px, rng)[..., None]); kol = zb*(1-z[..., None])+kol*z[..., None]; return kol*(1-.16*np.exp(-np.maximum(gl, 0)/.16))[..., None]
def krazek(ks, px, rng, gl, srodek):
    """pierścień włóknisty z blaszkami i galaretowate jądro miażdżyste; srodek 0 – brzeg, 1 – środek krążka"""
    f = szum2(ks, .8, px, rng); bl = np.sin(srodek*46+f*.9); kol = rgb('#E4DFD2')*(1+.035*bl*np.clip(1.3-srodek*1.6, 0, 1)+.02*f)[..., None]; j = np.clip((srodek-.52)/.22, 0, 1); kol = kol*(1-j[..., None])+(rgb('#D9D6C6')*(1+.025*szum2(ks, 1.6, px, rng))[..., None])*j[..., None]; return kol*(1-.14*np.exp(-np.maximum(gl, 0)/.18))[..., None]
def wiezadlo(ks, px, rng, gl, barwa='#E9DFC9', kier=1): f = nd.gaussian_filter1d(rng.standard_normal(ks).astype('f4'), 3.5/px, axis=kier); f = nd.gaussian_filter(f/f.std(), .6); return rgb(barwa)*(1+.055*f/f.std()-.10*np.exp(-np.maximum(gl, 0)/.15))[..., None]
def tluszcz(ks, px, rng, oczko=1.15):
    """zraziki tłuszczu: jasnożółte pola rozdzielone cienkimi, czerwonawymi przegródkami"""
    n = max(8, int(ks[0]*ks[1]*px*px/oczko**2)); p = np.c_[rng.uniform(0, ks[0], n), rng.uniform(0, ks[1], n)]; from scipy.spatial import cKDTree
    X, Y = np.meshgrid(np.arange(ks[0]), np.arange(ks[1]), indexing='ij'); d, _ = cKDTree(p).query(np.c_[X.ravel(), Y.ravel()], k=2, workers=-1); g = ((d[:, 1]-d[:, 0])*px).reshape(ks); w = np.exp(-(g/.10)**2); k = rgb('#F0D58C')*(1+.05*szum2(ks, 2.5, px, rng)+.05*np.clip(g, 0, .8))[..., None]; return k*(1-.55*w[..., None])+rgb('#CDA067')*.55*w[..., None]
