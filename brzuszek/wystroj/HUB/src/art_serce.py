# Serce i płuca: drzewo oskrzelowe jako pęk jemioły zawieszony na wstążce; serce (osobna warstwa) bije.
from pioro import *
import kropki
defs, o = [], []
E = .55
R = random.Random(11)
def pl(t, step=.7): return poly(t, step)
def wst(P_, w, **k): return ribbon(line(spline(P_, closed=False), .7), w, **k)

# ---------- płuca ----------
RL = pl('100,60 113,68 126,88 134,114 137,146 135,182 132,214 127,244 121,268 113,284* 94,274 72,274 52,285 36,306* 31,282 32,242 38,196 48,152 61,112 77,79 89,63')
LL = pl('220,60 231,63 243,79 259,112 272,152 282,196 288,242 289,282 285,307* 266,285 246,275 226,279* 221,272 229,259 239,247 240,232 230,212 212,192 197,170 189,146 187,116 194,88 207,68')
defs += [rad('seP', 0, 0, 1, [(0, '#ffd9cc'), (.4, '#f3b0a2'), (.75, '#dd887b'), (1, '#c26359')], tf='matrix(120 0 0 190 78 140)'),
         rad('seL', 0, 0, 1, [(0, '#f8c5b8'), (.42, '#e59f92'), (.78, '#cb7469'), (1, '#a94c45')], tf='matrix(120 0 0 190 236 138)')]
o.append(el(dgeom(affinity.translate(unary_union([RL, LL]), 5, 8), 1.0), '#5e1712', 'opacity=".42"'))
o.append(relief('sePr', dgeom(RL, E), 'url(#seP)', (-.62, -.78), '#a8493f', '#6b1c17', '#fff3ec', s=3.4, st=12, hw=1.3, hop=.75, defs=defs))
o.append(relief('sePl', dgeom(LL, E), 'url(#seL)', (-.62, -.78), '#8f3630', '#6b1c17', '#ffe2d8', s=4, st=14, hw=1.2, hop=.6, defs=defs))
# szczeliny: prawa pozioma i skośna, lewa skośna
FI = [[(135, 188), (112, 189), (84, 185), (60, 188), (39, 196)], [(35, 214), (52, 236), (70, 256), (90, 274)], [(285, 210), (270, 234), (254, 258), (240, 276)]]
fl = [line(spline(f, closed=False), .8) for f in FI]
o.append(f'<g fill="none" stroke-linecap="round"><path d="{"".join(dl(l,.4) for l in fl)}" stroke="#8c332c" stroke-width="2.2"/><path d="{"".join(dl([(x-.6,y-1.4) for x,y in l],.4) for l in fl)}" stroke="#ffe6dc" stroke-width="1" opacity=".75"/></g>')

# ---------- drzewo oskrzelowe ----------
B = {   # pień i oskrzela płatowe/segmentowe – ręcznie, dalej podział dychotomiczny
 'P': [((153.5, 150), (143, 160), (133, 173), 8.6), ((133, 173), (120, 166), (109, 158), 6.4), ((133, 173), (127, 187), (123, 203), 7)],
 'L': [((166.5, 150), (182, 162), (200, 177), 7.8), ((200, 177), (211, 172), (222, 162), 6), ((200, 177), (207, 192), (212, 209), 6.4), ((206, 172), (222, 180), (236, 190), 5)]}
SEG = {  # segmentowe: (początek, kierunek w stopniach, długość, grubość, głębokość)
 'P': [((109, 158), -98, 40, 4.6, 4), ((109, 158), -140, 32, 4.2, 4), ((109, 158), 172, 32, 4.2, 4), ((123, 203), 158, 34, 4.2, 4), ((123, 203), 116, 30, 4.4, 4), ((123, 203), 84, 34, 4.6, 4)],
 'L': [((222, 162), -92, 40, 4.6, 4), ((222, 162), -46, 32, 4.2, 4), ((222, 162), 2, 32, 4.2, 4), ((236, 190), -4, 22, 3.8, 4), ((236, 190), 44, 26, 3.8, 4), ((212, 209), 47, 44, 4.4, 4), ((212, 209), 66, 34, 4.2, 4)]}
