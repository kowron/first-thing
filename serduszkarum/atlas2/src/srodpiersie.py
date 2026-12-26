"""Śródpiersie: strona lewa po wyjęciu płuca (duże), przekrój poprzeczny przez korzenie płuc (Th5–6), strona prawa. Bochenek t. IV s. 138–140, 157–161 (O5).
Widoki boczne: współrzędne (y ku przodowi, h w górę) z modelu klatki w _O5_wspolne.py; przekrój: cm jak w oplucna.py (przód u dołu)."""
from _O5_wspolne import *
from _O5_wspolne import _tr, _smo
from _T7_wspolne import gabka
import oplucna as OP
H = 900; SUCHO = '--naczynia' in sys.argv; K = {}
LW = Widok('lewy', 402, 34, 27.0, 150.6)
PR = Widok('prawy', 768, 384, 14.6, 150.6)
PO = OP.V(836, 36, 11.2)
ZYL = ('#33507c', '#7393c0', '#d5e2f4', '#22385c'); TET = ('#8b2a2f', '#cb5f59', '#f4bcab', '#5f1b20'); TPL = ('#4a5a8c', '#8f9fcb', '#dfe6f7', '#39456b')
PRZL = ('#8d5a4c', '#cf9a86', '#f4d3c4', '#623a30'); TCH = ('#93a0a0', '#d9e0da', '#fbfdf8', '#5f6d6c')
C_PRZ, C_TYL = '#e0a21c', '#3f7f9a'            # odcień jamy przedniej i tylnej

def pk(q): return ksztalt(q, .1)
def g_(W, q): return _tr(q, lambda a: np.array([W.yh(p[0], p[1]) for p in a]))
def yk(h): return float(np.interp(-h, [-H_TH(i) for i in range(1, 13)], [Y_KR[i] for i in range(1, 13)]))
def rura(P, W, q, r, pal, **kw):
    c = krzywa([W.yh(*p) for p in q], 2.); n = len(c); rr = [r*W.s]*n if not isinstance(r, (list, tuple)) else list(np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), [v*W.s for v in r]))
    g = pas(c, rr); a = dict(r=max(rr)*.95, kontur=1.1, cien=(W.s*.11, W.s*.19, W.s*.17, .32)); a.update(kw); P.bryla(g, pal, **a); return g

# ================================================================ ściany boczne śródpiersia (y, h)
WEW_PRZ = [(h, y_most(h)-.55) for h in (141.8, 138.3, 135, 131, 127.6, 124.5)]
def tylna(h): return yk(h)-2.0
SAC = [(2.7, 147.3), (4.6, 146.6), (6.2, 144.4), (7.2, 141.9)]+[(y, h) for h, y in WEW_PRZ[1:]]+[(11.9, 121), (11.7, 117), (11.5, 112.6), (-1.0, 112.6)]+[(tylna(h), h) for h in (117, 121, 125, 129, 133, 137, 141, 144)]+[(.6, 146.6)]
ZEWN = [(1.0, 150.4), (4.4, 151.0), (7.2, 150.2), (9.3, 147.6), (10.6, 144.2), (11.7, 140), (12.9, 134), (13.7, 128), (13.8, 122), (13.4, 116), (13.2, 112.6), (-3.2, 112.6)]+[(yk(h)-4.0, h) for h in (117, 121, 125, 129, 133, 137, 141, 144, 147)]+[(-1.6, 150.2)]
def kopula(d): return pk([(12.3, 122.6-d*.2), (11.6, 125.2+d*.4), (10.3, 127.6+d), (8.2, 129.3+d), (5.6, 129.8+d), (3.0, 128.6+d), (1.0, 125.8+d), (-.3, 122.4+d*.6), (-1.2, 119.4), (-1.6, 112), (12.2, 112)])
OSL = pk([(4.1, 138.6), (6.2, 140.0), (8.2, 139.4), (9.8, 137.0), (10.8, 133.8), (11.0, 131.0), (10.4, 128.4), (7.5, 127.6), (4.6, 128.4), (3.3, 131.2), (3.1, 134.0), (3.4, 136.6)])
OSP = pk([(4.4, 138.0), (6.0, 139.2), (7.8, 138.8), (9.2, 136.6), (10.1, 133.6), (10.2, 131), (9.4, 128.8), (6.8, 128.2), (4.4, 128.8), (3.6, 131.2), (3.5, 134.0), (3.7, 136.4)])
TLU = pk([(6.6, 143.4), (7.4, 142.2), (9.0, 139.6), (10.2, 137.0), (10.9, 134.6), (10.0, 135.6), (8.8, 138.0), (7.4, 139.8), (6.0, 141.2), (5.7, 142.6)])
def graniczna(s): return [(2.7, 147.2), (2.75, 143), (2.9, 139.4), (3.25, 136.2), (3.45, 133.4), (3.6, 131), (3.75, 127.5)]
def maczuga(s):
    q = [(2.0, 139.0), (3.2, 139.6), (4.6, 138.6), (5.2, 136.6), (4.9, 134.8), (4.0, 133.0), (3.75, 131.2), (3.9, 129.4), (3.35, 129.3), (3.05, 131.2), (2.5, 132.8), (1.9, 134.4), (1.5, 136.8)]
    return pk(q if s > 0 else [(y+.35, h-.5) for y, h in q])

