# Czaszka od przodu (norma frontalis) z punktów kraniometrycznych w mm; czapka w warkocze, szalik.
from pioro import *
import kropki
K = 1.165; CX = 160; Y0 = 190
def m(x, y): return (CX+x*K, Y0+y*K)
def half(t):  # zapis połowy prawej -> punkty w układzie obrazu
    a, c = pts(t); return [m(*p) for p in a], c
def sym(t, step=.6):
    a, c = pts(t); b = [(-x, y) for x, y in a[::-1]]; cb = c[::-1]
    if abs(a[0][0]) < 1e-6: b = b[:-1]; cb = cb[:-1]
    if abs(a[-1][0]) < 1e-6: b = b[1:]; cb = cb[1:]
    return poly(spline([m(*p) for p in a+b], c+cb), step)
def one(t, step=.6, side=1):
    a, c = pts(t); return poly(spline([m(side*x, y) for x, y in a], c), step)
MIR = 'transform="matrix(-1 0 0 1 320 0)"'
defs, o = [], []
E = .5
def two(d, fill, extra='', id=None):
    i = id or f'cz{len(defs)}'; defs.append(f'<path id="{i}" d="{d}"/>')
    return f'<use href="#{i}" fill="{fill}"{(" "+extra) if extra else ""}/><use href="#{i}" fill="{fill}"{(" "+extra) if extra else ""} {MIR}/>'

defs += [rad('czB', 122, 150, 215, [(0, '#fffefa'), (.34, '#fbf8ff'), (.6, '#e4ddfd'), (.82, '#c0b5f4'), (1, '#9a8de9')]),
         rad('czM', 128, 230, 170, [(0, '#fdfbff'), (.35, '#efeaff'), (.65, '#cfc6f9'), (1, '#9487e6')]),
         rad('czO', 0, 0, 1, [(0, '#090426'), (.42, '#130b45'), (.8, '#271c7c'), (1, '#43369f')], tf='matrix(29 0 0 25 184 187)'),
         lin('czT', 0, 60*K+Y0, 0, 76*K+Y0, [(0, '#fffffb'), (1, '#e6defb')]),
         rad('czH', .5, .5, .5, [(0, '#5a4bd0', .62), (.55, '#6b5cdc', .3), (1, '#7a6be4', 0)], units=False),
         rad('czW', .5, .5, .5, [(0, '#fff', .95), (.5, '#fff', .5), (1, '#fff', 0)], units=False)]
SH = '#8e80e4'

# --- za żuchwą: wyrostki sutkowate, cień przestrzeni podskroniowej
mast = one('64,10* 66,20 63,33 58,44 53.5,47.5 49.5,43 47,30 48,16*')
o.append(two(dgeom(mast, E), '#a99cee'))
o.append(two(dgeom(one('60,14* 64.5,22 61,35 56.5,44 54,46 55.5,34 56,22*'), E), '#cfc5fa', 'opacity=".8"'))
o.append(el(dgeom(sym('0,40 38,34 48,26* 52,30 50,46 44,62 36,72 0,76'), .7), '#20166a'))

# --- żuchwa
mand = sym('0,73.5 9,73.8 19,72.6 28,70 33.5,66.5* 38,60 41.5,49 43.5,38 45.5,26* 58.5,18* 58.2,34 56.2,52 53,67 49.5,76.5 43,85.5 34,94 25.5,100.5 18,104.6 9,105.8 0,104.6')
o.append(relief('czJ', dgeom(mand, E), 'url(#czM)', (-.55, -.83), SH, '#2b1f86', '#fff', s=2.8, st=7, hw=1.3, hop=.85, defs=defs,
   pre=(f'<ellipse cx="{num(m(0,84)[0])}" cy="{num(m(0,84)[1])}" rx="22" ry="7.5" fill="url(#czH)" opacity=".55"/>'
        f'<ellipse cx="{num(m(31,88)[0])}" cy="{num(m(31,88)[1])}" rx="25" ry="15" fill="url(#czH)" transform="rotate(-38 {num(m(31,88)[0])} {num(m(31,88)[1])})"/>'
        f'<ellipse cx="{num(m(-34,86)[0])}" cy="{num(m(-34,86)[1])}" rx="20" ry="9" fill="url(#czH)" opacity=".5" transform="rotate(40 {num(m(-34,86)[0])} {num(m(-34,86)[1])})"/>'
        f'<ellipse cx="{num(m(-6,96)[0])}" cy="{num(m(-6,96)[1])}" rx="17" ry="9" fill="url(#czW)"/>'
        f'<ellipse cx="{num(m(48,44)[0])}" cy="{num(m(48,44)[1])}" rx="12" ry="24" fill="url(#czH)"/>')))
