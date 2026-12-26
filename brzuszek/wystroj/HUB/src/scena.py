# Scena pod Tatrami: składa pejzaż z części. Jedna jednostka = 1 px na komputerze; (0,0) = środek dolnej krawędzi strony; y ujemne w górę.
from pioro import *
import swierk, chata, rekwizyty as rk, pickle
defs = []
D = lambda g, e=.6, c=60: dgeom(g, e, c)
R = {k: v[0] for k, v in pickle.load(open('czesci/gory.pkl', 'rb')).items()}
# ---------- góry ----------
gr = lambda id, v: f'<linearGradient id="{id}" gradientUnits="userSpaceOnUse" x1="0" y1="-650" x2="0" y2="-205"><stop offset="0" stop-color="var(--{v}1)"/><stop offset=".58" stop-color="var(--{v}2)"/><stop offset="1" stop-color="var(--{v}3)"/></linearGradient>'
GORY = (f'<svg class="gory" viewBox="-1400 -690 2800 490" focusable="false" aria-hidden="true"><defs>{gr("gA", "ga")}{gr("gB", "gb")}{gr("gC", "gc")}{gr("gD", "gd")}</defs>'
        f'<path d="{R["cala"]}" fill="url(#gA)"/><path d="{R["jasn"]}" fill="url(#gC)"/><path d="{R["blask"]}" fill="url(#gD)"/><path id="gS" d="{R["cien"]}" fill="url(#gB)"/><use href="#gS" fill="url(#kB)" opacity=".5"/><path d="{R["gleb"]}" fill="var(--ge)" opacity=".72"/></svg>')
# ---------- wzgórza ----------
def stok(P_, dol=460):
    L = line(spline(P_, closed=False), 6); return Polygon([tuple(p) for p in L]+[(P_[-1][0], dol), (P_[0][0], dol)]), L
W1 = [(-1420, -236), (-1150, -250), (-900, -244), (-640, -226), (-400, -216), (-170, -209), (40, -212), (260, -220), (480, -230), (720, -242), (980, -252), (1420, -238)]
W2 = [(-1420, -192), (-1100, -206), (-820, -202), (-590, -188), (-420, -176), (-250, -158), (-90, -147), (70, -149), (220, -160), (380, -171), (560, -176), (740, -188), (980, -204), (1420, -192)]
W3 = [(-1420, -158), (-1100, -160), (-820, -146), (-600, -124), (-400, -104), (-200, -92), (0, -90), (160, -97), (330, -108), (500, -120), (680, -140), (900, -160), (1420, -156)]
yat = lambda W, x: float(np.interp(x, *zip(*[(p[0], p[1]) for p in line(spline(W, closed=False), 6)])))
g1, L1 = stok(W1); g2, L2 = stok(W2); g3, L3 = stok(W3)
hg = lambda id, y0, y1, v: f'<linearGradient id="{id}" gradientUnits="userSpaceOnUse" x1="0" y1="{y0}" x2="0" y2="{y1}"><stop offset="0" stop-color="var(--{v}1)"/><stop offset="1" stop-color="var(--{v}2)"/></linearGradient>'
defs += [hg('wA', -250, -165, 'wa'), hg('wB', -200, -95, 'wb'), hg('wC', -150, -10, 'wc')]
defs.append('<radialGradient id="zs" cx=".46" cy=".12" r=".56"><stop offset="0" stop-color="var(--wd)" stop-opacity=".46"/><stop offset=".5" stop-color="var(--wd)" stop-opacity=".2"/><stop offset="1" stop-color="var(--wd)" stop-opacity="0"/></radialGradient>')
def fala(x0, x1, y, h, seed, n=8):
    """zaspa: falisty, ostry grzbiet i cień gasnący w dół"""
    r = random.Random(seed); xs = np.linspace(x0, x1, n); w = x1-x0
    up = [(x, y-h*(1-abs(2*k/(n-1)-1)**2.2)*r.uniform(.75, 1.1)) for k, x in enumerate(xs)]
    return poly(spline(up+[(x1-w*.06, y+h*.9), (x1-w*.3, y+h*1.7), (x0+w*.34, y+h*1.5), (x0+w*.07, y+h*.8)], [k in (0, n-1) for k in range(n+4)]), 3)