G_, tips = [], []
def grow(p, a, l, w, n, lung, side):
    a += R.uniform(-6, 6); t = math.radians(a); q = (p[0]+l*math.cos(t), p[1]+l*math.sin(t)); tries = 0
    while not lung.contains(Point(q)) and tries < 7: l *= .8; q = (p[0]+l*math.cos(t), p[1]+l*math.sin(t)); tries += 1
    if l < 4: tips.append((p, a, side)); return
    b = R.uniform(-.1, .1)*l; md = ((p[0]+q[0])/2-math.sin(t)*b, (p[1]+q[1])/2+math.cos(t)*b)
    G_.append((p, md, q, w))
    if n <= 0: tips.append((q, a, side)); return
    s = R.uniform(23, 34); k = R.uniform(.66, .8)
    grow(q, a-s, l*k, w*.7, n-1, lung, side); grow(q, a+s*R.uniform(.85, 1.15), l*R.uniform(.62, .78), w*.7, n-1, lung, side)
for sd, lung in (('P', RL.buffer(-9)), ('L', LL.buffer(-9))):
    for p, a, l, w, n in SEG[sd]: grow(p, a, l, w, n-2 if n > 3 else n-1, lung, sd)
def tw(L, w0, w1): return wst(L, lambda t: w0+(w1-w0)*t, n=10)
tree = [tw(g[:3], g[3], g[3]*.84) for v in B.values() for g in v]+[tw(g[:3], g[3], g[3]*.74) for g in G_]
TREE = unary_union(tree)
defs.append(rad('seT', 150, 150, 170, [(0, '#fffdf2'), (.5, '#fbf3dc'), (1, '#e9d9b8')]))
o.append(el(dgeom(affinity.translate(TREE, 1.6, 2.6), .7), '#7d2a22', 'opacity=".5"'))
o.append(relief('seD', dgeom(TREE, .5, 55), 'url(#seT)', (-.6, -.8), '#c9a77c', None, None, s=1.1, st=2, stip=None, defs=defs))
# jagody = pęcherzyki
defs.append(rad('seJ', .36, .32, .72, [(0, '#ffffff'), (.45, '#f6f6e6'), (.8, '#d3dbbf'), (1, '#93a486')], units=False))
defs.append('<g id="seB"><circle cx="1" cy="1.7" r="4.3" fill="#5e1712" opacity=".4"/><circle r="4.1" fill="url(#seJ)"/><circle cx="1.3" cy="1.5" r=".6" fill="#5f6d4c"/></g>')
defs.append('<g id="seY"><path d="M0 0C3.500-4.400 9.500-6.200 15-4.300 17.400-3.400 18 -1.800 16.600-.3 12.500 3.300 5.500 3.600 0 0z" fill="#4a1712" opacity=".34" transform="translate(1 2)"/><path d="M0 0C3.500-4.400 9.500-6.200 15-4.300 17.400-3.400 18-1.800 16.600-.3 12.500 3.300 5.500 3.600 0 0z" fill="url(#seLf)"/><path d="M1.500-.4Q8-2.400 15-2.200" stroke="#e6f0c8" stroke-width=".8" fill="none" opacity=".8"/></g>'.replace('00', ''))
lvs = []
for p, a, sd in tips:
    lung = RL if sd == 'P' else LL
    for s_ in (-1, 1):
        for sc in (1, .8, .62):
            t = math.radians(a+s_*46); e = (p[0]+16.5*sc*math.cos(t), p[1]+16.5*sc*math.sin(t))
            if lung.buffer(-2).contains(Point(e)): lvs.append(f'<use href="#seY" transform="translate({num(p[0])} {num(p[1])})rotate({num(a+s_*46,0)}){f"scale({sc} {num(sc*s_,2)})" if (sc < 1 or s_ < 0) else ""}"/>'); break
o.append(''.join(lvs))
ber = []; occ = []
R2 = random.Random(5)
for p, a, sd in tips:
    lung = RL if sd == 'P' else LL
    for k in range(3):
        t = math.radians(a+(k-1)*112+R2.uniform(-12, 12)); r = 3.8; q = (p[0]+r*math.cos(t), p[1]+r*math.sin(t))
        if lung.buffer(-4.6).contains(Point(q)) and all((q[0]-x)**2+(q[1]-y)**2 > 38 for x, y in occ): occ.append(q); ber.append(q)
o.append(''.join(f'<use href="#seB" x="{num(x)}" y="{num(y)}"/>' for x, y in sorted(ber, key=lambda q: q[1])))

