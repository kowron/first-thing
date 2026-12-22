"""Granice płuc i opłucnej w rzucie na klatkę piersiową: od przodu, od tyłu, z prawej strony. Bochenek t. IV s. 146–155 (O5).
Kształty i linie z modelu 3D w _O5_wspolne.py (punkty podane poziomem żebra i linią orientacyjną, jak w tekście)."""
from _O5_wspolne import *
from _O5_wspolne import _naz, _tr
H = 900; K = {}
F_ = Widok('przod', 318, 30, 20.4, 148.6)
G_t = Widok('tyl', 842, 40, 8.9, 148.6)
R_ = Widok('prawy', 790, 486, 9.2, 148.6)
SKR = dict(przod=F_, tyl=G_t, bok=R_)
SUCHO = '--naczynia' in sys.argv

# ---------------------------------------------------------------- pola płuc i opłucnej w rzucie
def do_boku(q):                      # część linii dolnej widoczna z przodu (do najbardziej bocznego punktu) i reszta
    i = max(range(len(q)), key=lambda j: abs(q[j][0])); return q[:i+1], q[i:]
def bok(s, L0, L1, w): return [S3(L, 90, w, s) for L in np.linspace(L0, L1, 26)]
def szczyt_p(s, d):                  # nad I żebrem, od boku do stawu mostkowo-obojczykowego
    return [(s*(7.75+d), 3.5, 143.7+d*.4), (s*(6.5+d*.8), 3.3, 145.8+d*.7), (s*4.7, 3, 146.9+d), (s*(3.1-d*.7), 3.2, 146.2+d), (s*(2.45-d), 4, 144.2)]
def pole_przod(s, pl=True):
    a = pluco_przednia(s) if pl else granica_przednia(s); b, _ = do_boku(pluco_dolna(s) if pl else granica_dolna(s))
    w, L0 = (.75, 7.9) if pl else (.42, 9.35)
    return Polygon(F_.L(a+b+bok(s, L0, 1.9, w))+krzywa(F_.L([S3(1.9, 90, w, s)]+szczyt_p(s, 0 if pl else .38)+[a[0]]), 3)).buffer(0)
def pole_tyl(s, pl=True, V=None):
    V = V or G_t; _, b = do_boku(pluco_dolna(s) if pl else granica_dolna(s)); w, L0 = (.75, 7.9) if pl else (.42, 9.35); d = 0 if pl else .38
    sr = [(s*(x-d*.7), 0, h) for x, h in ((1.75, 129), (1.75, 137), (2.0, 142), (2.6, 145.2), (3.7, 146.7+d), (5.0, 146.6+d), (6.6+d, 145.2))]
    return Polygon(V.L(b)+krzywa(V.L([b[-1]]+sr+[S3(1.9, 90, w, s)]), 3)+V.L(bok(s, 1.9, L0, w))).buffer(0)
def pole_bok(pl=True, wd=False):
    s = -1; a = pluco_przednia(s) if pl else granica_przednia(s); b = pluco_dolna(s, wd) if pl else granica_dolna(s); w = .75 if pl else .42; d = 0 if pl else .38
    tyl = [S3(L, 24, w, s) for L in np.linspace(9.2 if pl else 10.8, 1.6, 26)]
    sz = [(0, 1.0-d, 146.4+d*.6), (0, 2.6, 147.0+d), (0, 4.4+d*.5, 145.8+d), (0, 5.8+d*.6, 143.8)]
    c = [p for p in b if not (p[1] < 1.2 and abs(p[0]) < 6)]
    return Polygon(R_.L(a+c+tyl)+krzywa(R_.L([tyl[-1]]+sz+[a[0]]), 2)).buffer(0)