def sciana_kl(P, W):
    s = W.s; z = pk(ZEWN); w = pk(SAC); K['sac'+W.r] = w
    r = random.Random(4); wl = []
    for _ in range(700):
        h = r.uniform(112, 150); y = r.choice([r.uniform(-4.4, -1), r.uniform(8, 14)]); wl.append([W.yh(y, h), W.yh(y+(.5 if y > 5 else -.4), h-1.0)])
    P.bryla(g_(W, z), 'miesien', r=s*.7, wyp=.7, wlokna=wl, w_moc=.7, plamy=1.2, cien=(5, 8, 9, .28) if s > 20 else (3, 5, 5, .26))
    # przecięte żebra / chrząstki, obojczyk, mostek w tyle
    for i in range(1, 11):
        h = [141.3, 138.2, 135.0, 132.2, 129.6, 127.0, 124.3, 121.6, 118.6, 115.6][i-1]; y = (float(np.interp(-h, [-a for a, _ in WEW_PRZ]+[-112], [b for _, b in WEW_PRZ]+[11.5]))+.78)
        if i == 1: y = 8.1
        P_ = affinity.rotate(affinity.scale(Point(y, h).buffer(1, 20), .36, .80), {1: 40, 2: 26, 3: 20}.get(i, 8))
        q = g_(W, P_); P.bryla(q, 'chrzastka' if i < 8 else 'kosc', r=s*.3, kontur=1.1, cien=(1, 1.5, 1.5, .25))
        if i >= 8: P.bryla(q.buffer(-.1*s), ('#b98f63', '#e7cfa0', '#f6e6c4', '#94703f'), r=3, wyp=.4, faktura=2.6, ziarno=3, kontur=.8)
    for i in range(2, 13):
        h = H_TH(i)-1.5-.10*i; q = g_(W, affinity.rotate(affinity.scale(Point(tylna(h)-.85, h).buffer(1, 20), .40, .74), -6)); gabka(P, q, r=.3*s, kora=.13*s, ziarno=1.6+s*.06, cien=(1, 1.5, 1.5, .25), kontur=1.)
    q = g_(W, affinity.scale(Point(8.6, 145.0).buffer(1, 24), .78, .62)); gabka(P, q, r=.3*s, kora=.16*s, ziarno=1.6+s*.06, cien=(1, 2, 2, .3))
    # wnętrze komory: opłucna żebrowa (tylna część), pod nią żebra i trzony
    P.plama(g_(W, w), '#6d4640', 1, .5); P.bryla(g_(W, w), ('#a0645b', '#d9aa9b', '#f3d6c9', '#6d3f38'), r=s*1.5, wyp=-.45, kontur=1, plamy=1.2)

def kregi(P, W):
    s = W.s; cl = g_(W, K['sac'+W.r])
    for i in range(1, 13):
        h, y = H_TH(i), Y_KR[i]; w = 1.15+.05*i
        g = S_([(y-.6, h+.55), (y-1.4, h+.35), (y-2.3, h-.15)], [.40, .36, .42]); 
        P.bryla(g_(W, G_(pk([(y-w, h+.93), (y, h+.88), (y+w, h+.93), (y+w*.90, h), (y+w, h-.93), (y, h-.88), (y-w, h-.93), (y-w*.9, h)]), .08)).intersection(cl), ('#a48b66', '#e4d3b2', '#fbf1da', '#75603f'), r=s*.55, faktura=.2, ziarno=5, kontur=.9, cien=(1.5, 2.5, 2.5, .22))
        P.bryla(g_(W, G_(pk([(y-w*.95, h-.95), (y+w*.95, h-.95), (y+w*.95, h-1.5), (y-w*.95, h-1.5)]), .05)).intersection(cl), 'chrzastka', r=s*.25, kontur=.6)
        P.bryla(g_(W, g).intersection(cl), ('#a48b66', '#e4d3b2', '#fbf1da', '#75603f'), r=s*.36, faktura=.15, ziarno=5, kontur=.9, cien=(1.5, 2.5, 2.5, .3))

def miedzyzebrowe(P, W, zrodlo_t, zrodlo_z, i0=3, i1=12):
    """Naczynia i nerwy międzyżebrowe na tylnej ścianie: żyła, tętnica, nerw przy dolnym brzegu żebra."""
    s = W.s
    for i in range(i0, i1):
        h = H_TH(i); b = tylna(h-.8)+.1
        for d, kol, src in ((-.40, ZYL, zrodlo_z), (-.62, TET, zrodlo_t)):
            y0 = src(h+d); rura(P, W, [(y0, h+d+.1), ((y0+b)/2, h+d+.12), (b, h+d-.35)], .13, kol, kontur=.8, cien=(1, 1.6, 1.4, .3))
        rura(P, W, [(yk(h)-1.2, h-.70), (b, h-1.2)], .07, 'nerw', kontur=.6, cien=None)
def nerw(P, W, q, r=.10): return rura(P, W, q, r, 'nerw', kontur=.8, cien=(1.2, 2, 1.6, .32))
def swiatlo(P, W, y, h, ry, rh, pal, dno, kat=0): return rura_przekroj(P, *W.yh(y, h), ry*W.s, rh*W.s, kat, pal, .13*W.s, dno)
def oplucna_brzeg(P, W):
    """Przecięta opłucna ścienna wzdłuż ściany (morski rąbek) i delikatny połysk."""
    g = g_(W, K['sac'+W.r]); P.bryla(g.difference(g.buffer(-.20*W.s)), SCIENNA, r=.1*W.s, kontur=.7, konturop=.8)

def przepona(P, W, d):
    s = W.s; k = kopula(d).intersection(K['sac'+W.r].buffer(-.45)); K['kop'+W.r] = k; g = g_(W, k)
    P.plama(g.buffer(.25*s).intersection(g_(W, K['sac'+W.r])), '#2a1a22', .45, .22*s); P.bryla(g, PRZEPONA, r=s*3.2, wyp=.9, plamy=1.4, kontur=1.2, wlokna=[[W.yh(5.5+(y-5.5)*t, 129.5+d-(y-5.5)**2*.10*t-t*9) for t in np.linspace(.25, 1, 9)] for y in np.linspace(-6, 17, 60)], w_moc=.35)
    P.bryla(g.difference(g.buffer(-.13*s)), SCIENNA, r=.08*s, kontur=.5, konturop=.6)

