# Napis „Ciałko”: obrysy z kroju Fraunces (SOFT 100, opsz 144, wght 600), śnieg na krawędziach, kreska w „ł” jako kość.
from pioro import *
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
import os, pickle
CACHE = 'font/ciałko.pkl'
AX = dict(opsz=144, wght=600, SOFT=100)
if not os.path.exists(CACHE):
    lat = instantiateVariableFont(TTFont('font/6NUI8FyLNQOQZAnv9bYEvCeYdG9Ea92uemAO8UikR_BPug.woff2'), AX)
    ext = instantiateVariableFont(TTFont('font/6NUI8FyLNQOQZAnv9bYEvCeYdG9Ea92uemAO_0ikR_BPumo3.woff2'), AX)
    G = {}
    for ch in 'Ciałkol':
        f = ext if ch == 'ł' else lat
        gs = f.getGlyphSet(); n = f.getBestCmap().get(ord(ch))
        if n is None: continue
        p = DecomposingRecordingPen(gs); gs[n].draw(p); G[ch] = (p.value, gs[n].width)
    pickle.dump(G, open(CACHE, 'wb'))
G = pickle.load(open(CACHE, 'rb'))
UPM = 2000; SZ = 100/UPM      # 1 em = 100 jednostek
LS = -.022*UPM
def shape(val, dx):
    rings = [Polygon(r) for r in flat(from_pen(val, SZ, -SZ, dx*SZ, 0), .35) if len(r) > 3]
    # nieparzystość: fonty mają przeciwny kierunek dla dziur
    g = None
    for r in sorted(rings, key=lambda q: -q.area):
        r = r.buffer(0); g = r if g is None else (g.difference(r) if g.contains(r.representative_point()) and g.buffer(.01).contains(r) else g.union(r))
    return g
x = 0; L_ = {}; POS = {}
for ch in 'Ciałko':
    v, w = G[ch]; L_[ch] = shape(v, x); POS[ch] = (x*SZ, w*SZ); x += w+LS
    x += {'C': -14, 'a': 0, 'ł': 0}.get(ch, 0)
W = x*SZ

# --- „ł”: laska z litery l + kość zamiast kreski
v_l = shape(G['l'][0], POS['ł'][0]/SZ)
off = L_['ł'].bounds[0]
best = None
for d in np.arange(-6, 6, .25):      # dosunięcie l do trzonu ł
    a = affinity.translate(v_l, d, 0).intersection(L_['ł']).area
    if best is None or a > best[0]: best = (a, d)
LL = affinity.translate(v_l, best[1], 0)
sl = L_['ł'].difference(LL.buffer(.4)); sl = [q for q in polys(sl) if q.area > 3]
c = np.array([q.centroid.coords[0] for q in sl]); far = [max(q.exterior.coords, key=lambda p: (p[0]-LL.centroid.x)**2) for q in sl]
far = sorted(far); A0, A1 = np.array(far[0]), np.array(far[-1])
def bone_(p0, p1, ws, wh):
    p0, p1 = np.array(p0), np.array(p1); t = (p1-p0)/np.linalg.norm(p1-p0); n = np.array([-t[1], t[0]])
    g = LineString([p0, p1]).buffer(ws/2)
    for p, s in ((p0, -1), (p1, 1)):
        for k in (-1, 1): g = g.union(Point(p+n*k*wh*.27+t*s*.5).buffer(wh*.31, 16))
    return g.buffer(1.4).buffer(-1.4)
mid = (A0+A1)/2; u = (A1-A0)/np.linalg.norm(A1-A0)
KOSC = bone_(mid-u*14.6, mid+u*14.6, 5.6, 10.6)
LET = {**L_, 'ł': LL}