sc = [fala(*a) for a in [(-760, -430, -116, 12, 1), (120, 420, -76, 10, 3), (470, 760, -106, 12, 4), (260, 560, -40, 9, 6), (-1200, -820, -120, 14, 7), (820, 1240, -128, 14, 8), (-90, 60, -58, 6, 9), (640, 900, -60, 10, 10), (-1000, -660, -60, 11, 11)]]
sb = [fala(*a) for a in [(-700, -470, -176, 7, 21), (-300, -110, -138, 6, 22), (60, 240, -140, 6, 23), (560, 790, -170, 8, 24)]]
# ---------- las na podgórzu: drobne świerki kępami ----------
rl = random.Random(17); las = []
def kepa(x0, x1, W, n, s0, s1, op=''):
    T = []
    for _ in range(n):
        x = rl.uniform(x0, x1); s = rl.uniform(s0, s1); T.append((yat(W, x)+rl.uniform(-3, 7), x, s))
    T.sort(); return [f'{rl.choice("DEF")}{round(x)},{round(-y)},{round(s*100) if rl.random() < .5 else -round(s*100)}' for y, x, s in T]
LAS0 = ';'.join(q for a in [(-1400, -640, W1, 46, .5, .95), (-560, -300, W1, 17, .42, .72), (-210, -70, W1, 9, .36, .58), (40, 90, W1, 4, .36, .5), (232, 560, W1, 22, .42, .8), (640, 1400, W1, 48, .5, .95)] for q in kepa(*a))
LAS1 = ';'.join(q for a in [(-1400, -760, W2, 22, .9, 1.35), (-700, -520, W2, 7, .8, 1.1), (290, 344, W2, 5, .9, 1.25), (640, 780, W2, 6, .85, 1.2), (900, 1400, W2, 18, .95, 1.4)] for q in kepa(*a))
D_ = lambda k, x, W, s, dy=4, fl=False, y=None: f'<use href="#{k}" transform="translate({num(x, 0)} {num((yat(W, x) if y is None else y)+dy, 0)})scale({"-" if fl else ""}{num(s, 2)} {num(s, 2)})"/>'
# cienie drzew i chat na śniegu
cien = lambda x, y, rx, ry, op=.5: f'<ellipse cx="{num(x)}" cy="{num(y)}" rx="{rx}" ry="{ry}" fill="var(--wd)" opacity="{num(op, 2)}"/>'
DUZE_TYL = D_('swB', 316, W2, .74, 2)+D_('swA', 360, W2, .60, 0)+D_('swC', 280, W2, .62, 3, True)+D_('swB', 520, W2, .66, 0, True)+D_('swC', 634, W2, .66, 4)+D_('swC', -505, W2, .66, 4)+D_('swB', -560, W2, .55, 3, True)+D_('swC', -120, W2, .5, 3)
# ---------- wieś ----------
mala = lambda x, W, s, v, dy=2: f'<use href="#mc{v}" transform="translate({num(x, 0)} {num(yat(W, x)+dy, 0)})scale({num(s, 2)})"/>'
WIES = mala(-452, W2, .82, 0)+mala(-338, W2, 1.0, 1, 6)+mala(-214, W2, .88, 0, 5)+mala(128, W1, .60, 1, 2)+mala(186, W1, .52, 0, 3)+mala(-20, W1, .5, 0, 3)
DYMKI = ''.join(f'<path d="M{x} {num(yat(W2, x0)-46*q)}c-5-9 6-14 2-24s6-14 4-26" transform="translate(0 0)" stroke="url(#dyM)" stroke-width="{num(5.5*q)}" fill="none" stroke-linecap="round"/>' for x, x0, q in ((-440, -452, .82), (-352, -338, 1.0), (-201, -214, .88)))
defs.append('<linearGradient id="dyM" gradientUnits="userSpaceOnUse" x1="0" y1="-278" x2="0" y2="-196"><stop offset="0" stop-color="var(--t1)" stop-opacity="0"/><stop offset="1" stop-color="var(--t1)" stop-opacity=".6"/></linearGradient>')
CHX, CHY, CHS = 424, yat(W2, 424)+6, 1.12
CHATA = f'<g transform="translate({CHX} {num(CHY)})scale({CHS})">{chata.CH}</g>'
hp = lambda x, y: (CHX+x*CHS, CHY+y*CHS)
# światło z okien i drzwi na śniegu
defs.append(rad('sw1', .5, .12, .9, [(0, '#ffd486', .95), (.5, '#ffb95a', .38), (1, '#ffa840', 0)], units=False))
def snop(x0, x1, dl=30, roz=15):
    a, b = hp(x0, 5), hp(x1, 5); return f'M{num(a[0])} {num(a[1])}L{num(b[0])} {num(b[1])}L{num(b[0]+roz*1.3)} {num(b[1]+dl)}L{num(a[0]-roz*.7)} {num(a[1]+dl)}z'
