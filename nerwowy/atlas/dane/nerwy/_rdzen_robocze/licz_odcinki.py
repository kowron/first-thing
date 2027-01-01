#!/usr/bin/env python3
"""Trzy krótkie odcinki rdzenia do widoków „słupy istoty szarej” i „jądra w słupach” → ../bryly/rdzen_odcinki.npz + rdzen_odcinki_obraz.webp.
Każdy odcinek jest otwarty schodkami: na dole cały rdzeń z istotą białą, wyżej same słupy, a w drugim widoku jeszcze wyżej jądra. Kształty i położenie te same co w licz_slupy.py, oś wyprostowana.   python3 licz_odcinki.py (ok. 1 min)"""
import sys; from pathlib import Path; F_ = Path(__file__).resolve(); exec(compile((F_.parent/'licz_slupy.py').read_text().split('from nerwy import slug as slug_')[0], 'licz_slupy.py', 'exec'))          # same funkcje kształtów: rogi, istota pośrednia, kanał, jądra
from licz_przekroje import przekroj; from nerwy import slug as slug_; from PIL import Image; import shapely as sh
ODC = {'c': (1426., 11., 18., 11.), 't': (1285., 11., 18., 11.), 's': (1106., 11., 10., 5.)}; H, PX = 40., .03          # góra odcinka (mm na osi), wysokość cięcia istoty białej w pierwszym widoku, istoty szarej i białej w drugim
W, OBR, xo, yo, wr = {}, [], 0, 0, 0
def prosto(z, uv, h): return np.c_[uv[:, 0], uv[:, 1], np.full(len(uv), h)]
def sciana_(f, zg, h0, h1, k=2.2):
    """boczna powierzchnia bryły z przekrojów f(z) między wysokościami h0 i h1"""
    Z_ = np.linspace(h0, h1, max(3, int((h1-h0)/k)+1)); F = np.array([prosto(0, f(zg-H+h), h) for h in Z_]); v, t = plat_pol(F, True); du, dz = np.roll(F, -1, 1)-np.roll(F, 1, 1), np.gradient(F, axis=0); N = np.cross(du, dz); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; c = F-F.mean(1)[:, None]; N = (N*(1 if (N*c).sum() > 0 else -1)).reshape(-1, 3); return dict(v=v, t=zwrot(v, t, N), n=N)
def wieko(q, h, zd=None, gora=1):
    """płaski wierzch: zd – (lo, miejsce na obrazie)"""
    g = sh.Polygon(q).buffer(0); g = max(g.geoms, key=lambda s: s.area) if g.geom_type != 'Polygon' else g; A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(g).geoms]).reshape(-1, 2); v = prosto(0, A, h); n = np.tile([0, 0, float(gora)], (len(v), 1)); t = np.arange(len(v)).reshape(-1, 3); w = dict(v=v, t=zwrot(v, t, n), n=n)
    if zd: lo, x0_, y0_ = zd; w['px'] = np.c_[x0_+(A[:, 0]-lo[0])/PX, y0_+(A[:, 1]-lo[1])/PX]
    return w
def razem(*L): o = np.cumsum([0]+[len(b['v']) for b in L]); return dict(t=np.concatenate([b['t']+o[i] for i, b in enumerate(L)]), **{k: np.concatenate([b[k] for b in L]) for k in L[0] if k != 't'})
def druga(b): return {**b, 'v': b['v']*[-1, 1, 1], 'n': b['n']*[-1, 1, 1], 't': b['t'][:, ::-1]}
def caly(z): q = obrys(z, 44, 8); return np.r_[q, (q*[-1, 1])[::-1]]
def zdjecie_(z):
    global xo, yo, wr
    im, _, lo, _ = przekroj(z, PX); 
    if xo+im.shape[0] > 1900: xo, yo, wr = 0, yo+wr+4, 0
    m = (lo, xo+.5, yo+.5); OBR.append((xo, yo, im)); xo += im.shape[0]+4; wr = max(wr, im.shape[1]); return m
def obla(nz, zg, zd):
    """jądro: zwarta kolumna komórek o zaokrąglonych końcach, lekko nabrzmiewająca co kilka milimetrów"""
    f = JADRA[nz][0]; w = np.linspace(0, 2*np.pi, 16, endpoint=False); fz = sum(map(ord, nz)) % 7
    def q(z): a, b = ab(z); c = f(z)*[a, b]; r = grub_jadra(nz, z)*1.28; per = np.interp(z, [1060, 1120, 1250, 1400], [6., 6.5, 9, 7]); m = .95+.10*np.cos(2*np.pi*(z/per)+fz); k = np.clip(min(zg-z, z-zd)/1.1, .02, 1); k = np.sqrt(1-(1-k)**2); return np.c_[c[0]+r[0]*m*k*np.cos(w), c[1]+r[1]*m*k*np.sin(w)]
    return q
