"""Segmenty oskrzelowo-płucne obu płuc: z boku, od strony śródpiersiowej i na podstawie. Bochenek t. IV s. 89, 102–105, 112–115 (O4)."""
from _O4_wspolne import *
H = 1080; K = {}
DU = 21.6; MA = 13.6; PO_ = 13.6
XP, XL, YB = 78, 560, 46             # ujęcia boczne: płuco prawe (przód po prawej), lewe (przód po lewej)
YM = 664
P_ = modul('pluco-prawe', V=DU, X1=XP, Y1=YB, U=MA, X0=48, Y0=YM, W=PO_, X2=318, Y2=YM+58)
L_ = modul('pluco-lewe', V=DU, X1=XL, Y1=YB, U=MA, X0=734, Y0=YM, W=PO_, X2=560, Y2=YM+58)

def pal(h, s=.34, l=.74):
    import colorsys
    f = lambda l_, s_: '#%02x%02x%02x' % tuple(round(255*c) for c in colorsys.hls_to_rgb(h/360, l_, s_))
    return (f(l*.60, s*.72), f(l, s), f(min(.955, l*1.24), s*1.25), f(l*.42, s*.75))
KOL = {1: pal(8, .52, .76), 2: pal(40, .52, .72), 3: pal(96, .26, .71), 4: pal(214, .36, .76), 5: pal(176, .28, .71), 6: pal(268, .30, .77), 7: pal(24, .58, .73), 8: pal(196, .34, .76), 9: pal(62, .36, .70), 10: pal(330, .36, .78)}

# granice segmentów w cm: a od przodu, z od szczytu. Końce lekko wychodzą poza obrys/szczelinę.
GP_B = [[(13.9, 1.2), (12.6, 2.6), (10.5, 4.4), (8.9, 6.0), (7.7, 7.2)], [(7.7, 7.2), (5.9, 6.5), (4.0, 5.7), (2.6, 5.2)], [(7.7, 7.2), (8.3, 10.0), (8.62, 13.6)],
        [(4.75, 13.4), (4.6, 16.0), (4.75, 19.6)], [(17, 13.8), (14, 13.6), (10.5, 13.6), (8.2, 13.7)], [(12.9, 13.5), (12.7, 17), (12.3, 21), (11.9, 25.5)], [(9.6, 13.5), (9.2, 17), (8.5, 21), (7.9, 24.6)]]
PP_B = {1: (8.6, 3), 2: (11.4, 6.6), 3: (4.6, 9.5), 4: (6.4, 14.8), 5: (2.8, 17.6), 6: (13.2, 11), 10: (14.3, 19), 9: (10.8, 19), 8: (7, 19)}
GP_M = [[(2.7, 4.9), (5.0, 5.2), (7.6, 5.4), (10.0, 5.9)], [(10.0, 5.9), (11.6, 4.2), (12.9, 2.6), (14.0, 1.2)], [(10.0, 5.9), (10.5, 7.6), (10.8, 10.4), (10.6, 12.8)], [(10.0, 13.2), (11.8, 13.4), (14, 13.5), (17, 13.7)], [(9.9, 14.7), (11.4, 16.0), (12.0, 18), (12.4, 20.2), (13.0, 22.4), (13.4, 24)]]
PP_M = {1: (8.8, 2.4), 2: (12.6, 6.2), 3: (5, 9), 5: (3.6, 16.6), 6: (14.4, 11), 10: (14.4, 18), 7: (9.2, 18.2)}
GP_P = [[(3.0, 5.6), (4.2, 6.9), (5.7, 8.3)], [(5.7, 8.3), (8.1, 9.8), (10.4, 11.3)], [(5.7, 8.3), (3.5, 10.0), (-.2, 12.4)], [(8.5, 8.9), (7.5, 9.8), (5.4, 12.0), (2.0, 15.4)]]
PP_P = {5: (4.6, 3.4), 7: (7.6, 8.4), 8: (2.6, 7.8), 9: (4.2, 11.2), 10: (7.2, 12.8)}
GL_B = [[(13.2, .6), (12.1, 1.9), (10.7, 4.2), (9.4, 6.9)], [(4.4, 1.4), (5.9, 2.9), (7.8, 5.0), (9.4, 6.9)], [(9.4, 6.9), (10.5, 8.6), (11.9, 10.3)], [(.2, 10.8), (3, 10.1), (6.4, 9.8), (9.0, 10.5), (10.6, 12.2)],
        [(1.6, 16.9), (4.0, 16.0), (6.4, 15.6), (8.6, 15.9)], [(8.2, 14.6), (11, 14.5), (14, 14.6), (17, 14.7)], [(14.1, 14.4), (13.8, 18), (13.1, 22), (12.5, 26.5)], [(10.3, 14.4), (9.7, 18), (8.9, 22), (8.2, 26)]]
