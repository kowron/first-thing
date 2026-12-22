# Kończyny: szkielet prawej dłoni od strony dłoniowej, gest „OK”, w palcach zimny ogień; przedramię wychodzi z rękawa świątecznego swetra.
from pioro import *
import kropki
M = 1.2                                   # jednostek na milimetr
LX, LY = 272, 60                          # ognik
def A(*v): return np.array(v, float)

def bone(p0, p1, kind, wb, ws, wh, bend=0.0, skew=0.0, d=1.0):
    """kość długa: p0 – koniec bliższy, p1 – dalszy; szerokości w mm; bend – ugięcie osi (ułamek długości)"""
    p0, p1 = A(*p0), A(*p1); L = np.linalg.norm(p1-p0); t = (p1-p0)/L; n = A(-t[1], t[0])
    wb, ws, wh = wb*M/2, ws*M/2, wh*M/2
    def at(s, v):
        c = p0+t*L*s+n*bend*L*math.sin(math.pi*min(max(s, 0), 1))
        return tuple(c+n*v)
    e = 1/L
    if kind == 'mc':     # śródręcze: podstawa kanciasta, trzon wcięty, głowa kulista
        pr = [(.015, wb*.93), (.07, wb), (.15, wb*.80), (.3, ws*1.06), (.5, ws*.96), (.68, ws*1.03), (.8, wh*.84), (.875, wh), (.93, wh*.95), (.975, wh*.68)]
        cap = [(1.0, wh*.3), (1.004, 0), (1.0, -wh*.3)]; base = [(.0, -wb*.55), (2.2*e, 0), (.0, wb*.55)]
    elif kind == 'pp':   # paliczek bliższy: panewka, trzon, dwa kłykcie
        pr = [(.0, wb*.86), (.045, wb), (.12, wb*.9), (.26, ws*1.14), (.48, ws*.98), (.68, ws*.95), (.8, wh*.86), (.88, wh), (.945, wh*.98), (.985, wh*.78)]
        cap = [(1.006, wh*.42), (1.0-1.6*e, 0), (1.006, -wh*.42)]; base = [(2.0*e, -wb*.45), (2.6*e, 0), (2.0*e, wb*.45)]
    elif kind == 'mp':   # środkowy: grzebień między dwiema panewkami
        pr = [(.0, wb*.84), (.06, wb), (.16, wb*.88), (.34, ws*1.12), (.55, ws*.97), (.72, ws*1.0), (.84, wh*.93), (.91, wh), (.96, wh*.9), (.99, wh*.7)]
        cap = [(1.006, wh*.4), (1.0-1.5*e, 0), (1.006, -wh*.4)]; base = [(2.3*e, -wb*.45), (.4*e, 0), (2.3*e, wb*.45)]
    else:                # dalszy: szeroka podstawa, cienka szyjka, guzowatość jak łopatka
        pr = [(.0, wb*.82), (.07, wb), (.17, wb*.86), (.34, ws*1.2), (.52, ws*.96), (.66, ws*1.06), (.755, wh*.86), (.83, wh), (.9, wh*.96), (.96, wh*.76)]
        cap = [(1.0, wh*.36), (1.004, 0), (1.0, -wh*.36)]; base = [(2.0*e, -wb*.45), (.3*e, 0), (2.0*e, wb*.45)]
    left = [at(s, v*(1+skew)) for s, v in pr]; right = [at(s, -v*(1-skew)) for s, v in pr[::-1]]
    q = left+[at(s, v) for s, v in cap]+right+[at(s, v) for s, v in base]
    c = [False]*len(q); c[0] = True; c[len(left)+len(cap)+len(right)-1] = True
    return poly(spline(q, c), .6)

# ---------- układ stawów ----------
F = {}
def ray(name, pts_, w):
    """pts_: punkty stawów; w: szerokości [(rodzaj, podstawa, trzon, głowa, ugięcie)]"""
    out = []
    for k, (kind, wb, ws, wh, b) in enumerate(w):
        a, c = A(*pts_[k]), A(*pts_[k+1]); t = (c-a)/np.linalg.norm(c-a); g = 1.35
        if k: u = a-A(*pts_[k-1]); u = u/np.linalg.norm(u); g += 2.6*(1-float(u@t))   # w zgiętym stawie końce kości się rozchylają
        out.append(bone(a+t*(g if k else 0), c-t*g*(1 if k < len(w)-1 else 0), kind, wb, ws, wh, b))
    F[name] = out