# ---------- tchawica ----------
tr_ = pl('150.5,34* 169.5,34* 169,80 168.5,118 172,152* 160,146 148,152* 151.500,118 151,80')
defs.append(lin('seC', 149, 0, 171, 0, [(0, '#cdb58c'), (.3, '#fffaea'), (.6, '#f6ead0'), (1, '#b9976a')]))
o.append(el(dgeom(affinity.translate(tr_, 3, 3), .6), '#5e1712', 'opacity=".4"'))
o.append(f'<path id="seTr" d="{dgeom(tr_, .5)}" fill="#c49a72"/>')
rg = []
for k, y in enumerate(np.arange(38, 146, 8.1)):
    w = 9.9+(0 if y < 125 else (y-125)*.05); rg.append(dgeom(wst([(160-w, y-1.6), (160-w*.5, y+.7), (160, y+1.3), (160+w*.5, y+.7), (160+w, y-1.6)], 5.3, n=12), .5))
o.append(f'<path d="{"".join(rg)}" fill="url(#seC)"/>')

o.append('<ellipse cx="160" cy="34.500" rx="9.700" ry="3.300" fill="#fffaea" stroke="#a8804f" stroke-width=".9"/><ellipse cx="160" cy="34.700" rx="7" ry="2" fill="#6b2a22"/>'.replace('00"', '"'))

# ---------- naczynia ----------
defs += [lin('seA', 134, 0, 206, 0, [(0, '#ffb79c'), (.3, '#ff9a80'), (.6, '#e8584c'), (1, '#a62a33')]), lin('seV', 118, 0, 226, 0, [(0, '#c3cdf2'), (.35, '#9aa8e0'), (.7, '#7482c4'), (1, '#4c578f')])]
def ves(id, P_, w, fill, shade, rim, s=3.4, hw=1.4, end=None, **k):
    g = wst(P_, w, cap=False); r = relief(id, dgeom(g, .5), fill, (-.75, -.66), shade, rim, '#fff', s=s, st=s*2, hw=hw, hop=.55, defs=defs, **k)
    if end:   # przekrój naczynia
        (x, y, rx, ry, rot), dk = end, k.get('dk', '#7a1420')
        r += f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" transform="rotate({rot} {x} {y})" fill="#fbd9c8" stroke="{rim}" stroke-width="1"/><ellipse cx="{x}" cy="{y}" rx="{num(rx*.68)}" ry="{num(ry*.62)}" transform="rotate({rot} {x} {y})" fill="{rim}"/>'
    return r
AS, AR, VS, VR = '#a52a30', '#5d0f1c', '#5663a6', '#262f66'
# tętnica płucna prawa (za aortą), żyły płucne
o.append(ves('se1', [(186, 160), (160, 163), (128, 166), (112, 170)], lambda t: 15-3*t, 'url(#seV)', VS, VR)+'@LUM1@')
# łuk aorty z tyłu: część zstępująca
# odgałęzienia łuku
o.append(ves('se3', [(181, 134), (186, 116), (194, 97)], lambda t: 11-1.5*t, 'url(#seA)', AS, AR, 2, 1, (194.300, 96.500, 5, 2.600, 22)))
o.append(ves('se4', [(168, 130), (171, 112), (174, 91)], lambda t: 10-1.2*t, 'url(#seA)', AS, AR, 2, 1, (174.200, 90.500, 4.600, 2.400, 6)))
o.append(ves('se5', [(155, 134), (149, 114), (141, 96)], lambda t: 13.500-1.5*t, 'url(#seA)', AS, AR, 2.4, 1.1, (140.700, 95.500, 6.200, 3, -24)))
# żyła główna górna z żyłami ramienno-głowowymi
gv = unary_union([wst([(112, 98), (120, 110), (129, 122), (133, 142)], lambda t: 12.5+4*t, cap=False), wst([(203, 104), (180, 111), (154, 118), (134, 130)], lambda t: 11+4*t, cap=False), wst([(132, 124), (133, 150), (134, 172), (133, 196)], lambda t: 17+2.5*t, cap=False)]).buffer(2).buffer(-4).buffer(2)
o.append(relief('se6', dgeom(gv, .5), 'url(#seV)', (-.75, -.66), VS, VR, '#fff', s=3, st=6.5, hw=1.3, hop=.55, defs=defs))
def lum(x, y, rx, ry, r, c='#dfe4fb', k=None): k = k or VR; return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" transform="rotate({r} {x} {y})" fill="{c}" stroke="{k}" stroke-width="1"/><ellipse cx="{x}" cy="{y}" rx="{num(rx*.66)}" ry="{num(ry*.6)}" transform="rotate({r} {x} {y})" fill="{k}"/>'
o.append(lum(111.4, 97, 6.2, 3, -38)+lum(204, 103.6, 3, 5.6, -14))
# aorta wstępująca i łuk
o.append(ves('se9', [(163, 200), (156, 178), (153, 156), (160, 138), (175, 130.5), (189, 136), (197, 151), (198.5, 178)], lambda t: 25-4*t, 'url(#seA)', AS, AR, 4, 1.8))
# pień płucny i tętnica płucna lewa
o.append(ves('se10', [(180, 206), (181, 184), (187, 166), (203, 157), (221, 159.5)], lambda t: 26-9*t, 'url(#seV)', VS, VR, 4, 1.8)+lum(221.4, 159.6, 3.2, 8.4, 10))
# żyła główna dolna
o.append(ves('se11', [(133, 262), (134, 278), (135.5, 291)], 17, 'url(#seV)', VS, VR, 3, 1.2)+lum(135.700, 291.500, 8.400, 2.800, -5).replace('00"', '"'))
BASE_ = ''.join(o).replace('@LUM1@', lum(111.8, 170, 2.6, 6, 14))