PL_B = {1: (9.0, 2.6), 2: (12.2, 6), 3: (5, 7), 4: (5, 13), 5: (4.2, 19), 6: (13, 11.5), 10: (14.9, 20), 9: (11.4, 20), 8: (7.8, 20)}
GL_M = [[(4.4, 1.4), (6.2, 3.4), (8.6, 6.6), (10.2, 10.2), (10.8, 13.5)], [(13.2, .6), (12.4, 2.4), (11.5, 6), (10.9, 10.0), (11.6, 11.9)], [(10.9, 11.7), (9.0, 11.0), (6.0, 10.5), (3.0, 10.6), (.2, 10.8)], [(8.6, 18.3), (6.4, 17.7), (4.2, 17.0), (1.6, 16.7)], [(10.0, 14.1), (11.8, 14.3), (14, 14.4), (17, 14.6)], [(9.9, 15.2), (11.3, 16.6), (12.0, 19), (12.4, 21.5), (12.9, 24), (13.2, 25.6)]]
PL_M = {1: (9.4, 3), 2: (12.6, 6), 3: (5.4, 8), 4: (6.4, 14.4), 5: (4.6, 19.4), 6: (14.3, 12), 10: (14.2, 19.6), 7: (9.6, 19)}
GL_P = [[(7.2, 2.6), (6.0, 5.4), (5.0, 7.3)], [(5.0, 7.3), (2.9, 8.7), (-.3, 7.6)], [(5.0, 7.3), (6.5, 7.6), (8.4, 8.5)], [(2.5, 8.0), (2.95, 8.8), (4.3, 11.4), (6.6, 14.8)]]
PL_P = {5: (3.2, 2.0), 7: (3.0, 6.6), 8: (6.7, 5.8), 9: (5.6, 9.6), 10: (2.4, 11.6)}
PLAT = {'p': {1: 'g', 2: 'g', 3: 'g', 4: 's', 5: 's'}, 'l': {1: 'g', 2: 'g', 3: 'g', 4: 'g', 5: 'g'}}
WID = [('pb', P_, 'B', 'b', GP_B, PP_B, 'p'), ('lb', L_, 'B', 'b', GL_B, PL_B, 'l'), ('pm', P_, 'M', 'm', GP_M, PP_M, 'p'), ('lm', L_, 'M', 'm', GL_M, PL_M, 'l'), ('pp', P_, 'D', 'p', GP_P, PP_P, 'p'), ('lp', L_, 'D', 'p', GL_P, PL_P, 'l')]