for o, (zg, hb, hs, hbj) in ODC.items():
    zh = lambda h: zg-H+h; wl = lambda b: {**b, 'w': np.clip(.32+.15*np.sin(np.arctan2(b['v'][:, 0], -b['v'][:, 1])*23+.5*np.sin(b['v'][:, 2]*.4))+.1*np.sin(np.arctan2(b['v'][:, 0], -b['v'][:, 1])*41+1), 0, 1)}
    for co, h in (('biel', hb), ('bielj', hbj)):
        if co == 'bielj' and hbj == hb: continue
        W[f'{o}-{co}'] = wl(sciana_(caly, zg, 0, h)); W[f'{o}-{co}-w'] = wieko(caly(zh(h)), h, zdjecie_(zh(h)))
    W[f'{o}-dno'] = wieko(caly(zh(0)), 0, None, -1)
    for co, h0, h in (('slup', min(hb, hbj)-1, H), ('slupj', hbj-1, hs)):
        m = zdjecie_(zh(h))
        for n, f in SZA.items():
            if n == 'boczny' and o != 't': continue
            b, w = sciana_(f, zg, h0, h), wieko(f(zh(h)), h, m)
            if n != 'posr-srodkowa':
                lw = druga(w); q = f(zh(h))*[-1, 1]; b, w = razem(b, druga(b)), razem(w, wieko(q, h, m))
            W[f'{o}-{co}-{n}'] = b; W[f'{o}-{co}-{n}-w'] = w
        k_ = kanal(zh(h), 20); k_ = (k_-k_.mean(0))*1.1+k_.mean(0); W[f'{o}-{co}-kanal'] = wieko(k_, h+.03)
    for nz in JADRA:
        L = []
        for g, d in zasieg(JADRA[nz][2]):
            g, d = min(g, zg), max(d, zh(hs)-1.5)
            if g-d < 3.: continue
            q = obla(nz, g, d); Z_ = np.unique(np.r_[np.linspace(d, d+1.1, 6), np.linspace(d+1.1, g-1.1, max(3, int((g-d)/1.))), np.linspace(g-1.1, g, 6)]); F = np.array([prosto(0, q(z), z-zg+H) for z in Z_]); v, t = plat_pol(F, True); du, dz = np.roll(F, -1, 1)-np.roll(F, 1, 1), np.gradient(F, Z_, axis=0); N = np.cross(du, dz); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]; c = F-F.mean(1)[:, None]; N = (N*(1 if (N*c).sum() > 0 else -1)).reshape(-1, 3); b = dict(v=v, t=zwrot(v, t, N), n=N); L += [b, druga(b)]
        if L: W[f'{o}-j-'+slug_(nz)] = razem(*L)
KG_, KS_ = 1404., 1414.5                                                      # jądra wystające z klocka szyjnego (pierwszy widok), na swoim miejscu
for nz in JADRA:
    if jest(nz, KG_) or jest(nz, KS_): zk = 1419.5+.8*np.sin(sum(map(ord, nz))); W['kl-j-'+slug_(nz)] = d_(*slup(np.r_[np.linspace(zk, zk-1.1, 8), np.linspace(zk-1.6, KS_-.8, 8)], obla(nz, zk, KS_-30)))
SX, SY = max(x+i.shape[0] for x, _, i in OBR), max(y+i.shape[1] for _, y, i in OBR); K = np.zeros((SX, SY, 4), 'f4')+[.80, .68, .58, .5]
for x, y, i in OBR: K[x:x+i.shape[0], y:y+i.shape[1], :3] = i; l = i.mean(-1); K[x:x+i.shape[0], y:y+i.shape[1], 3] = np.clip(.5+1.2*(l-nd.gaussian_filter(l, 10)), 0, 1)
for b in W.values():
    if 'px' in b: b['u'] = b.pop('px')/[SX, SY]
I = Image.fromarray((np.clip(K, 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA'); f = F_.parents[1]/'bryly/rdzen_odcinki_obraz.webp'; I.save(f, 'WEBP', quality=78, alpha_quality=50, method=6, exact=True); print(I.size, f.stat().st_size//1024, 'KB')
for o in ODC:                                                                 # cień między jądrami i słupami, osobno dla obu widoków
    for cz in ('slup', 'slupj'):
        L = [k for k in W if k.startswith(o+'-') and ('-slupj' in k or '-j-' in k or '-bielj' in k if cz == 'slupj' else '-slup-' in k or k.startswith(f'{o}-biel-') or k == f'{o}-biel')]+([f'{o}-biel', f'{o}-biel-w'] if cz == 'slupj' and f'{o}-bielj' not in W else []); Z_ = [(W[k]['v'], W[k]['t']) for k in L]
        for k in L: a = np.clip(1.1*cien(W[k]['v'], W[k]['n'], Z_, 6., 48, .85), .12, 1); W[k]['a'] = np.minimum(W[k]['a'], a) if 'a' in W[k] else a
for b in W.values(): b.setdefault('a', np.ones(len(b['v'])))
zapisz_tk('rdzen_odcinki', W, krok=.003); print({k: len(b['t']) for k, b in W.items()})
