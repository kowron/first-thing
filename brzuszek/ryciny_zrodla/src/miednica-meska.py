import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 640
S = Svg('miednica-meska', H, 'Przekrój pośrodkowy miednicy męskiej: narządy i przebieg otrzewnej przy pęcherzu pustym i wypełnionym')
U = Uklad(160, 214, 18)
BEZ = '--bez' in sys.argv

# ------------------------------------------------------------------ zarysy
SK_P = [(-4.45, -10.3), (-4.5, -7.5), (-4.45, -5), (-4.2, -2.8), (-3.95, -1.2), (-3.85, .1), (-4.15, 1.2), (-4.75, 2.5), (-5.15, 4.2), (-5.3, 6.6)]
SK_K = [(-2.75, 7.6), (-2.45, 6.2), (-1.75, 5.95), (-.7, 6.5), (.6, 7.0), (2.0, 7.0), (3.4, 6.75), (4.7, 6.45), (5.8, 6.1), (6.6, 5.98), (7.2, 5.82), (7.52, 5.45), (7.54, 5.05)]
SK_T = [(7.6, 5.0), (7.85, 5.32), (8.35, 5.28), (9.6, 3.9), (10.6, 2.0), (11.2, 0), (11.5, -2.5), (11.5, -5), (11.35, -7.5), (11.2, -10.3)]
cialo = SK_P + SK_K + SK_T

# pośladek i udo w głębi
posl = [(11.3, -4.2), (12.1, -2), (12.55, .8), (12.4, 3.4), (11.3, 5.9), (9.4, 7.6), (8.6, 8.4), (8.4, 9.6), (-2.2, 9.6), (-2.2, 5.5), (4, 5.5), (9, 0)]
d = smooth(U(posl), True)
S.path(d, fill='soft')
S.path(d, fill=S.lingrad('posl', U(7, 2)[0], U(7, 2)[1], U(12.6, 5)[0], U(12.6, 5)[1], [(0, 'musc', .34), (.45, 'musc', .12), (1, 'musc', .3)], 'userSpaceOnUse'))
S.path(smooth(U([(11.45, -3.4), (12.1, -2), (12.55, .8), (12.4, 3.4), (11.3, 5.9), (9.4, 7.6), (8.6, 8.4), (8.4, 9.6)]), False), stroke='cc', sw=1.4, sop=.55)

dc = smooth(U(cialo), False) + 'Z'
S.path(dc, fill='bg')
S.path(dc, fill='soft3', fop=.75)
# płatki tłuszczu: ściana przednia, wzgórek, za kością krzyżową
wall_fat = Polygon(U([(-4.4, -10), (-4.35, -5), (-4.05, -2.8), (-3.75, -1), (-3.7, .1), (-3.9, .9), (-2.4, .9), (-1.9, -.6), (-2.2, -2.2), (-3.0, -3.5), (-3.35, -5.5), (-3.4, -10)])).buffer(-1.5)
tluszcz(S, wall_fat, r=5.2, seed=4)
post_fat = Polygon(U([(11.35, -9.8), (11.4, -5), (11.35, -2.4), (11.05, 0), (10.4, 2), (9.4, 3.8), (8.9, 4.2), (9.5, 1.5), (10.4, -.2), (11.0, -3), (11.0, -9.8)])).buffer(-1)
tluszcz(S, post_fat, r=4.6, seed=8)

# grzebień i kanał krzyżowy, więzadło nadkolcowe
kan = [(8.6, -10.9), (9.5, -8.9), (10.4, -6.9), (10.85, -4.8), (10.95, -3.0), (10.85, -1.9), (11.15, -2.0), (11.3, -4.2), (11.1, -6.6), (10.6, -9), (9.9, -10.9)]
S.path(d_zam(U(kan)), fill='soft4', stroke='cc', sw=1, sop=.4)

# tkanka łączna miednicy (podotrzewnowa)
tk = [(-.6, -2.4), (.4, -1.2), (1.35, .3), (1.9, 2.2), (2.2, 2.9), (5.2, 4.1), (6.2, 4.6), (8.4, 3.6), (9.2, 1.1), (9.75, -1), (9.6, -3.2), (8.6, -5.8), (7.2, -8), (5.6, -10.6), (4.2, -10.6), (5.2, -8.0), (6.4, -5), (5.9, -1), (3, -2), (-.4, -3)]
S.path(d_zam(U(tk)), fill='soft', fop=.75)