SWIATLO = f'<g class="sn"><ellipse cx="{num(hp(24, 0)[0])}" cy="{num(CHY+17)}" rx="150" ry="26" fill="url(#sw1)" opacity=".55"/>'+''.join(f'<path d="{snop(a, b)}" fill="url(#sw1)" opacity=".85"/>' for a, b in ((-32, -16), (-2, 14), (67, 81)))+'</g>'
# ---------- ścieżka, ślady butów i płóz ----------
dz = hp(43, 6); SC = line(spline([(160, -87), (202, -86), (246, -91), (286, -103), (318, -119), (356, -133), (412, -143), (450, -153), dz], closed=False), 1)
sciez = ribbon(SC, lambda t: 25-16*t, cap=True)
SCP = resample(SC, 27); sl = []
for k, p in enumerate(SCP):
    t = k/26; q = SCP[min(k+1, 26)]-SCP[max(k-1, 0)]; a = math.atan2(q[1], q[0]); s = 1-.62*t; n_ = np.array([-math.sin(a), math.cos(a)])*(3.9 if k % 2 else -3.9)*s; c = p+n_
    st = affinity.scale(Point(0, 0).buffer(1, 10), 4.1*s, 1.95*s).union(affinity.translate(affinity.scale(Point(0, 0).buffer(1, 8), 1.7*s, 1.6*s), -5.2*s, 0)); sl.append(affinity.translate(affinity.scale(affinity.rotate(st, math.degrees(a), origin=(0, 0)), 1, .74, origin=(0, 0)), c[0], c[1]))
SLX, SLY = 112, -70                                                                      # sanki
pl = lambda o, dy: line(spline([(-1080, -150+o*.5), (-860, -122+o*.6), (-660, -98+o*.7), (-480, -86+o*.75), (-320, -81+o*.8), (-160, -78+o*.9), (-40, -74+o), (SLX-64, SLY-3+dy)], closed=False), 3)
tor = [pl(0, 0), pl(-11, -7)]
SLADY = (f'<path d="{D(sciez, .8)}" fill="var(--wd)" opacity=".30"/><path d="{"".join(dl(l, .6) for l in tor)}" fill="none" stroke="var(--we)" stroke-width="3.4" opacity=".6" stroke-linecap="round"/><path d="{"".join(dl([(x, y+2) for x, y in l], .6) for l in tor)}" fill="none" stroke="var(--t1)" stroke-width="1.4" opacity=".8"/>'
         f'<path d="{D(unary_union(sl), .3)}" fill="var(--we)" opacity=".8"/><path d="{D(unary_union([crescent(g, -.4, -1.0, 0, 0) for g in sl]), .3)}" fill="var(--t1)" opacity=".9"/>')
# ---------- choinka przy chacie ----------
TX, TY, TS = 588, yat(W2, 588)+8, .80
KOLB = ['#ffd25e', '#ff6a55', '#fff0cf', '#8fd6a0', '#7fb4ff']; rb = random.Random(3); BL = []
for w_ in range(6):
    t = (w_+1)/6.6; y0 = -170*(1-.86*t); hw = 48*t**.92; m = 2+w_
    for k in range(m): u = (k+.5)/m*2-1; BL.append((TX+(u*hw*.86+rb.uniform(-2, 2))*TS, TY+(y0+7*(u*.5+.5)+rb.uniform(-2, 2))*TS, KOLB[(k*2+w_) % 5]))
G8 = [14, 6, 10, 6, 16, 6, 10, 6]
def gw8(R8, r):
    a = ''.join(f'M0 0L{num(r*math.cos(math.radians(-90+45*k)-math.pi/8))} {num(r*math.sin(math.radians(-90+45*k)-math.pi/8))}L{num(L*math.cos(math.radians(-90+45*k)))} {num(L*math.sin(math.radians(-90+45*k)))}z' for k, L in enumerate(R8)); b = ''.join(f'M0 0L{num(L*math.cos(math.radians(-90+45*k)))} {num(L*math.sin(math.radians(-90+45*k)))}L{num(r*math.cos(math.radians(-90+45*k)+math.pi/8))} {num(r*math.sin(math.radians(-90+45*k)+math.pi/8))}z' for k, L in enumerate(R8)); return a, b