ray('V',  [(103, 239), (81.5, 177), (60.5, 143), (48.5, 124.5), (38.5, 108)], [('mc', 13, 7.2, 12.4, .02), ('pp', 12.6, 7.4, 9.6, -.03), ('mp', 10.8, 6.2, 8.8, -.02), ('dp', 9.8, 4.6, 7.0, 0)])
ray('IV', [(118.5, 234), (103, 163), (87.5, 114), (77.5, 84), (70.5, 63)], [('mc', 13, 7.2, 13.4, .012), ('pp', 14, 8.2, 10.8, -.02), ('mp', 12.2, 7, 9.8, -.015), ('dp', 10.8, 5, 7.8, 0)])
ray('III', [(136, 231), (129.5, 152), (122.5, 98), (118, 65.5), (115, 43)], [('mc', 15, 8.4, 14.6, 0), ('pp', 15, 9, 11.6, -.012), ('mp', 13, 7.4, 10.4, -.01), ('dp', 11.4, 5.2, 8.2, 0)])
ray('II', [(154, 235), (158.5, 154), (190, 115), (214.5, 126), (219.5, 146.5)], [('mc', 16, 8.4, 14.4, -.012), ('pp', 14.6, 8.8, 11.2, -.07), ('mp', 12.4, 7.2, 10.0, -.07), ('dp', 11, 5.2, 7.8, -.03)])
ray('I',  [(178, 247), (212, 208), (232.4, 178.5), (225.4, 153)], [('mc', 16, 10.6, 15, .03), ('pp', 14.6, 9, 12.2, .035), ('dp', 13.6, 6.8, 9.6, .03)])

# ---------- nadgarstek (dłoniowo): szereg dalszy i bliższy ----------
CARP = {
 'trapezium':  '167,231.5* 176,229.5 184.5,234.5* 187.5,243 183,249.5* 175,250 168.5,246.5* 165.5,239',
 'trapezoideum': '151.5,236.5* 158,234 164.500,233.500* 163.5,240 165.500,246.500* 158.500,247.500 153.000,246.000* 151.500,241',
 'capitatum':  '129,232.5* 137,231 147.5,233.5* 150,240 148.5,248 146.5,255.500 140.500,260 133.500,257.500 130.500,250 128.500,241',
 'hamatum':    '99.500,241* 107,236.500 118,234.500 126.500,234.500* 126.500,243 128,251.500 125.500,256.500* 118,252 109,249.500 101.500,247.500',
 'scaphoideum': '150.5,260.5 151.5,252.5 158,249.5 166.5,249 174.500,250.500 178.500,255 173.500,260.500 166,265.500 157.500,269.500 151.500,267.500',
 'lunatum':    '131.500,262* 137.500,263.500 144.500,262.500 148.500,260.500* 149.500,266.500 147.500,272.500 139.500,275 131.500,272.500 128.500,266.500',
 'triquetrum': '104.500,252.500* 113,253 121.500,256.500 128.500,261.500* 126.500,268.500 120.500,271.500 112,268 105.500,261',
}
CB = {k: poly(v.replace('.500', '.5').replace('.000', ''), .5) for k, v in CARP.items()}
pisi = poly('104.5,257 108.5,251.5 114.5,252 117.5,257 115.5,263 109.5,264.5 105,261.5', .5)
hook = poly('110.5,240.5 115,238.5 118.5,241 118.5,246.5 114.5,249.5 110.8,246.5', .5)
sesa = [poly('207.5,199.5 210.3,198.3 212,200.5 210.6,203.3 207.8,203.2', .5), poly('214.2,203.8 217,203 218.4,205.4 216.8,208 214.2,207.4', .5)]