# ------------------------------------------------------------------ jama otrzewnej
OTRZ = [(-2.95, -10.3), (-2.93, -7.5), (-2.75, -5.2), (-2.1, -3.7), (-1.0, -2.85), (.2, -2.4), (.95, -2.1), (2.1, -1.62), (3.4, -1.45), (4.6, -1.72), (5.3, -1.85), (5.72, -1.5), (5.86, -.95), (6.2, -.6), (6.6, -.95), (6.95, -1.7), (7.18, -2.7), (7.22, -3.7), (7.05, -4.7), (6.68, -5.6), (6.05, -6.7), (5.2, -8.0), (4.4, -9.4), (3.95, -10.6)]
otl = U(OTRZ)
dj = smooth(otl, False) + 'Z'
S.path(dj, fill='bg')
S.path(dj, fill=S.lingrad('jama', 0, U(0, -10)[1], 0, U(0, -1)[1], [(0, 'teal', .07), (.6, 'teal', .14), (1, 'teal', .26)], 'userSpaceOnUse'))
S.add('<g %s>' % S.clip('jama-c', dj))
# fałdy na bocznej ścianie: więzadło pępkowe przyśrodkowe, nasieniowód
S.path(d_otw(U([(-.9, -3.7), (.4, -2.95), (1.9, -2.55), (3.6, -2.4)])), stroke='bg', sw=4, sop=.6)
S.path(d_otw(U([(-.9, -3.6), (.4, -2.85), (1.9, -2.45), (3.6, -2.3)])), stroke='teal', sw=1, sop=.4)
kr1 = [(2.6, -7.2), (3.1, -5.6), (3.7, -4.2), (4.5, -3.2), (5.4, -2.35), (6.1, -1.62), (6.66, -2.2), (6.66, -3.4), (6.0, -4.7), (5.4, -5.9), (4.9, -7.2)]
krez = d_zam(U([(3.0, -7.2), (3.4, -6), (4.0, -4.6), (5.0, -3.3), (6.0, -2.6), (6.2, -3.4), (5.6, -4.8), (4.9, -6), (4.4, -7.2)]))
S.path(krez, fill='bg'); S.path(krez, fill='soft3', fop=.55)
petla_jelita(S, U(kr1), 21, 'j1', 1)
S.rect(60, U(0, -10.5)[1], 260, 125, fill=S.lingrad('jw', 0, U(0, -10.5)[1], 0, U(0, -3.4)[1], [(0, 'bg', 1), (.5, 'bg', 1), (.75, 'bg', .72), (1, 'bg', 0)], 'userSpaceOnUse'))
S.rect(60, U(0, -10.5)[1], 260, 125, fill=S.lingrad('jw2', 0, U(0, -10.5)[1], 0, U(0, -3.4)[1], [(0, 'teal', .08), (.6, 'teal', .13), (1, 'teal', 0)], 'userSpaceOnUse'))
S.eg()

# ------------------------------------------------------------------ kości
kosci(S, U)
# więzadło guziczno-odbytowe
A, B = U([(9.05, .75), (8.75, 2.2), (8.3, 3.7)]), U([(9.45, .95), (9.2, 2.4), (8.7, 4.3)])
S.path(polyline(A + B[::-1]) + 'Z', fill='bone')
wlokna(S, cr_pts(A), cr_pts(B), 4, op=.35, przerwy=False)

# ------------------------------------------------------------------ odbytnica
S.add('<g %s>' % S.clip('sk-c', dc))
odbytnica(S, U)
zwieracz(S, U)
S.eg()