def ksztalty():
    for s, n in ((-1, 'p'), (1, 'l')):
        K['w'+n] = gladko(pole_przod(s, False), .8); K['pl'+n] = gladko(pole_przod(s), .8).intersection(K['w'+n])
        K['tw'+n] = gladko(pole_tyl(s, False), .5); K['tpl'+n] = gladko(pole_tyl(s), .5).intersection(K['tw'+n])
    K['bw'] = gladko(pole_bok(False), .5); K['bpl'] = gladko(pole_bok(), .5).intersection(K['bw'])
    # szczeliny
    for s, n in ((-1, 'p'), (1, 'l')):
        q = skosna(s); i = max(range(len(q)), key=lambda j: abs(q[j][0])); K['sk'+n] = krzywa(F_.L(q[i:])[::3]+F_.L(q[-1:]), 3); K['tsk'+n] = krzywa(G_t.L(q[:i+1])[::3]+G_t.L([q[i]]), 2)
    q = pozioma(); i = max(range(len(q)), key=lambda j: abs(q[j][0])); K['poz'] = krzywa(F_.L(q[i:])[::3]+F_.L(q[-1:]), 3)
    K['bsk'] = krzywa(R_.L(skosna(-1))[::3]+R_.L(skosna(-1)[-1:]), 2); K['bpoz'] = krzywa(R_.L(pozioma())[::3]+R_.L(pozioma()[-1:]), 2)
    f = lambda x, h: F_.xh(x, h)
    wb = lambda c, d, i=0: ([(c[0][0]+d, c[0][1])]+list(c)) if i == 0 else (list(c)+[(c[-1][0]+d, c[-1][1])])      # do cięcia: wyjście poza obrys płuca w bok
    K.update({k: v for k, v in dziel(K['plp'], [wb(K['skp'], -12)+[(K['skp'][-1][0]+8, K['skp'][-1][1]+30)], wb(K['poz'], -12)], {'p_g': f(-6, 139), 'p_s': f(-6, 127), 'p_d': f(-10.8, 122.5)}).items()})
    K.update(dziel(K['pll'], [wb(K['skl'], 12)+[(K['skl'][-1][0]-8, K['skl'][-1][1]+30)]], {'l_g': f(6, 139), 'l_d': f(10.8, 122.3)}))
    for n, s in (('p', -1), ('l', 1)):
        t = lambda x, h: G_t.xh(s*x, h); K.update(dziel(K['tpl'+n], [wb(K['tsk'+n], -8*s, 1)], {'t%s_g' % n: t(4.5, 144), 't%s_d' % n: t(6, 130)}))
    b = lambda y, h: R_.yh(y, h); K.update(dziel(K['bpl'], [K['bsk'], K['bpoz']], {'b_g': b(5, 139), 'b_s': b(10, 126.5), 'b_d': b(2, 128)}))
    # zachyłki i przestrzenie dopełniające (między brzegiem płuca w wydechu i we wdechu)
    pas_dol = box(0, F_.xh(0, 128.4)[1], 1000, H)
    for s, n in ((-1, 'p'), (1, 'l')):
        r = K['w'+n].difference(K['pl'+n]); gr = LineString(F_.L([(s*.0, 0, 128.2), (s*3.4, 0, 126.9 if s < 0 else 125.5)]))
        od = Polygon(F_.L([(s*(-3), 0, 128.6), (s*(1.8 if s < 0 else 5.4), 0, 128.6 if s < 0 else 124.9), (s*16, 0, 124.9), (s*16, 0, 105), (s*(-3), 0, 105)])) if s < 0 else Polygon(F_.L([(0, 0, 125.0), (5.4, 0, 125.0), (16, 0, 125.0), (16, 0, 105), (0, 0, 105)]))
        gora = box(0, 0, 1000, F_.xh(0, 143.2)[1])
        K['zp'+n] = najw(r.intersection(od).buffer(-3.5).buffer(3.5)); K['zs'+n] = najw(r.difference(od).difference(gora))
        i_, _ = do_boku(pluco_dolna(s, True)); ob = Polygon(F_.L(i_+[S3(8.4, 90, .3, s), S3(7.6, 90, .3, s)]+[p for p in do_boku(pluco_dolna(s))[0][::-1]])).buffer(1)
        K['dd'+n] = najw(K['zp'+n].intersection(ob))
        _, j = do_boku(pluco_dolna(s, True)); t = K['tw'+n].difference(K['tpl'+n]).intersection(box(0, G_t.xh(0, 125.6)[1], 1000, H)); K['tzp'+n] = najw(t)
        ob = Polygon(G_t.L(j+[(p[0], p[1], p[2]+.3) for p in do_boku(pluco_dolna(s))[1][::-1]])).buffer(.6); K['tdd'+n] = najw(K['tzp'+n].intersection(ob))
    K['dsp'] = K['zsp']; K['dsl'] = najw(K['zsl'].intersection(box(0, 0, 1000, F_.xh(0, 132.6)[1])))      # przednia: prawa – cały zachyłek, lewa – tylko powyżej 4. żebra
    r = K['bw'].difference(K['bpl']); K['bzp'] = najw(r.intersection(box(0, R_.yh(0, 125.5)[1], 1000, H)).buffer(-.3).buffer(.3))
    c = pluco_dolna(-1, True); K['bdd'] = najw(K['bzp'].intersection(Polygon(R_.L(c+[(p[0], p[1], p[2]+.4) for p in pluco_dolna(-1)[::-1]])).buffer(.6)))
    # trójkąty bez opłucnej
    A1, A2 = granica_przednia(-1), granica_przednia(1); ig = min(range(len(A1)), key=lambda j: abs(A1[j][2]-138)); ig2 = min(range(len(A2)), key=lambda j: abs(A2[j][2]-138))
    K['tg'] = Polygon(F_.L(A1[:ig+1]+A2[:ig2+1][::-1])+[F_.xh(0, 141.7)]).buffer(0)
    i1, i2 = (min(range(len(q)), key=lambda j: abs(q[j][2]-132.6)) for q in (A1, A2)); B1, B2 = granica_dolna(-1)[:12], granica_dolna(1)[:8]
    dol = [(-2.0, 0, 126.6), (0, 0, 125.6), (2.4, 0, 125.4), B2[-1]]
    K['to'] = Polygon(F_.L(A1[i1:]+[(-1.5, 0, 127.2)])+krzywa(F_.L([(-1.5, 0, 127.2), (0, 0, 126.0), (2.2, 0, 125.2), (4.3, 0, 125.6)]), 3)+F_.L(A2[i2:][::-1])).buffer(0)
    K['mostek'] = [gladko(ksztalt(F_.L([(x, 0, h) for x, h in MOSTEK[k]])), 1) for k in ('rekojesc', 'trzon', 'mieczyk')]
