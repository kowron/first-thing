
# ================================================================ napisy na rysunku głównym
S.text(12, 19, 'Sieć mniejsza', size=14, weight=700)
S.text(372, 19, 'widok od przodu, wątroba uniesiona', size=11.5, weight=500, op=.8, anchor='end')
S.text(12, 35, 'strona prawa po lewej', size=11.5, weight=500, op=.8)
S.label(18, 112, ['pęcherzyk', 'żółciowy'])
S.leader([(66, 116), (112, 128)])
S.label(290, 82, 'wątroba', anchor='middle', size=13)
S.label(372, 134, 'przełyk', anchor='end')
S.leader([(324, 131), (296, 138)])
S.label(318, 300, 'żołądek', anchor='middle', size=13)
S.text(228, 216, ['płat', 'ogoniasty'], size=11.5, weight=600, anchor='middle')
S.text(220, 306, ['guz', 'sieciowy', 'trzustki'], size=11.5, weight=600, anchor='middle')

# strzałka do torby sieciowej
gr = S.marker('st', 'cc', 1.25)
grh = S.marker('sth', 'bg', 1.7)
a1 = [(14, 284), (52, 283), (90, 279), (121, 275)]
a2 = [(134, 274), (165, 273), (202, 273)]
a3 = [(206, 273), (226, 273), (250, 271)]
for q, kw in ((a1, {}), (a3, dict(extra='marker-end:%s' % grh))):
    S.path(smooth(q), stroke='bg', sw=6, sop=.85, **kw)
S.path(smooth(a1), stroke='cc', sw=3)
S.path(smooth(a2), stroke='bg', sw=4.6, sop=.8, dash='6 5', cap='butt')
S.path(smooth(a2), stroke='cc', sw=2.8, dash='6 5', cap='butt')
S.path(smooth(a3), stroke='cc', sw=3, extra='marker-end:%s' % gr)
S.label(10, 302, ['otwór', 'sieciowy'])
S.label(10, 346, ['żyła główna', 'dolna'])
S.leader([(48, 357), (92, 341)])
S.label(10, 392, ['wolny', 'brzeg'])
S.leader([(48, 388), (117, 334)])
S.label(118, 444, ['część górna', 'dwunastnicy'])
S.leader([(140, 431), (134, 384)])

numer(S, 270, 194, 1)
numer(S, 256, 250, 2)
numer(S, 191, 236, 3)

# ================================================================ legenda
Y = 482
S.path('M12 %sH368' % (Y - 10), stroke='cc', sw=1, sop=.3)
S.label(12, Y + 8, ['Więzadło', 'wątrobno-żołądkowe'], size=13)
y = Y + 44
for n, a, b in ((1, 'część zbita', ['do przełyku i górnej części', 'krzywizny mniejszej']), (2, 'część wiotka', ['prześwieca płat ogoniasty', 'i guz sieciowy trzustki'])):
    numer(S, 21, y - 4.3, n)
    S.label(36, y, a, b)
    y += 49
x = 196
numer(S, x + 9, Y + 4, 3)
S.label(x + 24, Y + 8, ['Więzadło', 'wątrobno-dwunastnicze'], size=13)
y = Y + 44
for k, a, b in (('grn', 'przewód żółciowy wspólny', 'po stronie prawej'), ('mix', 'żyła wrotna', 'między nimi, nieco ku tyłowi'), ('art', 'tętnica wątrobowa właściwa', 'po stronie lewej')):
    S.circle(x + 5, y - 4.3, 4.6, fill=k, stroke='cc', sw=1.2)
    S.label(x + 15, y, a, b)
    y += 33

# ================================================================ otwór sieciowy z prawej strony
Y = 630
S.text(12, Y, 'Otwór sieciowy widziany od prawej', size=14, weight=700)
X0, Y0, SZ, WY = 8, Y + 10, 364, 174
S.defs.append('<clipPath id="%s"><rect x="%s" y="%s" width="%s" height="%s" rx="14"/></clipPath>' % (S.id('pn'), X0, Y0, SZ, WY))


def Q(p):
    return [(x, y + Y0) for x, y in p]