# ------------------------------------------------------------------ pęcherzyk nasienny i bańka (obok płaszczyzny cięcia, bladsze)
pech = [(6.02, -.5), (6.28, -.1), (6.12, .22), (6.22, .5), (5.9, .72), (5.85, 1.0), (5.5, 1.12), (5.15, 1.1), (5.2, .8), (5.45, .55), (5.4, .3), (5.65, .1), (5.62, -.2), (5.78, -.45)]
bryla(S, smooth(U(pech), True, .6), 'pech', fill='soft3', cien='yel', moc=.4, kontur=1.3)
D = ''
for q in ([(5.75, -.1), (5.95, -.2), (6.1, -.05)], [(5.6, .3), (5.82, .16), (5.98, .32)], [(5.45, .68), (5.66, .54), (5.8, .7)]):
    D += d_otw(U(q))
S.path(D, stroke='yel', sw=1.1, sop=.7)
db, pb = tasma(U([(5.45, -1.15), (5.52, -.6), (5.3, -.05), (5.02, .45), (4.82, .95)]), lambda t: 6 + 5 * math.sin(math.pi * min(1, t * 1.05)) ** 1.2 - 2.2 * t)
bryla(S, db, 'ban', fill='soft2', cien='oth', moc=.45, kontur=1.3)

# ------------------------------------------------------------------ pęcherz pusty
pz = [(.7, -2.12), (1.6, -1.72), (2.6, -1.4), (3.5, -1.36), (4.5, -1.62), (5.15, -1.72), (5.42, -1.35), (5.22, -.75), (4.8, -.05), (4.42, .55), (3.95, .98), (3.2, 1.12), (2.55, .85), (1.95, .15), (1.25, -.75), (.72, -1.5)]
pw = [(1.55, -1.28), (2.4, -.9), (3.25, -.66), (4.1, -.84), (4.72, -1.1), (4.6, -.72), (4.05, -.28), (3.55, -.02), (3.32, .22), (3.2, .5), (3.08, .2), (2.7, -.12), (2.05, -.68)]
dpz, dpw = d_zam(U(pz)), d_zam(U(pw))
bryla(S, dpz, 'pz', fill='musc', cien='musc', moc=.7, kontur=0)
ppz, ppw = wielokat(U(pz)), wielokat(U(pw))
peczki(S, ppz.difference(ppw.buffer(2.6)).buffer(-1), kat_do_linii(cr_pts(U(pz + pz[:1]), 6)), n=120, L=6.5, w=1.4, op=.3, seed=3, odst=4.2)
S.path(dpw, stroke='bg', sw=4.4)
S.path(dpw, stroke='soft', sw=3.6)
S.path(dpw, fill='bg')
S.path(dpw, fill='hi', fop=.55)
S.path(dpw, stroke='cc', sw=1.1)
S.path(dpz, stroke='cc', sw=2)

# ------------------------------------------------------------------ gruczoł krokowy
gk = [(2.55, .98), (3.2, 1.18), (4.0, 1.02), (4.75, .82), (5.12, 1.15), (5.12, 1.95), (4.75, 2.8), (4.05, 3.45), (3.3, 3.78), (2.75, 3.5), (2.4, 2.75), (2.28, 1.75)]
dgk = d_zam(U(gk))
bryla(S, dgk, 'gk', fill='soft4', cien='mix', moc=.42, kontur=0)
pgk = wielokat(U(gk))
zraziki(S, pgk.buffer(-2), 34, 3.6, 'mix', .5, seed=5, sw=1)
S.path(dgk, stroke='cc', sw=2)
# przewód wytryskowy
cw = cr_pts(U([(5.0, .72), (4.75, 1.2), (4.2, 1.75), (3.55, 2.2)]), 10)
S.path(smooth(cw[::4] + [cw[-1]], False), stroke='cc', sw=4.6)
S.path(smooth(cw[::4] + [cw[-1]], False), stroke='oth', sw=2.8)
S.path(smooth(cw[::4] + [cw[-1]], False), stroke='bg', sw=.8, sop=.6)

