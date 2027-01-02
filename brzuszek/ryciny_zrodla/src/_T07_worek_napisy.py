# podpisy nerka-worek (wykonywane z nerka-worek.py)
ZL = (219, 113 + OY)
x, y = ZL[0], ZL[1] - 1
S.circle(x, y, 14, stroke='bg', sw=5, sop=.8)
S.circle(x, y, 14, stroke='hi', sw=3.4)
S.circle(x, y, 15.8, stroke='cc', sw=1.1)
# otwarty dół worka: szeroka strzałka
ST = [(151, 534), (151, 577), (145.5, 577), (157, 597), (168.5, 577), (163, 577), (163, 534), (157, 539)]
S.path(polyline(ST) + 'Z', stroke='bg', sw=6, sop=.8)
S.path(polyline(ST) + 'Z', fill='hi', stroke='cc', sw=1.7)
mk2 = S.marker('g2', 'cc', .85)
a, b = K(111, -2), K(141, -2)
S.path('M%s %sL%s %s' % (f(a[0]), f(a[1]), f(b[0]), f(b[1])), stroke='bg', sw=6, sop=.85)
S.path('M%s %sL%s %s' % (f((a[0] + b[0]) / 2), f((a[1] + b[1]) / 2), f(b[0]), f(b[1])), stroke='cc', sw=2.4, attrs='marker-end="%s"' % mk2, cap='butt')
S.path('M%s %sL%s %s' % (f((a[0] + b[0]) / 2), f((a[1] + b[1]) / 2), f(a[0]), f(a[1])), stroke='cc', sw=2.4, attrs='marker-end="%s"' % mk2, cap='butt')

# nagłówek
S.text(12, 19, 'Worek powięziowy nerki', 14, 700)
S.text(12, 36, 'przekrój strzałkowy przez nerkę prawą, widok od lewej', 11.5, 500, op=.8)
S.text(12, 57, '← przód', 11.5, 500, op=.8)
S.text(368, 57, 'tył →', 11.5, 500, 'end', .8)

pod(S, 78, 62, 'przepona', [(136, 58), (150, 58), (160, 86)])
S.text(76, 190, 'wątroba', 12.5, 650, 'middle')
XP = 308
pod(S, 372, 86, 'blaszki łączą się', [(281, 82), (266, 82), (230.5, 137)], ['i przechodzą', 'w powięź przepony'], anchor='end')
pod(S, XP, 171, 'nadnercze', [(XP - 4, 167), (219, 192)])
pod(S, XP, 246, ['torebka', 'włóknista'], [(XP - 4, 249), K(-36, -34.5)], ['obejmuje', 'tylko nerkę'])
pod(S, XP, 311, ['torebka', 'tłuszczowa'], [(XP - 4, 312), (232, 322)], ['z tyłu 2–3 cm'])
c = PAS[2]
pod(S, XP, 366, ['pasma', 'łączno-', 'tkankowe'], [(XP - 4, 362), c])
pod(S, XP, 425, ['blaszka', 'tylna'], [(XP - 4, 421), najbl(c_bt, (238, 398))])
pod(S, 288, 474, ['mięsień', 'czworoboczny', 'lędźwi'], [(294, 461), (272, 440)])
plamka(S, 283, 529, 94, 78)
pod(S, 288, 543, ['u dołu blaszki', 'NIE łączą się'], [(280, 547), (160, 560)], ['tłuszcz schodzi', 'do dołu', 'biodrowego'])
pod(S, 10, 414, ['zgięcie', 'okrężnicy', 'prawe'], [(44, 402), (74, 380)])
pod(S, 10, 466, 'ruchomość', [(66, 454), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)], ['1–3 cm: wdech', 'w dół, wydech', 'w górę'])
pod(S, 10, 530, 'otrzewna', [(66, 526), najbl(c_ot, (106, 518))], fill='teal')
pod(S, 10, 555, ['blaszka', 'przednia'], [(57, 551), najbl(c_bp, (135, 536))])
