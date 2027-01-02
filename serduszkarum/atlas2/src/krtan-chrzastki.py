#!/usr/bin/env python3
"""Tablica krtan-chrzastki (O2): szkielet krtani od przodu i od tyłu, chrząstki osobno. Bochenek t. IV s. 26–37."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O2_wspolne import *
H = 1230; O = {}
FC = dict(fakt=.16)
def szkielet():
    tc, ts = tchawica(-4.3); s = Scena()
    s.dodaj('gnykowa', gnykowa(), 'kosc', fakt=.8).dodaj('tarczowata', tarczowata(), **FC).dodaj('pierscieniowata', pierscieniowata(), **FC).dodaj('nalewkowate', nalewkowata().para(), **FC)
    s.dodaj('rozkowate', rozkowata().para(), ZOLTA).dodaj('naglosniowa', naglosniowa(), ZOLTA, fakt=.1).dodaj('ziarnowata', ziarnowata().para(), ZOLTA).dodaj('tchawica', tc, **FC).dodaj('sciana', ts, BLONA); return s
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.2, sucho=SUCHO); U = lambda *a, **k: O.__setitem__(a[0], ujecie_tablicy(P, 'ch_'+a[0], *a[1:], **k))
    U('przod', szkielet, PRZOD, (262, 362, (0, 0, 0)), 61, (90, 44, 350, 600))
    U('tyl', szkielet, TYL, (738, 362, (0, 0, 0)), 61, (566, 44, 350, 600))
    U('tarcz', Scena().dodaj('tarczowata', tarczowata(), sw=1.3, **FC), patrz((1, .02, .10)), (160, 975, (0, .55, .1)), 78, (0, 725, 325, 490))
    U('pier', Scena().dodaj('pierscieniowata', pierscieniowata(), **FC), patrz((.12, .62, 1)), (452, 848, (0, -1.45, 0)), 74, (320, 705, 270, 270))
    U('nagl', Scena().dodaj('naglosniowa', naglosniowa(), ZOLTA, fakt=.1), patrz((-.42, .05, 1)), (452, 1112, (0, 2.7, .8)), 47, (370, 990, 170, 240))
    al = lambda: Scena().dodaj('nalewkowata', nalewkowata(), **FC).dodaj('rozkowata', rozkowata(), ZOLTA)
    U('nal1', al, patrz((.62, .16, 1)), (845, 832, (.55, .55, -.8)), 138, (705, 690, 290, 262))
    U('nal2', al, patrz((-.62, .10, -.9)), (845, 1094, (.55, .55, -.8)), 138, (705, 952, 290, 270))
    for m in facetki(O['pier']): g = O['pier'].obszar(m); P.plama(g, '#ffffff', .38, 2); P.plama(g.buffer(1.2).difference(g.buffer(-.6)), '#5c7173', .5)
    P.zapisz('krtan-chrzastki')
def facetki(o):
    """Maski powierzchni stawowych nalewkowych (obie strony) w danym ujęciu."""
    P = o.poz(); m = o.maska('pierscieniowata'); gd = o.nn[..., :3]@o.R.astype(np.float32)[:, 1] > .25
    for st in (1, -1): q = P-np.array([st*(STAW_N[0]+.02), STAW_N[1]+.03, STAW_N[2]]); yield m & ((q[..., 0]/.34)**2+(q[..., 1]/.20)**2+(q[..., 2]/.26)**2 < 1) & gd
def tablica():
    T = Tablica('krtan-chrzastki', 'Chrząstki krtani', H, 'krtan', skad='od przodu, od tyłu i osobno', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 500, 660, 'krtań w całości', (262, 24, 's')); T.widok('tyl', 'Od tyłu', 500, 0, 500, 660, 'krtań w całości', (738, 24, 's'))
    T.widok('tarcz', 'Tarczowata', 0, 680, 325, 550, 'od strony lewej', (30, 736, 'l')); T.widok('pier', 'Pierścieniowata', 325, 670, 265, 300, 'od przodu i od góry', (452, 682, 's')); T.widok('nagl', 'Nagłośniowa', 325, 970, 265, 260, 'od przodu', (548, 1006, 'l')); T.widok('nal', 'Nalewkowata lewa', 640, 670, 360, 560, 'powiększona', (845, 666, 's'))
    # ---- chrząstka tarczowata
    for w in ('przod', 'tyl', 'tarcz'):
        o = O[w]; P = o.poz(); m = o.maska('tarczowata'); s, y = sy(P); lewa = P[..., 0] > 0; W = dict(w=w)
        rg, rd = m & (y > 1.70) & (s > 2.95) & (P[..., 2] < -.8), m & (y < -1.10) & ((s > 2.93) & (P[..., 2] < -.7) | (y < -1.52)); pl = m & ~rg & ~rd
        ob(T, o, 'o-chrzastka-tarczowata', m, w)
        for q in (lewa, ~lewa):
            if (rg & q).sum() > 60: ob(T, o, 'o-rog-gorny', rg & q, w, 7)
            if (rd & q).sum() > 60: ob(T, o, 'o-rog-dolny', rd & q, w, 7)
            if (pl & q).sum() > 900: ob(T, o, 'o-plytka-tarczowatej', pl & q, w, 6); ob(T, o, 'o-powierzchnia-wewnetrzna-tarcz' if w == 'tyl' else 'o-powierzchnia-zewnetrzna-tarcz', (pl & q) if w != 'tyl' else pl & q & (s < 3.42), w, 7)
        g, d, t = brzeg_tarcz(GORNY), brzeg_tarcz(DOLNY[2:]), brzeg_tarcz([(3.62, 1.65), (3.57, .4), (3.64, -1.0)], odl=0)
        tyl_ = t+np.array([.03, 0, -.13])
        li(T, o, 'o-brzeg-gorny-tarcz', g, w, tol=.2); li(T, o, 'o-brzeg-dolny-tarcz', d, w, tol=.2, para=w != 'tarcz'); w == 'przod' or li(T, o, 'o-brzeg-tylny-tarcz', tyl_, w, tol=.25, para=w != 'tarcz')
        if w == 'tyl': continue
        li(T, o, 'o-kat-tarczowatej', np.array([(0, v, ZT+pochyl(v, ZT)+(.03 if w == 'tarcz' else .12)) for v in np.linspace(.9, -.98, 30)]), w, para=False, tol=.3)
        K_ = np.array(KRESA); li(T, o, 'o-kresa-skosna', tarcz(K_[:, 0], K_[:, 1], .2), w, tol=.2, para=w == 'przod')
        for st in ((1, -1) if w == 'przod' else (1,)):
            for i_, q in (('o-guzek-tarczowy-gorny', G_G), ('o-guzek-tarczowy-dolny', G_D)): X = o.na(tarcz(q[0], q[1], .22)*np.array([st, 1, 1])); T.znak(i_, X[0], X[1], 7, w=w)
        # wcięcie = pole nad brzegiem górnym między najwyższymi punktami płytek
        c = brzeg_tarcz([q for q in GORNY if q[0] < 1.0]); L_, P_ = [o.na(q) for q in c], [o.na(q) for q in lustro3(c)]
        if w == 'przod': T.obszar('o-wciecie-tarczowe-gorne', Polygon(L_[::-1]+P_).buffer(0), z=8, w=w); ob(T, o, 'o-wyniosc-krtaniowa', m & ((P[..., 0]/.62)**2+((y-.7)/.92)**2 < 1), w, 8)
        else: C = o.na((.12, .72, ZT+pochyl(.72, ZT))); T.obszar('o-wyniosc-krtaniowa', affinity.scale(Point(C).buffer(1, 32), 44, 62).intersection(o.obszar(m)), z=8, w=w)
    # ---- chrząstka pierścieniowata
    f = np.linspace(0, 180, 90)
    for w in ('przod', 'tyl', 'pier'):
        o = O[w]; P = o.poz(); m = o.maska('pierscieniowata'); fi = np.degrees(np.arctan2(np.abs(P[..., 0]), P[..., 2])); ob(T, o, 'o-chrzastka-pierscieniowata', m, w)
        pl = m & (fi > 112); lk = m & ~pl
        ob(T, o, 'o-plytka-pierscieniowatej', pl, w, 6)
        if w != 'tyl': ob(T, o, 'o-luk-pierscieniowatej', lk, w, 6)
        g, d = pier(f, gora_pier(np.radians(f))), pier(f, dol_pier(np.radians(f))); li(T, o, 'o-brzeg-gorny-pierscien', g, w, tol=.28); li(T, o, 'o-brzeg-dolny-pierscien', d+np.array([0, .03, 0]), w, tol=.28)
        if w == 'tyl': li(T, o, 'o-grzebien-posrodkowy', np.array([(0, v, -RZ-.24) for v in np.linspace(-.55, -2.4, 30)]), w, para=False, tol=.3)
        if w != 'przod':
            for q in facetki(o): ob(T, o, 'o-powierzchnia-stawowa-nalewkowa', q, w, 8)
    # ---- chrząstki nalewkowate i rożkowate
    o = O['tyl']; W = dict(w='tyl'); ma = o.maska('nalewkowate'); P = o.poz()
    for q in (P[..., 0] > 0, P[..., 0] < 0): ob(T, o, 'o-chrzastki-nalewkowate', ma & q, 'tyl'); ob(T, o, 'o-chrzastki-rozkowate', o.maska('rozkowate') & q, 'tyl', 7)
    for k in ('nal1', 'nal2'):
        o = O[k]; P = o.poz(); m = o.maska('nalewkowata'); tw, pod_, X = twarz_nal(P); w = 'nal'
        ob(T, o, 'o-chrzastki-nalewkowate', m, w); ob(T, o, 'o-chrzastki-rozkowate', o.maska('rozkowata'), w, 7)
        podst = m & (pod_ > -.20); r = lambda p, a: (((X-p)/np.asarray(a))**2).sum(-1) < 1
        ob(T, o, 'o-podstawa-nalewkowatej', podst, w, 6)
        if k == 'nal1':
            ob(T, o, 'o-powierzchnia-przednio-boczna', m & (tw == 2), w, 6)
            ob(T, o, 'o-dolek-trojkatny', m & r(D_TR, (.20, .185, .20)), w, 8); ob(T, o, 'o-dolek-podluzny', m & r(D_PD-np.array([0, .01, 0]), (.30, .105, .36)), w, 8)
            li(T, o, 'o-grzebien-lukowaty', os3([p+N_PB*.06 for p in GRZEB], 40), w, para=False, tol=.2); T.znak('o-wzgorek', *o.na(WZG+N_PB*.08), 8, w=w)
        else:
            ob(T, o, 'o-powierzchnia-tylna-nalewk', m & (tw == 1), w, 6); ob(T, o, 'o-powierzchnia-przysrodkowa-nalewk', m & (tw == 0), w, 6)
        ob(T, o, 'o-wyrostek-miesniowy', m & (X[..., 0] > .90) & (X[..., 1] < .12), w, 9); ob(T, o, 'o-wyrostek-glosowy', m & (X[..., 2] > -.42) & (X[..., 1] < .20), w, 9); ob(T, o, 'o-szczyt-nalewkowatej', m & (X[..., 1] > .88), w, 9)
    # ---- chrząstka nagłośniowa i ziarnowata
    for w in ('przod', 'tyl', 'nagl'):
        o = O[w]; P = o.poz(); m = o.maska('naglosniowa'); y = P[..., 1]; w2 = w
        if w == 'przod': ob(T, o, 'o-chrzastka-naglosniowa', m, w2, 4); ob(T, o, 'o-powierzchnia-przednia-nagl', m, w2, 5); continue
        ob(T, o, 'o-chrzastka-naglosniowa', m, w2); ob(T, o, 'o-powierzchnia-tylna-nagl' if w == 'tyl' else 'o-powierzchnia-przednia-nagl', m & (y > .95), w2, 6)
        ob(T, o, 'o-czesc-nadgnykowa', m & (y > 3.74), w2, 7); ob(T, o, 'o-czesc-podgnykowa', m & (y <= 3.74), w2, 7); ob(T, o, 'o-szypulka-naglosni', m & (y < 1.12), w2, 8)
        v = np.linspace(.30, .93, 60); li(T, o, 'o-brzegi-boczne-nagl', nagl(np.full(60, .985), v), w2, tol=.35)
    for w in ('przod', 'tyl'):
        o = O[w]; P = o.poz()
        for q in (P[..., 0] > 0, P[..., 0] < 0): ob(T, o, 'o-chrzastka-ziarnowata', o.maska('ziarnowata') & q, w, r=1.5)
    podpisy(T); return T
def podpisy(T):
    p = T.podpis
    def g(w, k, *q):
        for a in q: p(a[0], a[1], a[2], k, w=w, p=a[3] if len(a) > 3 else 1, cel=a[4] if len(a) > 4 else None)
    g('przod', 'p', ('o-rog-gorny', 108, 206), ('o-chrzastka-tarczowata', 108, 340, 1, (205, 330)), ('o-chrzastka-pierscieniowata', 120, 545, 1, (186, 512)), ('o-rog-dolny', 108, 455, 2), ('o-guzek-tarczowy-gorny', 108, 278, 2), ('o-guzek-tarczowy-dolny', 108, 415, 3))
    g('przod', 'l', ('o-wciecie-tarczowe-gorne', 412, 216, 1, (268, 285)), ('o-wyniosc-krtaniowa', 412, 304, 1, (276, 330)), ('o-luk-pierscieniowatej', 392, 520, 1, (300, 500)), ('o-kat-tarczowatej', 412, 384, 2), ('o-kresa-skosna', 412, 430, 3), ('o-powierzchnia-przednia-nagl', 412, 160, 3, (290, 215)))
    g('tyl', 'l', ('o-chrzastka-naglosniowa', 894, 124, 1, (770, 138)), ('o-powierzchnia-wewnetrzna-tarcz', 894, 296, 1, (836, 308)), ('o-chrzastki-nalewkowate', 894, 372, 1, (788, 350)), ('o-plytka-pierscieniowatej', 894, 464, 1, (790, 448)), ('o-powierzchnia-tylna-nagl', 894, 198, 2, (772, 198)), ('o-rog-dolny', 894, 500, 3))
    g('tyl', 'p', ('o-chrzastka-ziarnowata', 590, 140), ('o-chrzastki-rozkowate', 584, 290, 2, (727, 288)), ('o-grzebien-posrodkowy', 588, 528, 2, (738, 468)), ('o-brzeg-tylny-tarcz', 588, 370, 2))
    g('tarcz', 'l', ('o-kresa-skosna', 40, 1204, 1, (194, 1100)), ('o-brzeg-gorny-tarcz', 40, 806, 2), ('o-plytka-tarczowatej', 90, 1175, 2, (110, 1060)), ('o-brzeg-dolny-tarcz', 30, 1140, 2, (60, 1094)), ('o-brzeg-tylny-tarcz', 322, 1010, 2), ('o-rog-gorny', 322, 800, 2))
    g('tarcz', 's', ('o-powierzchnia-zewnetrzna-tarcz', 110, 960, 2)); g('tarcz', 'p', ('o-guzek-tarczowy-gorny', 190, 830, 2), ('o-guzek-tarczowy-dolny', 150, 1130, 3))
    g('pier', 's', ('o-powierzchnia-stawowa-nalewkowa', 452, 724, 2)); g('pier', 'l', ('o-brzeg-gorny-pierscien', 582, 800, 3), ('o-brzeg-dolny-pierscien', 582, 940, 3), ('o-plytka-pierscieniowatej', 570, 760, 2, (470, 790))); g('pier', 'p', ('o-luk-pierscieniowatej', 340, 950, 2, (420, 948)))
    g('nagl', 'l', ('o-szypulka-naglosni', 512, 1205), ('o-czesc-nadgnykowa', 512, 1056, 2), ('o-czesc-podgnykowa', 512, 1120, 2)); g('nagl', 'p', ('o-powierzchnia-przednia-nagl', 392, 1070, 2, (440, 1080)), ('o-brzegi-boczne-nagl', 392, 1130, 3))
    g('nal', 'l', ('o-szczyt-nalewkowatej', 895, 748), ('o-dolek-trojkatny', 915, 800, 2), ('o-wyrostek-miesniowy', 968, 890), ('o-grzebien-lukowaty', 915, 842, 3), ('o-powierzchnia-przysrodkowa-nalewk', 930, 1095, 1, (882, 1110)), ('o-dolek-podluzny', 880, 938, 2, (862, 905)))
    g('nal', 'p', ('o-wyrostek-glosowy', 742, 942, 1), ('o-wzgorek', 790, 790, 2), ('o-powierzchnia-przednio-boczna', 770, 850, 2, (812, 860)), ('o-powierzchnia-tylna-nalewk', 780, 1078, 1, (822, 1110)), ('o-chrzastki-rozkowate', 806, 745, 1, (843, 740))); g('nal', 's', ('o-podstawa-nalewkowatej', 840, 1220, 2))
    T.przejscie('tchawica', 'o-tchawica', 262, 640, 'd', 'Tchawica')
    b = T.napis_tla
    b('kość gnykowa', 118, 94, 'p', cel=(160, 98), la='os hyoideum', p=1); b('tchawica', 350, 598, 'l', cel=(318, 593), la='trachea', p=2)
if __name__ == '__main__':
    podklad(); tablica().zapisz()
