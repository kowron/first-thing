# Chata góralska pod śniegiem. (0,0) = środek podstawy; szczyt z lewej, ściana długa ku patrzącemu, dach półszczytowy z grubą czapą.
from pioro import *
defs, o = [], []
P = lambda t, step=.8: poly(t, step)
D = lambda g, e=.4, c=45: dgeom(g, e, c)
def pg(*p): return Polygon(p)
M = lambda P_: 'M'+join([num(v) for v in P_[0]])+''.join('L'+join([num(v) for v in p]) for p in P_[1:])
# ---------- ściana długa: od naroża (-46) do prawego końca (102); lekka perspektywa: ku prawej wszystko się zwęża ----------
xl, xr = -46, 102
def sy(x, y): k = 1-.10*(x-xl)/(xr-xl); return (x, -5+(y)*k-2.5*(x-xl)/(xr-xl))      # y: 0 (podwalina) .. -40 (okap)
o.append(f'<path d="{M([sy(xl,1),sy(xr,1),sy(xr,-42),sy(xl,-42)])}z" fill="var(--w2)"/>')
bel = []; jas = []; szp = []
for k in range(7):
    y0 = -42+k*6.1
    szp.append(M([sy(xl, y0+6.1), sy(xr, y0+6.1)])); jas.append(M([sy(xl, y0+1.3), sy(xr, y0+1.3)])); bel.append(M([sy(xl, y0+4.5), sy(xr, y0+4.5)]))
o.append(f'<path d="{"".join(bel)}" stroke="var(--w3)" stroke-width="2.5" opacity=".75"/><path d="{"".join(jas)}" stroke="var(--w1)" stroke-width="1.3" opacity=".8"/><path d="{"".join(szp)}" stroke="var(--w5)" stroke-width=".9" opacity=".7"/>')
# ciepłe światło z okien rozlane na belkach
defs.append(rad('chG', .5, .5, .5, [(0, '#ffb95c', .62), (.6, '#ff9d3e', .18), (1, '#ff9d3e', 0)], units=False))
for x in (-24, 6, 74): o.append(f'<ellipse cx="{x}" cy="-24" rx="25" ry="24" fill="url(#chG)"/>')
# ---------- szczyt (ściana boczna) ----------
A, B = (-98, -12), (-46, -4); A1, B1 = (-98, -46), (-46, -46); PK = (-74, -124)
o.append(f'<path d="{M([A,B,B1,PK,A1])}z" fill="var(--w2)"/>')
lp = lambda a, b, t: (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t)
bb, jj, ss = [], [], []
for k in range(7):
    t = k/6.5; ss.append(M([lp(A1, A, t), lp(B1, B, t)])); jj.append(M([(lp(A1, A, t)[0], lp(A1, A, t)[1]+1.5), (lp(B1, B, t)[0], lp(B1, B, t)[1]+1.5)]))
o.append(f'<path d="{"".join(ss)}" stroke="var(--w4)" stroke-width="1.6" opacity=".7"/><path d="{"".join(jj)}" stroke="var(--w1)" stroke-width="1.3" opacity=".95"/>')
# deski szczytu: pionowe, wyżej „słoneczko”
gb = Polygon([(-98, -47), (-46, -47), PK]); ds = []
for k in range(1, 11):
    x = -98+52*k/11; I = gb.intersection(LineString([(x, -40), (x, -130)]))
    if not I.is_empty: ds.append(M([(x, I.bounds[1]), (x, I.bounds[3])]))