def maczuga_rys(P, W, s_):
    m = maczuga(s_); K['macz'+W.r] = m; g = g_(W, m); s = W.s
    P.cien(g, s*.08, s*.14, s*.18, .3); P.bryla(g, SCIENNA, r=s*.14, kontur=.9); P.bryla(g.buffer(-.17*s), TK, r=s*.3, wyp=.5, faktura=.5, ziarno=4, kontur=.7, plamy=1)

def szyja_konce(P, W, l):
    if P.sucho: return
    for y, h, r, pal in l: rura_przekroj(P, *W.yh(y, h), (r+.05)*W.s, (r-.06)*W.s, 0, pal, .11*W.s, '#7c2026' if pal is TET else '#22365a' if pal is ZYL else '#6b3a30')
def lewa(P):
    W = LW; s = W.s; sciana_kl(P, W); kregi(P, W)
    ao = [(6.6, 137.4), (6.2, 139.6), (5.2, 141.1), (3.6, 141.9), (2.0, 141.3), (1.05, 139.5), (.8, 137), (.65, 133.5), (.75, 130), (1.05, 126.5), (1.55, 123), (1.9, 119.5)]
    miedzyzebrowe(P, W, lambda h: 1.0 if h < 141 else yk(h), lambda h: yk(h)-.1)
    # pień współczulny, nn. trzewne
    q = [(yk(h)-1.25, h) for h in np.linspace(146, 120, 14)]; nerw(P, W, q, .09)
    for i in range(1, 13): P.bryla(g_(W, affinity.scale(Point(yk(H_TH(i)+.4)-1.25, H_TH(i)+.4).buffer(1, 12), .19, .34)), 'nerw', r=.15*s, kontur=.8, cien=(1, 1.5, 1.5, .3))
    nerw(P, W, [(yk(131.5)-1.1, 131.6), (yk(127)-.3, 127.4), (yk(123)+.35, 123.4), (1.9, 119.8)], .09)
    for i, y0 in ((6, .0), (7, -.0), (8, .05)): nerw(P, W, [(yk(H_TH(i)+.3)-1.2, H_TH(i)+.3), (yk(H_TH(i)-1.6)-.75, H_TH(i)-1.9)], .06)
    rura(P, W, [(.5+yk(120), 119.6), (yk(124)+.15, 124), (yk(127.5)+.15, 127.6), (yk(129)+.8, 129.2)], .24, ZYL)               # nieparzysta krótka
    rura(P, W, [(yk(131)+.8, 130.6), (yk(132)+.1, 132), (yk(136)+.05, 136), (yk(139)+.05, 139), (yk(141.5)-.1, 141.4), (yk(143)-.2, 142.6)], .21, ZYL)      # dodatkowa
    rura(P, W, [(1.2, 149.3), (1.35, 146), (1.5, 143), (1.9, 139), (2.2, 134), (2.7, 130), (3.6, 126)], .72, PRZL, wlokna=[[W.yh(y+d, h) for y, h in ((1.35, 146), (1.5, 143))] for d in (-.4, -.1, .25)], w_moc=.3)
    rura(P, W, [(7.6, 142.0), (6.6, 143.3), (5.7, 144.9), (5.7, 146.6), (6.6, 147.6)], [.62, .60, .55, .5], ZYL)                                              # ramienno-głowowa lewa
    rura(P, W, [(4.0, 141.4), (4.15, 144), (4.4, 146.4), (4.5, 149.3)], [.50, .42, .40, .40], TET); rura(P, W, [(2.7, 141.4), (2.45, 143.6), (2.7, 145.8), (3.8, 147.6), (5.4, 147.9)], [.56, .5, .48, .46, .44], TET)
    rura(P, W, ao, [1.2, 1.15, 1.12, 1.1, 1.06, 1.02, 1.0, .98, .96, .94, .92], TET)
    P.bryla(g_(W, OSL), OSIERDZIE, r=s*2.8, wyp=.95, plamy=1.3, kontur=1.2, cien=(3, 5, 6, .3)); P.plama(g_(W, OSL.buffer(-.7)), '#c06a5c', .30, s*.7)
    if not P.sucho:      # przez osierdzie: pień płucny, uszko i bruzda międzykomorowa
        P.plama(g_(W, pk([(7.0, 139.6), (8.4, 138.6), (8.9, 136.6), (7.6, 135.4), (6.4, 136.4), (6.2, 138.4)])), '#fff3dc', .30, s*.45); P.plama(g_(W, pk([(4.6, 136.4), (6.2, 136.2), (7.0, 134.9), (5.6, 134.2), (4.3, 134.8)])), '#8f4a40', .22, s*.35)
        P.kreska([W.yh(*q) for q in ((8.3, 135.8), (9.2, 133.4), (9.6, 130.8), (9.3, 128.4))], '#9a5a3a', s*.30, .32); P.kreska([W.yh(*q) for q in ((4.6, 133.6), (6.2, 133.9), (7.6, 135.0))], '#9a5a3a', s*.26, .28)
    P.bryla(g_(W, TLU), 'tluszcz', r=s*.7, wyp=.9, faktura=1.0, ziarno=7, plamy=2, cien=(2, 4, 4, .3))
    szyja_konce(P, W, ((4.5, 149.3, .42, TET), (5.4, 147.9, .44, TET), (6.6, 147.6, .5, ZYL), (1.2, 149.3, .72, PRZL)))
    rura(P, W, [(yk(142.6)-.2, 142.5), (1.6, 142.9), (3.4, 142.6), (5.0, 143.0), (5.9, 143.9)], .19, ZYL)                             # do ż. ramienno-głowowej
    maczuga_rys(P, W, 1)
    swiatlo(P, W, 3.0, 138.0, .95, .72, T_PL, '#2c3557', 18); oskrzele_przekroj(P, *W.yh(2.55, 136.1), .74*s, .78*s, 0, 8); swiatlo(P, W, 4.25, 136.2, .52, .86, Z_PL, '#5d2020', -10); swiatlo(P, W, 3.0, 134.0, .52, .60, Z_PL, '#5d2020')
    for y, h, r in ((1.95, 138.0, .20), (3.55, 136.9, .22), (3.6, 135.0, .24), (2.1, 134.7, .18)): wezel(P, *W.yh(y, h), r*s, 20)
    # nerwy: błędny (z krtaniowym wstecznym), przeponowy z naczyniami
    nerw(P, W, [(3.5, 149), (3.35, 145.5), (3.0, 142.6), (2.3, 140.4), (1.75, 138.6), (1.55, 136.4), (1.75, 133.6), (2.4, 130.6), (3.1, 127.6)], .13)
    nerw(P, W, [(2.55, 141.0), (3.1, 140.4), (3.4, 140.6)], .08)
    ph = [(4.9, 148.6), (5.2, 145.6), (5.7, 142.6), (6.0, 139.6), (6.1, 136), (6.4, 132), (6.9, 129.2)]
    rura(P, W, [(y+.32, h) for y, h in ph], .07, TET, kontur=.6, cien=None); rura(P, W, [(y-.28, h) for y, h in ph], .08, ZYL, kontur=.6, cien=None); nerw(P, W, ph, .13)
    przepona(P, W, 0); oplucna_brzeg(P, W)