ga_, gb_ = gw8(G8, 3.4)
CHOINKA = cien(TX+10, TY+3, 44, 8, .45)+f'<ellipse cx="{TX}" cy="{num(TY+6)}" rx="66" ry="13" fill="url(#sw1)" opacity=".8"/><use href="#swC" transform="translate({TX} {num(TY)})scale({TS})"/>'+chata.zar(BL, 2.3)+f'<circle cx="{TX}" cy="{num(TY-170*TS)}" r="26" fill="url(#hg)"/><g transform="translate({TX} {num(TY-170*TS)})scale(.9)"><path d="{ga_}" fill="#fff3c8"/><path d="{gb_}" fill="#f2b540"/></g>'
# ---------- gwiazda kolędnicza ----------
KX, KY, KSC = 226, -84, .92
KIJ = cien(KX+14, KY+3, 20, 4, .5)+f'<g transform="translate({KX} {KY})scale({KSC})">{rk.KIJ}</g>'
# ---------- wielkie świerki w kulisach ----------
KUL = (cien(-640, yat(W3, -650)+16, 92, 14)+D_('swA', -652, W3, 1.13, 12)+D_('swB', -760, W3, 1.0, 26, True)+D_('swA', -862, W3, 1.3, 14, True)+D_('swB', -985, W3, 1.25, 30)+D_('swA', -1110, W3, 1.05, 8)+D_('swB', -1250, W3, 1.4, 34, True)
       + cien(706, yat(W3, 694)+18, 84, 13)+D_('swA', 694, W3, .98, 14, True)+D_('swB', 792, W3, 1.2, 28)+D_('swA', 880, W3, 1.22, 12)+D_('swB', 1000, W3, 1.05, 30, True)+D_('swA', 1130, W3, 1.36, 18)+D_('swB', 1280, W3, 1.3, 30))
MALY_P = cien(-34, -82, 46, 7, .45)+D_('swB', -54, W3, .56, 5)                            # kępka przy lewym brzegu kadru telefonu
PLOT1 = rk.plot([(268, yat(W2, 268)+16), (300, yat(W2, 300)+20), (330, yat(W2, 330)+24)], 3) if False else ''
PLOT2 = rk.plot([(-590, -150), (-500, -136), (-410, -124), (-330, -116), (-262, -113)], 4)+rk.plot([(508, -139), (560, -143), (616, -150), (676, -160)], 5)
SYM = swierk.SYM+f'<g id="mc0">{rk.mala(0)}</g><g id="mc1">{rk.mala(1)}</g>'
dots_ = lambda g, k, op: f'<path d="{D(g, .9)}" fill="url(#{k})" opacity="{op}"/>'
TLO = ('<svg class="tlo" viewBox="-1400 -480 2800 480" focusable="false" aria-hidden="true"><defs>'+''.join(defs)+chata.DEFS+SYM+'</defs>'
       f'<g data-las="{LAS0}"></g><path d="{D(g1, .9)}" fill="url(#wA)"/>{mala(0,W1,.0,0)[0:0]}'
       f'<path d="{D(unary_union([]), 1)}"/>'.replace('<path d=""/>', '')
       + f'{WIES[WIES.index("translate(128")-23:]}'
       + f'<g data-las="{LAS1}"></g>{DUZE_TYL}<path d="{D(g2, .9)}" fill="url(#wB)"/>{"".join(f'<path d="{D(q, .8)}" fill="url(#zs)"/>' for q in sb)}{WIES[:WIES.index("translate(128")-23]}{DYMKI}'
       + SWIATLO+cien(CHX+10, CHY+4, 128, 8, .5)+CHATA+CHOINKA+PLOT2
       + f'<path d="{D(g3, .9)}" fill="url(#wC)"/>{"".join(f'<path d="{D(q, .8)}" fill="url(#zs)"/>' for q in sc)}{SLADY}{MALY_P}{KIJ}{KUL}</svg>')
if __name__ == '__main__':
    import json
    M_ = dict(ch=[round(v, 1) for v in hp(0, 0)], komin=[round(v, 1) for v in hp(44, -158)], ks=[KX+4*KSC, KY-128*KSC, KSC], sanki=[SLX, SLY], choinka=[TX, round(TY, 1), TS], swierk=[-8, round(yat(W3, -8)+12, 1), .66], BL=BL, BU=[(hp(x, y)[0], hp(x, y)[1], c) for x, y, c in chata.BU])
    json.dump(M_, open('czesci/miejsca.json', 'w'))
    open('czesci/gory.svg', 'w').write(GORY); open('czesci/tlo.svg', 'w').write(TLO)
    print('góry', len(GORY), 'tło', len(TLO), 'sanki', len(rk.SANKI), 'gwiazda', len(rk.KGW), 'księżyc', len(rk.KS_), 'symbole', len(SYM), 'las', len(LAS0)+len(LAS1), {k: v for k, v in M_.items() if k not in ('BL', 'BU')})
