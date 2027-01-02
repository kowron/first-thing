S.h = 534
S.text(8, 18, 'Podniebienie od dołu', 14, 700)
S.text(372, 17, 'siekacze u góry, tył u dołu', 11.5, 500, 'end', .8)
S.text(183, 40, 'po zdjęciu błony śluzowej', 11.5, 600, 'end')
S.text(197, 40, 'błona śluzowa', 11.5, 600)
S.path('M190 30V52', stroke='cc', sw=1.1, sop=.7)
S.text(8, 40, '← prawa', 11.5, 500, op=.8)
S.text(372, 40, 'lewa →', 11.5, 500, 'end', .8)
A = lambda dx, y: (CX + dx, y + DY)
# lewa kolumna
podpis(S, 8, 68, 'otwór przysieczny', A(-14, 90))
podpis(S, 8, 92, ['wyrostek', 'podniebienny', 'szczęki'], A(-30, 143), k=1)
podpis(S, 8, 146, ['tętnica', 'podniebienna', 'większa'], A(-49.4, 167), k=1)
podpis(S, 8, 197, ['część pozioma'], A(-24, 207), k=0, sub=['kości', 'podniebiennej'])
podpis(S, 8, 247, ['otwór', 'podniebienny', 'większy'], A(-53, 213), k=0)
podpis(S, 8, 299, ['otwory i tętnice', 'podniebienne', 'mniejsze'], [A(-57, 224), A(-54, 243.6)], k=0)
podpis(S, 8, 351, ['rozcięgno', 'podniebienne'], A(-31, 236), k=0, sub=['bocznie do haczyka', 'skrzydłowego'])
# prawa kolumna
podpis(S, 372, 68, 'brodawka przysieczna', A(3, 88))
podpis(S, 372, 92, ['fałdy', 'podniebienne', 'poprzeczne'], A(34, 105.6), k=1)
podpis(S, 372, 146, ['szew', 'podniebienia'], A(1, 135), k=0)
podpis(S, 372, 184, ['gruczoły', 'podniebienne'], A(48, 178), k=0, sub=['najgrubsze', 'z boku'])
uj_ = min(UJ, key=lambda p: math.hypot(p[0] - CX - 50, p[1] - 226))
podpis(S, 372, 262, ['ujścia', 'gruczołów'], (uj_[0], uj_[1] + DY), k=0)
podpis(S, 372, 300, ['podniebienie', 'miękkie'], A(52, 262), k=0)
podpis(S, 372, 338, ['łuk językowo-', '-podniebienny'], A(66.6, 310), k=0)
podpis(S, 372, 376, ['łuk gardłowo-', '-podniebienny'], A(46, 307), k=0)
S.text(190, 376, 'języczek', 12.5, 650, 'middle')
wsk(S, [(190, 364), A(.4, 326)])

# ================= WARSTWY PODNIEBIENIA TWARDEGO =================
Y0 = 402
S.rect(6, Y0, 368, 125, 8, fill='bg', stroke='cc', sw=1.1, sop=.55)
S.text(16, Y0 + 18, 'Warstwy podniebienia twardego w przekroju', 13, 700)
xa, xb, yb = 16, 192, Y0 + 27
Hk = 88
kol = Polygon([(xa, yb), (xb, yb), (xb, yb + Hk), (xa, yb + Hk)]).buffer(-3).buffer(3)
uk_ = uzyj(S, 'wk', dd(kol))
uk_(fill='bg')
S.add('<g %s>' % uk_.clip)
r4 = random.Random(6)
Yk, Yg, Yb = yb + 25, yb + 50, yb + 68            # dolny brzeg kości, gruczołów, błony śluzowej
DOLN = [(xa - 6, Yb), (xa + 14, Yb - 1), (xa + 40, Yb + .6), (xa + 66, Yb - 1), (xa + 90, Yb + .4), (xa + 118, Yb - 1), (xa + 146, Yb + .6), (xa + 170, Yb - .8), (xb + 6, Yb)]
bs = Polygon(cr_pts(DOLN, 6) + [(xb + 6, yb), (xa - 6, yb)])
S.path(dd(bs), fill='soft'); S.path(dd(bs), fill='musc', fop=.38)
S.path(smooth([(x, y - 2.4) for x, y in DOLN]), stroke='musc', sw=4.8, sop=.55)
S.path(smooth(DOLN), stroke='cc', sw=1.6)
GRANI = [xa + 32, xa + 74, xa + 111, xa + 150]
KD = [(xa - 6, Yk)]
for g_ in GRANI:
    KD += [(g_ - 12, Yk + .4), (g_ - 5, Yk + 2), (g_, Yk + 6.6), (g_ + 5, Yk + 2), (g_ + 12, Yk + .4)]