def najw(g): return max(g.geoms, key=lambda q: q.area) if hasattr(g, 'geoms') and len(g.geoms) else g

# ---------------------------------------------------------------- malowanie
def rura3(P, V, q, r, pal='kosc', op=1., **kw):
    c = krzywa(V.L(q), 2.5); n = len(c); g = pas(c, [r*(.86+.14*math.cos(6.28*i/n)) for i in range(n)]) if not callable(r) else pas(c, [r(i/n) for i in range(n)])
    a = dict(faktura=.2, ziarno=6, plamy=1.1, kontur=1.1, konturop=.85, cien=(2, 3.4, 3.4, .30)); a.update(kw); P.bryla(g, pal, r=(r if not callable(r) else r(.5))*.95, op=op, **a); return g
def kreg(P, V, i, op=1., tyl=False):
    w, d = 1.35+.055*i, .98; k = V.s
    b = lambda g, r, **kw: P.bryla(_przek(V, g), 'kosc', r=r*k, **dict(dict(faktura=.2, ziarno=5, plamy=1, kontur=1., cien=(1.5, 2.5, 2.6, .3), op=op), **kw))
    if not tyl:
        for s in (1, -1): b(S_([(s*1.2, H_TH(i)+.1), (s*3.0, H_TH(i)+.7)], [.5, .5]), .4)
        b(trzon(H_TH(i), w, d), .8)
    else:
        for s in (1, -1): b(S_([(s*.7, H_TH(i)-.1), (s*1.8, H_TH(i)+.2), (s*3.1, H_TH(i)+.75)], [.75, .55, .55]), .5)
        b(G_(unary_union([K_([(-1.15, H_TH(i)+.8), (1.15, H_TH(i)+.8), (1.25, H_TH(i)-.7), (.5, H_TH(i)-1.35), (-.5, H_TH(i)-1.35), (-1.25, H_TH(i)-.7)]), S_([(0, H_TH(i)+.3), (0, (H_TH(i)+H_KOL(i))/2), (0, H_KOL(i)+.25)], [.42, .34, .42])]), .12), .6)
        if not P.sucho: P.kreska(V.L([(0, 0, H_TH(i)+.4), (0, 0, H_KOL(i)+.3)]), '#fffaf0', k*.16, .7)
