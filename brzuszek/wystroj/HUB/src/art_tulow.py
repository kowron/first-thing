# Tułów: klatka piersiowa jako choinka. Model 3D w centymetrach (x – w bok, y – w dół, z – ku patrzącemu), rzut z przodu.
# Prawa połowa rysunku jest odbiciem lewej (<use>), światło boczne dają osobne gradienty.
from pioro import *
import kropki

S = 8.55; CX = 160; TOP = 52           # skala, oś, wysokość Th1
W  = [5.3, 7.9, 9.7, 11.0, 11.9, 12.5, 12.9, 13.0, 12.7, 12.0, 11.4, 9.6]      # połowa szerokości na poziomie żebra
CJ = [2.9, 4.3, 5.5, 6.6, 7.7, 8.9, 9.9, 10.7, 11.2, 11.2, None, None]          # x połączenia kostno-chrzęstnego
Y0 = [0, 2.1, 4.2, 6.4, 8.6, 10.9, 13.2, 15.6, 18.1, 20.7, 23.4, 26.2]          # poziom głowy żebra
Y1 = [4.7, 8.5, 11.3, 14.0, 16.8, 19.7, 22.6, 25.1, 27.2, 28.8, 29.4, 30.4]     # poziom przedniego końca
FE = [None]*10 + [97, 58]                                                       # żebra wolne: gdzie kończy się łuk (stopnie)
H  = [1.15, 1.2, 1.25, 1.3, 1.36, 1.42, 1.42, 1.36, 1.3, 1.22, 1.05, .9]        # wysokość listwy żebra
TH = .68                                                                        # grubość żebra
SD = -1                                                                         # rysujemy lewą połowę obrazu (prawa strona ciała)

def P(x, y, side=SD): return (CX + side*x*S, TOP + y*S)

def rib(i):
    w = W[i]; f1 = FE[i] or 180 - math.degrees(math.asin(CJ[i]/w)); f0 = 9 if i else 14
    out = []; n = 70
    for k in range(n+1):
        s = k/n; f = f0+(f1-f0)*s; a = math.radians(f)
        x = w*abs(math.sin(a))**.92
        g = s**1.42 if i > 1 else s**1.15
        y = Y0[i] - (.35*math.sin(math.pi*min(1, s*3.2))*(1 if i < 9 else .6) if s < .3125 else 0) + (Y1[i]-Y0[i])*g
        out.append((x, y, f))
    return out

def sweep(L, h, th, a=0, b=None):
    L = L[a:b]; E = []
    for x, y, *_ in L:
        px, py = P(x, y); E.append(affinity.scale(Point(px, py).buffer(1, 5), th*S/2, h*S/2))
    return unary_union([E[k].union(E[k+1]).convex_hull for k in range(len(E)-1)])

def bez(p0, p1, p2, p3, n=30):
    return [tuple((1-t)**3*p0[j]+3*(1-t)**2*t*p1[j]+3*(1-t)*t*t*p2[j]+t**3*p3[j] for j in (0, 1)) for t in np.linspace(0, 1, n+1)]

SJ = [(2.2, 4.35), (1.95, 8.1), (1.95, 10.2), (1.95, 12.2), (1.9, 14.05), (1.7, 15.75), (1.25, 17.15)]
def cart(i):
    x0, y0 = CJ[i], Y1[i]
    return [lambda: bez((x0+.2, y0-.1), (x0-.2, y0+.05), (2.6, 4.45), SJ[0]),
            lambda: bez((x0+.15, y0-.03), (x0-.7, y0+.2), (2.9, 8.35), SJ[1]),
            lambda: bez((x0+.15, y0-.1), (x0-1.0, y0+.42), (3.4, 10.75), SJ[2]),
            lambda: bez((x0+.15, y0-.12), (x0-1.1, y0+.62), (3.9, 13.2), SJ[3]),
            lambda: bez((x0+.15, y0-.14), (x0-1.2, y0+.78), (4.2, 15.6), SJ[4]),
            lambda: bez((x0+.12, y0-.18), (x0-1.4, y0+1.0), (4.3, 17.9), SJ[5]),
            lambda: bez((x0+.1, y0-.2), (x0-1.6, y0+1.15), (3.9, 20.0), SJ[6]),
            lambda: bez((x0+.08, y0-.2), (x0-1.0, y0+.72), (8.0, 23.7), (6.5, 21.85)),
            lambda: bez((x0+.05, y0-.2), (x0-.55, y0+.55), (9.7, 26.4), (8.5, 24.45)),
            lambda: bez((x0+.03, y0-.2), (x0-.3, y0+.42), (10.5, 28.3), (9.8, 26.75))][i]()