# --- śnieg: dla każdej kolumny znajdujemy półki zwrócone ku górze
def ledges(g, step=.5):
    x0, y0, x1, y1 = g.bounds; runs = []; open_ = []
    for x in np.arange(x0+.15, x1, step):
        I = g.intersection(LineString([(x, y0-5), (x, y1+5)])); segs = sorted([q.bounds for q in (I.geoms if hasattr(I, 'geoms') else [I]) if not q.is_empty], key=lambda b: b[1])
        tops = []; prev = y0-60
        for b in segs:
            if b[1]-prev > 9: tops.append((b[1], b[1]-prev))
            prev = b[3]
        nxt = []
        for r in open_:
            m_ = [t for t in tops if abs(t[0]-r[-1][1]) < step*1.75]
            if m_: t = min(m_, key=lambda t: abs(t[0]-r[-1][1])); r.append((x, t[0], t[1])); tops.remove(t); nxt.append(r)
            else: runs.append(r)
        for t in tops: nxt.append([(x, t[0], t[1])])
        open_ = nxt
    return runs+open_
def snow(g, tmax, seed):
    out = []; nz = noise1(seed, 23)
    for r in ledges(g):
        # tylko łagodne nachylenia
        pts_ = [r[0]]; best = []
        for a, b in zip(r, r[1:]):
            if abs(b[1]-a[1]) <= abs(b[0]-a[0])*1.05: pts_.append(b)
            else:
                if len(pts_) > len(best): best = pts_
                pts_ = [b]
        if len(pts_) > len(best): best = pts_
        w = best[-1][0]-best[0][0]
        if w < 6: continue
        inner = np.median([p[2] for p in best]) < 40
        T = tmax*min(1, (w/17)**.8)*(.62 if inner else 1); up, dn = [], []
        for x, y, _ in best:
            q = (x-best[0][0])/w; e = max(0, 1-(2*q-1)**2)**.42; h = T*e*(1+.22*nz(x/60))
            up.append((x+(2*q-1)*.9, y-h)); dn.append((x+(2*q-1)*.9, y+(.9+.9*max(0, nz(x/41+.3)))*e))
        p = Polygon(up+dn[::-1]).buffer(0)
        if p.area > 6: out.append(p.buffer(.8).buffer(-.8).buffer(-.5).buffer(.7))
    return unary_union(out)
SN = unary_union([snow(g, 7.2, 3+k*5) for k, (ch, g) in enumerate(LET.items())])
allg = unary_union(list(LET.values())).union(KOSC.buffer(0)); BB = unary_union([allg, SN]).bounds
VB = (BB[0]-3, BB[1]-3, BB[2]-BB[0]+6, BB[3]-BB[1]+7)
lets = ''.join(dgeom(g, .16, 38, 1, win=1.6) for g in LET.values())
defs = [lin('nG', 0, -74, 0, 2, [(0, '#fffdf6'), (.42, '#fff1d3'), (.75, '#f8d995'), (1, '#e9b65a')]), lin('nS', 0, -82, 0, 0, [(0, '#ffffff'), (.6, '#f3f7ff'), (1, '#d5e0f6')])]
b_ = []
b_.append(relief('nL', lets, 'url(#nG)', (-.5, -.86), '#d79a3f', '#7a4b1c', '#fffef8', s=1.5, st=3, stip=None, hw=.8, hop=.85, rimw=1.1, defs=defs))
b_.append(el(dgeom(affinity.translate(KOSC, 1.1, 1.7), .25), '#7a4b1c', 'opacity=".5"'))
b_.append(relief('nK', dgeom(KOSC, .16), '#fffdf5', (-.5, -.86), '#d9c3a0', '#8a6238', '#fff', s=1.4, st=3, stip=None, hw=.7, hop=1, rimw=.8, defs=defs))
b_.append(el(dgeom(affinity.translate(SN, .4, 1.5).intersection(unary_union(list(LET.values()))), .25), '#8c5a22', 'opacity=".42"'))
b_.append(relief('nN', dgeom(SN, .2), 'url(#nS)', (-.35, -.94), '#a9bce6', None, '#fff', s=1.5, st=3, stip=None, hw=.7, hop=1, defs=defs))
SVG = f'<svg viewBox="{" ".join(num(v) for v in VB)}" aria-hidden="true" focusable="false"><defs>{"".join(defs)}</defs>{"".join(b_)}</svg>'
if __name__ == '__main__':
    print('viewBox', VB, 'bajtów', len(SVG)); open('podglad/napis.svg', 'w').write(SVG)