# cień szczęki na gałęzi żuchwy
o.append(f'<g clip-path="url(#czJc)">{el(dgeom(sym("0,30 40,36 47,39 62,26 66,14 66,28 58,37 48,45.5 41,52 38,58 0,60"), .7), "#3b2da6", "opacity=\".5\"")}</g>')
o.append(two(dgeom(one('22.2,86.2 24.6,84.9 26.6,86.4 25.8,88.6 23.4,89'), .3), '#2a1e84'))
o.append(f'<path d="{dl([m(*p) for p in ((-11,101.5),(-6,99.6),(0,98.6),(6,99.6),(11,101.5))],.3)}" fill="none" stroke="{SH}" stroke-width="1" stroke-linecap="round" opacity=".7"/>')

# --- mózgoczaszka z twarzą
sk = sym('0,-66 42,-66 66,-54 71.5,-38 70.8,-20 67.6,-4* 69,4 68,12 64.8,20.5 60,27.5 54,33 47.8,37.2 43.6,37.4* 39.6,42.5 37.8,48.5 37,55.5* 28,57.4 15,57 7,55.6 0,56.2')
o.append(relief('czC', dgeom(sk, E), 'url(#czB)', (-.6, -.8), SH, '#2b1f86', '#fff', s=2.8, st=8, hw=1.4, hop=.9, defs=defs))
G = []
# dół skroniowy (za kresą skroniową)
defs.append(lin('czF', 0, m(0, -40)[1], 0, m(0, 4)[1], [(0, '#8577e0', .12), (.6, '#7263d6', .55), (1, '#5143bd', .85)]))
G.append(two(dgeom(one('73,-50* 72.5,-38 71.5,-20 68.4,-4.5 69.8,3.4* 64,1.8 59.4,-.6 56.6,-5* 55.6,-13 53,-20 50.6,-31 50.8,-44*'), E), 'url(#czF)'))
# hollows
def hol(x, y, rx, ry, rot=0, op=1, f='czH'):
    a, b = m(x, y); return f'<ellipse cx="{num(a)}" cy="{num(b)}" rx="{num(rx*K)}" ry="{num(ry*K)}" fill="url(#{f})"{f" opacity=\"{num(op,2)}\"" if op < 1 else ""}{f" transform=\"rotate({rot} {num(a)} {num(b)})\"" if rot else ""}/>'
G += [hol(28, 39, 11, 9, -20), hol(-28, 39, 10, 8, 20, .75), hol(46, 30, 13, 6, -38, .8), hol(-46, 31, 12, 5, 38, .6), hol(60, 20, 7, 12, 20, .8), hol(0, -8, 9, 7, 0, .8), hol(9, 4, 5, 12, 0, .7),
      hol(54, 4, 6, 14, 0, .55), hol(20, 50, 20, 6, 0, .45)]