# ---------- przedramię ----------
radius = poly('131,277* 136,279.5 143,279.5 151,276 160,271 169.5,264.5* 173.5,267 174,275 171,286 167.5,297 165.500,312 165,326* 143,326* 142.500,312 140,299 134.500,288'.replace('.500', '.5'), .6)
ulna = poly('103.5,270* 106.5,273 109.5,280 116,278.5 122.5,281.5 125.5,288 123,295 121.500,304 122,326* 104,326* 104.500,304 103,293 101.500,281'.replace('.500', '.5'), .6)

ALL = [g for k in ('V', 'IV', 'III', 'II', 'I') for g in F[k]]
defs = []; o = []
defs += [rad('koB', LX, LY, 330, [(0, '#fffdf5'), (.3, '#fff2da'), (.58, '#f2daab'), (.82, '#dcb672'), (1, '#b98a42')]),
         rad('koS', LX, LY, 330, [(0, '#dca557'), (.45, '#b27c34'), (1, '#7d4e13')]),
         rad('koC', LX, LY, 330, [(0, '#fff4de'), (.55, '#f0d9ac'), (.8, '#d9b574'), (1, '#b88a45')]),
         rad('koL', LX, LY, 330, [(0, '#fff', 1), (.35, '#fffaf0', .95), (.7, '#fff3d8', .7), (1, '#ffe9c0', .35)])]
E1 = .55
RIM = '#5a3405'
def draw(id, gs, fill, v, **k):
    return relief(id, dgeom(unary_union(list(gs)), E1), fill, v, 'url(#koS)', RIM, 'url(#koL)', defs=defs, **k)
allu = unary_union(ALL+list(CB.values())+[radius, ulna])
o.append(el(dgeom(affinity.translate(allu, -5, 7).buffer(.4), 1.2), '#4a2a00', 'opacity=".42"'))
o.append('@REKAW_TYL@')
o.append(draw('ko1', [radius, ulna], 'url(#koC)', (.6, -.8), s=3.4, st=8, hw=1.5))
o.append(draw('ko2', CB.values(), 'url(#koC)', (.62, -.78), s=2.2, st=5, hw=1.2))
o.append(el(dgeom(affinity.translate(unary_union([pisi, hook]), -1.6, 2), .6), '#6b3f08', 'opacity=".5"'))
o.append(draw('ko3', [pisi, hook], 'url(#koB)', (.62, -.78), s=2, st=3.6, hw=1.1, rimw=.8))
o.append(draw('ko4', F['V']+F['IV']+F['III'], 'url(#koB)', (.93, -.36), s=2.4, st=5, hw=1.3))
o.append(draw('ko5', F['II'], 'url(#koB)', (.66, -.75), s=2.4, st=5, hw=1.3))
o.append('@DRUT@')
o.append(draw('ko6', F['I'], 'url(#koB)', (.12, -.99), s=2.6, st=5.4, hw=1.3))
o.append(draw('ko7', sesa, 'url(#koB)', (.4, -.9), s=1.2, st=2, hw=.7, rimw=.8, stip=None))
fine = [[(171, 235.5), (174.5, 240), (173.5, 246)], [(166.5, 252.5), (171, 255.5), (170, 260)], [(138, 236), (141, 243), (139.5, 250)], [(150.5, 284), (149.5, 292), (150.6, 300)]]
o.append(f'<path d="{"".join(dl(line(spline(l, closed=False), .6), .5) for l in fine)}" fill="none" stroke="#9c6a26" stroke-width=".9" stroke-linecap="round" opacity=".7"/>')
BONE = ''.join(o)

# ---------- zimny ogień ----------
Q = A(222.6, 149.2); dr = A(LX, LY)-Q; dr = dr/np.linalg.norm(dr)
tip = A(LX, LY); low = Q-dr*46
DRUT = (f'<path d="M{num(low[0])} {num(low[1])}L{num(tip[0])} {num(tip[1])}" stroke="#4d2c05" stroke-width="2.9" stroke-linecap="round" opacity=".55" transform="translate(-1.4 1.6)"/>'
        f'<path d="M{num(low[0])} {num(low[1])}L{num(tip[0])} {num(tip[1])}" stroke="#8c8f9e" stroke-width="2" stroke-linecap="round"/>'
        f'<path d="M{num(low[0]+.5)} {num(low[1])}L{num(tip[0]+.3)} {num(tip[1])}" stroke="#f7f1e2" stroke-width=".7" stroke-linecap="round"/>'
        f'<path d="M{num((Q+dr*26)[0])} {num((Q+dr*26)[1])}L{num((tip-dr*3)[0])} {num((tip-dr*3)[1])}" stroke="#57525c" stroke-width="4.6" stroke-linecap="round"/>'
        f'<path d="M{num((Q+dr*27)[0]+1)} {num((Q+dr*27)[1]+.4)}L{num((tip-dr*4)[0]+1)} {num((tip-dr*4)[1]+.4)}" stroke="#d9b98a" stroke-width="1.1" stroke-linecap="round" opacity=".9"/>')