def prawa(P):
    W = PR; s = W.s; sciana_kl(P, W); kregi(P, W); miedzyzebrowe(P, W, lambda h: yk(h)+.9, lambda h: yk(h)+.9, 3)
    q = [(yk(h)-1.25, h) for h in np.linspace(146, 120, 14)]; nerw(P, W, q, .10)
    for i in range(1, 13): P.bryla(g_(W, affinity.scale(Point(yk(H_TH(i)+.4)-1.25, H_TH(i)+.4).buffer(1, 12), .19, .34)), 'nerw', r=.15*s, kontur=.6)
    rura(P, W, [(1.3, 149.3), (1.4, 146), (1.6, 142), (1.9, 138), (2.2, 134), (2.7, 130), (3.6, 126)], .74, PRZL)
    tq = [(3.3, 149.4), (3.2, 146), (3.1, 142), (3.0, 139)]; rura(P, W, tq, .92, TCH)
    if not P.sucho:
        for h in np.arange(140, 149, .72): P.kreska([W.yh(y, h-.10*abs(y-3.15)) for y in (2.4, 3.15, 4.0)], '#6f8080', s*.16, .7)
    P.bryla(g_(W, OSP), OSIERDZIE, r=s*2.6, wyp=.95, plamy=1.3, kontur=1.1, cien=(2, 3, 4, .3)); P.plama(g_(W, OSP.buffer(-.7)), '#c06a5c', .28, s*.7)
    P.bryla(g_(W, TLU), 'tluszcz', r=s*.7, wyp=.9, faktura=1.0, ziarno=4, plamy=2, cien=(1, 2, 2, .3))
    rura(P, W, [(4.6, 142.6), (4.0, 144.6), (3.9, 146.6), (4.6, 147.7), (5.8, 147.8)], .5, TET)
    rura(P, W, [(6.7, 147.0), (5.9, 145.6), (5.75, 144), (5.7, 142), (5.6, 139.4), (5.5, 136.6)], [.55, .62, .7, .8, .88, .9], ZYL)
    rura(P, W, [(4.9, 130.4), (4.6, 128.4), (4.4, 126.4)], .95, ZYL)
    rura(P, W, [(yk(120)+1.1, 119.6), (yk(125)+1.0, 125), (yk(130)+1.0, 130), (yk(135)+1.0, 135), (yk(138.4)+1.1, 138.4), (1.9, 140.2), (3.4, 140.8), (4.9, 140.4), (5.5, 139.8)], [.30, .32, .34, .38, .40, .44, .46, .46, .46], ZYL)
    szyja_konce(P, W, ((5.8, 147.8, .5, TET), (6.7, 147.0, .55, ZYL), (1.3, 149.3, .74, PRZL), (3.3, 149.4, .92, TCH)))
    maczuga_rys(P, W, -1)
    oskrzele_przekroj(P, *W.yh(2.9, 136.7), .78*s, .86*s, 0, 7); swiatlo(P, W, 4.3, 136.9, .62, .78, T_PL, '#2c3557'); swiatlo(P, W, 4.5, 134.9, .5, .72, Z_PL, '#5d2020'); swiatlo(P, W, 3.2, 133.8, .5, .56, Z_PL, '#5d2020')
    nerw(P, W, [(3.7, 149), (3.5, 145), (2.8, 141.6), (2.2, 139), (2.0, 136), (2.2, 132.6), (2.8, 129)], .14)
    nerw(P, W, [(5.0, 148.6), (5.3, 144), (5.6, 140), (5.7, 136), (5.6, 132), (5.3, 129.4)], .14)
    przepona(P, W, .8); oplucna_brzeg(P, W)

