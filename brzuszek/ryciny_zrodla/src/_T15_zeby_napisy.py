# napisy ryciny zeby-ksztalt (wykonywane w jej skrypcie)
S.text(8, 19, 'Zęby stałe, strona lewa', 14, 700)
S.text(372, 19, 'linia pośrodkowa: po lewej', 11.5, 500, 'end', .8)
S.text(8, 34, 'widok od strony wargi i policzka, przedtrzonowe od tyłu', 11.5, 500, op=.8)


def mal(x, y, t, anchor='middle', w=500, op=None):
    S.text(x, y, t, 11.5, w, anchor, op, lh=12.6, halo=False)


# nagłówki kolumn
for x, a, b in zip(X, ('siekacz', 'kieł', 'przedtrzonowy', 'trzonowy'), ('przyśrodkowy', None, 'pierwszy', 'pierwszy')):
    S.text(x, 63, a, 12.5, 650, 'middle', halo=False)
    if b:
        mal(x, 77, b, op=.8)


# liczba korzeni
def korz(x, y, n, k):
    t = 'korzeń' if n == 1 else 'korzenie'
    w = szer(t, 11.5, 600) + 19
    x0 = x - w / 2
    S.circle(x0 + 7.4, y - 4, 7.6, fill=k, stroke='cc', sw=1.2)
    S.text(x0 + 7.4, y + .2, str(n), 12, 750, 'middle', halo=False, fill='bg')
    mal(x0 + 19, y, t, 'start', 600)


for x, (k, _, _), n, m in zip(X, KOL_, (1, 1, 2, 3), (1, 1, 1, 2)):
    korz(x, 96, n, k)
    korz(x, 598, m, k)
# korzenie górnego przedtrzonowca i trzonowca
mal(X[2], 111, '(drugi: zwykle 1)', op=.8)
mal(176, 128, 'policzkowy', 'start')
mal(253, 141, 'podniebienny', 'end')
S.leader([(179.5, 131.5), (182, 145), (200.3, 157)], r=1.7)
S.leader([(224, 144.5), (226.6, 162)], r=1.7)
mal(316, 115, 'podniebienny')
S.leader([(316, 118.5), (318, 156)], r=1.7)
mal(261, 131, ['policzkowy', 'przedni'], 'start')
mal(371, 131, ['policzkowy', 'tylny'], 'end')
S.leader([(284, 147), (289.3, 161)], r=1.7)
S.leader([(351, 147), (344.8, 165)], r=1.7)
# korzenie dolnego trzonowca
mal(293, 568, 'przedni')
mal(347, 562, 'tylny')
S.leader([(296, 557), (303, 542)], r=1.7)
S.leader([(346, 551), (343, 536)], r=1.7)
# guzek zębowy
mal(X[0], 352, ['guzek', 'zębowy'])
S.leader([(X[0], 341.5), (X[0] - .6, 325.5)], r=1.7)
S.leader([(X[0], 368), (X[0], 387)], r=1.7)
mal(X[3], 358, 'powierzchnia żucia', op=.8)
# korona – po czym poznać
for x, (k, x0, w) in zip(X, KOL_):
    S.path('M%s 608H%s' % (f(x0 + 7), f(x0 + w - 7)), stroke='cc', sw=1, sop=.25)
for x, t, r in zip(X, (['krawędź', 'sieczna'], ['wierz-', 'chołek'], '2 guzki', ['4 guzki u góry', '5 u dołu']), (12.5, 11.5, 12.5, 12.5)):
    if x == X[1]:
        S.text(x, 628, 'wierzchołek', 11.5, 650, 'middle', halo=False)
    else:
        S.text(x, 628 if isinstance(t, str) else 622, t, r, 650, 'middle', lh=13.4, halo=False)
# szczęka / żuchwa
S.path(bracket_v(22.2, 118, 340, 'left', 4), stroke='cc', sw=1.2, sop=.6)
S.path(bracket_v(22.2, 370, 570, 'left', 4), stroke='cc', sw=1.2, sop=.6)
S.text(14.8, 229, 'szczęka', 14, 700, 'middle', rot=-90, halo=False)
S.text(14.8, 470, 'żuchwa', 14, 700, 'middle', rot=-90, halo=False)
