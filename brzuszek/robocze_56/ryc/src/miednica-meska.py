import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _P3_wspolne import *

H = 640
S = Svg('miednica-meska', H, 'Przekrój pośrodkowy miednicy męskiej: narządy i przebieg otrzewnej przy pęcherzu pustym i wypełnionym')
U = Uklad(157, 214, 18)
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
tk = [(-.6, -2.4), (.4, -1.2), (1.35, .3), (1.9, 2.2), (2.2, 2.9), (5.2, 4.1), (6.2, 4.6), (8.4, 3.6), (9.2, 1.1), (9.75, -1), (9.6, -3.2), (8.6, -5.8), (7, -8), (5.2, -10.3), (5.0, -10.0), (6.4, -5), (5.9, -1), (3, -2), (-.4, -3)]
S.path(d_zam(U(tk)), fill='soft', fop=.75)

# ------------------------------------------------------------------ jama otrzewnej
OTRZ = [(-2.95, -10.3), (-2.93, -7.5), (-2.75, -5.2), (-2.1, -3.7), (-1.0, -2.85), (.2, -2.4), (.95, -2.1), (2.1, -1.62), (3.4, -1.45), (4.6, -1.72), (5.3, -1.85), (5.72, -1.5), (5.86, -.95), (6.2, -.6), (6.6, -.95), (6.95, -1.7), (7.18, -2.7), (7.24, -3.7), (7.15, -4.6), (7.1, -5.35), (7.3, -5.8), (7.05, -6.7), (6.2, -8.0), (5.2, -9.4), (4.75, -10.5)]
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
S.rect(U(1, 0)[0], U(0, -7.6)[1], 130, 70, fill=S.lingrad('jw', 0, U(0, -7.2)[1], 0, U(0, -4)[1], [(0, 'bg', 1), (.45, 'bg', .8), (1, 'bg', 0)], 'userSpaceOnUse'))
S.path(dj, fill=S.lingrad('jama2', 0, U(0, -7.6)[1], 0, U(0, -4)[1], [(0, 'teal', .1), (1, 'teal', 0)], 'userSpaceOnUse'))
S.eg()

# ------------------------------------------------------------------ kości
kosci(S, U)
# więzadło guziczno-odbytowe
A, B = U([(9.05, .75), (8.75, 2.2), (8.3, 3.7)]), U([(9.45, .95), (9.2, 2.4), (8.7, 4.3)])
S.path(polyline(A + B[::-1]) + 'Z', fill='bone')
wlokna(S, cr_pts(A), cr_pts(B), 4, op=.35, przerwy=False)

# ------------------------------------------------------------------ odbytnica
OS_R = cr_pts([(7.75, -5.2), (8.2, -4.2), (8.32, -2.9), (8.2, -1.6), (7.9, -.3), (7.45, .9), (6.98, 2.0), (6.72, 3.0), (6.92, 3.95), (7.38, 4.8), (7.68, 5.45)], 10)
SZ_R = [1.35, 1.75, 1.95, 2.15, 2.6, 2.85, 2.55, 1.75, 1.35, 1.25, 1.1]
def szer_r(t, m=0):
    i = min(9, int(t * 10)); q = t * 10 - i
    return SZ_R[i] + (SZ_R[i + 1] - SZ_R[i]) * q - m
def zar(os_, sz):
    n = len(os_); N_ = normals(os_); L_, R_ = [], []
    h0 = sz(0) * .42; cap = (os_[0][0] + N_[0][1] * -h0, os_[0][1] + N_[0][0] * h0)
    for i, (p, nn) in enumerate(zip(os_, N_)):
        w = sz(i / (n - 1)) / 2
        L_.append((p[0] + nn[0] * w, p[1] + nn[1] * w)); R_.append((p[0] - nn[0] * w, p[1] - nn[1] * w))
    return L_[::5] + [L_[-1]] + R_[::-1][::5] + [R_[0], cap]