# ================================================================ przekrój poprzeczny Th5–6 przez korzenie
def geometria_po():
    T_ = OP.G['T']
    wl = pk([(2.35, 6.3), (2.85, 4.6), (4.4, 2.9), (7.2, 2.5), (9.8, 4.1), (11.7, 7.0), (12.35, 10.5), (11.8, 13.9), (9.9, 16.9), (7.2, 18.75), (4.4, 19.65), (1.6, 19.75), (.72, 19.4), (.75, 18.5), (1.2, 17.6), (2.6, 16.6), (3.7, 15.2), (4.2, 13.4), (4.25, 11.6), (4.0, 10.0), (3.5, 8.8), (3.25, 7.6), (2.5, 6.9)])
    wp = pk([(-2.35, 6.2), (-1.95, 7.1), (-1.15, 7.8), (-.35, 8.0), (.02, 8.4), (-.35, 8.8), (-1.0, 9.05), (-1.8, 9.7), (-2.9, 10.6), (-3.4, 12.0), (-3.4, 14.0), (-2.7, 15.6), (-1.4, 16.8), (-.3, 17.7), (-.02, 18.5), (.02, 19.4), (-.9, 19.8), (-2.6, 19.8), (-4.6, 19.6), (-7.2, 18.7), (-9.9, 16.8), (-11.8, 13.8), (-12.35, 10.4), (-11.7, 7.0), (-9.8, 4.1), (-7.2, 2.5), (-4.4, 2.9), (-2.85, 4.6)])
    for n, w in (('p', wp), ('l', wl)): K['t'+n] = dict(OP.warstwy(w, .14, .2, .14, .17), w=w)
    K['tp']['pt'], K['tp']['vis'], K['tp']['sz'] = OP.platy(K['tp']['pl'], [[(-13, 9.4), (-10, 10.0), (-7, 11.2), (-3, 12.0)]], {'d': (-7, 6), 'g': (-7, 15)}, .2)
    K['tl']['pt'], K['tl']['vis'], K['tl']['sz'] = OP.platy(K['tl']['pl'], [[(13, 9.4), (10, 10.0), (7, 11.0), (3, 11.8)]], {'d': (7, 6), 'g': (8, 15)}, .2)
    ws = unary_union([wp, wl]); srk = Polygon([(-3.4, 6.2), (3.6, 6.2), (4.6, 9), (4.7, 14), (2.8, 17), (1.2, 18), (1.0, 19.85), (-.3, 19.85), (-.3, 18), (-3.0, 16), (-3.9, 13), (-3.6, 10)])
    for n in 'pl': K['t'+n]['pow_s'] = K['t'+n]['pow'].intersection(srk)
    K['tsrod'] = najw(srk.difference(ws).difference(T_['trzon']))
    K['korzen'] = {'p': pk([(-2.2, 10.0), (-3.6, 9.9), (-5.4, 10.4), (-6.2, 11.8), (-5.4, 13.0), (-3.6, 13.6), (-2.4, 13.4)]), 'l': pk([(3.0, 9.7), (4.4, 9.6), (6.0, 10.2), (6.8, 11.5), (6.0, 12.8), (4.4, 13.6), (3.2, 13.6)])}
    G0 = 11.75; m = K['tsrod'].union(unary_union(list(K['korzen'].values()))).buffer(.02); K['mp'] = m.intersection(box(-20, G0, 20, 30)); K['mt'] = m.intersection(box(-20, 0, 20, G0)); K['m'] = m
    K['przeg'] = m.intersection(box(-.5, 17.75, 1.3, 19.6)); K['przeg2'] = m.intersection(box(-.6, 7.75, 1.05, 9.0))