def _przek(V, g): return _tr(g, lambda q: np.array([V.xh(p[0], p[1]) for p in q]))

def wnetrze(P, w, platy, linie, k, brz):
    """Worek opłucnej (morski, przejrzysty) i w nim płaty płuca."""
    with grupa(P, .92): P.bryla(w, WOREK, r=k*1.6, wyp=.5, kontur=1.2, cien=(3, 5, 6, .2))
    cal = unary_union([g for g, _ in platy]).buffer(.5)
    for g, pal in platy: tkanka(P, g, pal, r=k*3.4, zrazik=k*1.15, calosc=cal, rb=k*.45, plamy=1.1, wyp=.85, siatka_op=.24, drobna=.1)
    for q in linie: szczelina(P, q, k*.16, cal)

def przod(P):
    k = F_.s
    with grupa(P, .62):
        for i in range(12, 0, -1): kreg(P, F_, i)
        for i in range(12, 0, -1):
            for f in (lambda q: q, odb3): rura3(P, F_, f(zebro3(i, 6, 100)), k*.44, faktura=.1)
    # osierdzie i grasica (ciało tłuszczowe) między workami
    os_ = ksztalt(F_.L([(x, 0, h) for x, h in [(-2.4, 137.2), (0, 138.4), (2.6, 137.0), (4.2, 134.0), (6.4, 130.6), (8.0, 127.6), (7.0, 126.0), (5.0, 125.7), (3.0, 125.7), (-.4, 126.0), (-2.6, 127.6), (-3.6, 130.4), (-3.2, 134)]]))
    P.bryla(os_, OSIERDZIE, r=k*2.6, wyp=.9, cien=(3, 5, 6, .25), plamy=1)
    P.bryla(ksztalt(F_.L([(x, 0, h) for x, h in [(-2.2, 142.6), (0, 143.2), (2.2, 142.6), (1.9, 139.8), (1.2, 137.6), (.45, 135.8), (-.5, 137.4), (-1.5, 139.8)]])), 'tluszcz', r=k*.9, wyp=.8, faktura=.5, ziarno=7, plamy=2)
    wnetrze(P, K['wp'], [(K['p_g'], PLUCO), (K['p_s'], PLUCO3), (K['p_d'], PLUCO2)], [K['skp'], K['poz']], k, 1)
    wnetrze(P, K['wl'], [(K['l_g'], PLUCO), (K['l_d'], PLUCO2)], [K['skl']], k, 1)
    # żebra od przodu, chrząstki, mostek
    for i in range(10, 0, -1):
        for f in (lambda q: q, odb3):
            rura3(P, F_, f(chrz3(i)), k*(.56 if i < 8 else .46), 'chrzastka', faktura=.05, cien=(3, 5, 4.5, .34))
            rura3(P, F_, f(zebro3(i, 84)), k*(.60 if i > 1 else .74), cien=(3, 5, 4.5, .34))
    m = K['mostek']; P.bryla(m[2], 'chrzastka', r=k*.5, cien=(2, 4, 4, .3)); P.bryla(m[1], 'kosc', r=k*.8, faktura=.3, ziarno=8, plamy=1.2, cien=(3, 5, 5, .34)); P.bryla(m[0], 'kosc', r=k*.8, faktura=.3, ziarno=8, plamy=1.2, cien=(3, 5, 5, .34))
    P.kreska(F_.L([(-1.6, 0, 138.28), (0, 0, 138.22), (1.6, 0, 138.28)]), '#7d8f90', 3, .7)
    for s in (1, -1):
        c = krzywa(F_.L([(s*x, 0, h) for x, h in [(1.9, 142.7), (4, 143.6), (7, 144.7), (9.4, 145.3)]]), 3); n = len(c)
        g = pas(c, [k*(1.05-.42*min(1, i/(n*.45))) for i in range(n)]); P.bryla(g, 'kosc', r=k*.62, faktura=.25, ziarno=7, plamy=1.1, cien=(4, 7, 6, .34))
        e = affinity.rotate(affinity.scale(Point(c[-1]).buffer(1, 32), k*.26, k*.60), -14*s, origin=c[-1]); P.bryla(e, ('#a5764f', '#dcb78c', '#f4dfbd', '#6f5636'), r=4, faktura=1.1, ziarno=2.4)