def sparks(seed, n=30):
    r = random.Random(seed); lines, stars, dts = [], [], []
    for k in range(n):
        a = 2*math.pi*(k+r.uniform(-.38, .38))/n; far = r.random()
        r0 = r.uniform(5, 9); r1 = 16+36*far**1.25
        if r1 > 44 and math.cos(a) > .8: r1 = 44
        p = tip+A(math.cos(a), math.sin(a))*r0; q = tip+A(math.cos(a), math.sin(a)+.05)*r1
        lines.append(f'M{num(p[0])} {num(p[1])}l{join([num(q[0]-p[0]), num(q[1]-p[1])])}')
        if far > .28:
            m = r.choice([4, 5, 6]); a0 = r.uniform(0, 6.28); rr = r.uniform(2.6, 5.6)
            for j in range(m):
                b = a0+2*math.pi*j/m+r.uniform(-.25, .25); l = rr*r.uniform(.6, 1.1)
                stars.append(f'M{num(q[0]+math.cos(b)*.8)} {num(q[1]+math.sin(b)*.8)}l{join([num(math.cos(b)*l), num(math.sin(b)*l)])}')
        elif r.random() < .6: dts.append((q[0]+math.cos(a)*4, q[1]+math.sin(a)*4))
    return (f'<path d="{"".join(lines)}" stroke="#fff3c2" stroke-width="1.05" stroke-linecap="round" fill="none"/><path d="{"".join(stars)}" stroke="#ffe596" stroke-width=".9" stroke-linecap="round" fill="none"/>{dots(dts, "#fff8da", 1.8)}')
hd = [rad('koG', LX, LY, 118, [(0, '#fff2c4', .95), (.1, '#ffe08a', .72), (.3, '#ffc650', .3), (.62, '#ffb42e', .1), (1, '#ffae24', 0)]), rad('koH', LX, LY, 13, [(0, '#fff'), (.45, '#fffbe6'), (1, '#ffe48a', 0)])]
GLOW = f'<circle cx="{LX}" cy="{LY}" r="118" fill="url(#koG)"/>'
CORE = f'<circle cx="{LX}" cy="{LY}" r="13" fill="url(#koH)"/>'

# ---------- rękaw swetra ----------
SX = 134; SY = 293
def sl(x, y):
    """lokalne (x -1..1, y w dół) -> obraz; rzędy oczek łukiem, rękaw lekko rozszerza się ku dołowi"""
    w = 45+.10*y
    return (SX+x*w-.06*y, SY+y+7.5*math.sqrt(max(0, 1-(x*.96)**2)))
defs += [lin('koR', 86, 0, 184, 0, [(0, '#7d1626'), (.22, '#b32635'), (.55, '#dc4a4b'), (.8, '#e96a5c'), (1, '#b93440')]),
         lin('koF', 0, 316, 0, 362, [(0, '#fff', 1), (.62, '#fff', 1), (1, '#fff', 0)])]