def najw(g): return max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') and len(g.geoms) else g
def przekroj(P):
    V_ = PO; s = V_.s; T_ = OP.G['T']; g = V_.g; kn = lambda q: g(pk(q))
    P.bryla(g(T_['zew'].buffer(.28)), 'skora', r=s*.5, cien=(4, 6, 7, .28)); P.bryla(g(T_['zew'].buffer(.08)), 'tluszcz', r=s*.4, wyp=.5, kontur=.5); P.bryla(g(T_['zew'].buffer(-.14)), 'miesien', r=s*.9, wyp=.7, plamy=1.2, faktura=.4, ziarno=3)
    for x in (-1, 1): P.bryla(kn([(x*.6, .7), (x*2.2, .1), (x*4.6, .5), (x*5.2, 1.3), (x*3.8, 1.75), (x*2.4, 2.5), (x*1.5, 2.7), (x*.75, 1.9)]), 'miesien', r=s*.8, faktura=1.2, ziarno=2.4, plamy=1.2)
    P.bryla(g(K['tsrod'].buffer(.1)), TK, r=s*.7, wyp=.4, faktura=.4, ziarno=4, plamy=1.4, kontur=.6)
    for z in T_['zebra']: gabka(P, g(z), r=.28*s, kora=.12*s, ziarno=1.8, cien=(1, 1, 1, .2), kontur=.9)
    for n, zr in (('luk', 1.8), ('trzon', 2.2), ('mostek', 1.8)): gabka(P, g(T_[n]), r=.35*s, kora=.12*s, ziarno=zr, cien=(1, 1, 1, .2), kontur=1.)
    P.bryla(g(affinity.scale(Point(0, 3.45).buffer(1, 24), .62, .5)), 'nerw', r=s*.3)
    for n in 'pl': OP.blaszki(P, V_, K['t'+n], 1); OP.pluco(P, V_, K['t'+n], OP.PAL, s*1.0)
    # korzenie: tkanka, naczynia i oskrzela wchodzą do płuc
    for n, x in (('p', -1), ('l', 1)):
        kr = g(K['korzen'][n]); P.bryla(kr, TK, r=s*.5, wyp=.5, faktura=.4, ziarno=4, kontur=.6)
        rab = g(K['korzen'][n].exterior.buffer(.10)).intersection(g(K['t'+n]['w'].buffer(-.14))); P.bryla(rab, SCIENNA, r=.1*s, kontur=.5)
    P.plama(g(K['mp']), C_PRZ, .34, .3); P.plama(g(K['mt']), C_TYL, .36, .3)
    R_ = lambda q, r, pal, **k: P.bryla(g(S_(q, r, .1)), pal, r=(max(r) if isinstance(r, (list, tuple)) else r)*s*.95, **dict(dict(kontur=1., cien=(1, 2, 1.8, .3)), **k))
    P.bryla(kn([(-.1, 16.1), (.2, 17.4), (.35, 19.3), (.6, 17.5), (1.5, 16.6), (2.4, 15.9), (.6, 16.05), (-1.5, 15.7)]), 'tluszcz', r=s*.4, faktura=.7, ziarno=3, kontur=.7)
    R_([(-.4, 10.55), (-2.4, 10.8), (-4.4, 10.7), (-7.0, 10.3)], [.72, .7, .56, .36], TCH); R_([(-4.6, 10.7), (-6.4, 9.2)], [.4, .28], TCH); R_([(-.2, 10.55), (2.4, 10.9), (4.6, 10.7), (7.2, 10.2)], [.72, .66, .54, .34], TCH); R_([(5.0, 10.7), (6.8, 9.2)], [.4, .26], TCH)
    if not P.sucho:
        for x0, x1 in ((-4.6, -1.0), (1.0, 4.8)):
            for x in np.arange(x0, x1, .55): P.kreska([V_((x, 10.15)), V_((x+.06, 10.75)), V_((x, 11.3))], '#6f8080', s*.15, .6)
    R_([(2.2, 13.6), (.6, 12.75), (-1.6, 12.55), (-4.2, 12.4), (-7.2, 13.4)], [.9, .74, .70, .58, .30], T_PL); R_([(-4.6, 12.45), (-6.8, 11.8)], [.4, .26], T_PL); R_([(2.6, 13.7), (4.0, 12.5), (5.8, 11.9), (8.0, 12.0)], [.95, .74, .52, .30], T_PL)
    R_([(-3.0, 13.6), (-4.8, 13.5), (-7.0, 14.6)], [.34, .36, .24], Z_PL); R_([(3.9, 13.6), (5.4, 13.2), (7.4, 13.9)], [.34, .34, .22], Z_PL)
    if P.sucho: return
    rn = lambda x, y, rx, ry, pal, sc, dno: rura_przekroj(P, *V_((x, y)), rx*s, ry*s, 0, pal, sc*s, dno)
    rn(-.35, 14.5, 1.35, 1.3, TET, .17, '#7c2026'); rn(2.35, 14.35, 1.2, 1.15, T_PL, .15, '#2c3557'); rn(-2.35, 13.9, .8, .85, ZYL, .1, '#22365a'); rn(1.95, 8.35, 1.02, 1.0, TET, .16, '#7c2026')
    P.bryla(g(affinity.scale(Point(.45, 9.45).buffer(1, 32), .85, .46)), PRZL, r=s*.3); P.plama(g(affinity.scale(Point(.45, 9.45).buffer(1, 32), .45, .12)), '#5b231f', .85, .5)
    rn(-.75, 7.42, .30, .27, ZYL, .07, '#22365a'); rn(1.0, 7.5, .22, .2, ZYL, .06, '#22365a'); rn(.05, 7.62, .14, .13, PALETA['nerw'], .04, '#a78a3a')
    P.plama(g(K['mp'].boundary.buffer(.05)), '#9a6a08', .45, .2); P.plama(g(K['mt'].boundary.buffer(.05)), '#28566c', .45, .2)

def pola_boczne():
    for W, s in ((LW, 1), (PR, -1)):
        n = W.r; sac = pk(SAC).buffer(-.2); kop = kopula(0 if s > 0 else .8).intersection(pk(SAC).buffer(-.45)); K.setdefault('kop'+n, kop); K.setdefault('macz'+n, maczuga(s))
        gr = graniczna(s); przod = Polygon([(p[0], p[1]) for p in krzywa(gr, .2)]+[(20, 127.5), (20, 150), (2.7, 150)]).buffer(0); tyl = Polygon([(p[0], p[1]) for p in krzywa(gr, .2)]+[(3.4, 118)]+[(yk(h)+(-.1 if s > 0 else .1), h) for h in (118, 121, 125, 129, 133, 137, 141, 145, 148)]).buffer(0)
        K['jp'+n] = najw(przod.intersection(sac).difference(kop)); K['jt'+n] = najw(tyl.intersection(sac).difference(kop))
        K['pr'+n] = najw(Polygon([(y_most(h)-d, h) for d, hs in ((.4, (136.6, 135.8, 134.4, 133, 131.8)), (1.5, (131.8, 133, 134.4, 135.8, 136.6))) for h in hs]).intersection(sac))