# ------------------------------------------------------------------ przepona moczowo-płciowa, prącie
prz_m = [(1.75, 2.45), (2.4, 2.95), (3.2, 3.55), (4.2, 3.98), (5.3, 4.25), (5.45, 4.62), (4.2, 4.55), (3.05, 4.2), (2.15, 3.6), (1.6, 2.9)]
# ciało jamiste
cj = [(1.35, 3.0), (.4, 2.35), (-1.0, 1.55), (-2.3, 1.35), (-3.4, 1.8), (-4.2, 2.8), (-4.65, 4.2), (-4.85, 6.6), (-3.95, 6.6), (-3.75, 4.6), (-3.3, 3.5), (-2.5, 2.8), (-1.5, 2.65), (-.3, 3.0), (.9, 3.55), (1.5, 3.55)]
cg = [(4.75, 5.05), (4.3, 4.72), (3.4, 4.45), (2.5, 4.15), (1.6, 3.75), (.6, 3.62), (-.6, 3.1), (-1.6, 2.85), (-2.5, 3.0), (-3.15, 3.65), (-3.55, 4.7), (-3.7, 6.6), (-2.75, 6.6), (-2.6, 5.4), (-2.2, 4.5), (-1.4, 4.2), (-.3, 4.55), (.9, 5.3), (2.2, 5.95), (3.5, 6.1), (4.5, 5.75)]
for nm, q, kol, moc, sd in (('cj', cj, 'mix', .45, 3), ('cg', cg, 'mix', .3, 4)):
    dq = d_zam(U(q))
    bryla(S, dq, nm, fill='soft4', cien=kol, moc=moc, kontur=0, rzut=.05)
    gabczasta(S, wielokat(U(q)).buffer(-2.2), r=2.1 if nm == 'cj' else 1.8, kolor='mix', op=.5 if nm == 'cj' else .4, seed=sd, gest=.8 if nm == 'cj' else .5)
    S.path(dq, stroke='cc', sw=1.7)
dpm = d_zam(U(prz_m))
bryla(S, dpm, 'pm', fill='musc', cien='musc', moc=.6, kontur=1.6, rzut=0)
wlokna(S, cr_pts(U([(1.75, 2.5), (2.4, 2.95), (3.2, 3.55), (4.2, 3.98), (5.3, 4.25)])), cr_pts(U([(1.65, 2.9), (2.15, 3.6), (3.05, 4.2), (4.2, 4.55), (5.4, 4.6)])), 4, op=.4, seed=2)
# krocze: środek ścięgnisty
sc = U([(5.3, 4.25), (5.75, 4.3), (6.05, 4.85), (5.9, 5.5), (5.3, 5.75), (4.85, 5.4), (4.95, 4.9)])
S.path(d_zam(sc), fill='bone', stroke='cc', sw=1.1, sop=.7)
kreski(S, wielokat(sc).buffer(-1.5), 60, 3, .9, 'musc', .7, .8, 3)

# ------------------------------------------------------------------ cewka moczowa
cew = cr_pts(U([(3.2, .3), (3.28, 1.1), (3.42, 2.0), (3.32, 3.0), (3.0, 3.8), (2.45, 4.35), (1.6, 4.45), (.4, 4.05), (-.8, 3.55), (-1.8, 3.4), (-2.6, 3.85), (-3.05, 4.8), (-3.2, 6.6)]), 12)
S.path(smooth(cew[::5] + [cew[-1]], False), stroke='cc', sw=5.4)
S.path(smooth(cew[::5] + [cew[-1]], False), stroke='soft3', sw=3.4)
S.path(smooth(cew[::5] + [cew[-1]], False), stroke='yel', sw=1.1, sop=.75)
S.circle(*U(3.52, 2.18), 2.6, fill='oth', stroke='cc', sw=1)

# ------------------------------------------------------------------ spojenie, przestrzeń załonowa
zal = Polygon(U([(-.35, -2.25), (.55, -2.0), (.65, -1.45), (1.2, -.7), (1.9, .2), (2.35, .85), (2.15, 1.7), (2.15, 2.4), (1.75, 1.9), (1.35, .6), (.7, -.6), (-.2, -1.7)])).buffer(-1)
S.path(geom_d(zal.buffer(2)), fill='soft3')
tluszcz(S, zal.buffer(1), r=3.6, seed=6, op=.6, gest=1.2, fill=.12)
kb, kbp = tasma(U([(-3.35, -10.3), (-3.36, -7.5), (-3.2, -5.2), (-2.55, -3.4), (-1.5, -1.9)]), 5)
S.path(kb, fill='bone', stroke='cc', sw=1, sop=.6)
spojenie(S, U)