cu_top = [sl(x, 0) for x in np.linspace(-1, 1, 24)]
inner = affinity.scale(Point(SX, SY).buffer(1, 24), 45, 7.4)
body_ = Polygon(cu_top+[sl(1, y) for y in (10, 22, 40, 72)]+[sl(-1, y) for y in (72, 40, 22, 10)])
TYL = el(dgeom(inner.buffer(1.5), .5), '#4a0f1c')+el(dgeom(crescent(inner.buffer(1.5), 0, 4.5, 0, .3), .5), '#8f2032')
rk = []
# ściągacz
cuff = Polygon([sl(x, -.5) for x in np.linspace(-1.02, 1.02, 30)]+[sl(x, 16) for x in np.linspace(1.02, -1.02, 30)]).buffer(1.6)
rk.append(el(dgeom(body_, .5), 'url(#koR)'))
rk.append(el(dgeom(affinity.translate(cuff, 0, 2.6), .5), '#5d0f1e', 'opacity=".5"'))
rk.append(el(dgeom(cuff, .5), 'url(#koR)'))
gr, hl = [], []
for k in range(17):
    x = math.sin((k-8)/8*1.45)/math.sin(1.45)
    a, b = sl(x, 0), sl(x, 15.5); gr.append(f'M{num(a[0])} {num(a[1])}L{num(b[0])} {num(b[1])}')
    x2 = math.sin((k-7.55)/8*1.45)/math.sin(1.45)
    if x2 < 1: a, b = sl(x2, .8), sl(x2, 14.8); hl.append(f'M{num(a[0])} {num(a[1])}L{num(b[0])} {num(b[1])}')
rk.append(f'<path d="{"".join(gr)}" stroke="#6d1222" stroke-width="1.5" stroke-linecap="round" opacity=".75"/><path d="{"".join(hl)}" stroke="#ffb09a" stroke-width="1.1" stroke-linecap="round" opacity=".5"/>')
# oczka: wzór z serduszek i śnieżynek
HRT = [".xx.xx.", "xxxxxxx", "xxxxxxx", ".xxxxx.", "..xxx..", "...x...", "......."]
STR = ["...x...", ".x.x.x.", "..xxx..", "xxx.xxx", "..xxx..", ".x.x.x.", "...x..."]
def wz(c, r):
    if r in (0, 12): return c % 2 == 0
    if r == 11: return c % 2 == 1
    if 2 <= r <= 8:
        for c0, m in ((13, HRT), (4, STR), (22, STR)):
            k = c-c0+3
            if 0 <= k < 7: return m[r-2][k] == 'x'
        return False
    return False
COL, ROW, H0 = 27, 14, 3.6
def stitch(c, r):
    x0, x1, x2 = [math.sin(((c+q)/COL*2-1)*1.36)/math.sin(1.36) for q in (.14, .5, .86)]; y = 20.4+r*H0
    a, m, b = sl(x0, y), sl(x1, y+H0*.92), sl(x2, y)
    return dict(p0=a, c=[(None, None, m), (None, None, b)], closed=False)
red, crm = [], []
for r in range(ROW):
    for c in range(COL):
        on = wz(c, r)
        (crm if on else red).append(stitch(c, r))
defs.append(f'<clipPath id="koK"><path d="{dgeom(body_.buffer(.2), .6)}"/></clipPath>')
rk.append(f'<g clip-path="url(#koK)"><path d="{dump(red)}" fill="none" stroke="#7b1525" stroke-width="1.5" stroke-linecap="round" opacity=".42"/><path d="{dump(crm)}" fill="none" stroke="#ffeed3" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g>')
rk.append(el(dgeom(Polygon([sl(x, y) for x, y in ((-1, 18), (-.66, 18), (-.66, 72), (-1, 72))]), .5), '#4a0f1c', 'opacity=".3"'))
SLEEVE = ''.join(rk)

BASE = f'<svg viewBox="0 0 320 360"><defs>{"".join(defs)}{"".join(hd)}</defs>{GLOW}{BONE.replace("@REKAW_TYL@", TYL).replace("@DRUT@", DRUT)}{SLEEVE}{CORE}</svg>'
OVER = [f'<svg viewBox="0 0 320 360" class="sp{k}">{sparks(s)}</svg>' for k, s in enumerate((3, 8, 21))]
if __name__ == '__main__':
    css = 'body{margin:0;background:#9a5b00}svg{position:absolute;left:0;top:0;width:100vw;height:112.5vw}.sp1{opacity:.5}.sp2{opacity:.0}'
    open('podglad/konczyny.html', 'w').write(f'<style>{css}</style><svg style="width:0;height:0"><defs>{kropki.DEFS}</defs></svg>'+BASE+''.join(OVER))
    print('baza', len(BASE), 'iskry', sum(map(len, OVER)), 'kość', len(BONE), 'rękaw', len(SLEEVE))