G += [hol(-30, -44, 34, 17, -10, .95, 'czW'), hol(-13, -25, 13, 5, 12, .9, 'czW'), hol(15, -25, 12, 4.4, -12, .55, 'czW'), hol(-51, 17, 13, 7, 28, .95, 'czW'), hol(50, 16, 11, 5.500, -28, .4, 'czW'), hol(-14.500, 30, 4, 12, 12, .8, 'czW')]
# cień prawej strony
defs.append(lin('czR', 168, 180, 262, 214, [(0, '#5a4bd0', 0), (.45, '#5a4bd0', .22), (1, '#4436bd', .62)]))
G.append(f'<use href="#czC" fill="url(#czR)"/>')
o.append(f'<g clip-path="url(#czCc)">{"".join(G)}</g>')
# łuki brwiowe – cień nad brzegiem nadoczodołowym
orb = '11.8,-7 14.2,-14 20.5,-18.2 31,-19.8 41.5,-18.8 49.3,-13 52.4,-3 51,7 45.2,14.6 35.5,18.5 25,17.4 16.8,12.2 12.6,4.6'
# brzeg oczodołu: najpierw jasna warga, potem wnętrze
Or = one(orb)
o.append(two(dgeom(Or.buffer(2.6), .6), '#fff', 'opacity=".55"'))
o.append(two(dgeom(affinity.translate(Or.buffer(1.6), 0, -1.2), .6), '#8577e0', 'opacity=".55"'))
defs.append(f'<path id="czo" d="{dgeom(Or, .4)}"/><clipPath id="czoc"><use href="#czo"/></clipPath>')
ins = ('<use href="#czo" fill="url(#czO)"/><g clip-path="url(#czoc)">'
   # ściana boczna: skrzydło większe kości klinowej + kość jarzmowa
   + el(dgeom(one('25,2.5* 38,-6 46,-9 56,-12* 56,12 47,13.5 38,8.500 30,4.500*'), .6), '#4a3dbd', 'opacity=".3"')
   # ściana przyśrodkowa i dno
   + el(dgeom(one('9,-12* 16,-12 19,-5 20.500,1 24,5 32,10.500 40,14.500 38,22* 8,22*'), .6), '#5d4fd0', 'opacity=".34"')
   + el(dgeom(one('9,-4* 13.500,-4 15.500,2 17,8 15,14* 6,12*'), .6), '#8d80ea', 'opacity=".42"')
   # szczelina oczodołowa górna i dolna, kanał wzrokowy (w półmroku, nie kreską)
   + el(dgeom(one('23.2,3.2 22.6,.6 25,-2.2 29.5,-5.4 34.5,-8.4 38.6,-10 38.2,-8.6 33.8,-5.4 29.6,-1.2 26.2,2.8'), .35), '#04011a', 'opacity=".45"')
   + el(dgeom(one('25,6.2 28.4,7.2 33.2,9.8 38.4,12.8 41.2,14 40,15 35.6,12.8 30,9.6 25.4,7.6'), .35), '#04011a', 'opacity=".22"')
   + f'<ellipse cx="{num(m(19.8,-3.4)[0])}" cy="{num(m(19.8,-3.4)[1])}" rx="2.1" ry="2.4" fill="#04011a" opacity=".6"/>'
   # cień stropu
   + el(dgeom(Or.difference(affinity.translate(Or, 0, 7)), .6), '#0a0630', 'opacity=".55"')
   + '</g>')
defs.append(f'<g id="czOI">{ins}</g>')
o.append(f'<use href="#czOI"/><use href="#czOI" {MIR}/>')
# krawędź dolna oczodołu – światło
o.append(f'<path d="{dl(line(spline([m(-49.5,11),m(-43,17.6),m(-33,20.200),m(-22,17.800),m(-14.500,11)],closed=False),.6),.3)}{dl(line(spline([m(17,14.500),m(27,19.500),m(38,20),m(46,16.500)],closed=False),.6),.3)}" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".85"/>')
o.append(two(dgeom(one('23.200,-19.900 25.600,-20.400 27.600,-19.600 26.600,-17.200 24.200,-17.200'), .3), '#3c2fae', 'opacity=".85"'))

# --- nos: otwór gruszkowaty, przegroda, małżowiny, kości nosowe
pir = sym('0,11.6 3.600,10.600 6.600,13.200 9.200,19 11.600,25.600 12.300,31 10.300,35.400 6,37.300 2.600,36.600 0,34.200*')
o.append(el(dgeom(pir.buffer(1.7), .5), '#fff', 'opacity=".5"'))
defs.append(f'<path id="czn" d="{dgeom(pir, .35)}"/><clipPath id="cznc"><use href="#czn"/></clipPath>')
defs.append(lin('czN', 0, m(0, 11)[1], 0, m(0, 37)[1], [(0, '#0f0a3a'), (.6, '#221777'), (1, '#4032b0')]))
o.append('<use href="#czn" fill="url(#czN)"/><g clip-path="url(#cznc)">'
   + el(dgeom(one('.200,10* 1.500,10* 1.700,22 2.200,30 2.600,38* -.900,38* -.700,28 -.300,20'), .3), '#a497ee')
   + el(dgeom(one('13,25* 8.400,26.200 5,28.800 4.200,31.200 6.200,32.200 9.600,31.200 14,32.500*'), .3)+dgeom(one('13,25* 8.400,26.200 5,28.800 4.200,31.200 6.200,32.200 9.600,31.200 14,32.500*', side=-1), .3), '#8478e2')
   + el(dgeom(one('10,15* 6.600,17.200 5,20 5.800,22 8.400,21.600 12,21*'), .3)+dgeom(one('10,15* 6.600,17.200 5,20 5.800,22 8.400,21.600 12,21*', side=-1), .3), '#5a4cc8')
   + '</g>')