# kresa biała (ściana przednia) i więzadło pępkowe pośrodkowe
wl = cr_pts(U([(.85, -1.95), (.1, -2.15), (-1.05, -2.55), (-2.2, -3.4), (-2.93, -5.0), (-3.08, -7.5), (-3.08, -10.3)]), 10)
S.path(smooth(wl[::4] + [wl[-1]], False), stroke='cc', sw=5)
S.path(smooth(wl[::4] + [wl[-1]], False), stroke='oth', sw=3.2)
S.path(smooth(wl[::4] + [wl[-1]], False), stroke='bg', sw=1, sop=.55)

# ------------------------------------------------------------------ otrzewna
S.path(smooth(otl, False), stroke='bg', sw=5.4)
S.path(smooth(otl, False), stroke='teal', sw=3.2)

# ------------------------------------------------------------------ skóra
for q in (SK_P, SK_K, SK_T):
    S.path(smooth(U(q), False), stroke='bg', sw=4.4, sop=.9)
    S.path(smooth(U(q), False), stroke='soft', sw=3.6)
for q in (SK_P, SK_K, SK_T):
    S.path(smooth(U(q), False), stroke='cc', sw=1.9)

# wygaszenia: góra i dół
wygas(S, 'wg', 0, 0, 380, 62, 0, 28, 0, 62, a0=1, a1=0)
wygas(S, 'wd', 0, U(0, 5)[1], 380, 90, 0, U(0, 5.4)[1], 0, U(0, 7.6)[1])
wygas(S, 'wp', 350, 20, 30, 342, 356, 0, 380, 0)

if BEZ:
    zapisz2(S, '/tmp/claude-0/s/560123589124/scratchpad/p3/a.svg')
    sys.exit()

# ------------------------------------------------------------------ podpisy
def pod(x, y, nm, pts, sub=None, anchor='start', fill='cc'):
    nm = [nm] if isinstance(nm, str) else nm
    if fill == 'cc':
        S.label(x, y, nm, sub, anchor)
    else:
        S.text(x, y, [(n, 12.5, 650, None) for n in nm], size=12.5, anchor=anchor, fill=fill)
    S.leader(pts)

S.text(12, 19, 'Pęcherz pusty', 14, 700)
S.text(368, 19, 'przekrój pośrodkowy, prawa połowa ciała', 11.5, 500, 'end', .8)
S.text(12, 38, '← przód', 11.5, 500, op=.8)
S.text(368, 38, 'tył →', 11.5, 500, 'end', .8)
# lewa kolumna
pod(8, 70, ['więzadło', 'pępkowe', 'pośrodkowe'], [(58, 81), U(-3.08, -6.6)])
pod(8, 128, ['szczyt', 'pęcherza'], [(48, 124), (62, 125), U(1.12, -1.78)])
pod(8, 172, ['spojenie', 'łonowe'], [(61, 168), U(-.75, -.95)])
pod(8, 214, ['przestrzeń', 'załonowa'], [(75, 210), U(1.12, -.62)])
# w jamie otrzewnej
pod(120, 64, 'otrzewna', [(118, 60), U(-2.94, -8.55)], fill='teal')
pod(124, 84, ['zagłębienie', 'odbytniczo-pęcherzowe'], [(196, 80), (258, 84), U(6.2, -.85)])
pod(126, 118, 'pęcherzyk nasienny', [(244, 114), U(5.9, .05)])
pod(130, 137, 'bańka nasieniowodu', [(246, 134), U(5.3, -.2)])
pod(143, 156, 'dno pęcherza', [(222, 152), U(4.85, -.35)])
# dół
pod(8, 366, ['opuszka', 'prącia'], [(58, 358), U(1.4, 5.0)])
pod(76, 378, ['przepona', 'moczowo-płciowa'], [(134, 368), U(2.35, 3.3)])
pod(186, 378, ['gruczoł', 'krokowy'], [(212, 365), U(3.95, 2.75)])
pod(248, 378, ['przewód', 'wytryskowy'], [(268, 365), U(4.72, 1.24)])
pod(372, 362, 'odbytnica', [(346, 349), U(7.6, .6)], anchor='end')