def body(y, w, h, waist=.10):
    a = w/2; b = a*(1-waist*1.6)
    t = [(-a, 0), (-a*.5, -.05*h), (a*.5, -.05*h), (a, 0), (a*1.01, .12*h), (b, .5*h), (a*1.03, .88*h), (a*1.02, h),
         (a*.5, 1.04*h), (-a*.5, 1.04*h), (-a*1.02, h), (-a*1.03, .88*h), (-b, .5*h), (-a*1.01, .12*h)]
    return poly(spline([P(x, y+yy, 1) for x, yy in t], [k in (0, 3, 7, 10) for k in range(14)]), .5)
VT = []
for i in range(12):
    nxt = (Y0[i+1]-Y0[i]) if i < 11 else 2.75
    VT.append((Y0[i]-.12, [3.0, 2.85, 2.75, 2.75, 2.85, 2.95, 3.1, 3.25, 3.4, 3.6, 3.85, 4.1][i], nxt*.82, nxt))
yl = Y0[11]-.12+2.78
for j in range(2):
    VT.append((yl, [4.25, 4.45][j], 2.75, 3.55)); yl += 3.55

ribs, carts, back = [], [], []
for i in range(12):
    R = rib(i); cut = next((k for k, r in enumerate(R) if r[2] > 96), len(R)-1)
    back.append(sweep(R, H[i]*.92, TH, 2, min(cut+3, len(R))))
    if i < 11 and cut < len(R)-2: ribs.append((i, sweep(R, H[i], TH, cut-6, None)))
    if i < 10: carts.append((i, sweep(cart(i), H[i]*(.86 if i > 5 else .92), TH*1.05)))

def sym(t):
    a, c = pts(t); b = [(-x, y) for x, y in a[::-1]]; cb = c[::-1]
    if abs(a[0][0]) < 1e-6: b = b[:-1]; cb = cb[:-1]
    if abs(a[-1][0]) < 1e-6: b = b[1:]; cb = cb[1:]
    return poly(spline([P(x, y, 1) for x, y in a+b], c+cb), .5)
manub = sym('0,3.75 .75,3.68 1.35,3.35* 2.35,3.05 3.05,3.75* 2.75,4.35 2.25,5.0 2.05,6.3 1.98,7.45 2.02,8.0* 0,8.12')
corpus = sym('0,8.32 1.95,8.18* 1.78,9.1 1.86,10.1 1.75,11.1 1.95,12.15 1.88,13.1 2.08,14.0 1.98,15.0 1.8,15.8 1.5,16.6 1.15,17.35* 0,17.55')
xiph = sym('0,17.6 .98,17.45* .92,18.3 .62,19.4 .22,20.45 0,20.6')

C = dict(hi='#f9fffc', l='#def8ec', m='#b4e6d0', k='#044c37', ch='#cbf1f1', chs='#93d3d0')
E1, E2 = .65, .75
o = []; defs = []
EL = 'matrix(1 0 0 1.59 160 230)'
defs += [rad('tuF', 0, 0, 113, [(0, '#fff'), (.56, C['hi']), (.8, '#d3f3e5'), (.93, '#93d1b8'), (1, '#5db595')], tf=EL),
         rad('tuFr', 0, 0, 113, [(0, '#e6f9f1'), (.5, '#c4ebdb'), (.8, '#93d1b8'), (.94, '#62b798'), (1, '#4aa686')], tf=EL),
         lin('tuB', 0, 50, 0, 310, [(0, '#5db595'), (1, '#3a9a7a')]),
         lin('tuC', 74, 0, 150, 0, [(0, C['chs']), (.5, C['ch']), (1, '#eefdfc')]),
         lin('tuCr', 74, 0, 150, 0, [(0, '#6fbfbb'), (.5, '#a9dfde'), (1, '#d3f4f3')]),
         lin('tuV', 141, 0, 181, 0, [(0, '#9ad8bf'), (.36, '#cdf0e0'), (1, '#4aa487')]),
         lin('tuS', 141, 0, 181, 0, [(0, '#effef8'), (.5, '#fbfffd'), (1, '#a4dcc4')])]