KD += [(xb + 6, Yk)]
gr_p = Polygon(cr_pts([(x, y + 3) for x, y in KD], 5) + [(xb + 6, Yg), (xa - 6, Yg)])
S.path(dd(gr_p), fill='soft3', fop=.8)
for q_ in (xa + 12, xa + 53, xa + 93, xa + 130, xa + 168):       # przewodziki przez błonę śluzową
    S.path('M%.1f %.1fV%.1f' % (q_, Yg - 3, Yb + .4), stroke='yel', sw=3)
    S.path('M%.1f %.1fV%.1f' % (q_, Yg - 3, Yb + .8), stroke='soft3', sw=1.5)
Zp = []
for _ in range(9000):
    x, y = r4.uniform(xa - 2, xb + 2), r4.uniform(Yk + 2, Yg)
    if gr_p.buffer(-2.4).contains(Point(x, y)) and min(abs(x - g_) for g_ in GRANI) > 4.6 and all(math.hypot((x - a) * .8, (y - b) * 1.25) > 5.2 for a, b, *_r in Zp):
        Zp.append((x, y, 1.7, 3.4, 90 + r4.gauss(0, 24)))
S.path(ziarna(Zp), stroke='yel', sw=5); S.path(ziarna(Zp), stroke='bg', sw=3.7); S.path(ziarna(Zp), stroke='soft3', sw=3.7, sop=.9)
S.path(ziarna([(x - .3, y - .7, a, b, ro) for x, y, a, b, ro in Zp], .6), stroke='bg', sw=1.3, sop=.95)
for g_ in GRANI:                                                                   # blaszki łącznotkankowe: błona śluzowa – okostna
    q_ = smooth([(g_, Yk + 8), (g_ - .6, Yk + 18), (g_ + .4, Yg + 5)])
    S.path(q_, stroke='bg', sw=4); S.path(q_, stroke='musc', sw=1.2, sop=.7)
kp = Polygon(cr_pts(KD, 5) + [(xb + 6, yb - 6), (xa - 6, yb - 6)])
S.path(smooth(KD), stroke='cc', sw=8.4, sop=.8)                                     # okostna
S.path(smooth(KD), stroke='bg', sw=6.6)
S.path(smooth(KD), stroke='teal', sw=6.6, sop=.42)
S.path(dd(kp), fill='bg'); S.path(dd(kp), fill='bone', stroke='cc', sw=1.2)
gabka_l(S, Polygon([(xa - 4, yb - 4), (xb + 4, yb - 4), (xb + 4, Yk - 3), (xa - 4, Yk - 3)]), 1.9, 5.4, 5, op=.4)
S.eg()
uk_(stroke='cc', sw=1.4)
S.text((xa + xb) / 2, yb + Hk - 5, 'jama ustna', 11.5, 500, 'middle', .85, halo=False)
for n_, yy, nazwa, cy in ((4, yb + 8, 'kość', yb + 11), (3, yb + 25, 'okostna', Yk + 2.4), (2, yb + 42, 'gruczoły podniebienne', yb + 41), (1, yb + 59, 'błona śluzowa', yb + 57.5)):
    S.path('M%s %sL%s %sH%s' % (f(xb - 7), f(cy), f(xb + 7), f(yy), f(xb + 11)), stroke='cc', sw=1.1, sop=.85)
    S.circle(xb - 7, cy, 2, fill='cc', stroke='bg', sw=.8)
    S.num(xb + 19, yy, n_, r=7.4, fill='hi', size=11.5)
    S.text(xb + 31, yy + 4.3, nazwa, 12.5, 650)
S.text(xb + 31, yb + 77.6, ['nieprzesuwalnie zrośnięta', 'z okostną'], 11.5, 500, op=.8)
