"""Malowana powierzchnia cięcia głowy: kość (zbita na brzegu, gąbczasta w środku), ząb, chrząstka, tkanki miękkie i błona śluzowa. Tkanki miękkie maluje ten sam Plotno co w preparacie ucha; tu dochodzi kość.
Obraz: pierwsza oś – w prawo, druga – w górę; położenia w mm."""
import sys, io; from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]/'_ucho_robocze/preparat'))
import numpy as np, shapely as sh, scipy.ndimage as nd; from malarz import Plotno, miks, kl, gst; from skimage import measure
class Ciecie(Plotno):
    def odl(s, m): return nd.distance_transform_edt(m).astype('f4')*s.px                                    # odległość od brzegu, w środku pola
    def kosc(s, m, zbita=1., zageszcz=0.):
        """m – pole kości (True w środku). Blaszka zbita ma ok. zbita mm; głębiej beleczki: przy blaszce drobne, w środku rzadsze, w dołkach widać szpik i głębsze beleczki"""
        d = s.odl(m); t = zbita*(1+.28*s.szum(7.)+.12*s.szum(2.)); g = gst(t-.10, t+.30, d); gl = gst(t+.6, t+3.6, d)
        d1, i1, _ = s.komorki(1.02, (1., 1.12), .42); d2, i2, _ = s.komorki(1.75, (1.15, 1.), .55); d3, *_ = s.komorki(1.15, (1., 1.), .5); z = s.zmienna(3.2, .55, 1.25)
        def bel(D, gr, k): w = gr*(.55+.75*s.zmienna(k, 0., 1.)); return gst(w+.075, w-.045, D)
        a, c = bel(d1, .125, 1.9)*z, bel(d2, .17, 2.6)*z; B = kl(a*(1-gl)+np.maximum(c, .55*bel(d1, .05, 1.5))*gl+zageszcz); B = gst(.34, .62, nd.gaussian_filter(B, .085/s.px)); spod = gst(.25, .8, nd.gaussian_filter(bel(d3, .13, 2.), .07/s.px))
        dol = kl(np.where(gl > .5, d2, d1)/.55); szp = miks('#B07A5E', '#7C4A39', kl(nd.gaussian_filter(dol, .08/s.px)*1.05-.12+.14*s.szum(1.4))); szp = miks(szp, '#CBA07C', kl(spod*.62)); L = s.los(i1)
        b = miks(szp, miks('#E9DBBC', '#D9C49C', kl(.35+.22*s.szum(.5)+.3*(L-.5))), B); h = .10+.16*spod+.50*B
        f, f2 = s.szum(.10, 9.), s.szum(1.6); zb = miks('#EFE4CB', '#DDCBA6', kl(.34+.13*f+.15*f2)); ha = (s.szum(.17) > 2.15) & (d > .3); ha = nd.gaussian_filter(ha.astype('f4'), .7); zb = miks(zb, '#A88460', ha*.8); zb = miks(zb, '#C6A97E', np.exp(-(d/.10)**2)*.55); hz = .66+.02*f-.25*ha
        return zb*(1-g[..., None])+b*g[..., None], hz*(1-g)+h*g
    def zab(s, m, korona):
        """korona (0–1) – gdzie ząb pokrywa szkliwo"""
        d = s.odl(m); b = miks('#E6CF9C', '#D8BC85', kl(.4+.2*s.szum(.12, 8.)+.12*s.szum(1.))); b = miks(b, '#B4685A', gst(2.05, 2.4, d)*.8); sz = gst(.95, .82, d)*korona; b = miks(b, '#F6F2E8', sz); b = miks(b, '#B79A72', np.exp(-(d/.09)**2)*.5*(1-korona)); return b, np.full(s.ks, .62, 'f4')+.10*sz
    def chrzastka(s): return miks('#DCDDD0', '#C3CABF', kl(.4+.16*s.szum(.35)+.2*s.szum(2.))), .62+.02*s.szum(.2)
    def sluzowka(s, d):
        """d – odległość od powierzchni błony (mm): nabłonek ciemniejszy, pod nim jaśniejsza tkanka z naczyniami"""
        b = miks('#B9695E', '#D29A8A', kl(gst(.10, .75, d)+.10*s.szum(.5))); k = (s.szum(.22) > 1.75) & (d > .3); b = miks(b, '#8E3430', nd.gaussian_filter(k.astype('f4'), .8)*.8); return b, .55+.05*s.szum(.25)
def wielokaty(U, x0, y0, px, blad=.045, najm=.25):
    """pole U (dodatnie w środku) → wielokąty w mm"""
    Q = []; U = np.pad(U, 1, constant_values=-1.)
    for c in measure.find_contours(U, 0.):
        if len(c) > 8: Q.append((c-1+.5)*px+[x0, y0])
    P = [sh.Polygon(c).buffer(0) for c in Q]; P = sorted([p for p in P if p.area > najm], key=lambda p: -p.area); W = sh.Polygon()
    for p in P: W = W.symmetric_difference(p)
    W = W.simplify(blad).buffer(0); return [g for g in (W.geoms if hasattr(W, 'geoms') else [W]) if g.area > najm]
def trojkaty(W, gest=0.):
    """wielokąty → (punkty n×2, trójkąty)"""
    V, T, o = [], [], 0
    for q in W:
        A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(q).geoms]); x, ix = np.unique(A.reshape(-1, 2).round(4), axis=0, return_inverse=True); V.append(x); T.append(ix.reshape(-1, 3)+o); o += len(x)
    return np.concatenate(V), np.concatenate(T)
def zapisz_obraz(plik, P, jakosc=78):
    """płótna jedno nad drugim (pierwsze na dole) → jeden obraz; zwraca dla każdego (u0, v0, du/mm, dv/mm)"""
    from PIL import Image; S, H = max(p.ks[0] for p in P), sum(p.ks[1]+4 for p in P); K = np.zeros((S, H, 4), 'f4'); y = 0; R = []
    for p in P: a, b = p.ks; K[:, y:y+b, 3] = .5; K[:a, y:y+b, :3] = p.kol; K[:a, y:y+b, 3] = p.h; K[a:, y:y+b] = K[a-1:a, y:y+b]; K[:, y+b:y+b+4] = K[:, y+b-1:y+b]; R.append((0., y/H, 1/(p.px*S), 1/(p.px*H))); y += b+4
    I = Image.fromarray((np.clip(K, 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1'), 'RGBA'); I.save(plik, 'WEBP', quality=jakosc, alpha_quality=70, method=6, exact=True); print(Path(plik).name, I.size, f'{Path(plik).stat().st_size/1024:.0f} KB'); return R
