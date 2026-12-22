# napisy ryciny macica-polozenie
S.text(10, 18, '← przód', 11.5, 500, op=.8)
S.text(190, 18, 'przekrój strzałkowy', 11.5, 500, op=.8, anchor='middle')
S.text(370, 18, 'tył →', 11.5, 500, op=.8, anchor='end')


def pasek(y, t):
    w = szer(t) / 2 + 8
    for a, b in ((10, 190 - w), (190 + w, 370)):
        S.path('M%s %sL%s %s' % (f(a), f(y - 4.2), f(b), f(y - 4.2)), stroke='cc', sw=1, sop=.32)
    S.text(190, y, t, anchor='middle')


def kol(x, y, t, k, a='start'):
    S.text(x, y, t, 12.5, 700, anchor=a, fill=k)


pasek(42, 'położenie prawidłowe')
S.text(97, 66, 'przodopochylenie', 14, 700, anchor='middle')
S.text(285, 66, 'przodozgięcie', 14, 700, anchor='middle')
# (a)
kol(8, 112, 'oś macicy', 'art')
podpis(S, 100, 94, 'odbytnica', [(152, 98), A_(9.15, -4.6)])
podpis(S, 6, 246, ['pęcherz', 'moczowy'], [(30, 234), A_(1.7, -.7)])
kol(8, 302, 'oś pochwy', 'oth')
podpis(S, 88, 306, 'pochwa', [(108, 295), A_(*VP(2.2, .32))])
# (b)
kol(194, 110, 'oś trzonu', 'art')
podpis(S, 236, 90, 'trzon macicy', [(262, 94), B_(2.7, -4.3)])
kol(272, 114, 'oś szyjki', 'mix')
_c = NORM.p(2.95)
podpis(S, 311, 136, 'cieśń', [(308, 133), B_(_c[0] + .4, _c[1] - .48)])
podpis(S, 311, 160, 'szyjka', [(320, 163), B_(5.95, -1.55)])
for x, a, b in ((97, 'cała macica względem pochwy', ['kąt otwarty', 'ku przodowi']), (285, 'trzon względem szyjki', ['kąt rozwarty, otwarty', 'ku przodowi i dołowi'])):
    S.text(x, 328, [(a, 12.5, 650, None)] + [(q, 11.5, 500, .8) for q in b], anchor='middle')

pasek(378, 'położenia nieprawidłowe')
S.text(97, 407, 'tyłopochylenie', 14, 700, anchor='middle', halo=False)
S.text(283, 407, 'tyłozgięcie', 14, 700, anchor='middle', halo=False)
for x, a in ((97, 'cała macica odchylona ku tyłowi'), (283, 'trzon zgięty ku tyłowi')):
    S.text(x, 606, a, 11.5, 500, op=.85, anchor='middle', halo=False)
S.text(202, 633, 'położenie prawidłowe', 11.5, 500, op=.8, anchor='middle')
S.path('M112 629L142 629', stroke='cc', sw=1.2, sop=.8, dash='3.4 3')