def tony(P):
    if P.sucho: return
    for W, s in ((LW, 1), (PR, -1)):
        P.plama(g_(W, K['jp'+W.r]), C_PRZ, .06, W.s*.2); P.plama(g_(W, K['jt'+W.r]), C_TYL, .07, W.s*.2)
        c = krzywa([W.yh(*p) for p in graniczna(s)[:-1]], 2.); d = dlugosci(c)
        for a in np.arange(0, d[-1], W.s*.75): q = [p for p, v in zip(c, d) if a <= v <= a+W.s*.45]; len(q) > 1 and P.plama(LineString(q).buffer(W.s*.06), '#fffdf5', .95, .2)
        for a in np.arange(0, d[-1], W.s*.75): q = [p for p, v in zip(c, d) if a <= v <= a+W.s*.45]; len(q) > 1 and P.plama(LineString(q).buffer(W.s*.035), '#3a2a18', .95, .1)
    # płaszczyzna jamy górnej (podział na cztery): chrząstkozrost rękojeści i trzonu – dolna część Th4
    a, b = LW.yh(10.2, 138.3), LW.yh(Y_KR[4]+.2, H_TH(4)-.8); n = 26
    for i in range(0, n, 2): u, v = i/n, (i+1.1)/n; P.plama(LineString([(a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u), (a[0]+(b[0]-a[0])*v, a[1]+(b[1]-a[1])*v)]).buffer(1.2), '#6a3a78', .8, .2)

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho=SUCHO); geometria_po()
    if not SUCHO: lewa(P); prawa(P)
    pola_boczne()
    if SUCHO: return
    tony(P); st = P.im.copy()
    # ucięty dół widoków bocznych znika w tle
    T0 = Plotno(H, P.sk).im
    for W, x0, x1 in ((LW, 0, 640), (PR, 640, 1000)):
        y = np.arange(P.H, dtype=np.float32)/P.sk; m = _smo((y-W.yh(0, 121.0)[1])/(3.4*W.s), 0, 1)[:, None, None]; a, b = int(x0*P.sk), int(x1*P.sk); P.im[:, a:b] = P.im[:, a:b]*(1-m)+T0[:, a:b]*m
    przekroj(P); P.zapisz('srodpiersie')

