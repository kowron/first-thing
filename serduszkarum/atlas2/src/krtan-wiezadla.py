#!/usr/bin/env python3
"""Tablica krtan-wiezadla (O2): połączenia chrząstek krtani – od przodu, od tyłu, z boku po zdjęciu lewej płytki, w przekroju pośrodkowym. Bochenek t. IV s. 36–44, 66."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O2_wspolne import *
H = 1275; O = {}
FC = dict(fakt=.16)
def W(g, m, v=1.2): return dict(wl=(g, m, v))
def wiezadla(s, czesc=None):
    """Więzadła i błony; czesc='polowa' – tylko strona lewa (przekrój), 'bez_lewej' – bez błony tarczowo-gnykowej po lewej."""
    p = (lambda m: m) if czesc == 'polowa' else (lambda m: m.para())
    if czesc != 'polowa': s.dodaj('tg_posr', w_tg_posr(), SPREZ, **W(16, .2)).dodaj('pt', w_piersc_tarczowe(), SPREZ, **W(18, .2)).dodaj('ptch', w_piersc_tchaw(), SPREZ, **W(110, .17, 1.)).dodaj('gn', w_gnyk_nagl(), SPREZ, **W(16, .2, 1)).dodaj('tn', w_tarcz_nagl(), SPREZ).dodaj('pg', w_piersc_gardl(), SPREZ)
    s.dodaj('glosowe', p(w_glosowe()), SPREZ).dodaj('stozek', p(stozek()), BLONA, wl=(4, .12, 20), sw=.8).dodaj('kieszonki', p(w_kieszonki()), SPREZ).dodaj('czworokatna', p(czworokatna()), BLONA, wl=(30, .10, 2), sw=.8)
    s.dodaj('pn', p(w_pn_tylne()), SPREZ, **W(12, .25, 1)).dodaj('rg', p(w_rozkowo_gardl()), SPREZ)
    for k in 'pbt': s.dodaj('rog_'+k, p(w_rogowo(k)), SPREZ, **W(8, .25, 1))
    if czesc != 'bez_lewej':
        s.dodaj('tg_bocz', p(w_tg_boczne()), SPREZ).dodaj('ziarnowata', p(ziarnowata()), ZOLTA)
    return s
def chrzastki(s, ciecie=None):
    tc, ts = tchawica(-4.1); s.dodaj('gnykowa', gnykowa(ciecie={'bez_lewej': 'prawa'}.get(ciecie, ciecie)), 'kosc', fakt=.8).dodaj('tarczowata', tarczowata(ciecie=ciecie), **FC).dodaj('pierscieniowata', pierscieniowata(ciecie=None if ciecie == 'bez_lewej' else ciecie), **FC)
    pol = ciecie == 'polowa'; t = dict(tnij=lambda v: v[:, 0] > -.004) if pol else {}; p = (lambda m: m) if pol else (lambda m: m.para())
    return s.dodaj('nalewkowate', p(nalewkowata()), **FC).dodaj('rozkowate', p(rozkowata()), ZOLTA).dodaj('naglosniowa', naglosniowa(), ZOLTA, fakt=.1, **t).dodaj('tchawica', tc, **FC, **t).dodaj('sciana', ts, BLONA, **t)
def caly(): s = wiezadla(chrzastki(Scena())); return s.dodaj('blona', blona_tg(1)+blona_tg(-1), BLONA, op=.84, sw=.62, **W(60, .12, 1.4))
def bok(): s = wiezadla(chrzastki(Scena(), 'bez_lewej'), 'bez_lewej'); return s.dodaj('blona', blona_tg(-1), BLONA, sw=.62, **W(60, .12, 1.4)).dodaj('tg_bocz', w_tg_boczne().lustro(), SPREZ).dodaj('ziarnowata', ziarnowata().lustro(), ZOLTA)
def polowa():
    s = wiezadla(chrzastki(Scena(), 'polowa'), 'polowa'); s.dodaj('blona', blona_tg(1), BLONA, sw=.62, **W(60, .12, 1.4)); q = lambda n, k, pal, x=-.006, **kw: s.dodaj(n, na_przekroju(PS[k], x), pal, **kw)
    q('tluszcz', 'tluszcz', 'tluszcz', .012, fakt=1.5, plamy=2.5); q('jezyk', 'jezyk', 'miesien', .012, fakt=.9); q('naglosniowa', 'naglosnia', ZOLTA, fakt=.1)
    for a, k in (('tg_posr', 'tg'), ('pt', 'pt'), ('ptch', 'ptch'), ('gn', 'gn'), ('tn', 'tn'), ('jn', 'jn')): q(a, k, SPREZ, -.009)
    return s.dodaj('tchawica', na_przekroju(pierscienie_ps(-4.1), -.009), **FC)
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.2, sucho=SUCHO); U = lambda *a, **k: O.__setitem__(a[0], ujecie_tablicy(P, 'wi_'+a[0], *a[1:], **k))
    U('przod', caly, PRZOD, (262, 360, (0, 0, 0)), 60, (90, 48, 350, 575)); U('tyl', caly, TYL, (738, 360, (0, 0, 0)), 60, (566, 48, 350, 575))
    U('bok', bok, LEWA, (262, 1005, (0, 0, .15)), 62, (90, 685, 350, 585)); U('ps', polowa, OD_SRODKA, (725, 1005, (0, 0, .15)), 62, (560, 685, 350, 585), wygas=dict(prawo=70, gora=34))
    # otwory w błonie dla naczyń krtaniowych górnych
    for w, sts in (('przod', (1, -1)), ('tyl', (1, -1)), ('bok', (-1,)), ('ps', (1,))):
        for st in sts: g = otwor(O[w], st); P.plama(g, '#4b3226', .85, .6); P.plama(g.buffer(1.4).difference(g), '#fff6e0', .55, .5)
    o = O['ps']; m = np.abs(o.poz()[..., 0]) < .012
    for n in ('tarczowata', 'pierscieniowata', 'gnykowa'): g = o.obszar(m & o.maska(n)); P.plama(g, '#ffffff', .34); P.plama(g.buffer(.4).difference(g.buffer(-1.1)), '#5c7173' if n != 'gnykowa' else '#6f5636', .6)
    P.zapisz('krtan-wiezadla')
def otwor(o, st): return Polygon([o.na(p) for p in otwor_tg(st)]).buffer(.6)
def tablica():
    T = Tablica('krtan-wiezadla', 'Połączenia krtani', H, 'krtan', skad='więzadła, błony i stawy', uklad='o')
    T.widok('przod', 'Od przodu', 0, 0, 500, 640, 'więzadła i błony', (262, 24, 's')); T.widok('tyl', 'Od tyłu', 500, 0, 500, 640, 'więzadła i błony', (738, 24, 's'))
    T.widok('bok', 'Od strony lewej', 0, 640, 500, 635, 'lewa płytka tarczowatej odcięta', (262, 662, 's')); T.widok('ps', 'Przekrój pośrodkowy', 500, 640, 500, 635, 'lewa połowa, przód po prawej', (738, 662, 's'))
    def strony(o): x = o.poz()[..., 0]; return (x > 0, x <= 0)
    def daj(w, id_, *n, para=True, z=6, **k):
        o = O[w]; m = o.maska(*n); ile = 0
        for q in (strony(o) if para and w in ('przod', 'tyl') else (np.ones(m.shape, bool),)):
            if (m & q).sum() > 25: ob(T, o, id_, m & q, w, z, **k); ile += 1
        if not ile: T.bledy.append('pusto: %s %s' % (id_, w))
    TG = ('blona', 'tg_posr', 'tg_bocz', 'ziarnowata')
    for w in ('przod', 'tyl', 'bok', 'ps'):
        o = O[w]
        daj(w, 'o-blona-tarczowo-gnykowa', *TG, para=False, z=5); daj(w, 'o-wiezadlo-tarczowo-gnykowe-boczne', 'tg_bocz', 'ziarnowata', r=1) if w != 'przod' else None
        if w != 'tyl': daj(w, 'o-wiezadlo-tarczowo-gnykowe-posrodkowe', 'tg_posr', para=False, r=0 if w == 'przod' else 1); daj(w, 'o-wiezadlo-pierscienno-tarczowe', 'pt', para=False, z=7, r=0 if w == 'przod' else 1.5)
        daj(w, 'o-wiezadlo-pierscienno-tchawicze', 'ptch', para=False)
        for st in {'przod': (1, -1), 'tyl': (1, -1), 'bok': (-1,), 'ps': (1,)}[w]: T.obszar('o-otwor-naczyn-krtaniowych', otwor(o, st), w=w, z=9, r=1.2)
        if w != 'tyl': daj(w, 'o-stozek-sprezysty', 'stozek', 'pt', 'glosowe', para=False, z=5)
        if w in ('bok', 'ps'):
            daj(w, 'o-blona-wloknisto-sprezysta', 'stozek', 'pt', 'glosowe', 'czworokatna', 'kieszonki', z=4)
            daj(w, 'o-blona-czworokatna', 'czworokatna', 'kieszonki', z=5); daj(w, 'o-wiezadlo-glosowe', 'glosowe', z=7, r=1.6); daj(w, 'o-wiezadlo-kieszonki', 'kieszonki', z=7, r=1.6)
            daj(w, 'o-wiezadlo-gnykowo-naglosniowe', 'gn', r=1.5)
        if w == 'tyl': daj(w, 'o-blona-czworokatna', 'czworokatna'); daj(w, 'o-wiezadlo-rogowo-pierscienne-tylne', 'rog_t', r=1)
        if w in ('przod', 'bok'): daj(w, 'o-wiezadlo-rogowo-pierscienne-przednie', 'rog_p', r=1, z=8)
        if w in ('tyl', 'bok'): daj(w, 'o-wiezadlo-rogowo-pierscienne-boczne', 'rog_b', r=1, z=8)

        if w in ('tyl', 'bok', 'ps'):
            daj(w, 'o-wiezadlo-pierscienno-nalewkowe-tylne', 'pn', z=7, r=1); daj(w, 'o-wiezadla-rozkowo-gardlowe', 'rg', para=False, r=1.6); 
            if w != 'ps': daj(w, 'o-wiezadlo-pierscienno-gardlowe', 'pg', para=False, r=1.6)
            for st in ((1, -1) if w == 'tyl' else (1,)):
                X = o.na((st*(STAW_N[0]+.03), STAW_N[1]+.13, STAW_N[2]+.06)); T.obszar('o-staw-pierscienno-nalewkowy', affinity.rotate(affinity.scale(Point(X).buffer(1), 22, 12), {'tyl': 18*st, 'bok': 0, 'ps': 0}[w]), w=w, z=6)
                X = o.na(np.array([.235, 1.155, -1.31])*[st, 1, 1]); T.znak('o-wiezozrost-nalewkowo-rozkowy', X[0], X[1], 6, w=w)
        for st in {'przod': (1, -1), 'tyl': (1, -1), 'bok': (1,)}.get(w, ()):
            X = o.na(np.array([1.60, -1.94, -.92])*[st, 1, 1]); T.obszar('o-staw-pierscienno-tarczowy', Point(X).buffer(13), w=w, z=5)
    daj('ps', 'o-cialo-tluszczowe-krtani', 'tluszcz'); daj('ps', 'o-wiezadlo-jezykowo-naglosniowe', 'jn', r=1.5); daj('ps', 'o-wiezadlo-tarczowo-naglosniowe', 'tn', z=8, r=1)
    podpisy(T); return T
def podpisy(T):
    def g(w, k, *q):
        for a in q: T.podpis(a[0], a[1], a[2], k, w=w, p=a[3] if len(a) > 3 else 1, cel=a[4] if len(a) > 4 else None)
    g('przod', 'p', ('o-blona-tarczowo-gnykowa', 118, 190, 1, (190, 215)), ('o-otwor-naczyn-krtaniowych', 112, 262, 2), ('o-staw-pierscienno-tarczowy', 118, 440, 1), ('o-wiezadlo-rogowo-pierscienne-przednie', 118, 520, 2))
    g('przod', 'l', ('o-wiezadlo-tarczowo-gnykowe-posrodkowe', 408, 226, 1, (268, 240)), ('o-wiezadlo-pierscienno-tarczowe', 408, 420, 1, (270, 440)), ('o-stozek-sprezysty', 408, 490, 2), ('o-wiezadlo-pierscienno-tchawicze', 400, 540, 1, (310, 522)))
    g('tyl', 'l', ('o-wiezadlo-tarczowo-gnykowe-boczne', 890, 150, 1), ('o-wiezozrost-nalewkowo-rozkowy', 890, 262, 2), ('o-staw-pierscienno-nalewkowy', 890, 330, 1), ('o-wiezadlo-rogowo-pierscienne-tylne', 890, 420, 1), ('o-wiezadlo-rogowo-pierscienne-boczne', 890, 500, 2), ('o-wiezadlo-pierscienno-tchawicze', 870, 560, 3))
    g('tyl', 'p', ('o-wiezadla-rozkowo-gardlowe', 584, 300, 1, (729, 320)), ('o-wiezadlo-pierscienno-gardlowe', 600, 480, 2), ('o-wiezadlo-pierscienno-nalewkowe-tylne', 584, 395, 2), ('o-blona-tarczowo-gnykowa', 590, 200, 3))
    g('bok', 'p', ('o-wiezadlo-kieszonki', 146, 960), ('o-wiezadlo-glosowe', 146, 1012), ('o-stozek-sprezysty', 146, 1066, 1, (215, 1055)), ('o-wiezadlo-pierscienno-tarczowe', 140, 1140, 2), ('o-wiezadlo-gnykowo-naglosniowe', 120, 800, 2), ('o-wiezadlo-tarczowo-gnykowe-posrodkowe', 126, 870, 3))
    g('bok', 'l', ('o-blona-czworokatna', 404, 912, 1, (292, 920)), ('o-blona-wloknisto-sprezysta', 404, 850, 3, (290, 900)), ('o-staw-pierscienno-nalewkowy', 404, 1004, 2), ('o-wiezadlo-rogowo-pierscienne-boczne', 404, 1160, 1), ('o-wiezadlo-rogowo-pierscienne-przednie', 380, 1240, 2))
    g('ps', 'l', ('o-wiezadlo-jezykowo-naglosniowe', 880, 752, 1), ('o-cialo-tluszczowe-krtani', 880, 880, 1, (800, 860)), ('o-wiezadlo-tarczowo-naglosniowe', 880, 965, 1), ('o-wiezadlo-pierscienno-tarczowe', 880, 1090, 2), ('o-wiezadlo-tarczowo-gnykowe-posrodkowe', 880, 925, 2))
    g('ps', 'p', ('o-wiezadlo-gnykowo-naglosniowe', 612, 752, 1), ('o-blona-czworokatna', 610, 900, 2, (720, 910)), ('o-wiezadlo-kieszonki', 610, 965, 2), ('o-wiezadlo-glosowe', 610, 1020, 2), ('o-stozek-sprezysty', 610, 1080, 2, (740, 1060)))
    T.przejscie('tchawica', 'o-tchawica', 262, 1258, 'd', 'Tchawica')
    b = T.napis_tla
    b('kość gnykowa', 106, 92, 'p', cel=(150, 110), la='os hyoideum', p=1); b('chrząstka tarczowata', 112, 350, 'p', cel=(190, 345), la='cartilago thyroidea', p=2); b('chrząstka pierścieniowata', 112, 480, 'p', cel=(200, 485), la='cartilago cricoidea', p=2)
    b('chrząstka nalewkowata', 404, 975, 'l', cel=(337, 985), la='cartilago arytenoidea', p=2); b('nagłośnia', 400, 720, 'l', cel=(245, 740), la='epiglottis', p=2); b('język', 880, 712, 'l', cel=(840, 715), la='lingua', p=2)
if __name__ == '__main__':
    podklad(); tablica().zapisz()