def tyl(P):
    k = G_t.s
    with grupa(P, .8):
        for i in range(10, 0, -1):
            for f in (lambda q: q, odb3): rura3(P, G_t, f(chrz3(i)), k*.45, 'chrzastka', faktura=.05); rura3(P, G_t, f(zebro3(i, 84)), k*.5, faktura=.1)
    for s, n in ((1, 'l'), (-1, 'p')): wnetrze(P, K['tw'+n], [(K['t%s_g' % n], PLUCO), (K['t%s_d' % n], PLUCO2)], [K['tsk'+n]], k, 1)
    for i in range(12, 0, -1):
        for f in (lambda q: q, odb3): rura3(P, G_t, f(zebro3(i, 6, 97)), k*.56, faktura=.1, cien=(1.8, 3, 2.6, .34))
    for i in range(12, 0, -1): kreg(P, G_t, i, 1., True)
    # łopatki przejrzyste: grzebień i kąt dolny wyznaczają linie
    for s in (1, -1):
        lop = _przek(G_t, K_([(s*x, h) for x, h in [(15.2, 142.2), (12.5, 142.6), (7.6, 143.0), (6.9, 139), (7.6, 131), (8.9, 126.6), (10.4, 128.5), (13.0, 134.5), (15.4, 137.6)]]))
        with grupa(P, .42): P.bryla(lop, 'kosc', r=k*1.2, wyp=.7, kontur=1.3, cien=(3, 5, 4, .3))
        with grupa(P, .75): rura3(P, G_t, [(s*7.05, 0, 140.2), (s*10, 0, 141.0), (s*13, 0, 142.6), (s*16.2, 0, 143.6)], k*.42)
    K['lop'] = True

def prawy(P):
    k = R_.s
    for i in range(12, 0, -1):        # kręgosłup z boku
        h, y = H_TH(i), Y_KR[i]; w = 1.15+.05*i
        g = S_([(y-w-.3, h+.1), (y-w-1.6, h-.4), (y-w-2.3, H_KOL(i)+.3)], [.5, .42, .5]); P.bryla(_przek2(g), 'kosc', r=k*.4, cien=(1.5, 2.5, 2.4, .3))
        P.bryla(_przek2(K_([(y-w, h+.95), (y+w, h+.95), (y+w*.88, h), (y+w, h-.95), (y-w, h-.95), (y-w*.9, h)], .15)), 'kosc', r=k*.7, faktura=.2, ziarno=5, cien=(1.5, 2.5, 2.4, .3))
    wnetrze(P, K['bw'], [(K['b_g'], PLUCO), (K['b_s'], PLUCO3), (K['b_d'], PLUCO2)], [K['bsk'], K['bpoz']], k, 1)
    st = [(y_most(h)+d, h) for h, d in ((142.6, -.1), (138.3, .1), (133, .1), (127.6, .1), (124.6, .1))]
    P.bryla(_przek2(S_(st, [.62, .5, .45, .4, .25])), 'kosc', r=k*.5, cien=(1.5, 2.5, 2.4, .3))
    for i in range(12, 0, -1):
        if i < 11: rura3(P, R_, odb3(chrz3(i)), k*.5, 'chrzastka', faktura=.05, cien=(1.8, 3, 2.6, .34))
        rura3(P, R_, odb3(zebro3(i, 14)), k*.56, faktura=.1, cien=(1.8, 3, 2.6, .34))
def _przek2(g): return _tr(g, lambda q: np.array([R_.yh(p[0], p[1]) for p in q]))

def kreskuj(P, g, kolor, d, sz, op):
    """Ukośne kreskowanie pola."""
    if P.sucho: return
    x0, y0, x1, y1 = g.bounds; l = []
    for v in np.arange(x0-(y1-y0), x1, d):
        q = LineString([(v, y1), (v+(y1-y0), y0)]).intersection(g)
        l += [q] if q.geom_type == 'LineString' else [z for z in getattr(q, 'geoms', [])]
    P.plama(unary_union([q.buffer(sz/2) for q in l if q.length > 1.5]), kolor, op, .2)