# ================================================================== PANEL: pęcherz wypełniony
PY = 408
V = Uklad(187, 566, 15.5)
S.g(S.clip('ram', 'M9 %s L371 %s L371 %s L9 %sZ' % (PY + 1, PY + 1, H - 7, H - 7)).strip())
skV = [(-4.5, -11), (-4.5, -7.5), (-4.45, -5), (-4.2, -2.8), (-3.95, -1.2), (-3.85, .1), (-4.15, 1.2), (-4.75, 2.5), (-5.2, 4.6), (-5.3, 6.5)]
S.path(smooth(V(skV), False) + 'L%s %s L%s %sZ' % (f(V(7, 6.5)[0]), f(V(7, 6.5)[1]), f(V(7, -11)[0]), f(V(7, -11)[1])), fill='soft3', fop=.75)
fatV = Polygon(V([(-4.4, -10), (-4.35, -5), (-4.05, -2.8), (-3.75, -1), (-3.7, .1), (-3.9, .9), (-2.4, .9), (-1.9, -.6), (-2.2, -2.2), (-3.0, -3.5), (-3.35, -5.5), (-3.4, -10)])).buffer(-1.5)
tluszcz(S, fatV, r=4.6, seed=14)
# pęcherz: jajowaty, szczyt ku górze i do przodu; ujście w tym samym miejscu
fz = [(3.2, 1.0), (2.45, .75), (1.6, -.1), (.8, -1.15), (-.3, -2.1), (-1.55, -2.95), (-2.5, -4.1), (-2.9, -5.5), (-2.62, -6.75), (-1.7, -7.6), (-.2, -7.85), (1.7, -7.45), (3.6, -6.4), (5.0, -4.8), (5.6, -2.9), (5.5, -1.1), (4.85, .3), (4.0, .95)]
opV = [(-2.93, -11), (-2.9, -9.2), (-2.72, -7.75), (-2.35, -7.6), (-1.55, -7.92), (-.1, -8.12), (1.85, -7.7), (3.72, -6.6), (5.18, -4.9), (5.84, -2.95), (5.85, -1.8), (6.2, -1.1), (6.65, -1.35), (7.0, -2.6), (7.2, -4.5), (7.2, -11)]
tkV = [(-1.6, -2.4), (.4, 0), (2, 3), (4.5, 4.2), (7.4, 4), (7.4, -1.6), (6.2, -.9), (5, -4), (0, -6)]
S.path(d_zam(V(tkV)), fill='soft', fop=.8)
dop = smooth(V(opV), False) + 'Z'
S.path(dop, fill='bg'); S.path(dop, fill='teal', fop=.14)
zalV = Polygon(V([(-1.75, -2.5), (-1.5, -2.95), (.05, -2.0), (1.05, -.8), (1.8, .3), (2.35, .95), (2.1, 2.3), (1.7, 1.9), (1.35, .6), (.7, -.6), (-.2, -1.7), (-1.0, -2.3)]))
tluszcz(S, zalV.buffer(-.4), r=3, seed=6, op=.6, gest=1.2, fill=.12)
dfz = d_zam(V(fz))
pfz = wielokat(V(fz)); fwp = pfz.buffer(-4.6)
S.path(dfz, fill='cc', fop=.09, attrs='transform="translate(1.8 2.6)"')
S.path(dfz, fill='musc')
kr_ = resample(list(fwp.exterior.coords), 9)[:-1]
dfw = d_zam(kr_)
S.path(dfw, fill='bg')
S.path(dfw, fill=S.radgrad('mocz', .36, .3, .8, [(0, 'hi', .35), (.6, 'hi', .6), (1, 'yel', .5)]))
S.path(dfw, stroke='cc', sw=1, sop=.75)
S.path(d_otw(V([(-2.05, -4.9), (-2.05, -5.9), (-1.5, -6.7)])), stroke='bg', sw=3, sop=.7)
# gruczoł krokowy, przepona
dgV = d_zam(V(gk))
bryla(S, dgV, 'gkv', fill='soft4', cien='mix', moc=.42, kontur=0)
zraziki(S, wielokat(V(gk)).buffer(-2), 26, 3.3, 'mix', .5, seed=5, sw=1)
S.path(dgV, stroke='cc', sw=1.8)
S.path(d_zam(V(prz_m)), fill='musc', stroke='cc', sw=1.4)
cwV = cr_pts(V([(3.2, .55), (3.28, 1.1), (3.42, 2.0), (3.32, 3.0), (3.0, 3.8), (2.7, 4.4)]), 6)
for k_, w_ in (('cc', 5), ('soft3', 3.2)):
    S.path(smooth(cwV[::4] + [cwV[-1]], False), stroke=k_, sw=w_)