S.g('clip-path="%s"' % S.ref('pn'))
S.rect(X0, Y0, SZ, WY, 0, fill='soft3', fop=.42)
# jama otrzewnej przed więzadłem
S.path(smooth(Q([(268, -4), (270, 44), (269, 80), (264, 106), (265, 128), (264, 146), (252, 161), (226, 171), (196, 178)])) + 'L380 %s L380 %sZ' % (f(Y0 + 180), f(Y0 - 4)), fill='teal', fop=.14)
K5.P3.tluszcz(S, W(Q([(12, 4), (92, 4), (92, 170), (12, 170)])), r=7, kolor='yel', op=.24, seed=8, sw=.8, fill=.05)
# żyła główna dolna
rurka(S, Q([(112, -6), (112, 90), (112, 182)]), 26, 26, 'ven')
# twory więzadła
wz = W(Q([(214, 30), (266, 30), (269, 80), (262, 128), (238, 134), (216, 124), (213, 80)]))
K5.P3.tluszcz(S, wz, r=6, kolor='yel', op=.38, seed=3, sw=.9, fill=.1)
rurka(S, Q([(230, 20), (229, 80), (222, 148)]), 17, 17, 'mix')
rurka(S, Q([(254, 20), (252, 80), (244, 148)]), 9, 9, 'grn')
# otwór
otw = pg(Q([(130, 58), (150, 53), (180, 50), (214, 52)]), Q([(214, 52), (216, 80), (214, 112)]), Q([(214, 112), (190, 108), (168, 111), (150, 119), (130, 134)]), Q([(130, 134), (128, 96), (130, 58)])).buffer(-6).buffer(6)
u = uzyj(S, 'ot', gladka(otw, 7))
u(fill='bg')
u(fill='hi', fop=.8)
S.add('<g %s>' % u.clip)
miekka_linia(S, u.h, 'cc', 18, 6, .4, '0 0', 5)
S.eg()
# wyrostek ogoniasty i wątroba u góry
wa = W(Q([(76, -30), (300, -30), (296, 4), (276, 22), (246, 28), (218, 32), (204, 48), (180, 52), (152, 52), (134, 44), (128, 24), (96, 12), (78, 0)]))
bryla(S, gladka(wa, 7), 'wp', (('musc', .72),), 'art', .42, .8, 1.9, .2, .5, .25)
# dwunastnica w przekroju
dw = W(Q([(176, 111), (204, 109), (234, 112), (256, 123), (262, 140), (250, 157), (222, 167), (190, 168), (160, 163), (142, 150), (140, 134), (153, 119)]))
u = uzyj(S, 'dp', gladka(dw, 6))
cien_rzucony(S, u, 1.2, 2, 2, .2)
u(fill='bg')
u(fill='musc', fop=.6)
S.path(gladka(dw.buffer(-7), 6), fill='bg', stroke='cc', sw=.8)
S.path(gladka(dw.buffer(-7), 6), fill='soft')
cn = (201, 139 + Y0)
fal = []
for k_ in range(96):          # łagodnie pofałdowane, częściowo zapadnięte światło
    a_ = 2 * math.pi * k_ / 96
    q_ = 1 + .17 * math.sin(7 * a_ + .6) + .07 * math.sin(3 * a_ + 1)
    fal.append((cn[0] + 36 * q_ * math.cos(a_), cn[1] + 11.5 * q_ * math.sin(a_)))
fal = smooth(fal[::3], True)
S.path(fal, stroke='musc', sw=4, sop=.35)
S.path(fal, fill='musc', fop=.55, stroke='cc', sw=1)
S.path(fal, fill='cc', fop=.22)
u(stroke='cc', sw=1.8)
# otrzewna: wokół otworu i na przedniej ścianie więzadła
for d in (gladka(otw, 7), smooth(Q([(266, 24), (270, 44), (269, 80), (264, 106), (265, 128), (264, 146), (252, 161), (226, 171), (196, 178)]))):
    S.path(d, stroke='bg', sw=4.6)
    S.path(d, stroke='teal', sw=2.8)
S.eg()
S.rect(X0, Y0, SZ, WY, 14, stroke='cc', sw=1.3, sop=.55)
S.text(172, Y0 + 80, ['do torby', 'sieciowej'], size=11.5, weight=600, anchor='middle')
S.text(20, Y0 + 18, '← tył', size=11.5, weight=500, op=.8)
S.text(360, Y0 + 18, 'przód →', size=11.5, weight=500, op=.8, anchor='end')


def ogr(x, y, kier, nm, anchor='start', cel=None, od=None):
    S.text(x, y, kier, size=11.5, weight=500, op=.8, anchor=anchor)
    S.label(x, y + 15, nm, anchor=anchor)
    if cel:
        S.leader([od, cel])


ogr(174, Y0 + 18, 'od góry', 'wyrostek ogoniasty', 'middle')
ogr(20, Y0 + 58, 'od tyłu', ['żyła główna', 'dolna'], 'start', (112, Y0 + 72), (92, Y0 + 70))
ogr(20, Y0 + 116, 'od dołu', ['część górna', 'dwunastnicy'], 'start', (146, Y0 + 142), (96, Y0 + 142))
ogr(360, Y0 + 56, 'od przodu', ['więzadło', 'wątrobno-', 'dwunastnicze'], 'end', (264, Y0 + 70), (304, Y0 + 68))
S.text(360, Y0 + 130, 'z żyłą wrotną', size=11.5, weight=500, op=.8, anchor='end')
S.leader([(288, Y0 + 126), (228, Y0 + 106)])