# ---------- serce (warstwa bijąca) ----------
h = []
RA = pl('133,184 124,190 117,203 113,222 114,244 121,262 132,273 142,268 150,240 152,212 147,192')
RAu = pl('131,190* 138,184 147,181 156,184 163,190 160,197 153,203 143,206 134,203')
V_ = pl('152,206* 158,196 167,188 178,184 190,184 202,187 215,195 227,208 236,224 242,243 244,262 241,279 235,291 226,297 213,298 196,294 174,289 152,281 135,271 133,262 139,244 146,225')
LAu = pl('198,190* 203,181 212,175 222,174 229,180 229,189 223,197 214,203 205,202')
defs += [rad('seH', 0, 0, 1, [(0, '#fff3cf'), (.2, '#ffd9a0'), (.42, '#ff9f74'), (.66, '#ee5f51'), (.86, '#c23240'), (1, '#8c1c34')], tf='matrix(84 0 0 88 178 232)'),
         rad('seHr', 0, 0, 1, [(0, '#ffc79a'), (.45, '#f58566'), (.8, '#cf4148'), (1, '#93203a')], tf='matrix(40 0 0 58 132 222)'),
         lin('seHl', 196, 176, 230, 204, [(0, '#ffab86'), (.5, '#e55d50'), (1, '#93203a')])]
h.append(relief('seRA', dgeom(RA, E), 'url(#seHr)', (-.7, -.7), '#a02a3d', '#4d0b1d', '#ffe9d4', s=3.4, st=8, hw=1.3, hop=.7, defs=defs))
h.append(relief('seLU', dgeom(LAu, E), 'url(#seHl)', (-.7, -.7), '#93203a', '#4d0b1d', '#ffe0c8', s=2.4, st=5, hw=1.1, hop=.7, defs=defs))
# lewa komora: ciemniejszy pas za bruzdą międzykomorową
LV = pl('200,186* 215,195 227,208 236,224 242,243 244,262 241,279 235,291 226,297 219,297* 215,276 211,252 206,226 200,204')
CV = [(196, 192), (201, 208), (206, 228), (211, 250), (215, 272), (220, 294)]
pre = el(dgeom(LV, .6), '#8c1c34', 'opacity=".28"') + '<ellipse cx="166" cy="222" rx="24" ry="13" fill="url(#seW)" transform="rotate(-52 166 222)"/><ellipse cx="226" cy="236" rx="7" ry="26" fill="url(#seW)" opacity=".75" transform="rotate(-20 226 236)"/>'
defs.append(rad('seW', .5, .5, .5, [(0, '#fffaf0', .8), (.6, '#fff0d8', .3), (1, '#ffe9c8', 0)], units=False))
h.append(relief('seVe', dgeom(V_, E), 'url(#seH)', (-.6, -.8), '#a3253c', '#4d0b1d', '#fff1dc', s=4.4, st=12, hw=1.5, hop=.75, defs=defs, pre=pre))
# naczynia wieńcowe
def vs(L, w, a=.35, b=1.0): return wst(L, lambda t: w*(b+(a-b)*t), n=22)
art = [vs([(150, 205), (145, 219), (139, 238), (134, 256), (137, 270)], 3.6, .8), vs([(136, 262), (156, 271), (180, 279), (206, 286)], 2.8), vs([(143, 226), (157, 232), (170, 244)], 2),
       vs(CV, 3.9, .5), vs([(202, 211), (216, 221), (228, 236)], 2.8), vs([(207, 233), (221, 245), (233, 262)], 2.6), vs([(211, 253), (222, 266), (231, 282)], 2.2), vs([(204, 220), (195, 233), (190, 248)], 1.8), vs([(210, 246), (201, 258), (197, 270)], 1.7)]