def ksztalty():
    for w, m, F, pre, gr, pk, st in WID:
        f = getattr(m, F); cal = m.K['m-sr'] if pre == 'm' else m.K[pre]; wn = m.K['wneka'] if pre == 'm' else None
        szcz = {'b': ['b-sk', 'b-po'], 'm': ['l-sg', 'l-sd', 'l-po'], 'p': ['p-sk']}[pre]; szcz = [m.K[k] for k in szcz if k in m.K]
        K[w+'cal'], K[w+'szcz'], K[w+'f'] = cal, [LineString(c).intersection(cal) for c in szcz], f
        lin = [krzywa([f(q) for q in g]) for g in gr]; SEG = {}
        plat = {'b': {'g': 'b-g', 's': 'b-s', 'd': 'b-d'}, 'm': {'g': 'm-g', 's': 'm-s', 'd': 'm-d'}, 'p': {'g': 'p-j', 's': 'p-s', 'd': 'p-d'}}[pre]; K[w+'gr'] = []
        for pl, kl in plat.items():
            if kl not in m.K: continue
            g = m.K[kl].intersection(cal); K[w+pl] = g; pk_ = {n: f(p) for n, p in pk.items() if PLAT[st].get(n, 'd') == pl}
            if not pk_: continue
            cz = dziel(g, [l for l in lin if LineString(l).intersects(g)], pk_); SEG.update(cz)
        for n in SEG:
            if wn is not None: SEG[n] = SEG[n].difference(wn)
        K[w] = SEG
        # granice widoczne = wspólne brzegi sąsiednich segmentów tego samego płata
        ns = sorted(SEG)
        for i, a in enumerate(ns):
            for b in ns[i+1:]:
                if PLAT[st].get(a, 'd') != PLAT[st].get(b, 'd'): continue
                q = SEG[a].buffer(.7).intersection(SEG[b].boundary)
                for l in (q.geoms if hasattr(q, 'geoms') else [q]):
                    if l.geom_type == 'LineString' and l.length > 6: K[w+'gr'].append(l)
        from shapely.ops import linemerge
        q = unary_union(K[w+'gr']) if K[w+'gr'] else []; q = linemerge(q) if hasattr(q, 'geoms') else q; K[w+'gr'] = [l for l in (q.geoms if hasattr(q, 'geoms') else [q]) if l.length > 10]

def podklad():
    P = Plotno(H, 1.2 if '--szkic' in sys.argv else 2.4, sucho='--naczynia' in sys.argv); ksztalty()
    if P.sucho: return
    for w, m, F, pre, gr, pk, st in WID:
        cal = K[w+'cal']; duze = pre == 'b'; P.cien(cal, 7, 10, 11, .25)
        kw = dict(r=54 if duze else 26, calosc=cal, rb=5 if duze else 3.4, zrazik=20 if duze else 13, siatka_op=.24, drobna=.08, wyp=1.0, plamy=1.0, seed=21)
        if pre == 'm':
            u = m.U; kw.update(rowki=[(m.m_(q), sz*u, gl*u*.7) for q, sz, gl in m.ROWKI.values()], misy=[(ksztalt(m.m_(m.SERCE)), 1.15*u, .9*u)])
        if pre == 'p': kw.update(r=9, misy=[(cal.buffer(-18), 11, 11)])
        for n, g in K[w].items(): tkanka(P, g.buffer(.4), KOL[n], **kw)
        for l in K[w+'gr']: P.plama(pas(list(l.coords), [1.5 if duze else 1.1]*len(l.coords)), '#fffaf0', .75, .5); P.plama(pas(list(l.coords), [.55]*len(l.coords)), '#5b4650', .55, .3)
        for l in K[w+'szcz']:
            for q in (l.geoms if hasattr(l, 'geoms') else [l]): szczelina(P, list(q.coords), 3.0 if duze else 2.2, cal)
        if pre == 'm': mala_wneka(P, m)
    P.zapisz('segmenty')