def pola(P):
    if P.sucho: return
    for n in ('zpp', 'zpl', 'zsp', 'zsl', 'tzpp', 'tzpl', 'bzp'): P.plama(K[n], '#1d8f86', .30, .4)
    for n in ('ddp', 'ddl', 'dsp', 'dsl'): kreskuj(P, K[n], '#8e2450', 8.5, 1.8, .75)
    for n in ('tddp', 'tddl', 'bdd'): kreskuj(P, K[n], '#8e2450', 4.6, 1., .75)
    for n, d in (('ddp', .9), ('ddl', .9), ('tddp', .5), ('tddl', .5), ('bdd', .5)): P.plama(K[n].boundary.buffer(d), '#8e2450', .5, .2)
    for n in ('tg', 'to'): P.plama(K[n], '#f0b92e', .30, .8)

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho=SUCHO)
    if not SUCHO: tyl(P); prawy(P); przod(P); pola(P); P.zapisz('granice-oplucnej')

# ---------------------------------------------------------------- linie, pola, napisy
OPL, PLU, WD, ORI, SZ = '#0f7a72', '#a01f4e', '#a01f4e', '#5b4a2c', '#3a2a5c'
def granice():
    T = Tablica('granice-oplucnej', 'Granice płuc i opłucnej', H, 'oplucna', skad='rzut na klatkę piersiową, położenie wydechu', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 660, H, 'morska linia – opłucna, malinowa – płuco w wydechu, kreski – zasięg wdechu', (318, 812, 's'))
    T.widok('tyl', 'Od tyłu', 690, 0, 310, 452, 'lewa strona ciała po lewej', (842, 414, 's'))
    T.widok('bok', 'Z boku', 690, 452, 310, H-452, 'strona prawa; przód po prawej', (834, 858, 's'))
    a, t, b = dict(w='przod'), dict(w='tyl'), dict(w='bok')
    for k, i in (('p_g', 'o-plat-gorny-p'), ('p_s', 'o-plat-srodkowy'), ('p_d', 'o-plat-dolny-p'), ('l_g', 'o-plat-gorny-l'), ('l_d', 'o-plat-dolny-l')): T.obszar(i, K[k], z=4, **a)
    for k, i in (('tp_g', 'o-plat-gorny-p'), ('tp_d', 'o-plat-dolny-p'), ('tl_g', 'o-plat-gorny-l'), ('tl_d', 'o-plat-dolny-l')): T.obszar(i, K[k], z=4, **t)
    for k, i in (('b_g', 'o-plat-gorny-p'), ('b_s', 'o-plat-srodkowy'), ('b_d', 'o-plat-dolny-p')): T.obszar(i, K[k], z=4, **b)
    for n in 'pl':
        T.obszar('o-zachylek-zebrowo-przeponowy', K['zp'+n], z=5, **a); T.obszar('o-zachylek-zebrowo-srodpiersiowy-przedni', K['zs'+n], z=5, **a); T.obszar('o-zachylek-zebrowo-przeponowy', K['tzp'+n], z=5, **t)
        T.obszar('o-przestrzenie-dopelniajace', K['dd'+n], z=7, **a); T.obszar('o-przestrzenie-dopelniajace', K['ds'+n], z=7, **a); T.obszar('o-przestrzenie-dopelniajace', K['tdd'+n], z=7, **t)
    T.obszar('o-zachylek-zebrowo-przeponowy', K['bzp'], z=5, **b); T.obszar('o-przestrzenie-dopelniajace', K['bdd'], z=7, **b)
    T.obszar('o-trojkat-grasiczy', K['tg'], z=6, **a); T.obszar('o-trojkat-osierdziowy', K['to'], z=6, **a)
    ln = lambda i, V, q, kol, sz, w, **kw: T.linia(i, [V(p) for p in q[::4]]+[V(q[-1])], rys=(kol, sz)+((kw.pop('st'),) if 'st' in kw else ()), **w, **kw)
    # linie orientacyjne (pod granicami)
    for s in (1, -1):
        for x, i in ((X_PRZ, 'o-linia-przymostkowa'), (X_SUT, 'o-linia-sutkowa')): T.linia(i, F_.L([(s*x, 0, 141.0 if x < 6 else 140.0), (s*x, 0, 114.6 if x < 6 else 111.4)]), rys=(ORI, 1.7, 'kreski'), z=5, **a)
        T.linia('o-linia-lopatkowa', G_t.L([(s*X_LOP, 0, 126.6), (s*X_LOP, 0, 112.5)]), rys=(ORI, 1.5, 'kreski'), z=5, **t)
    T.linia('o-linia-pachowa', R_.L([(0, 6.2, 144), (0, 6.2, 111)]), rys=(ORI, 1.5, 'kreski'), z=5, **b)
    T.linia('o-linia-miedzygrzebieniowa', G_t.L([(-7.05, 0, 140.15), (7.05, 0, 140.15)]), rys=(ORI, 1.5, 'kreski'), z=5, **t)
    # szczeliny i brzegi płuc
    for n in 'pl':
        T.linia('o-szczelina-skosna', K['sk'+n][::4]+[K['sk'+n][-1]], rys=(SZ, 1.8), z=6, **a); T.linia('o-szczelina-skosna', K['tsk'+n][::4]+[K['tsk'+n][-1]], rys=(SZ, 1.3), z=6, **t)
    T.linia('o-szczelina-pozioma', K['poz'][::4]+[K['poz'][-1]], rys=(SZ, 1.8), z=6, **a)
    T.linia('o-szczelina-skosna', K['bsk'][::5]+[K['bsk'][-1]], rys=(SZ, 1.3), z=6, **b); T.linia('o-szczelina-pozioma', K['bpoz'][::5]+[K['bpoz'][-1]], rys=(SZ, 1.3), z=6, **b)
    for s in (-1, 1):
        q = pluco_przednia(s); m = next((i for i, p in enumerate(q) if p[2] < 132.4), None)
        ln('o-brzeg-przedni', F_, q, PLU, 2.6, a, z=7)
        if s > 0: T.linia('o-wciecie-sercowe', [F_(p) for p in q[m::3]], z=8, **a)
        ln('o-brzeg-dolny', F_, do_boku(pluco_dolna(s))[0], PLU, 2.6, a, z=7); ln('o-brzeg-dolny', G_t, do_boku(pluco_dolna(s))[1], PLU, 1.8, t, z=7)
        ln('o-przednia-linia-graniczna', F_, granica_przednia(s), OPL, 3.2, a, z=8); ln('o-dolna-linia-graniczna', F_, do_boku(granica_dolna(s))[0], OPL, 3.2, a, z=8); ln('o-dolna-linia-graniczna', G_t, do_boku(granica_dolna(s))[1], OPL, 2.2, t, z=8)
    ln('o-brzeg-przedni', R_, pluco_przednia(-1), PLU, 1.8, b, z=7); ln('o-przednia-linia-graniczna', R_, granica_przednia(-1), OPL, 2.2, b, z=8)
    b_ = lambda q: [p for p in q if not (p[1] < 1.0 and abs(p[0]) < 6)]
    ln('o-brzeg-dolny', R_, b_(pluco_dolna(-1)), PLU, 1.8, b, z=7); ln('o-dolna-linia-graniczna', R_, b_(granica_dolna(-1)), OPL, 2.2, b, z=8)
    # numery żeber
    for i in range(1, 11):
        p = zebro3(i, 84); j = p[int(len(p)*(.55 if i > 1 else .75))]; T.napis_tla(str(i), *F_((-j[0], j[1], j[2])), 's', p=1)
    for i in (2, 4, 6, 8, 10, 11, 12): j = _naz(i, (40 if i < 12 else 34)*RAD); T.napis_tla(str(i), *G_t((-j[0], 0, j[2])), 's', p=2)
    for i in (2, 4, 6, 8, 10): j = _naz(i, 100*RAD); T.napis_tla(str(i), *R_(j), 's', p=2)
    # podpisy: przód
    P_ = lambda i, x, y, k, c, p=1, w='przod', V=F_, **kw: T.podpis(i, x, y, k, cel=V(c), p=p, w=w, **kw)
    lx, rx = 40, 606
    P_('o-trojkat-grasiczy', rx-10, 92, 'l', (.8, 0, 140.6))
    P_('o-przednia-linia-graniczna', lx+12, 128, 'p', granica_przednia(-1)[14])
    P_('o-linia-przymostkowa', lx-10, 214, 'p', (-X_PRZ, 0, 137.6))
    P_('o-linia-sutkowa', lx-28, 300, 'p', (-X_SUT, 0, 133.6))
    P_('o-szczelina-pozioma', lx-38, 384, 'p', pozioma()[16])
    P_('o-szczelina-skosna', lx-42, 470, 'p', skosna(-1)[62])
    P_('o-brzeg-dolny', lx-46, 560, 'p', do_boku(pluco_dolna(-1))[0][-9])
    P_('o-przestrzenie-dopelniajace', lx-42, 632, 'p', (-9.9, 0, 119.9))
    P_('o-dolna-linia-graniczna', lx-34, 716, 'p', do_boku(granica_dolna(-1))[0][-8])
    P_('o-brzeg-przedni', rx, 180, 'l', (1.56, 0, 136.4))
    P_('o-zachylek-zebrowo-srodpiersiowy-przedni', rx+8, 290, 'l', (3.6, 0, 130.0))
    P_('o-wciecie-sercowe', rx+18, 392, 'l', (5.9, 0, 128.4))
    P_('o-trojkat-osierdziowy', rx+22, 474, 'l', (1.6, 0, 128.0))
    P_('o-zachylek-zebrowo-przeponowy', rx+18, 640, 'l', (10.6, 0, 117.6))
    for i, x, h in (('o-plat-gorny-p', -5.6, 138.9), ('o-plat-srodkowy', -6.4, 127.2), ('o-plat-gorny-l', 5.8, 138.9), ('o-plat-dolny-l', 11.1, 124.6), ('o-plat-dolny-p', -11.1, 124.8)): P_(i, *F_.xh(x, h), 's', (x, 0, h), 2)
    # tył i bok
    P_('o-linia-miedzygrzebieniowa', 902, 46, 'l', (-6.4, 0, 140.15), 1, 'tyl', G_t); P_('o-linia-lopatkowa', 975, 256, 'l', (-X_LOP, 0, 125.4), 1, 'tyl', G_t)
    P_('o-szczelina-skosna', 975, 176, 'l', skosna(-1)[22], 2, 'tyl', G_t); P_('o-dolna-linia-graniczna', 975, 350, 'l', do_boku(granica_dolna(-1))[1][8], 1, 'tyl', G_t); P_('o-brzeg-dolny', 975, 300, 'l', do_boku(pluco_dolna(-1))[1][6], 2, 'tyl', G_t)
    P_('o-linia-pachowa', 950, 540, 'l', (0, 6.2, 142), 1, 'bok', R_); P_('o-szczelina-pozioma', 950, 620, 'l', pozioma()[14], 2, 'bok', R_)
    P_('o-dolna-linia-graniczna', 950, 800, 'l', S3(9.2, 100, 0, -1), 1, 'bok', R_); P_('o-przestrzenie-dopelniajace', 950, 716, 'l', S3(8.2, 90, 0, -1), 2, 'bok', R_)
    T.napis_tla('rękojeść mostka', rx-20, 30, 'l', F_.xh(1.9, 141.6), la='manubrium sterni', p=2); T.napis_tla('obojczyk', lx+20, 40, 'p', F_.xh(-8.6, 145), la='clavicula', p=2)
    T.napis_tla('łopatka', 712, 200, 'p', G_t.xh(13, 136), la='scapula', p=2)
    T.przejscie('oplucna', 'o-zachylek-zebrowo-przeponowy', 530, 878, 'p', 'Zachyłki w przekroju'); T.przejscie('pluco-lewe', 'o-pluco-lewe', 318, 878, 'p', 'Płuco lewe'); T.przejscie('pluco-prawe', 'o-pluco-prawe', 130, 878, 'l', 'Płuco prawe')
    return T
ksztalty()
if __name__ == '__main__':
    podklad(); granice().zapisz()