rz = zar(OS_R, szer_r)
rw = zar(OS_R[4:], lambda t: max(.12, szer_r(.04 + .96 * t, .86) - (.35 * max(0, t - .72) / .28)))
drz, drw = d_zam(U(rz)), d_zam(U(rw))
bryla(S, drz, 'rect', fill='musc', cien='musc', moc=.5, kontur=0)
prz, prw = wielokat(U(rz)), wielokat(U(rw))
peczki(S, prz.difference(prw.buffer(2.2)).buffer(-.4), kat_do_linii(cr_pts(U(rz + rz[:1]), 6)), n=110, L=6, w=1.2, op=.3, seed=5, odst=4.4)
S.path(drw, fill='bg')
S.path(drw, fill='soft')
S.path(drw, fill=S.lingrad('rl', U(6.2, 0)[0], U(0, -3)[1], U(9.3, 0)[0], U(0, 2)[1], [(0, 'musc', .5), (.5, 'musc', .22), (1, 'musc', .06)], 'userSpaceOnUse'))
S.add('<g %s>' % S.clip('rl-c', drw))
# fałdy poprzeczne widoczne na przeciwległej ścianie
for q in ([(6.8, -1.0), (7.5, -.55), (8.2, -.75), (8.9, -1.3)], [(7.0, -3.0), (7.6, -2.65), (8.2, -2.75), (8.7, -3.1)]):
    S.path(d_otw(U(q)), stroke='cc', sw=5, sop=.1, attrs='transform="translate(0 3)"')
    S.path(d_otw(U(q)), stroke='soft', sw=3.4, sop=1)
    S.path(d_otw(U(q)), stroke='cc', sw=1, sop=.5, attrs='transform="translate(0 1.6)"')
# słupy odbytnicze
for dx in (-.28, -.1, .08, .26):
    S.path(d_otw(U([(7.15 + dx * 1.7, 2.7), (7.0 + dx * 1.1, 3.6), (7.15 + dx * .8, 4.4), (7.38 + dx * .5, 5.4)])), stroke='cc', sw=1, sop=.28)
S.eg()
S.path(drw, stroke='cc', sw=1.1, sop=.7)
S.path(drz, stroke='cc', sw=1.8)

# zwieracz zewnętrzny odbytu
for q, s in ([(6.0, 4.9), (6.35, 4.75), (6.75, 5.35), (6.95, 5.9), (6.4, 5.95), (6.0, 5.55)], 1), ([(8.05, 4.3), (8.5, 4.2), (8.65, 4.8), (8.1, 5.5), (7.8, 5.65), (7.95, 5.0)], 2):
    q = U(q)
    S.path(d_zam(q), fill='musc', stroke='cc', sw=1.2)
    kropki(S, wielokat(q).buffer(-1.5), 16, .9, 'cc', .4, s)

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
    gabczasta(S, wielokat(U(q)).buffer(-2.2), r=2.1 if nm == 'cj' else 1.6, kolor='mix', op=.5 if nm == 'cj' else .4, seed=sd, gest=.9)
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
pod(10, 68, ['więzadło', 'pępkowe', 'pośrodkowe'], [(78, 88), U(-3.08, -6.3)])
pod(10, 126, ['szczyt', 'pęcherza'], [(50, 122), (66, 124), U(1.12, -1.78)])
pod(10, 172, ['spojenie', 'łonowe'], [(63, 168), U(-.75, -.95)])
pod(10, 216, ['przestrzeń', 'załonowa'], [(77, 212), U(1.12, -.62)])
# w jamie otrzewnej
pod(116, 62, 'otrzewna', [(114, 58), U(-2.94, -8.65)], fill='teal')
pod(124, 84, ['zagłębienie odbytniczo-', '-pęcherzowe'], [(196, 96), U(6.2, -.85)])
pod(124, 120, ['pęcherzyk', 'nasienny'], [(184, 118), (196, 122), U(5.88, .1)])
pod(124, 156, ['bańka', 'nasieniowodu'], [(204, 160), U(5.3, -.15)])
# dół
pod(12, 366, ['opuszka prącia'], [(100, 360), U(1.9, 5.2)])
pod(118, 374, ['przepona', 'moczowo-płciowa'], [(176, 366), U(3.9, 4.25)])
pod(370, 322, 'odbytnica', [(312, 318), U(7.6, .6)], anchor='end')
pod(370, 346, ['przewód', 'wytryskowy'], [(316, 342), U(4.55, 1.45)], anchor='end')
pod(370, 384, ['gruczoł', 'krokowy'], [(320, 380), U(4.1, 2.9)], anchor='end')
pod(236, 374, ['dno', 'pęcherza'], [(242, 362), U(4.75, -.25)])
zapisz2(S)