def layered(items):
    """[(i, kształt)] od wierzchu do spodu -> [(i, kształt, co go zasłania)]"""
    occ = None; out = []
    for i, g in items: out.append((i, g, occ)); occ = g if occ is None else occ.union(g)
    return out
def cut(g, occ): return g.difference(occ.buffer(.15)) if occ is not None else g

R_ = layered(ribs); K_ = layered(carts)
ku = unary_union([g for _, g, _ in K_]); ru = unary_union([g for _, g, _ in R_]); bu = unary_union(back)
half = []
half.append(('tuPb', dgeom(bu, E1), None))
bs = dgeom(unary_union([crescent(g, 0, -3.0, 0, .5) for g in back]), E2)
cs = dgeom(unary_union([cut(crescent(g, 0, -3.0, 0, .4), oc) for _, g, oc in K_]), E2)
chh = dgeom(unary_union([cut(crescent(g.buffer(-1), 0, 1.5, 0, .3), oc) for _, g, oc in K_]), E2)
rs = dgeom(unary_union([cut(crescent(g, 0, -3.5, 0, .5), oc) for _, g, oc in R_]), E2)
rs2 = dgeom(unary_union([cut(crescent(g, 0, -1.5, 0, .3), oc) for _, g, oc in R_]), E2)
KL = affinity.scale(Point(160, 230).buffer(1, 40), 113*.915, 113*1.59*.93)   # światło nie sięga bocznego zarysu
rh = dgeom(unary_union([cut(crescent(g.buffer(-1), 0, 1.7, 0, .3), oc) for _, g, oc in R_]).intersection(KL), E2, amin=1.2)
D = lambda i, d: f'<path id="{i}" d="{d}"/>'
defs += [D('tuPb', dgeom(bu, E1)), D('tuPbs', bs), D('tuPc', dgeom(ku, E1)), D('tuPcs', cs), D('tuPch', chh), D('tuPr', dgeom(ru, E1)), D('tuPrs', rs), D('tuPrt', rs2), D('tuPrh', rh),
         '<path id="tuPf" d="'+dgeom(unary_union([ru, ku]).buffer(.3), .8)+'"/>']
def two(i, f1, f2=None, op=None, dx=0, dy=0):
    a = f' opacity="{num(op,2)}"' if op else ''; t = f' transform="translate({num(dx)} {num(dy)})"' if dx or dy else ''
    return f'<use href="#{i}" fill="{f1}"{a}{t}/><use href="#{i}" fill="{f2 or f1}"{a} transform="matrix(-1 0 0 1 {num(320+dx)} {num(dy)})"/>'
# 1. tylne odcinki żeber
o.append(two('tuPb', 'url(#tuB)')); o.append(two('tuPbs', '#23805f', op=.75))
# 2. kręgosłup
vb = [body(y, w, h, .11 if j < 9 else .15) for j, (y, w, h, nx) in enumerate(VT)]; vb[-1] = vb[-1].intersection(box(0, 0, 320, 343))
dk = [poly([P(-w*.47, y+h*.9, 1), P(w*.47, y+h*.9, 1), P(w*.5, y+nx+.1, 1), P(-w*.5, y+nx+.1, 1)]) for y, w, h, nx in VT[:-1]]
prc = []
for j in (12, 13):
    y, w, h, nx = VT[j]
    for sd in (-1, 1):
        ln = [3.1, 3.8][j-12]
        prc.append(poly(spline([P(w*.38, y+.72, sd), P(w*.5+ln*.55, y+.55, sd), P(w*.5+ln*.98, y+.42, sd), P(w*.5+ln*1.02, y+.95, sd), P(w*.5+ln*.6, y+1.28, sd), P(w*.38, y+1.7, sd)], [1, 0, 0, 0, 0, 1]), .5))