ven = [vs([(x+4.2, y-1) for x, y in CV[::-1]], 2.7, .9, .4)]
h.append(el(dgeom(affinity.translate(unary_union(art), .9, 1.5), .5), '#6d1026', 'opacity=".5"'))
h.append(el(dgeom(unary_union(ven), .4), '#5a67b4')+el(dgeom(unary_union(art), .4), '#a3142e'))
h.append(f'<path d="{"".join(dl(line(spline([(x-.7, y-.5) for x, y in L], closed=False), .8), .35) for L in ([(149.500, 206), (144.500, 219), (138.500, 238), (134, 254)], CV[:-1]))}" fill="none" stroke="#ff9d8d" stroke-width=".9" stroke-linecap="round" opacity=".9"/>')
# uszko prawe na korzeniu aorty
defs.append(lin('seRg', 134, 182, 160, 204, [(0, '#ffc09a'), (.5, '#f0775f'), (1, '#b83046')]))
h.append(relief('seRU', dgeom(RAu, E), 'url(#seRg)', (-.6, -.8), '#a02a3d', '#4d0b1d', '#ffe9d4', s=2.4, st=5, hw=1.1, hop=.8, defs=defs, post='<path d="M141 186q3 6 1 14M149 184q3.500 6 1.500 13M156 186q2 5 0 9" fill="none" stroke="#a02a3d" stroke-width="1" stroke-linecap="round" opacity=".7"/>'))
HEART = ''.join(h)

# ---------- wstążka i gałązka jemioły ----------
k_ = []
defs += [lin('seG', 100, 20, 210, 80, [(0, '#fff1c4'), (.35, '#f6cf7a'), (.7, '#dda23f'), (1, '#a86a1c')]), lin('seGd', 110, 30, 210, 80, [(0, '#c98a2c'), (1, '#7c4711')]),
         lin('seLf', 0, -5, 3, 4, [(0, '#c4d79c'), (.45, '#94b070'), (1, '#54723f')])]
def leaf(x, y, a, l, w):
    P_ = [(0, 0), (l*.3, -w*.42), (l*.7, -w*.5), (l*.97, -w*.16), (l, w*.06), (l*.9, w*.34), (l*.55, w*.46), (l*.22, w*.3)]
    g = tr(poly(spline(P_, [1, 0, 0, 0, 0, 0, 0, 0]), .5), x, y, a); m1 = tr(LineString([(l*.08, 0), (l*.5, w*.04), (l*.86, 0)]), x, y, a)
    return g, m1
lv = [leaf(158, 60, 152, 40, 15), leaf(162, 60, 28, 40, 15), leaf(157, 62, 112, 33, 12.5), leaf(163, 62, 66, 33, 12.5), leaf(156, 58, 186, 30, 11), leaf(164, 58, -6, 30, 11)]
lu = unary_union([g for g, _ in lv])
k_.append(el(dgeom(affinity.translate(lu, 1.5, 3), .6), '#4e120e', 'opacity=".4"'))
for q, (g, m1) in enumerate(lv[4:]+lv[2:4]+lv[:2]):
    k_.append(relief(f'seE{q}', dgeom(g, .45), ['#7f9b62', '#7f9b62', '#8fab70', '#86a267', '#a9c085', '#9bb679'][q], (-.4, -.9), '#56733f', '#2c4023', '#e9f3cb', s=2, st=4, hw=.8, hop=.7, defs=defs, stip=None, rimw=.8)+f'<path d="{dl(list(m1.coords), .3)}" stroke="#e3efc4" stroke-width=".8" fill="none" opacity=".7"/>')