o.append(f'<path d="{M(list(gb.exterior.coords)[:3])}z" fill="var(--w3)"/><path d="{"".join(ds)}" stroke="var(--w4)" stroke-width="1.1" opacity=".8"/>')
cx, cy = -73.5, -87; ray = ''.join(M([(cx+3.4*math.cos(a), cy-3.4*math.sin(a)), (cx+15*math.cos(a)*.82, cy-15*math.sin(a))]) for a in np.linspace(.12, math.pi-.12, 9))
o.append(f'<path d="{ray}" stroke="var(--w1)" stroke-width="1.7" stroke-linecap="round"/><path d="M{cx-3.6} {cy}a3.6 3.6 0 0 1 7.200 0z" fill="var(--w1)"/><path d="M{num(cx-15)} {cy+1.5}h30" stroke="var(--w1)" stroke-width="2"/>'.replace('.200', '.2'))
# ---------- okna ----------
defs.append(lin('chO', 0, 0, 0, 1, [(0, '#fff6cf'), (.5, '#ffd77a'), (1, '#ffac45')], units=False))
def okno(q, sill=True):
    """q: cztery rogi (lg, pg, pd, ld)"""
    a, b, c, d = q; f = lambda u, v: lp(lp(a, b, u), lp(d, c, u), v); e = lambda u0, v0, u1, v1: M([f(u0, v0), f(u1, v0), f(u1, v1), f(u0, v1)])+'z'
    s = f'<path d="{e(-.24,-.16,1.24,1.1)}" fill="var(--w4)"/><path d="{e(-.16,-.10,1.16,1.05)}" fill="var(--w1)"/><path d="{e(0,0,1,1)}" fill="url(#chO)"/>'
    s += f'<path d="{M([f(.5,0),f(.5,1)])}{M([f(0,.36),f(1,.36)])}" stroke="var(--w3)" stroke-width="1.5"/><path d="{M([f(0,0),f(.22,.02),f(.10,.30),f(0,.36)])}z{M([f(1,0),f(.78,.02),f(.90,.30),f(1,.36)])}z" fill="#fffdf0" opacity=".85"/>'
    if sill: p = [f(-.3, 1.10), f(-.12, 1.0), f(.3, 1.02), f(.62, .98), f(1.05, 1.0), f(1.3, 1.10), f(1.28, 1.19), f(-.28, 1.19)]; s += f'<path d="{dgeom(poly(spline(p)), .3)}" fill="var(--t1)"/>'
    return s
WN = [[sy(x, -31), sy(x+w, -31), sy(x+w, -12), sy(x, -12)] for x, w in ((-32, 16), (-2, 16), (67, 14))]
for q in WN: o.append(okno(q))
G1 = [(-83, -36), (-68, -35), (-68, -17), (-83, -19.5)]; G2 = [(-79, -73), (-68, -73), (-68, -59), (-79, -59.5)]
o.append(okno(G1)); o.append(okno(G2))
# ---------- drzwi z łukiem i kołkami, wieniec, latarenka ----------
d0, d1 = 32, 53
o.append(f'<path d="{M([sy(d0-3,0),sy(d0-3,-25)])}Q{num(sy(42.5,0)[0])} {num(sy(42.5,-41)[1])} {num(sy(d1+3,-25)[0])} {num(sy(d1+3,-25)[1])}{M([sy(d1+3,0)])[0:0]}L{num(sy(d1+3,0)[0])} {num(sy(d1+3,0)[1])}z" fill="var(--w1)"/>')
o.append(f'<path d="{M([sy(d0,0),sy(d0,-23)])}Q{num(sy(42.5,0)[0])} {num(sy(42.5,-37)[1])} {num(sy(d1,-23)[0])} {num(sy(d1,-23)[1])}L{num(sy(d1,0)[0])} {num(sy(d1,0)[1])}z" fill="var(--w4)"/>')
o.append(f'<path d="{"".join(M([sy(x,-1),sy(x,-26-(3 if 36<x<50 else 0))]) for x in (35.5,39,42.5,46,49.500))}" stroke="var(--w3)" stroke-width="1.4"/>')
o.append(f'<path d="{"".join(M([sy(x,y),(sy(x,y)[0]+.1,sy(x,y)[1])]) for x,y in ((30.4,-4),(30.4,-10),(30.4,-16),(30.4,-22),(33.500,-28),(39,-31.500),(46,-31.500),(51.500,-28),(54.600,-22),(54.600,-16),(54.600,-10),(54.600,-4)))}" stroke="var(--w4)" stroke-width="1.7" stroke-linecap="round"/>')
wx, wy = sy(42.5, -17.5)
o.append(f'<circle cx="{num(wx)}" cy="{num(wy)}" r="5" fill="none" stroke="#1f5a45" stroke-width="3.4"/><circle cx="{num(wx)}" cy="{num(wy)}" r="5.200" fill="none" stroke="#5fa27b" stroke-width="1.300" stroke-dasharray="1.500 1.900"/><path d="M{num(wx)} {num(wy+3.6)}l-3.600-1.900v4.400zl3.600-1.900v4.400z" fill="#d2434a"/>'.replace('.200', '.2').replace('.300', '.3').replace('.500', '.5').replace('.900', '.9').replace('.600', '.6').replace('.400', '.4'))
# próg i podmurówka
st = []
r = random.Random(4); x = xl
while x < xr-3:
    w = r.uniform(7, 13); w = min(w, xr-x); a, b = sy(x+.6, .5), sy(x+w-.6, .5); st.append(poly([(a[0], a[1]), (b[0], b[1]), (b[0], b[1]+7.5), (a[0], a[1]+7.5)]).buffer(-1.4).buffer(1.4)); x += w