def napisy():
    T = Tablica('srodpiersie', 'Śródpiersie', H, 'srodpiersie', skad='przestrzeń między workami opłucnej', uklad='o')
    T.widok('lewa', 'Strona lewa', 0, 0, 640, H, 'lewe płuco wyjęte; przód po lewej', (300, 848, 's'))
    T.widok('przekroj', 'Przekrój poprzeczny', 650, 0, 350, 345, 'przez korzenie płuc (Th5–6), z góry; mostek u dołu', (836, 302, 's'))
    T.widok('prawa', 'Strona prawa', 650, 345, 350, H-345, 'prawe płuco wyjęte; przód po prawej', (852, 862, 's'))
    a, t, b = dict(w='lewa'), dict(w='przekroj'), dict(w='prawa')
    for W, w, s in ((LW, a, 1), (PR, b, -1)):
        n = W.r; G = lambda k: g_(W, K[k+n]); T.obszar('o-srodpiersie', G('jp').union(G('jt')).buffer(.3), z=2, **w)
        T.obszar('o-jama-srodpiersiowa-przednia', G('jp'), z=3, **w); T.obszar('o-jama-srodpiersiowa-tylna', G('jt'), z=3, **w); T.obszar('o-przegroda-srodpiersiowa', G('pr'), z=5, **w)
        m = K['macz'+n].difference(K['kop'+n]); T.obszar('o-krezka-pluca', g_(W, m), z=5, **w); T.obszar('o-wiezadlo-plucne', g_(W, m.intersection(box(0, 100, 10, 133.0 if s > 0 else 132.4))), z=7, **w); T.obszar('o-korzen-pluca', g_(W, m.intersection(box(0, 133.0 if s > 0 else 132.4, 10, 150))), z=6, **w)
        T.obszar('o-oplucna-przeponowa', G('kop').intersection(box(0, 0, 1000, W.yh(0, 118.5)[1])), z=4, **w)
    g = PO.g
    T.obszar('o-srodpiersie', g(K['m']), z=2, **t); T.obszar('o-jama-srodpiersiowa-przednia', g(K['mp']), z=3, **t); T.obszar('o-jama-srodpiersiowa-tylna', g(K['mt']), z=3, **t)
    T.obszar('o-przegroda-srodpiersiowa', g(K['przeg']), z=5, r=1.4, **t); T.obszar('o-przegroda-srodpiersiowa', g(K['przeg2']), z=5, r=.6, **t)
    for n in 'pl':
        T.obszar('o-korzen-pluca', g(K['korzen'][n]), z=4, **t); d = K['t'+n]; T.obszar('o-oplucna-scienna', g(d['sc']), z=4, r=.3, **t)
        for q, i in (('g', 'o-plat-gorny-'), ('d', 'o-plat-dolny-')): T.obszar(i+n, g(d['pt'][q]), z=1, pod=g(K['korzen'][n]), **t)
    p = lambda i, x, y, k, c, w, pp=1, **kw: T.podpis(i, x, y, k, cel=c, p=pp, w=w, **kw)
    L = LW.yh
    p('o-jama-srodpiersiowa-przednia', 22, 330, 'p', L(8.4, 133.6), 'lewa'); p('o-przegroda-srodpiersiowa', 34, 236, 'p', L(y_most(134.4)-.95, 134.4), 'lewa')
    p('o-jama-srodpiersiowa-tylna', 566, 330, 'l', L(1.0, 134.6), 'lewa'); p('o-korzen-pluca', 556, 236, 'l', L(3.4, 139.0), 'lewa'); p('o-wiezadlo-plucne', 560, 440, 'l', L(3.45, 131.2), 'lewa')
    p('o-oplucna-przeponowa', 26, 640, 'p', L(9.4, 124.6), 'lewa'); p('o-krezka-pluca', 560, 520, 'l', L(3.2, 132.7), 'lewa', 3); p('o-srodpiersie', 40, 130, 'p', L(6.4, 141.6), 'lewa')
    V_ = PO
    p('o-jama-srodpiersiowa-przednia', 998, 196, 'l', V_((1.0, 16.4)), 'przekroj'); p('o-jama-srodpiersiowa-tylna', 998, 50, 'l', V_((2.6, 9.6)), 'przekroj'); p('o-przegroda-srodpiersiowa', 978, 256, 'l', V_((.4, 18.7)), 'przekroj'); p('o-korzen-pluca', 994, 140, 'l', V_((6.2, 11.6)), 'przekroj', 2); p('o-oplucna-scienna', 690, 60, 'p', V_((-9.6, 4.6)), 'przekroj', 2)
    for i, c in (('o-plat-gorny-p', (-8, 15)), ('o-plat-dolny-p', (-8, 6.5)), ('o-plat-gorny-l', (8, 15.4)), ('o-plat-dolny-l', (8, 6.5))): p(i, *V_(c), 's', V_(c), 'przekroj', 2)
    R = PR.yh
    p('o-jama-srodpiersiowa-przednia', 978, 560, 'l', R(8.0, 135.6), 'prawa'); p('o-jama-srodpiersiowa-tylna', 668, 560, 'p', R(1.9, 138.5), 'prawa', 2); p('o-korzen-pluca', 978, 640, 'l', R(4.6, 137.2), 'prawa', 2); p('o-wiezadlo-plucne', 978, 700, 'l', R(3.8, 130.8), 'prawa', 2); p('o-oplucna-przeponowa', 978, 760, 'l', R(9.4, 124.6), 'prawa', 2); p('o-przegroda-srodpiersiowa', 978, 510, 'l', R(9.8, 136.2), 'prawa', 2)
    n = T.napis_tla
    for nz, la, x, y, k, c, pp in (('łuk aorty', 'arcus aortae', 556, 160, 'l', L(3.0, 141.9), 1), ('aorta piersiowa', 'aorta thoracica', 566, 600, 'l', L(.9, 127.6), 1), ('osierdzie i serce', 'pericardium', 24, 430, 'p', L(8.6, 132.4), 1), ('ciało tłuszczowe (grasica)', 'thymus', 30, 180, 'p', L(8.8, 139.4), 2),
            ('przełyk', 'oesophagus', 560, 90, 'l', L(1.4, 145.6), 1), ('nerw przeponowy', 'nervus phrenicus', 24, 520, 'p', L(6.4, 132.0), 1), ('nerw błędny', 'nervus vagus', 560, 280, 'l', L(1.6, 137.4), 2), ('nerw krtaniowy wsteczny', 'nervus laryngeus recurrens', 560, 200, 'l', L(3.2, 140.45), 2), ('pień współczulny', 'truncus sympathicus', 566, 480, 'l', L(yk(131)-1.25, 131), 2),
            ('nerw trzewny większy', 'nervus splanchnicus major', 566, 660, 'l', L(yk(125)+.05, 125.2), 2), ('żyła nieparzysta krótka', 'vena hemiazygos', 566, 720, 'l', L(yk(123)+.25, 123), 2), ('żyła nieparzysta krótka dodatkowa', 'vena hemiazygos accessoria', 566, 390, 'l', L(yk(136)+.05, 136), 2), ('t. podobojczykowa lewa', 'arteria subclavia sinistra', 540, 40, 'l', L(2.6, 145.4), 2), ('t. szyjna wspólna lewa', 'arteria carotis communis sinistra', 60, 40, 'p', L(4.4, 146.6), 2), ('ż. ramienno-głowowa lewa', 'vena brachiocephalica sinistra', 50, 90, 'p', L(6.2, 144.0), 2),
            ('t. płucna lewa', 'arteria pulmonalis sinistra', *L(3.0, 138.0), 's', None, 3), ('oskrzele główne lewe', 'bronchus principalis sinister', *L(2.55, 136.1), 's', None, 3), ('granica jamy śródpiersiowej górnej', 'cavum mediastinale superius', 30, 284, 'p', L(9.4, 138.05), 2),
            ('aorta wstępująca', 'aorta ascendens', 690, 200, 'p', V_((-.35, 14.5)), 2), ('pień płucny', 'truncus pulmonalis', 994, 180, 'l', V_((2.35, 14.4)), 2), ('ż. główna górna', 'vena cava superior', 690, 160, 'p', V_((-2.35, 13.9)), 2), ('oskrzele główne', 'bronchus principalis', 690, 120, 'p', V_((-3.2, 10.8)), 2), ('aorta piersiowa', 'aorta thoracica', 994, 100, 'l', V_((1.95, 8.35)), 2), ('przełyk', 'oesophagus', 690, 90, 'p', V_((.4, 9.45)), 2),
            ('ż. nieparzysta', 'vena azygos', 660, 640, 'p', R(yk(132)+1.0, 132), 1), ('ż. główna górna', 'vena cava superior', 978, 440, 'l', R(5.7, 142), 1), ('tchawica', 'trachea', 690, 470, 'p', R(3.1, 143), 2), ('przełyk', 'oesophagus', 668, 720, 'p', R(2.6, 130.6), 2), ('ż. główna dolna', 'vena cava inferior', 978, 730, 'l', R(5.0, 129.9), 2)):
        n(nz, x, y, k, c, la, pp)
    T.przejscie('oplucna', 'o-oplucna-srodpiersiowa', 120, 884, 'l', 'Opłucna'); T.przejscie('granice-oplucnej', 'o-trojkat-osierdziowy', 480, 884, 'p', 'Granice opłucnej')
    return T
if __name__ == '__main__':
    podklad(); napisy().zapisz()