k_.append(''.join(f'<use href="#seB" transform="translate({x} {y})scale({s})"/>' for x, y, s in ((149, 72, 1.15), (158, 77, 1.2), (168, 74, 1.12), (174, 66, 1), (143, 64, .95))))
# kokarda
lpL = pl('158,49* 146,37 130,28 116,27 108,34 110,46 121,55 138,57')
lpR = pl('162,49* 174,37 190,28 204,27 212,34 210,46 199,55 182,57')
inL = pl('150,47* 138,39 126,35 118,37 117,43 125,48 138,50'); inR = pl('170,47* 182,39 194,35 202,37 203,43 195,48 182,50')
tlL = pl('155,52* 146,64 134,76 120,88* 127,90 131,98* 146,86 156,70 162,55*'); tlR = pl('165,52* 173,64 185,77 199,89* 192,91 188,99* 174,86 164,70 158,55*')
k_.append(el(dgeom(affinity.translate(unary_union([lpL, lpR, tlL, tlR]), 2, 3.4), .7), '#4e120e', 'opacity=".42"'))
k_.append(relief('seK1', dgeom(tlL, .5), 'url(#seG)', (-.6, -.8), '#b8792a', '#6b3d0c', '#fffbe8', s=2.6, st=5, hw=1, hop=.8, defs=defs, stip=None))
k_.append(relief('seK2', dgeom(tlR, .5), 'url(#seG)', (-.6, -.8), '#a86a1c', '#6b3d0c', '#fffbe8', s=2.6, st=5, hw=1, hop=.7, defs=defs, stip=None))
k_.append(relief('seK3', dgeom(unary_union([lpL, lpR]), .5), 'url(#seG)', (-.4, -.9), '#b8792a', '#6b3d0c', '#fffbe8', s=3, st=5, hw=1.2, hop=.9, defs=defs, stip=None))
k_.append(el(dgeom(unary_union([inL, inR]), .5), 'url(#seGd)'))
k_.append('<path d="M152 45q-9-8-22-13M151 53q-10 1-22-2M168 45q9-8 22-13M169 53q10 1 22-2" fill="none" stroke="#a86a1c" stroke-width="1.1" stroke-linecap="round" opacity=".75"/>')
kn = pl('153,42* 160,40.500 167,42* 169,49 167,57* 160,58.500 153,57* 151,49')
k_.append(relief('seK4', dgeom(kn, .4), 'url(#seG)', (-.5, -.86), '#b8792a', '#6b3d0c', '#fffbe8', s=2.4, st=4, hw=1.1, hop=.95, defs=defs, stip=None, post='<path d="M156 43q-1.500 7 .5 14M163 43q2 7 0 13" fill="none" stroke="#a86a1c" stroke-width="1" opacity=".7"/>'))
BOW = '<path d="M160-10V-420" fill="none" stroke="#6b3d0c" stroke-width="3"/><path d="M160-10V-420" fill="none" stroke="#f0c667" stroke-width="1.7"/><path d="M156 44C152 30 156 12 160-12 164 12 168 30 164 44" fill="none" stroke="#6b3d0c" stroke-width="3"/><path d="M156 44C152 30 156 12 160-12 164 12 168 30 164 44" fill="none" stroke="#f0c667" stroke-width="1.7"/>'+''.join(k_)
BASE = f'<svg viewBox="0 0 320 360"><defs>{"".join(defs)}</defs><g transform="translate(-16 -4)scale(1.1)">{BASE_}{BOW}</g></svg>'
GLOW = '<svg viewBox="0 0 320 360" class="hg"><defs>'+rad('seGl', 182, 254, 118, [(0, '#ffd9a0', .8), (.45, '#ffae6e', .34), (1, '#ff8e5a', 0)])+'</defs><circle cx="182" cy="254" r="118" fill="url(#seGl)"/></svg>'
OVER = GLOW+f'<svg viewBox="0 0 320 360" class="hb"><g transform="translate(-16 -4)scale(1.1)">{HEART}</g></svg>'
if __name__ == '__main__':
    open('podglad/serce.html', 'w').write(f'<style>body{{margin:0;background:#b5443a}}svg{{position:absolute;left:0;top:0;width:100vw;height:112.5vw}}</style><svg style="width:0;height:0"><defs>{kropki.DEFS}</defs></svg>'+BASE+OVER)
    print('baza', len(BASE), 'serce', len(HEART), 'kokarda', len(BOW), 'jagód', len(ber), 'defs', sum(map(len, defs)))
