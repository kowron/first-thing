#!/usr/bin/env python3
"""Tablica krtan-miesnie (O2): mięśnie krtani z boku (lewa płytka odcięta), od tyłu, m. pierścienno-tarczowy z naczyniami, przekrój poprzeczny, m. głosowy. Bochenek t. IV s. 46–47, 50–66."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _O2_wspolne import *
H = 1290; O = {}
MW = dict(wl=(22, .20, 1.6), plamy=1.4)
def baza(s, ciecie=None, gn=True, dol=-3.7):
    tc, ts = tchawica(dol); s.dodaj('tarczowata', tarczowata(ciecie=ciecie), **FC).dodaj('pierscieniowata', pierscieniowata(), **FC).dodaj('nalewkowate', nalewkowata().para(), **FC).dodaj('rozkowate', rozkowata().para(), ZOLTA).dodaj('naglosniowa', naglosniowa(), ZOLTA, fakt=.1).dodaj('tchawica', tc, **FC).dodaj('sciana', ts, BLONA).dodaj('ptch', w_piersc_tchaw(), SPREZ, wl=(110, .17, 1.))
    if gn: s.dodaj('gnykowa', gnykowa(), 'kosc', fakt=.8).dodaj('ziarnowata', ziarnowata().para(), ZOLTA).dodaj('tg_bocz', w_tg_boczne().para(), SPREZ)
    return s
def bok():
    s = baza(Scena(), 'bez_lewej_calej', False); s.dodaj('czworokatna', czworokatna().para(), BLONA, wl=(30, .10, 2), sw=.8).dodaj('stozek', stozek().para(), BLONA, wl=(4, .12, 20), sw=.8).dodaj('pt_wiez', w_piersc_tarczowe(), SPREZ, wl=(18, .2, 1.2)).dodaj('woreczek', woreczek3(), SLUZ)
    s.dodaj('pt_odc', m_pt_odciety(), 'miesien', **MW).dodaj('pn_boczny', m_pn_boczny(), 'miesien', **MW).dodaj('tn_zewn', m_tn_zewn(), 'miesien', **MW).dodaj('tn_zst', m_tn_zst(), 'miesien', **MW).dodaj('tnagl', m_tnagl(), 'miesien', op=.93, **MW).dodaj('nnagl', m_nnagl(), 'miesien', **MW)
    return s.dodaj('pn_tylny', m_pn_tylny(), 'miesien', **MW).dodaj('poprz', m_poprz(), 'miesien', wl=(16, .2, 2.)).dodaj('skosny', m_skosny(1)+m_skosny(-1), 'miesien', wl=(10, .22, 1.6))
def tyl():
    s = baza(Scena()); s.dodaj('czworokatna', czworokatna().para(), BLONA, wl=(30, .10, 2), sw=.8).dodaj('nnagl', m_nnagl().para(), 'miesien', **MW).dodaj('pn_tylny', m_pn_tylny().para(), 'miesien', **MW).dodaj('poprz', m_poprz(), 'miesien', wl=(16, .2, 2.)).dodaj('skosny', m_skosny(1), 'miesien', wl=(10, .22, 1.6)).dodaj('skosny', m_skosny(-1), 'miesien', wl=(10, .22, 1.6))
    for n, m in naczynia_dolne().items(): s.dodaj(n, m, TETN if n[0] == 't' else NERW)
    return s.dodaj('blona', blona_tg(1)+blona_tg(-1), BLONA, op=.84, sw=.62, wl=(60, .12, 1.4))
def zewn():
    s = baza(Scena()); s.dodaj('tg_posr', w_tg_posr(), SPREZ, wl=(16, .2, 1.2)).dodaj('pt_wiez', w_piersc_tarczowe(), SPREZ, wl=(18, .2, 1.2)).dodaj('stozek', stozek().para(), BLONA, wl=(4, .12, 20), sw=.8).dodaj('blona', blona_tg(1)+blona_tg(-1), BLONA, sw=.62, wl=(60, .12, 1.4))
    s.dodaj('pt_p', m_pt('p').para(), 'miesien', **MW).dodaj('pt_s', m_pt('s').para(), 'miesien', **MW)
    for n, m in naczynia_boczne().items(): s.dodaj(n, m, {'t': TETN, 'g': TETN, 'z': ZYLA, 'n': NERW}[n[0]])
    return s
def glosowy():
    s = Scena(); s.dodaj('tarczowata', tarczowata(ciecie='bez_lewej_calej'), **FC).dodaj('nalewkowate', nalewkowata(), **FC).dodaj('rozkowate', rozkowata(), ZOLTA).dodaj('stozek', stozek(), BLONA, wl=(4, .12, 20), sw=.7)
    return s.dodaj('wg', w_glosowe(), SPREZ).dodaj('wk', w_kieszonki(), SPREZ).dodaj('czworokatna', czworokatna(), BLONA, wl=(30, .10, 2), sw=.7).dodaj('m_kiesz', m_kiesz(), 'miesien', kontur=.7).dodaj('tglos', m_tglos('g')+m_tglos('d'), ('#8a4a2f', '#d59a74', '#f5d0b0', '#683420'), kontur=.7).dodaj('nglos', m_nglos(), 'miesien', kontur=.7)
def podklad():
    P = Plotno(H, 1.2 if SZKIC else 2.2, sucho=SUCHO); U = lambda *a, **k: O.__setitem__(a[0], ujecie_tablicy(P, 'mi_'+a[0], *a[1:], **k))
    U('bok', bok, patrz((1, .02, -.10)), (232, 462, (0, 0, .1)), 82, (40, 50, 400, 706), wygas=dict(dol=24))
    U('tyl', tyl, TYL, (745, 372, (0, 0, 0)), 64, (570, 48, 350, 536), wygas=dict(dol=22))
    U('zewn', zewn, patrz((.86, .05, .56)), (222, 1070, (0, .3, .1)), 53, (30, 822, 390, 466))
    U('pop', scena_poprzeczna, Z_GORY, (760, 792, (0, 0, 0)), 74, (560, 645, 400, 335))
    U('glos', glosowy, patrz((1, .10, .06)), (735, 1172, (0, 0, .25)), 92, (555, 1030, 360, 250), wygas=dict(gora=22, dol=16))
    o = O['pop']; m = np.abs(o.poz()[..., 1]-Y0) < .012; przekroj_chrz(P, o, m, 'tarczowata', 'nalewkowate'); kontury(P, o, 'glosowy', 'tn_zewn', 'poprz')
    P.zapisz('krtan-miesnie')
def tablica():
    T = Tablica('krtan-miesnie', 'Mięśnie krtani', H, 'krtan', skad='rozwieracz, zwieracze, mięśnie napinające i mięśnie wejścia', uklad='o')
    T.widok('bok', 'Od strony lewej', 0, 0, 490, 790, 'lewa płytka odcięta', (232, 24, 's')); T.widok('tyl', 'Od tyłu', 510, 0, 490, 610, 'tylna powierzchnia krtani', (745, 24, 's'))
    T.widok('zewn', 'Z przodu i z boku', 0, 790, 490, 500, 'z naczyniami i nerwami', (222, 784, 's')); T.widok('pop', 'Przekrój poprzeczny', 510, 610, 490, 390, 'głośnia od góry', (760, 618, 's')); T.widok('glos', 'Mięsień głosowy', 510, 985, 490, 305, 'schemat włókien z boku', (735, 996, 's'))
    def daj(w, id_, *n, para=False, z=6, **k):
        o = O[w]; m = o.maska(*n); x = o.poz()[..., 0]; ile = 0
        for q in ((x > 0, x <= 0) if para else (np.ones(m.shape, bool),)):
            if (m & q).sum() > 25: ob(T, o, id_, m & q, w, z, **k); ile += 1
        if not ile: T.bledy.append('pusto: %s %s' % (id_, w))
    M = {'o-m-pierscienno-nalewkowy-tylny': ('pn_tylny',), 'o-m-pierscienno-nalewkowy-boczny': ('pn_boczny',), 'o-m-tarczowo-nalewkowy-zewnetrzny': ('tn_zewn', 'tn_zst'), 'o-m-tarczowo-naglosniowy': ('tnagl',), 'o-m-nalewkowo-naglosniowy': ('nnagl',), 'o-m-nalewkowy-poprzeczny': ('poprz',), 'o-m-nalewkowy-skosny': ('skosny',)}
    for i, n in M.items(): daj('bok', i, *n, **(dict(zal=4) if i == 'o-m-pierscienno-nalewkowy-boczny' else {}))
    daj('bok', 'o-woreczek-krtaniowy', 'woreczek', z=8, kr=2)
    daj('bok', 'o-m-pierscienno-tarczowy', 'pt_odc')
    for i in ('o-m-pierscienno-nalewkowy-tylny', 'o-m-nalewkowo-naglosniowy'): daj('tyl', i, *M[i], para=True)
    daj('tyl', 'o-m-nalewkowy-poprzeczny', 'poprz'); daj('tyl', 'o-m-nalewkowy-skosny', 'skosny'); daj('tyl', 'o-m-nalewkowy', 'poprz', 'skosny', z=5); daj('bok', 'o-m-nalewkowy', 'poprz', 'skosny', z=5)
    daj('tyl', 'o-naczynia-krtani', 'n_d', 't_d', r=1.5)
    daj('zewn', 'o-m-pierscienno-tarczowy', 'pt_p', 'pt_s', para=True, z=5); daj('zewn', 'o-czesc-prosta', 'pt_p', para=True, z=7); daj('zewn', 'o-czesc-skosna', 'pt_s', z=7); daj('zewn', 'o-naczynia-krtani', 't_g', 'z_g', 'n_g', 'n_z', 'g_pt', z=8, r=1.5)
    daj('pop', 'o-m-glosowy', 'glosowy', para=True, z=7); daj('pop', 'o-m-tarczowo-nalewkowy-zewnetrzny', 'tn_zewn', para=True, z=7); daj('pop', 'o-m-nalewkowy-poprzeczny', 'poprz')
    daj('glos', 'o-m-nalewkowo-glosowy', 'nglos', z=8, gl=2.2, r=1); daj('glos', 'o-m-tarczowo-glosowy', 'tglos', z=8, gl=2.2, r=1); daj('glos', 'o-m-kieszonki-krtaniowej', 'm_kiesz', z=8, r=2.4, zal=4)
    o = O['glos']; T.obszar('o-m-glosowy', o.obszar(o.maska('nglos', 'tglos'), gl=2.2).buffer(5).buffer(-4), w='glos', z=6)
    podpisy(T); return T
def podpisy(T):
    def g(w, k, *q):
        for a in q: T.podpis(a[0], a[1], a[2], k, w=w, p=a[3] if len(a) > 3 else 1, cel=a[4] if len(a) > 4 else None)
    g('bok', 'p', ('o-m-tarczowo-naglosniowy', 92, 340, 1, (175, 330)), ('o-m-tarczowo-nalewkowy-zewnetrzny', 66, 480, 1, (200, 472)), ('o-m-pierscienno-tarczowy', 98, 680, 2), ('o-woreczek-krtaniowy', 90, 405, 2, (145, 372)), ('o-m-pierscienno-nalewkowy-boczny', 90, 590, 1, (225, 540)))
    g('bok', 'l', ('o-m-nalewkowo-naglosniowy', 392, 262, 1, (270, 292)), ('o-m-nalewkowy-skosny', 398, 400, 2), ('o-m-nalewkowy-poprzeczny', 398, 440, 2), ('o-m-pierscienno-nalewkowy-tylny', 392, 580, 1, (335, 560)), ('o-m-nalewkowy', 398, 370, 2))
    g('tyl', 'l', ('o-m-nalewkowo-naglosniowy', 898, 210, 1, (805, 245)), ('o-m-nalewkowy-skosny', 898, 300, 1, (770, 312)), ('o-m-nalewkowy-poprzeczny', 898, 372, 1, (765, 360)), ('o-m-pierscienno-nalewkowy-tylny', 898, 460, 1, (805, 450)))
    g('tyl', 'p', ('o-naczynia-krtani', 616, 560, 2), ('o-m-nalewkowy', 592, 340, 2))
    g('zewn', 'l', ('o-czesc-prosta', 380, 1262, 1, (190, 1166)), ('o-czesc-skosna', 385, 1212, 1, (270, 1171)), ('o-naczynia-krtani', 412, 902, 1, (345, 905))); g('zewn', 'p', ('o-m-pierscienno-tarczowy', 100, 1200, 1))
    g('pop', 'l', ('o-m-tarczowo-nalewkowy-zewnetrzny', 890, 720, 1, (815, 760)), ('o-m-nalewkowy-poprzeczny', 940, 860, 2)); g('pop', 'p', ('o-m-glosowy', 660, 716, 1, (738, 760)))
    g('glos', 'l', ('o-m-nalewkowo-glosowy', 890, 1210, 1), ('o-m-kieszonki-krtaniowej', 905, 1090, 1)); g('glos', 'p', ('o-m-tarczowo-glosowy', 570, 1142, 1, (640, 1158)), ('o-m-glosowy', 640, 1265, 2, (700, 1195)))
    N = O['zewn'].na; M_ = O['tyl'].na
    b = T.napis_tla; b('nagłośnia', 300, 100, 'l', cel=(215, 110), la='epiglottis', p=2); b('chrząstka tarczowata', 80, 440, 'p', cel=(100, 440), la='cartilago thyroidea', p=2); b('chrząstka pierścieniowata', 392, 680, 'l', cel=(270, 640), la='cartilago cricoidea', p=2)
    b('t. i ż. krtaniowa górna', 412, 940, 'l', cel=N((2.40, 2.93, -.62)), la='a. et v. laryngea superior', p=2); b('n. krtaniowy górny, gałąź wewnętrzna', 412, 862, 'l', cel=N((2.22, 3.22, -.48)), la='n. laryngeus superior', p=2); b('g. pierścienno-tarczowa', 408, 1030, 'l', cel=N(tarcz(2.15, .55, .2)), la='r. cricothyroideus', p=2); b('n. krtaniowy górny, gałąź zewnętrzna', 408, 1090, 'l', cel=N(tarcz(3.0, -.5, .26)), p=2)
    b('n. krtaniowy dolny', 616, 520, 'p', cel=M_((1.60, -2.45, -1.4)), la='n. laryngeus inferior', p=2); b('t. krtaniowa dolna', 616, 480, 'p', cel=M_((1.80, -1.9, -1.5)), la='a. laryngea inferior', p=2)
    b('więzadło głosowe', 905, 1150, 'l', cel=(740, 1176), la='ligamentum vocale', p=2); b('chrząstka nalewkowata', 905, 1240, 'l', cel=(850, 1160), la='cartilago arytenoidea', p=2); b('więzadło pierścienno-tarczowe', 100, 1150, 'p', cel=N((0, -1.62, 1.44)), la='ligamentum cricothyroideum', p=2)
if __name__ == '__main__':
    podklad(); tablica().zapisz()