S.path(smooth(cwV[::4] + [cwV[-1]], False), stroke='yel', sw=1, sop=.75)
S.path(dfz, stroke='cc', sw=1.9)
S.circle(*V(3.2, .72), 2.2, fill='soft3')
# ściana brzucha (kresa biała), spojenie, więzadło
S.path(tasma(V([(-3.36, -11), (-3.36, -7.5), (-3.2, -5.2), (-2.55, -3.4), (-1.5, -1.9)]), 4.6)[0], fill='bone', stroke='cc', sw=1, sop=.6)
spojenie(S, V, 'sp2')
wV = cr_pts(V([(-2.5, -6.95), (-2.9, -7.5), (-3.06, -8.4), (-3.1, -9.6), (-3.1, -11)]), 8)
for k_, w_, o_ in (('cc', 4.6, 1), ('oth', 3, 1), ('bg', .9, .55)):
    S.path(smooth(wV[::3] + [wV[-1]], False), stroke=k_, sw=w_, sop=o_)
S.path(smooth(V(opV), False), stroke='bg', sw=5)
S.path(smooth(V(opV), False), stroke='teal', sw=3)
S.path(smooth(V(skV), False), stroke='bg', sw=4)
S.path(smooth(V(skV), False), stroke='soft', sw=3.4)
S.path(smooth(V(skV), False), stroke='cc', sw=1.8)
S.rect(9, PY, 362, 42, fill=S.lingrad('vg', 0, PY, 0, PY + 42, [(0, 'bg', 1), (.55, 'bg', .95), (1, 'bg', 0)], 'userSpaceOnUse'))
wygas(S, 'vd', 9, 590, 362, 44, 0, 600, 0, 632)
wygas(S, 'vp', V(6.9, 0)[0], PY + 1, 371 - V(6.9, 0)[0], H - PY - 8, V(7.28, 0)[0], 0, V(7.4, 0)[0], 0)
S.eg()
S.rect(8, PY, 364, H - PY - 6, 10, fill='none', stroke='cc', sw=1, sop=.35)
# strzałka dostępu nad spojeniem
gr = S.marker('gr', 'art', 1.25)
a0, a1 = V(-11.2, -5.35), V(-1.75, -5.35)
S.path('M%s %sL%s %s' % (f(a0[0]), f(a0[1]), f(a1[0]), f(a1[1])), stroke='bg', sw=6, sop=.8)
S.path('M%s %sL%s %s' % (f(a0[0]), f(a0[1]), f(a1[0]), f(a1[1])), stroke='art', sw=2.8, attrs='marker-end="%s"' % gr)
S.text(18, PY + 19, 'Pęcherz wypełniony', 14, 700)
S.text(16, 446, ['dojście do pęcherza', 'bez otwierania', 'jamy otrzewnej'], 11.5, 500, op=.85)
pod(16, 526, ['ściana przednia'], [(108, 522), V(-2.75, -4.25)], ['bez otrzewnej,', 'przylega do', 'ściany brzucha'])
pod(364, 452, ['otrzewna'], [(304, 448), V(4.55, -5.85)], anchor='end', fill='teal')
S.text(364, 466, ['uniesiona:', 'na szczycie', 'i na tylnej', 'ścianie'], 11.5, 500, 'end', .8)
pod(364, 578, ['dno pęcherza'], [(284, 574), V(4.75, .15)], ['w tym samym', 'miejscu'], anchor='end')
zapisz2(S)