def mala_wneka(P, m):
    wn, u, M = m.K['wneka'].intersection(m.K['m-sr'].buffer(-1)), m.U, m.M
    P.bryla(wn.buffer(3.4), OPLUCNA, r=3, kontur=.9, cien=(2, 3, 3, .34)); P.bryla(wn, ('#a98a72', '#e6d2ba', '#faeedd', '#7f6450'), r=5, wyp=-.5, kontur=.7); P.dolek(wn, .3, 4)
    def el(q, rx, ry, kat, pal_, dno): 
        e = affinity.translate(affinity.rotate(affinity.scale(Point(0, 0).buffer(1, 32), rx*u, ry*u), kat), *M(q)); P.bryla(e, pal_, r=2.4, kontur=.8, cien=(1, 2, 1.6, .35)); P.plama(e.buffer(-2.1), dno, .92, .4)
    os_ = ('#a79a8c', '#e9dfd0', '#fffaf0', '#6d5f55')
    if m is P_: T_ = [((11.35, 10.42), .72, .70, -12, os_, '#4b2023'), ((11.30, 12.55), .80, .92, 6, os_, '#4b2023'), ((9.72, 11.35), .86, 1.08, 14, T_PL, '#38456f'), ((8.75, 12.75), .56, .92, -20, Z_PL, '#6d2226'), ((10.70, 14.62), .62, .70, -10, Z_PL, '#6d2226')]
    else: T_ = [((11.2, 12.7), .84, 1.08, -9, os_, '#4b2023'), ((10.35, 10.62), .98, .80, 6, T_PL, '#38456f'), ((8.98, 12.0), .54, .98, 20, Z_PL, '#6d2226'), ((10.85, 14.75), .60, .70, 10, Z_PL, '#6d2226')]
    for t in T_: el(*t)