nas = sym('0,-14.500 3,-15 5.600,-13.800* 4.700,-6 5.200,1 7.200,7.600 8,11.400* 4.400,11.200 1.600,13.600 0,14.200')
o.append(relief('czK', dgeom(nas, .4), '#f1ecff', (-.8, -.6), '#a497ee', '#6a5bd2', '#fff', s=3.4, st=5, hw=.9, defs=defs, rimw=.7, stip='kC'))
o.append(f'<path d="{dl([m(0,-14),m(.4,-4),m(0,6),m(0,13)],.3)}" fill="none" stroke="#7a6cd8" stroke-width=".8" opacity=".9"/>')

# --- szwy i kresy
def seams(L, w=.9, c='#7163d2', op=.75):
    d = ''.join(dl(line(spline([m(s*x, y) for x, y in l], closed=False), .7), .3) for l in L for s in (1, -1))
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" opacity="{op}"/>'
o.append(seams([[(5.6, -13.8), (8, -12.2), (11.4, -11.6)], [(52, -8.4), (54, -9.4), (56, -8.6), (58.4, -9.2)], [(35, 19.6), (37.4, 23), (39.2, 26.4), (42.6, 30.600), (45.6, 36.2)],
                [(62.8, 5.2), (61.6, 9), (62.4, 13), (60.6, 17.500), (59.8, 25)], [(56.4, -14), (60, -17), (62.4, -23), (66, -27), (70.400, -29)], [(58.500, -9), (62, -10.500), (64.600, -14), (64.2, -20), (62.4, -23)]]))
o.append(seams([[(53.4, -12.8), (51, -22), (50.4, -33), (52, -46)]], 1, '#fff', .6))
o.append(two(dgeom(one('26.4,26.4 29.2,25 31.2,26.6 30.200,29.200 27.2,29.4'), .3), '#2a1e84'))
o.append(two(dgeom(one('50.4,16.8 52,16.2 52.6,17.8 51,18.6'), .3), '#4a3cc0'))

# --- zęby
UP = [(.15, 8.3, 10.3, .6), (8.6, 14.7, 9.2, 1.2), (15, 21.300, 10.4, 2.6), (21.600, 26.6, 8.6, 1.2), (26.900, 30.900, 8.2, 1.2), (31.2, 34.4, 7.4, 1), (34.6, 36.4, 6.8, .8)]
LO = [(.15, 5.2, 8, .5), (5.45, 10.8, 8.2, .5), (11.1, 17, 9, 2), (17.3, 22.6, 8.2, 1.2), (22.9, 27.4, 7.8, 1), (27.7, 31.200, 7, .8), (31.4, 33.400, 6.500, .8)]
def tooth(a, b, y, h, tip, up):
    w = b-a; s = 1 if up else -1; e = y+s*h
    p = [(a+w*.12, y), (a+w*.5, y-s*1.3), (b-w*.12, y), (b, y+s*h*.45), (b-w*.06, e-s*.9*tip*.6), (a+w*.55, e+s*.15), (a+w*.05, e-s*.7*tip*.6), (a, y+s*h*.45)]
    return one(' '.join(f'{x},{yy}' for x, yy in p), .3)
yu = lambda x: 55.6-.0012*x*x; yl = lambda x: 73.6-.0052*x*x
o.append(el(dgeom(sym('0,53.500 22,53 37.5,51.5* 37,58 35.5,68* 26,72.500 12,75.500 0,76'), .7), '#160e4e'))
lo = unary_union([tooth(a, b, yl((a+b)/2), h, t, False) for a, b, h, t in LO]); up = unary_union([tooth(a, b, yu((a+b)/2), h, t, True) for a, b, h, t in UP])
defs.append(f'<path id="czl" d="{dgeom(lo, .3, 40)}"/><path id="czu" d="{dgeom(up, .3, 40)}"/><clipPath id="czuc"><use href="#czu"/></clipPath>')
defs += [lin('czZ1', 160, 0, 205, 0, [(0, '#f7f3ff'), (.4, '#e2dbfc'), (1, '#a99cea')]), lin('czZ2', 160, 0, 205, 0, [(0, '#f7f3ff'), (.25, '#fffefb'), (1, '#e9e3fd')]),
         lin('czZ3', 160, 0, 205, 0, [(0, '#cfc6f6'), (1, '#8476d8')]), lin('czZ4', 160, 0, 205, 0, [(0, '#cfc6f6'), (.4, '#dcd5fa'), (1, '#b9aef0')])]