pr = unary_union(prc); o.append(el(dgeom(pr, .4), '#8ed0b6')); o.append(el(dgeom(crescent(pr, -.6, -2.4, 0, .3), .4), '#3f9c7d'))
o.append(el(dgeom(unary_union(dk), .5), '#358f70'))
vbu = unary_union(vb); o.append(el(dgeom(vbu, .4, 40), 'url(#tuV)'))
o.append(el(dgeom(unary_union([crescent(g, -2.8, -2.2, 0, .5) for g in vb]), .5), '#318e6e', 'opacity=".7"'))
o.append(el(dgeom(unary_union([crescent(g.buffer(-1.1), 1.3, 1.2, 0, .3) for g in vb]), .5), '#f2fff9', 'opacity=".9"'))
o.append(el(dgeom(unary_union([crescent(g, -9, -1.5, 0, .5) for g in vb]), .8), 'url(#kB)'))
# 3. cień klatki przedniej na tylnej
o.append(two('tuPf', C['k'], op=.3, dx=2.4, dy=4.8))
# 4. chrząstki, 5. przednie odcinki żeber
o.append(two('tuPc', 'url(#tuC)', 'url(#tuCr)')); o.append(two('tuPcs', '#4fa7a1', op=.8)); o.append(two('tuPch', '#fff', op=.9))
o.append(two('tuPr', 'url(#tuF)', 'url(#tuFr)')); o.append(two('tuPrs', '#4fab8b', '#2f8f70', op=.85)); o.append(two('tuPrt', '#17775a', op=.75)); o.append(two('tuPrh', '#fff', '#effdf6', op=.95))
o.append(two('tuPrs', 'url(#kB)', 'url(#kA)')); o.append('<use href="#tuPr" fill="url(#kC)" transform="matrix(-1 0 0 1 320 0)"/>')
jn = []
for i in range(10):
    x, y = P(CJ[i]+.1, Y1[i]-.05); hh = H[i]*S*.47; a = 34 if i else 20
    q = affinity.rotate(LineString([(x, y-hh), (x-1.0, y), (x, y+hh)]), a*(1 if i < 7 else .8), origin=(x, y)); jn.append(dl(list(q.coords)))
defs.append(f'<path id="tuJ" d="{"".join(jn)}" fill="none" stroke="#38987a" stroke-width=".9" stroke-linecap="round" opacity=".7"/>')
o.append('<use href="#tuJ"/><use href="#tuJ" transform="matrix(-1 0 0 1 320 0)"/>')
# 6. mostek
stn = [manub, corpus, xiph]; su = unary_union(stn)
o.append(el(dgeom(affinity.translate(su, 1.8, 3), .5), C['k'], 'opacity=".32"'))
o.append(el(dgeom(xiph, .35), '#c3ece6')); o.append(el(dgeom(unary_union([manub, corpus]), .35), 'url(#tuS)'))
o.append(el(dgeom(unary_union([crescent(g, -3.6, -1.8, 0, .5) for g in stn]), .45), '#74c6a7', 'opacity=".8"'))
o.append(el(dgeom(unary_union([crescent(g.buffer(-1), 1.4, 1.3, 0, .3) for g in stn]), .45), '#fff'))
o.append(el(dgeom(unary_union([crescent(g, -9, -2.5, 0, .5) for g in stn]), .7), 'url(#kB)'))
ln = [[P(-1.45, y+.05), P(0, y+.28), P(1.45, y+.05)] for y in (10.2, 12.25, 14.15)]
o.append(f'<path d="{"".join(dl(l) for l in ln)}" fill="none" stroke="#7ccbad" stroke-width=".9" stroke-linecap="round"/>')
BONE = ''.join(o)

# ---------- lampki: spirala owinięta wokół klatki ----------
def wid(y):
    ys = [1.6]+[(Y0[i]*.45+Y1[i]*.55) for i in range(11)]; ws = [4.6]+[W[i] for i in range(11)]
    return float(np.interp(y, ys, ws))
rnd = random.Random(4)
turns = [(4.6, 9.3), (10.8, 15.2), (16.9, 21.3), (22.9, 26.9)]
wire, bulbs = [], []
for t, (ya, yb) in enumerate(turns):
    n = 80; L_ = []; att = [4, 5, 6, 6][t]
    for k in range(n+1):
        s = k/n; f = math.radians(-96+192*s); y = ya+(yb-ya)*s
        sag = .75*(1-(2*((s*att) % 1)-1)**2)*max(0, math.cos(f))**.5
        w = wid(y)+.55; L_.append(P(w*math.sin(f), y+sag+.5*math.cos(f)**2, 1))
    wire.append(L_)
    m = [4, 6, 7, 7][t]
    for b in range(m):
        s = (b+.5)/m; k = int(s*n); x, y = L_[k]
        bulbs.append((x, y, t, b, rnd.uniform(-12, 12)+(s-.5)*-30))
WIRE = ''.join(f'<path d="{"".join(dl(l, .45) for l in wire)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round"{e}/>' for c, w, e in
               (('#033626', 1.8, ''), ('#4fae8a', .55, ' transform="translate(-.3-.45)" opacity=".8"')))