NAZ = {1: 'szczytowy', 2: 'tylny', 3: 'przedni', 6: 'górny', 7: 'podstawowy przyśrodkowy', 8: 'podstawowy przedni', 9: 'podstawowy boczny', 10: 'podstawowy tylny'}
NAZ_ = {'p': {**NAZ, 4: 'boczny', 5: 'przyśrodkowy'}, 'l': {**NAZ, 4: 'języczka górny', 5: 'języczka dolny'}}
def naczynia():
    T = Tablica('segmenty', 'Segmenty płuc', H, 'pluca', 'segmenta bronchopulmonalia', 'numery 1–10 jak oskrzela segmentowe', uklad='o')
    T.widok('pb', 'Prawe z boku', 0, 20, 500, 600, 'powierzchnia żebrowa; przód po prawej', (254, 608, 's')); T.widok('lb', 'Lewe z boku', 500, 20, 500, 600, 'powierzchnia żebrowa; przód po lewej', (742, 630, 's'))
    T.widok('pm', 'Prawe od środka', 20, 640, 270, 430, 'strona śródpiersiowa', (160, 1024, 's')); T.widok('pp', 'Podstawa prawego', 290, 690, 200, 380, 'od dołu; przód u góry', (384, 984, 's'))
    T.widok('lp', 'Podstawa lewego', 490, 690, 200, 380, 'od dołu; przód u góry', (616, 984, 's')); T.widok('lm', 'Lewe od środka', 700, 640, 280, 430, 'strona śródpiersiowa', (842, 1040, 's'))
    PL_ = {'p': {'g': 'o-plat-gorny-p', 's': 'o-plat-srodkowy', 'd': 'o-plat-dolny-p'}, 'l': {'g': 'o-plat-gorny-l', 'd': 'o-plat-dolny-l'}}
    for w, m, F, pre, gr, pk, st in WID:
        wn = m.K['wneka'] if pre == 'm' else None
        for pl, i in PL_[st].items():
            if w+pl in K: T.obszar(i, K[w+pl], w, 1, pod=wn)
        if st == 'l': T.obszar('o-jezyczek', [K[w][n] for n in (4, 5) if n in K[w]], w, 2)
        for n, g in K[w].items(): T.obszar('o-s%d-%s' % (n, st), g, w, 4)
        if pre == 'm': T.obszar('o-wneka-pluca', wn.intersection(K[w+'cal']), w, 5)
        for l in K[w+'gr']: T.linia('o-segmenty', l, w)
        for k, l in enumerate(K[w+'szcz']):
            for q in (l.geoms if hasattr(l, 'geoms') else [l]): T.linia('o-szczelina-pozioma' if (pre, st, k) in (('b', 'p', 1), ('m', 'p', 2)) else 'o-szczelina-skosna', q, w)
    PB = {1: (8.8, 2.9), 2: (11.3, 7.0), 3: (4.9, 9.6), 4: (6.1, 14.9), 5: (2.9, 17.6), 6: (12.6, 11.2), 10: (14.3, 18.6), 9: (10.9, 20.4), 8: (7.0, 20.4)}
    LB = {1: (8.8, 2.8), 2: (12.1, 5.7), 3: (5.4, 7.0), 4: (5.2, 13.0), 5: (4.9, 18.6), 6: (12.9, 12.0), 10: (14.6, 19.6), 9: (11.4, 21.6), 8: (7.9, 22.6)}
    WPR = {'pb': (1, 2, 3, 6), 'lb': (1, 2, 3, 4, 6)}            # pełna nazwa mieści się na segmencie; reszta: numer na segmencie, nazwa z boku
    BOK = {'pb': {10: (56, 470, 'p', (15.2, 19)), 9: (56, 548, 'p', (11.2, 22.4)), 4: (446, 392, 'l', (5.3, 14.6)), 5: (446, 452, 'l', (1.0, 17.4)), 8: (446, 556, 'l', (5.6, 21.8))},
           'lb': {10: (926, 460, 'l', (15.4, 20)), 9: (926, 540, 'l', (11.8, 23.2)), 5: (560, 512, 'p', (1.8, 20.9)), 8: (566, 636, 'p', (5.7, 23.3))}}
    for w, tab, st in (('pb', PB, 'p'), ('lb', LB, 'l')):
        # pełna nazwa z boku przed numerem: przy wyborze segmentu wygrywa nazwa
        for n, (x, y, k, q) in BOK[w].items(): T.podpis('o-s%d-%s' % (n, st), x, y, k, K[w+'f'](q), 1, '%d %s' % (n, NAZ_[st][n]), w)
        for n, q in tab.items():
            x, y = K[w+'f'](q); T.podpis('o-s%d-%s' % (n, st), x, y, 's', (x, y), 1, '%d %s' % (n, NAZ_[st][n]) if n in WPR[w] else str(n), w)
    for w, m, F, pre, gr, pk, st in WID[2:]:
        for n, q in pk.items():
            c = K[w][n].buffer(-6); c = (c if not c.is_empty else K[w][n]).representative_point() if pre == 'p' else Point(K[w+'f'](q)); T.podpis('o-s%d-%s' % (n, st), c.x, c.y, 's', (c.x, c.y), 1, str(n), w)
    s = lambda i, x, y, k, q, w, p=2: T.podpis(i, x, y, k, K[w+'f'](q), p, w=w)
    s('o-szczelina-pozioma', 440, 268, 'l', (1.6, 14.3), 'pb', 1); s('o-szczelina-skosna', 60, 176, 'p', (14.6, 6.4), 'pb', 1); s('o-szczelina-skosna', 922, 172, 'l', (14.5, 6.5), 'lb', 1)
    s('o-plat-gorny-p', 420, 130, 'l', (3.9, 5.2), 'pb'); s('o-plat-srodkowy', 446, 506, 'l', (1.1, 20.6), 'pb'); s('o-plat-dolny-p', 56, 400, 'p', (15.8, 15.4), 'pb')
    s('o-plat-gorny-l', 590, 130, 'p', (3.2, 6.4), 'lb'); s('o-plat-dolny-l', 926, 390, 'l', (15.75, 16.2), 'lb'); s('o-jezyczek', 560, 440, 'p', (2.5, 16.4), 'lb'); s('o-segmenty', 566, 260, 'p', (3.2, 10.1), 'lb')
    T.przejscie('oskrzela', 'o-drzewo-oskrzelowe', 500, 34, 'p', 'Oskrzela'); T.przejscie('pluco-prawe', 'o-pluco-prawe', 500, 84, 'l', 'Płuco prawe'); T.przejscie('pluco-lewe', 'o-pluco-lewe', 500, 134, 'p', 'Płuco lewe')
    return T

if __name__ == '__main__':
    podklad(); naczynia().zapisz()