o.append(f'<use href="#czl" fill="url(#czZ3)"/><use href="#czl" fill="url(#czZ4)" {MIR}/>')
o.append(f'<use href="#czu" transform="translate(-.8 1.4)" fill="#3a2ca6" opacity=".6"/>')
o.append(f'<use href="#czu" fill="url(#czZ1)"/><use href="#czu" fill="url(#czZ2)" {MIR}/>')
hl = [((a*.62+b*.38), yu((a+b)/2)+1.6, h*.5) for a, b, h, t in UP[:4]]
o.append(f'<path d="{"".join(f"M{num(m(x,y)[0])} {num(m(x,y)[1])}v{num(h*K)}" for x,y,h in hl)}" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".9"/>')
# wzgórki zębodołowe
jug = [(x, y0, y1) for x, y0, y1 in ((-18, 41, 52), (-11.5, 45, 53), (-4.4, 43, 52), (4.4, 43, 52), (18, 42, 52))]
o.append(f'<path d="{"".join(f"M{num(m(x,a)[0])} {num(m(x,a)[1])}V{num(m(x,b)[1])}" for x,a,b in jug)}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>')
o.append(f'<path d="{"".join(f"M{num(m(x,46)[0])} {num(m(x,46)[1])}V{num(m(x,53)[1])}" for x in (-15, -8, 0, 8.4, 14.8, 22))}" stroke="{SH}" stroke-width="1" stroke-linecap="round" opacity=".42"/>')
SKULL = ''.join(o)

# ---------- czapka ----------
h = []
def hm(u, v):
    """u -1..1 w poprzek, v 0..1 od wywinięcia do czubka"""
    w = 80*max(0, 1-(max(v, 0)*.985)**2.5)**.5*(1+.03*math.sin(v*3)); x = w*math.sin(u*math.pi/2*.96)/math.sin(math.pi/2*.96)
    y = -47-76*v+(4.2*(1-u*u))*(1-v)*1.0
    return m(x+3.0*v*v, y)
crown = Polygon([hm(-1, v) for v in np.linspace(0, 1, 40)]+[hm(1, v) for v in np.linspace(1, 0, 40)]+[hm(u, -.06) for u in np.linspace(1, -1, 20)]).buffer(1.2)
defs += [rad('czR1', 118, 72, 146, [(0, '#f4716a'), (.3, '#dd4048'), (.65, '#b4243a'), (1, '#74142c')]),
         rad('czP', 155, 20, 40, [(0, '#fffdf6'), (.5, '#f6ead6'), (.8, '#d8c5c4'), (1, '#a793b8')]),
         lin('czBr', 62, 0, 258, 0, [(0, '#cdbfc6'), (.2, '#fbf2e2'), (.45, '#fffaf0'), (.72, '#ecdfd6'), (1, '#a997bd')])]
h.append(relief('czc', dgeom(crown, .5), 'url(#czR1)', (-.55, -.83), '#7d1530', '#3c0b22', None, s=4, st=10, defs=defs, stip='kB'))
h.append('<g clip-path="url(#czcc)">')
# gładki ścieg między warkoczami: rządki oczek
st = []
for u in (-.68, -.61, -.27, -.2, .2, .27, .61, .68):
    for v in np.arange(.04, .93, .062):
        if abs(u) > 1-.05*v: continue
        a = hm(u-.035*(1-.2*v), v+.03); b = hm(u, v); c = hm(u+.035*(1-.2*v), v+.03)
        st.append(dict(p0=a, c=[(None, None, b), (None, None, c)], closed=False))
h.append(f'<path d="{dump(st)}" fill="none" stroke="#8c1a31" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>')
# warkocze
def cable(uc, du, n):
    L = []; vs = np.linspace(-.03, .96, n+1)
    for k in range(n):
        s = 1 if k % 2 == 0 else -1; v0, v1 = vs[k]-.02, vs[k+1]+.045
        p = [hm(uc+s*du*math.cos(math.pi*t)*(1-.15*v0), v0+(v1-v0)*t) for t in np.linspace(0, 1, 9)]
        L.append(p)
    return L