KOL = ['g', 'r', 'g', 'c', 'g', 'r', 'c', 'g']
for c, (a, b) in dict(g=('#ffd25e', '#fff6d2'), r=('#ff6a55', '#ffdccf'), c=('#fff0cf', '#ffffff')).items():
    defs.append(f'<g id="tuL{c}"><path d="M-1.6-1h3.2v2.7h-3.2z" fill="#033626"/><path d="M-1.8 1.4C-3.8 3.7-3.3 7 0 9.9 3.3 7 3.8 3.7 1.8 1.4z" fill="{a}"/><path d="M-.9 2.9C-1.9 4.3-1.6 6-.1 7.5.7 5.8.6 4.1-.1 2.7z" fill="{b}"/></g>')
HALO = [[], [], []]; BUL = []
for q, (x, y, t, b, a) in enumerate(bulbs):
    c = KOL[(q*3+t) % 8]; BUL.append(f'<use href="#tuL{c}" transform="translate({num(x)} {num(y)})rotate({num(a,0)})"/>')
    r = math.radians(a); HALO[q % 3].append(f'<use href="#tuH{c}" x="{num(x-math.sin(r)*5.5)}" y="{num(y+math.cos(r)*5.5)}"/>')
hd = [rad('tuhg', 0, 0, 19, [(0, '#ffe08a', .95), (.26, '#ffcf62', .48), (1, '#ffc64d', 0)]), rad('tuhr', 0, 0, 17, [(0, '#ff9a80', .85), (.28, '#ff6a4d', .4), (1, '#ff5a3c', 0)]),
      rad('tuhc', 0, 0, 19, [(0, '#fffbe6', .95), (.26, '#fff0c0', .44), (1, '#ffe9ad', 0)]),
      '<circle id="tuHg" r="19" fill="url(#tuhg)"/><circle id="tuHr" r="17" fill="url(#tuhr)"/><circle id="tuHc" r="19" fill="url(#tuhc)"/>']

# ---------- bombki na żebrach ----------
for c, col in (('r', ('#ffb09f', '#e2483f', '#8e1626')), ('g', ('#fff0bd', '#f0b944', '#9a5f0c')), ('c', ('#ffffff', '#f2e7d2', '#a99a7d'))):
    defs.append(rad(f'tuO{c}', .36, .3, .78, [(0, col[0]), (.42, col[1]), (1, col[2])], units=False))
def bauble(i, sd, f, r, c, k):
    x, y, _ = min((rib(i) if i < 20 else [(a, b, a) for a, b in cart(i-20)]), key=lambda q: abs(q[2]-f)); x, y = P(x, y, sd); y += (H[i % 20])*S*.45+r+3.2
    n_ = num
    s = f'<path d="M{n_(x)} {n_(y-r-3.6)}v2.6" stroke="#033626" stroke-width=".9"/><path d="M{n_(x-1.8)} {n_(y-r-1.5)}h3.6v2.4h-3.6z" fill="#e8c26a"/><circle cx="{n_(x)}" cy="{n_(y)}" r="{n_(r)}" fill="url(#tuO{c})"/>'
    if k: s += f'<path d="M{n_(x-r*.94)} {n_(y-r*.3)}q{n_(r*.94)} {n_(r*.55)} {n_(r*1.88)} 0M{n_(x-r*.94)} {n_(y+r*.3)}q{n_(r*.94)} {n_(r*.55)} {n_(r*1.88)} 0" fill="none" stroke="#fff4d6" stroke-width="1.1" opacity=".8"/>'
    return s + f'<ellipse cx="{n_(x-r*.36)}" cy="{n_(y-r*.42)}" rx="{n_(r*.27)}" ry="{n_(r*.17)}" fill="#fff" opacity=".85" transform="rotate(-35 {n_(x-r*.36)} {n_(y-r*.42)})"/>'
BAU = ''.join(bauble(*b) for b in [(6, -1, 120, 7.6, 'r', 1), (28, 1, 9.6, 7.0, 'r', 0), (3, 1, 133, 6.0, 'r', 0), (4, -1, 128, 6.2, 'g', 0), (27, -1, 8.4, 6.4, 'g', 1), (26, 1, 6.6, 6.6, 'g', 1), (5, 1, 122, 6.2, 'c', 0), (22, -1, 4.0, 5.0, 'c', 1)])