x = -98
while x < -49:
    w = r.uniform(7, 11); w = min(w, -46-x); g_ = lambda x: -12+8*(x+98)/52; st.append(poly([(x+.6, g_(x)+.5), (x+w-.6, g_(x+w)+.5), (x+w-.6, g_(x+w)+8), (x+.6, g_(x)+8)]).buffer(-1.3).buffer(1.3)); x += w
stU = unary_union(st)
base = f'<path d="{M([(-98.5,-13),(-46,-5),(102.5,-8),(102.5,2),(-46,5),(-98.500,-3)])}z" fill="var(--w4)"/><path d="{D(stU,.35)}" fill="var(--k1)"/><path d="{D(unary_union([crescent(q,0,-2.4,0,.2) for q in st]),.35)}" fill="var(--k2)"/>'.replace('.500', '.5')
o.insert(0, base)
# węgieł: końce belek
eg = ''.join(f'<ellipse cx="-46" cy="{num(-43+k*6.1+3)}" rx="3.6" ry="2.9" fill="var(--w1)"/><ellipse cx="-46" cy="{num(-43+k*6.1+3)}" rx="1.700" ry="1.300" fill="var(--w2)"/>' for k in range(6)).replace('.700', '.7').replace('.300', '.3')
o.append(eg)
# sągi drewna pod ścianą z prawej, narty przy ścianie
dr = random.Random(9); lg = ''
for row in range(4):
    for k in range(5-row//2):
        lx, ly = 88+k*5.1+(row % 2)*2.5, -6-row*4.700; lg += f'<circle cx="{num(lx)}" cy="{num(ly)}" r="2.700" fill="{["#c08a58", "#a9744a", "#b67f4e"][dr.randrange(3)]}"/><circle cx="{num(lx)}" cy="{num(ly)}" r="2.700" fill="none" stroke="var(--w3)" stroke-width=".9"/><circle cx="{num(lx)}" cy="{num(ly)}" r="1" fill="#7a4c30"/>'.replace('.700', '.7')
o.append(lg+f'<path d="{D(P("83,-25 90,-28.5 99,-27 108,-28 114,-24.5 112,-22 84,-22"),.3)}" fill="var(--t1)"/>')
o.append('<path d="M57.500-2L62-41.500M61.500-2L64.500-41.500" stroke="#c8323c" stroke-width="2.200" stroke-linecap="round"/><path d="M60-20l5.500-1" stroke="#f2e2c0" stroke-width="1"/>'.replace('.500', '.5').replace('.200', '.2'))
# ---------- dach: połać od frontu pod grubym śniegiem ----------
okap = lambda x: -45-1.5*(x+44)/150
# deska okapowa i cień pod okapem
o.append(f'<path d="{M([(-47,-47),(108,-49),(108,-41.500),(-47,-38.500)])}z" fill="#120d20" opacity=".45"/>'.replace('.500', '.5'))
o.append(f'<path d="M-112-37L-75-126L-70-124L-105-35zM-75-128L-43-42L-49-41L-77-120z" fill="var(--w1)"/>')
SN = P('-77,-133* -60,-136.5 0,-133.5 50,-131.5 78,-129* 87,-124 92,-110 101,-84 112,-58 118,-45 117,-37.5 111,-38.5 104,-36 95,-38.5 84,-34.5 73,-37.5 60,-36.5 47,-33.5 33,-37 18,-35.5 4,-32.5 -10,-36 -24,-33.5 -35,-31 -42,-33* -46,-42 -58,-78 -70,-112')
SL = P('-77,-133* -82,-130 -92,-108 -104,-76 -117,-44 -121,-34 -117,-30.5 -111,-33 -106,-41 -94,-70 -83,-98 -75,-119* -70,-124')
defs.append(lin('chD', -70, -130, 60, -34, [(0, 'var(--t1)'), (.5, 'var(--t2)'), (1, 'var(--t3)')]))
o.append(el(D(affinity.translate(SN, 1, 4.5), .5), '#120d20', 'opacity=".42"'))
o.append(relief('chS', D(SN, .45), 'url(#chD)', (-.35, -.94), 'var(--t4)', None, 'var(--t1)', s=6.5, st=17, hw=1.5, hop=.95, defs=defs, stip='kB'))
# miękkie fałdy śniegu na połaci
o.append(f'<path d="{D(P("-58,-122* -30,-128 8,-126.5 44,-124.5 76,-121* 50,-117.5 20,-119 -8,-115.5 -34,-118.5"),.5)}" fill="var(--t1)" opacity=".5"/>')
o.append(relief('chL', D(SL, .4), 'var(--t1)', (-.8, -.6), 'var(--t3)', None, '#fff', s=3, st=6, hw=.8, hop=.9, defs=defs, stip=None))
# sople
rs = random.Random(6); sp = ''
for x in (-36, -30, -8, -2, 14, 24, 42, 56, 62, 79, 92, 99, 110):
    l = rs.uniform(5, 12); y = okap(x)+9.5; sp += f'M{num(x-1.5)} {num(y-3)}L{num(x+.2)} {num(y+l)}L{num(x+1.7)} {num(y-3)}z'
o.append(f'<path d="{sp}" fill="var(--t2)"/>')
# ---------- komin ----------
KOM = f'<path d="M36-151h17v32l-17-1z" fill="var(--k1)"/><path d="M46.500-151H53v32l-6.500-.4z" fill="var(--k2)"/><path d="M36-143.500h17M36-136h17M36-128.500h17M41-151v7.500M47.500-143.500v7.500M41-136v7.500M47.500-128.500v8" stroke="var(--w4)" stroke-width=".9" opacity=".55"/><path d="{D(P("33,-150 34,-155.5 40,-158 47,-158.5 54,-156 56,-151 54,-148.5 44,-149.5 35,-148"),.3)}" fill="var(--t1)"/><path d="{D(P("34,-150 44,-151.5 55,-150.5 54,-148.5 44,-149.5 35,-148"),.3)}" fill="var(--t3)"/>'.replace('.500', '.5')
CH = KOM+''.join(o)
# lampki pod okapem (dwie grupy migoczące osobno)
BU = []
for k in range(17):
    t = (k+.5)/17; x = -40+152*t; y = okap(x)+13.5+2.6*abs(math.sin(math.pi*t*5.5)); BU.append((x, y, ['#ffd25e', '#ff6a55', '#fff0cf', '#8fd6a0', '#ffd25e', '#7fb4ff'][k % 6]))
wire = f'<path d="{dl([(x, y-2.2) for x, y, _ in BU], .4)}" fill="none" stroke="var(--w4)" stroke-width=".8"/>'
def zar(B_, r=1.9): return ''.join(f'<circle cx="{num(x)}" cy="{num(y)}" r="{r}" fill="{c}"/>' for x, y, c in B_)
def halo(B_, r=8): return ''.join(f'<circle cx="{num(x)}" cy="{num(y)}" r="{r}" fill="url(#h{ {"#ffd25e": "g", "#ff6a55": "r", "#fff0cf": "c", "#8fd6a0": "z", "#7fb4ff": "n"}[c]})"/>' for x, y, c in B_)
HDEF = ''.join(rad(f'h{k}', .5, .5, .5, [(0, c, .85), (.35, c, .32), (1, c, 0)], units=False) for k, c in dict(g='#ffd25e', r='#ff6a55', c='#fff0cf', z='#8fd6a0', n='#7fb4ff').items())
CH += wire+zar(BU)
DEFS = ''.join(defs)+HDEF
CH = re.sub(r'(\.\d*?[1-9])0+(?=\D)', r'\1', CH)
if __name__ == '__main__':
    import kropki
    print('chata', len(CH), 'defs', len(DEFS))
    V = '--w1:#9a6242;--w2:#6e402f;--w3:#472a2b;--w4:#2c1b26;--w5:#d2a878;--k1:#8b8fae;--k2:#646a92;--t1:#f6f7ff;--t2:#d6ddf4;--t3:#aebbe3;--t4:#8594cc'
    V2 = '--w1:#6d4638;--w2:#4a2d2a;--w3:#301e26;--w4:#1c1220;--w5:#a07a5e;--k1:#56608c;--k2:#3c4673;--t1:#cfdcfb;--t2:#93a9dd;--t3:#6680c4;--t4:#4a63aa'
    open('t/ch.html', 'w').write(f'<style>body{{margin:0;display:flex}}svg{{display:block}}.a{{{V};background:#a59ccb}}.b{{{V2};background:#1c2f66}}</style><svg width="0" height="0"><defs>{kropki.DEFS}{DEFS}</defs></svg><svg class="a" width="450" height="360" viewBox="-135 -170 270 190"><rect x="-135" y="-6" width="270" height="40" fill="#dfe4f7"/>{CH}{halo(BU)}</svg><svg class="b" width="450" height="360" viewBox="-135 -170 270 190"><rect x="-135" y="-6" width="270" height="40" fill="#4a63a6"/>{CH.replace("ch","ch")}{halo(BU)}</svg>')
