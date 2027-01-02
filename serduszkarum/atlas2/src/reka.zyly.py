#!/usr/bin/env python3
"""Tablica „reka”, warstwa ŻYŁ: głębokie (łuki podwójne, śródręcza, palców, przeszywające) i sieć grzbietowa dla orientacji. Fakty: Bochenek t. V, s. 489–490, 494–495, 500."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z6_wspolne import *
Z = warstwa4('reka'); K, D, G = Z.m.K, Z.m.D, Z.m.G; d = lambda *q: [D(p) for p in q]; g = lambda *q: [G(p) for p in q]
t = lambda i, n=0, w='dlon': Z.tet.os(i, w)[n]
def dol(pts, *cel):
    q = min((c for z in cel for c in z['c']), key=lambda c: math.dist(c, pts[-1])); return list(pts)+([q] if math.dist(q, pts[-1]) > 3 else [])
def kon_(pts, v):
    """Przedłużenie: dopływ zaczyna się tam, gdzie kończy się żyła v (bez haczyka)."""
    e = v['c'][-1]; q = [p for p in pts if math.dist(p, e) > 16 and math.dist(p, pts[-1]) > 9]; return q+[e]
def blisz(p, vs): return min(vs, key=lambda v: min(math.dist(c, p) for c in v['c']))
W = dict(w='dlon')
# --- pnie: żż. promieniowe i łokciowe po obu stronach tętnic (na dłoni żyły są znacznie mniejsze niż tętnice)
pr = Z.towarzyszace('z-promieniowe', t('t-promieniowa'), (2.6, 3.6), a=0, z=6, pod=[K['apl']], koniec='przeciety', poczatek='laczy', mostki=2, **W)
lo = Z.towarzyszace('z-lokciowe', t('t-lokciowa'), (2.9, 3.8), a=0, z=6, koniec='przeciety', poczatek='laczy', mostki=4, **W)
# --- łuk powierzchowny: podwójny, przedłuża żż. łokciowe
lp = []
for s_, v in ((-1, 0), (1, 1)):
    q = Z.wzdluz(t('luk-dloniowy-powierzchowny'), bok=7.6*s_)
    lp.append(q)
q0, q1 = lp; kon = [lo[1], lo[0]] if math.dist(q0[-1], lo[1]['c'][-1])+math.dist(q1[-1], lo[0]['c'][-1]) < math.dist(q0[-1], lo[0]['c'][-1])+math.dist(q1[-1], lo[1]['c'][-1]) else [lo[0], lo[1]]
lp = [Z.zyla('z-luk-dloniowy-powierzchowny', kon_(q, v), (1.9, 2.9), do=v, z=6, klin=False, **W) for q, v in zip((q0, q1), kon)]
for u in (.14, .36, .58, .8):
    a = Z.punkt(lp[0], u); b_ = min(lp[1]['c'], key=lambda c: math.dist(c, a)); Z.zyla('z-luk-dloniowy-powierzchowny', [a, ((a[0]+b_[0])/2+2, (a[1]+b_[1])/2), b_], 1.7, do=lp[1], zp=lp[0], z=6, klin=False, **W)
# zespolenie łuku z żż. promieniowymi wzdłuż g. dłoniowej powierzchownej
gp = Z.wzdluz(t('g-dloniowa-powierzchowna'), bok=-5.4, a=.12); g1 = Z.zyla('z-luk-dloniowy-powierzchowny', dol(gp, pr[0]), (1.8, 2.4), do=pr[0], zp=blisz(gp[0], lp), z=6, **W)
gp = Z.wzdluz(t('g-dloniowa-powierzchowna'), bok=5.4, a=.24); Z.zyla('z-luk-dloniowy-powierzchowny', gp+[Z.punkt(g1, .86)], (1.8, 2.2), do=g1, zp=blisz(gp[0], lp), z=6, **W)
# --- łuk głęboki: podwójny, łączy żż. promieniowe z łokciowymi
lg = []
for s_ in (-1, 1):
    q = Z.wzdluz(t('luk-dloniowy-gleboki'), bok=6.6*s_); v = min(pr, key=lambda v: math.dist(v['c'][-1], q[-1])) if not lg else next(x for x in pr if x is not lg[0]['od'][0]); lg.append(Z.zyla('z-luk-dloniowy-gleboki', kon_(q, v), (2, 2.8), do=v, z=3, g=1, klin=False, **W))
for u in (.2, .45, .7):
    a = Z.punkt(lg[0], u); b_ = min(lg[1]['c'], key=lambda c: math.dist(c, a)); Z.zyla('z-luk-dloniowy-gleboki', [a, ((a[0]+b_[0])/2+2, (a[1]+b_[1])/2), b_], 1.6, do=lg[1], zp=lg[0], z=3, g=1, klin=False, **W)
for s_ in (-1, 1):
    q = Z.wzdluz(t('g-dloniowa-gleboka'), bok=5*s_, a=.12)[::-1]; Z.zyla('z-luk-dloniowy-gleboki', dol(q, *lo), (1.8, 2.2), do=blisz(q[-1], lo), zp=blisz(q[0], lg) if min(math.dist(c, q[0]) for c in blisz(q[0], lg)['c']) < 14 else None, z=3, g=1, pod=[K['adm'], K['fdm']], **W)
# --- żż. dłoniowe śródręcza i żż. dłoniowe palców (z bliższych członków palców)
Zp = 'z-dloniowe-palcow'; wsp = []
for n in (0, 1, 2):
    for s_ in (-1, 1): q = Z.wzdluz(t('tt-dloniowe-wspolne-palcow', n), bok=5.6*s_, a=.10); wsp.append(Z.zyla(Zp, dol(q, *lp), (1.7, 2.2), do=blisz(q[-1], lp), z=6, seed=n, **W))
    for s_ in (-1, 1): q = Z.wzdluz(t('tt-dloniowe-srodrecza', n), bok=4.6*s_, a=.08, b=.95); Z.zyla('z-dloniowe-srodrecza', dol(q, *lg), (1.4, 1.9), do=blisz(q[-1], lg), z=3, g=1, seed=n, **W)
wl = Z.tet.os('tt-dloniowe-wlasciwe-palcow', 'dlon')
for n, (i, b1) in enumerate(((0, .36), (1, .36), (2, .36), (3, .36), (4, .36), (5, .36))):       # tylko bliższe członki: słabe żyły towarzyszące, dalej krew idzie na grzbiet
    q = Z.wzdluz(wl[i], bok=0, a=.03, b=b1); bk = 4.4*(1 if n % 2 == 0 else -1); q = Z.wzdluz(wl[i], bok=bk, a=.05, b=b1); Z.zyla(Zp, dol(q, *wsp), (1., 1.7), do=blisz(q[-1], wsp), z=6, seed=n+9, **W)
q = Z.wzdluz(wl[6], bok=-5, a=.05, b=.72); Z.zyla(Zp, dol(q, *lo), (1., 2.), do=blisz(q[-1], lo), z=6, **W)
# kciuk i wskaziciel: towarzyszą t. głównej kciuka i t. promieniowej wskaziciela, uchodzą do żż. promieniowych
gk = Z.towarzyszace(Zp, t('t-glowna-kciuka'), (1.7, 2.3), a=.05, z=3, g=1, do='z-promieniowe', pod=[K['add']], mostki=1, **W)
for i in (7,): q = Z.wzdluz(wl[i], bok=4.6, a=.05, b=.45); Z.zyla(Zp, dol(q, *gk), (1., 1.7), do=blisz(q[-1], gk), z=3, pod=[K['add'], K['fpl']], **W)
q = Z.wzdluz(t('t-promieniowa-wskaziciela'), bok=4.6, a=.05, b=.52); Z.zyla(Zp, dol(q, *gk), (1., 1.8), do=blisz(q[-1], gk), z=3, **W)
# żż. przeszywające przestrzeni międzykostnych (od łuku głębokiego na grzbiet)
Zx = 'z-przeszywajace-reki'
for n in (0, 1, 2):
    q = t('luk-dloniowy-gleboki--gg-przeszywajace', n)['c']; e = q[-1]; a = (e[0]+5, e[1]+3); c = blisz(q[0], lg); o = min(c['c'], key=lambda p: math.dist(p, q[0])); Z.zyla(Zx, [a, (a[0]-4, a[1]-10), ((a[0]+o[0])/2, (a[1]+o[1])/2-3), o], (1.7, 2.1), do=c, z=3, g=1, zakryte=[(0, .45)], poczatek='laczy', **W)

# ================= GRZBIET
W = dict(w='grzbiet'); t2 = lambda i, n=0: t(i, n, 'grzbiet')
# powierzchowna sieć grzbietowa (dokładnie: tablica Żyły powierzchowne)
ce = Z.zyla('z-odpromieniowa', g((292, 452), (262, 396), (234, 318), (226, 230), (232, 120)), (4.6, 5.6), z=8, tlo=True, poczatek='laczy', koniec='przeciety', **W)
ba = Z.zyla('z-odlokciowa', g((486, 440), (508, 380), (522, 300), (520, 210), (506, 120)), (5, 6), z=8, tlo=True, poczatek='laczy', koniec='przeciety', **W)
lk = Z.zyla('z-luk-grzbietowy-srodrecza', g((486, 440), (468, 506), (424, 548), (380, 556), (332, 532), (304, 490), (292, 452)), (4.4, 4.4), do=ce, zp=ba, z=8, tlo=True, klin=False, **W)
kc = Z.zyla('z-odpromieniowa-kciuka', g((50, 800), (78, 680), (112, 590), (168, 474), (208, 398), (232, 320)), (2.6, 4), do=ce, z=8, tlo=True, **W)
sv = Z.zyla('z-odlokciowa-palca-malego', g((608, 790), (590, 690), (570, 590), (550, 480), (534, 390), (522, 310)), (2.4, 4), do=ba, z=8, tlo=True, **W)
ms = [Z.zyla('z-grzbietowe-srodrecza', g(*q), (2.8, 3.4), do=lk if i else ce, z=8, tlo=True, kret=.5, seed=i, **W) for i, q in enumerate((((228, 740), (236, 640), (250, 540), (280, 424)), ((306, 772), (302, 690), (306, 610), (324, 528)), ((436, 760), (426, 690), (410, 620), (398, 556)), ((526, 716), (512, 650), (490, 580), (462, 514))))]
# żż. przeszywające łączą żyły głębokie dłoni z głębokimi i powierzchownymi żyłami grzbietu
for x in (349, 407, 462):
    e = G((x+3, 512)); c = blisz(e, [lk, *ms]); o = min(c['c'], key=lambda p: math.dist(p, e))
    Z.zyla(Zx, [G((x, 428)), G((x+1, 462)), G((x+2, 492)), o], (2.4, 2.8), do=c, z=7, poczatek='laczy', zakryte=[(0, .42)], **W)
tp = Z.towarzyszace('z-promieniowe', t2('t-promieniowa'), (2, 2.4), a=.05, z=5, pod=[K['epb'], K['epl'], K['im1']], koniec='laczy', poczatek='laczy', mostki=1, **W)
# głębokie grzbietowe: drobne żyły sieci grzbietowej nadgarstka częściowo do żż. promieniowych
q = Z.wzdluz(t2('t-promieniowa--g-grzbietowa-nadgarstka'), bok=-4, a=.04); Z.zyla('z-promieniowe', dol(q, *tp), (1.2, 1.8), do=blisz(q[-1], tp), z=5, p=2, **W)
# ================= PRZEKRÓJ: na palcach sieci powierzchowne, na dłoniowej stronie słabe żyły
PR = Z.m.PR
for s_ in (-1, 1): Z.kropka(Zp, *PR(s_*90, 30), 4, w='przekroj', u='v')
for a, b_, r in ((-20, -92, 6.5), (26, -90, 5), (62, -78, 4), (-60, -76, 5)): Z.kropka('z-grzbietowe-srodrecza', *PR(a, b_), r, w='przekroj', u='v', tlo=True)
# ================= podpisy
p = Z.podpis; a = dict(w='dlon')
p('z-lokciowe', 130, 60, 'p', Z.punkt(lo[0], .85), **a); p('z-promieniowe', 470, 48, 'l', Z.punkt(pr[1], .9), **a)
p('z-luk-dloniowy-powierzchowny', 92, 330, 'p', min(lp[0]['c'], key=lambda c: c[0]), **a); p('z-luk-dloniowy-gleboki', 492, 190, 'l', D((300, 437)), **a)
p('z-przeszywajace-reki', 492, 268, 'l', Z.punkt(Zx, .4, 'dlon', 0), **a); p('z-dloniowe-srodrecza', 84, 480, 'p', D((478, 606)), **a); p('z-dloniowe-palcow', 60, 590, 'p', D((499, 652)), **a)
a = dict(w='grzbiet')
p('z-luk-grzbietowy-srodrecza', 972, 262, 'l', G((440, 540)), **a); p('z-przeszywajace-reki', 700, 238, 'p', G((345, 495)), **a); p('z-grzbietowe-srodrecza', 972, 345, 'l', G((516, 665)), **a)
p('z-odpromieniowa-kciuka', 668, 175, 'p', G((190, 432)), **a); p('z-odpromieniowa', 712, 60, 'p', G((231, 150)), **a); p('z-odlokciowa', 930, 70, 'l', G((512, 160)), **a); p('z-odlokciowa-palca-malego', 960, 180, 'l', G((558, 520)), **a); p('z-promieniowe', 702, 118, 'p', G((229, 300)), p=2, **a)
a = dict(w='przekroj'); x, y = Z.m.PX, Z.m.PY
p('z-dloniowe-palcow', x+128, y+66, 'l', PR(90, 30), **a); p('z-grzbietowe-srodrecza', x+128, y-88, 'l', PR(-20, -92), n='sieć grzbietowa palca', **a)
Z.przejscie('przedramie', 'z-promieniowe', D((378, 0))[0], 18, 'g', 'Przedramię'); Z.przejscie('zyly-kg', 'z-luk-grzbietowy-srodrecza', G((372, 0))[0], 18, 'g', 'Żyły powierzchowne')
if __name__ == '__main__': zapisz_gladko(Z, 'reka.zyly')