# ---------- śnieg na żebrach i zaspa u pnia ----------
def snow_on(i, sd, f0, f1, th, seed):
    R = [r for r in rib(i) if f0 <= r[2] <= f1]; nz = noise1(seed, 9); top, bot = [], []
    for k, (x, y, f) in enumerate(R):
        s = k/(len(R)-1); px, py = P(x, y, sd); py -= H[i]*S*.34; e = math.sin(math.pi*s)**.45
        top.append((px, py-th*e*(1+.25*nz(s)))); bot.append((px, py+1.9*e*(1+.8*nz(s*1.7+.3))))
    return poly(top+bot[::-1])
SN = [snow_on(*a) for a in ((1, -1, 114, 140, 2.6, 2), (3, -1, 106, 126, 3.2, 3), (5, -1, 100, 118, 3.4, 5), (2, 1, 109, 134, 2.8, 7), (4, 1, 103, 124, 3.2, 8), (6, 1, 99, 115, 3.3, 9), (7, -1, 98, 112, 3, 11))]
SNOW = el(dgeom(unary_union(SN), .35), '#fff') + el(dgeom(unary_union([crescent(g, -.2, -1.5, 0, .2) for g in SN]), .4), '#a4d8d4', 'opacity=".9"')
defs.append(lin('tuM', 0, 326, 0, 360, [(0, '#ffffff'), (.55, '#d2f0e5', 1), (1, '#3aa383', 0)]))
MB = el(dgeom(poly('64,360* 78,348 102,338 128,332 158,329 190,331 220,338 244,348 258,360*'), .5), 'url(#tuM)')
MF = el(dgeom(poly('44,360* 60,353 84,347.5 108,344 128,337.5 143,333.5 158,337.5 176,333 192,336 212,343 238,346 262,352.5 276,360*'), .5), 'url(#tuM)') + el(dgeom(poly('143,333.5* 158,337.5 176,333* 172,341 158,346 146,341'), .5), '#9ad6c2', 'opacity=".55"') + el(dgeom(poly('192,336* 212,343 238,346 262,352.5 270,357* 236,353 206,350'), .5), '#8fd0ba', 'opacity=".5"')

# ---------- gwiazda na szczycie ----------
def star(cx, cy, R, r, n=8, long=None, half=.56):
    a, b = [], []
    for k in range(n):
        t = math.radians(-90+360/n*k); RR = R if k % 2 == 0 else R*half
        if long and k == n//2: RR = R*long
        h = math.pi/n; tip = (cx+RR*math.cos(t), cy+RR*math.sin(t))
        a.append([(cx, cy), (cx+r*math.cos(t-h), cy+r*math.sin(t-h)), tip]); b.append([(cx, cy), tip, (cx+r*math.cos(t+h), cy+r*math.sin(t+h))])
    f = lambda T: ''.join('M'+join([num(v) for v in t[0]])+''.join('L'+join([num(v) for v in p]) for p in t[1:])+'z' for t in T)
    return f(a), f(b)
sa, sb = star(160, 27, 23, 6.8)
defs.append(rad('tuSh', 160, 27, 50, [(0, '#ffe9ab', .9), (.3, '#ffd76e', .34), (1, '#ffd05a', 0)]))
STAR = f'<path d="M156.4 52.500l2.200-9h2.800l2.200 9z" fill="#d29a2c"/><path d="{sa}" fill="#fff2c2"/><path d="{sb}" fill="#efb238"/><circle cx="160" cy="27" r="3.1" fill="#fffdf2"/>'.replace('00', '')

BASE = f'<svg viewBox="0 0 320 360"><defs>{"".join(defs)}</defs>{MB}{BONE}{SNOW}{MF}<circle cx="160" cy="27" r="50" fill="url(#tuSh)"/>{WIRE}{BAU}{"".join(BUL)}{STAR}</svg>'
OVER = [f'<svg viewBox="0 0 320 360" class="tw{k}">{("<defs>"+"".join(hd)+"</defs>") if k == 0 else ""}{"".join(h)}</svg>' for k, h in enumerate(HALO)]
if __name__ == '__main__':
    open('podglad/tulow.html', 'w').write('<style>body{margin:0;background:#0a8767}svg{position:absolute;left:0;top:0;width:100vw;height:112.5vw}</style><svg style="width:0;height:0"><defs>'+kropki.DEFS+'</defs></svg>'+BASE+''.join(OVER))
    print('baza', len(BASE), 'halo', sum(map(len, OVER)), 'kość', len(BONE), 'defs', sum(map(len, defs)))