cb = []
for uc, du, n in ((-.84, .035, 7), (.84, .035, 7), (-.46, .075, 8), (.46, .075, 8), (0, .085, 8)):
    cb += [(uc, l) for l in cable(uc, du, n)]
def cabs(sel, w):
    d = [dl(l, .5) for uc, l in cb if sel(uc)]; r = ''
    for q in d:   # każdy splot osobno, żeby zachodził na poprzedni
        i = f'czw{len(defs)}'; defs.append(f'<path id="{i}" d="{q}"/>')
        r += f'<use href="#{i}" class="cza"/><use href="#{i}" class="czb"/><use href="#{i}" class="czd"/>'
    return r
h.append('<g fill="none" stroke-linecap="round">'+cabs(lambda u: True, 8)+'</g>')
h.append(f'<use href="#czc" fill="url(#czR3)"/></g>')
defs.append(lin('czR3', 160, 30, 262, 120, [(0, '#3c0b30', 0), (.5, '#3c0b30', .16), (1, '#2a0730', .6)]))
# wywinięcie w ściągacz
def bm(u, v):  # v 0 górna krawędź, 1 dolna
    x = (81+2.5*math.sin(v*math.pi))*math.sin(u*math.pi/2*.97)/math.sin(math.pi/2*.97); y = -53+25*v+(6.5*(1-u*u))
    return m(x, y)
brim = Polygon([bm(u, 0) for u in np.linspace(-1, 1, 40)]+[bm(1, v) for v in np.linspace(0, 1, 8)]+[bm(u, 1) for u in np.linspace(1, -1, 40)]+[bm(-1, v) for v in np.linspace(1, 0, 8)]).buffer(-2.5).buffer(4.5)
h.append(el(dgeom(affinity.translate(brim, 0, 4.5), .6), '#3a2ca6', 'opacity=".45"'))
h.append(el(dgeom(affinity.translate(brim, 0, -2.4), .6), '#5a0f24', 'opacity=".5"'))
h.append(relief('czb', dgeom(brim, .5), 'url(#czBr)', (-.3, -.95), '#a895b6', '#6a4f86', None, s=2.6, st=6, defs=defs, stip='kC'))
N = 23; g1, g2 = [], []
for k in range(N+1):
    u = -1+2*k/N; g1.append([bm(u, .02), bm(u, .5), bm(u, .98)])
    if k < N: u2 = u+1/N*.72; g2.append([bm(u2, .1), bm(u2, .5), bm(u2, .86)])
q = lambda L: ''.join(f'M{num(a[0])} {num(a[1])}Q{num(2*b[0]-(a[0]+c[0])/2)} {num(2*b[1]-(a[1]+c[1])/2)} {num(c[0])} {num(c[1])}' for a, b, c in L)
h.append(f'<g clip-path="url(#czbc)"><path d="{q(g1)}" fill="none" stroke="#9c87ae" stroke-width="2.1" opacity=".8"/><path d="{q(g2)}" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".85"/></g>')
# pompon
PX, PY = m(3, -139); R = 22; rn = random.Random(9); f1, f2, f3 = [], [], []
h.append(f'<circle cx="{num(PX)}" cy="{num(PY)}" r="{R-1}" fill="url(#czP)"/>')
def tuft(r0, a, l):
    a2 = a+rn.uniform(-.45, .45); p = (PX+r0*math.cos(a), PY+r0*math.sin(a))
    return f'M{num(p[0])} {num(p[1])}l{join([num(l*math.cos(a2)), num(l*math.sin(a2))])}'
f0 = [tuft(R-4, a+rn.uniform(-.06, .06), rn.uniform(4.2, 7)) for a in np.linspace(0, 2*math.pi, 64, endpoint=False)]
for k in range(190):
    a = rn.uniform(0, 2*math.pi); r0 = (R-3)*math.sqrt(rn.uniform(.0, 1)); lit = math.cos(a-math.radians(235))*r0/R
    (f1 if lit < -.3 else f2 if lit < .3 else f3).append(tuft(r0, a, rn.uniform(2.6, 4.6)))
h.append(f'<g fill="none" stroke-linecap="round" stroke-width="2.1"><path d="{"".join(f0)}" stroke="url(#czP)" stroke-width="2.6"/><path d="{"".join(f1)}" stroke="#b7a3bd"/><path d="{"".join(f2)}" stroke="#e6d8d2"/><path d="{"".join(f3)}" stroke="#fffaf0"/></g>')
HAT = ''.join(h)

# ---------- szalik ----------
w = []
defs += [lin('czS', 70, 0, 250, 0, [(0, '#8e1a33'), (.2, '#d23c46'), (.42, '#ea5a55'), (.66, '#cc3342'), (1, '#6d122f')]),
         lin('czS2', 80, 0, 250, 0, [(0, '#74142c'), (.35, '#b82a3b'), (.7, '#a32036'), (1, '#560d28')])]
def band(id, pts_, wd, fill, n=5, over=''):
    """wstęga szalika: ściągacz biegnie wzdłuż"""
    L = line(spline(pts_, closed=False), .8); g = ribbon(L, wd, cap=False).buffer(-3).buffer(5.5); R_ = resample(L, 40); N_ = normals(R_); t = np.linspace(0, 1, 40)
    W_ = np.array([wd(x) for x in t])
    a, b = [], []
    for k in range(n+1):
        f = (k/n-.5)*.94; a.append(dl([tuple(p) for p in R_+N_*(W_*f)[:, None]], .5))
        if k < n: f = ((k+.36)/n-.5)*.94; b.append(dl([tuple(p) for p in (R_+N_*(W_*f)[:, None])[2:-2]], .5))
    pre = f'<path d="{"".join(a)}" fill="none" stroke="#6d1230" stroke-width="1.9" opacity=".75"/><path d="{"".join(b)}" fill="none" stroke="#ff9d8d" stroke-width="1.5" stroke-linecap="round" opacity=".5"/>'
    return relief(id, dgeom(g, .55), fill, (-.3, -.95), '#5c0e2a', '#2d0a2a', None, s=3.4, st=8, defs=defs, post=pre+over)
SCB = el(dgeom(affinity.scale(Point(161, 303).buffer(1, 24), 82, 24), .6), '#3f0920')
low_ = [(80, 312), (90, 329), (118, 343), (156, 349), (196, 345), (228, 330), (240, 313)]
top_ = [(104, 286), (84, 291), (77, 302), (90, 319), (122, 333), (160, 338), (199, 333), (232, 318), (245, 301), (238, 290), (218, 285)]
tl_ = [(207, 330), (215, 343), (219, 366)]
def fr(x0, y0, x1, y1, n):
    r = random.Random(5); d = ''
    for k in range(n):
        t = (k+.5)/n; x = x0+(x1-x0)*t; y = y0+(y1-y0)*t; d += f'M{num(x)} {num(y)}l{join([num(r.uniform(-1, 2.4)), num(r.uniform(8, 11))])}'
    return f'<path d="{d}" stroke="#5c0e2a" stroke-width="4" stroke-linecap="round" fill="none"/><path d="{d}" stroke="#ffeed3" stroke-width="2.4" stroke-linecap="round" fill="none"/>'
w.append(fr(205.5, 366, 231, 362.5, 8))
w.append(band('czt', tl_, lambda t: 24+4*t, 'url(#czS2)', 4, '<path d="M196 354q20 5 40-4" fill="none" stroke="#ffeed3" stroke-width="4.6"/>'))
w.append(band('czs2', low_, lambda t: 9+14*math.sin(math.pi*t)**.7, 'url(#czS2)', 3))
w.append(band('czs', top_, lambda t: 9+21*math.sin(math.pi*t)**1.5, 'url(#czS)', 5))
SCARF = ''.join(w)
CSS = '.cza{stroke:#74122d;stroke-width:12.4}.czb{stroke:url(#czR1);stroke-width:9.6}.czd{stroke:#ffab9b;stroke-width:1.7;opacity:.5}'
TILT = 'transform="rotate(-4 160 322)"'
BASE = f'<svg viewBox="0 0 320 360"><defs>{"".join(defs)}</defs><g transform="translate(8 1)scale(.95)">{SCB}{SCARF}<g {TILT}>{SKULL}{HAT}</g></g></svg>'
if __name__ == '__main__':
    open('podglad/czaszka.html', 'w').write(f'<style>body{{margin:0;background:#5b4ee8}}svg{{position:absolute;left:0;top:0;width:100vw;height:112.5vw}}{CSS}</style><svg style="width:0;height:0"><defs>{kropki.DEFS}</defs></svg>'+BASE)
    print('baza', len(BASE), 'czaszka', len(SKULL), 'czapka', len(HAT), 'szalik', len(SCARF), 'defs', sum(map(len, defs)))
