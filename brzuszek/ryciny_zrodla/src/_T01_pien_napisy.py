# podpisy i legenda ryciny pien-trzewny
glowny(S, 16, 15, 1)
S.label(30, 19.3, 't. żołądkowa lewa')
S.leader([(30 + szer('t. żołądkowa lewa') * .9 + 4, 15), (148, 22), (152.4, 122)])
glowny(S, 16, 42, 2)
S.label(30, 46.3, ['t. wątrobowa', 'wspólna'])
S.leader([(30 + szer('t. wątrobowa') * .9 + 4, 42), (126, 56), (126, 207)])
S.text(204, 147, 'pień trzewny', 14, 700)
S.text(204, 161, '15–20 mm', 11.5, 500, op=.8)
S.leader([(201, 143), (156, 179)])
glowny(S, 209, 122, 3)
S.label(222, 126.3, 't. śledzionowa')
S.leader([(284, 129), (289, 136)])
for x, y, t_, cel in ((203, 34, '1a', (173.5, 51)), (213, 98, '1b', (193.6, 93)), (114, 170, '2a', (96.6, 171)), (150, 246, '2b', (148, 226.5)), (105, 108, '2c', (108.5, 139)), (62, 108, '2d', (69.5, 136)),
                      (30, 134, '2e', (58, 150)), (85.8, 243, '2f', None), (46, 258, '2g', (66, 256)), (46, 304, '2h', (66, 302)), (200, 316, '2i', (190, 297)), (236, 226, '3a', (220, 200)),
                      (322, 52, '3b', (304, 70)), (328, 214, '3c', (300, 199)), (349, 130, '3d', (323, 123.6))):
    numer(S, x, y, t_, cel)
S.text(16, 92, 'wątroba', 12.5, 650)
S.text(4, 218, ['pęcherzyk', 'żółciowy'], 11.5, 650)
S.text(104, 362, 'dwunastnica', 12, 650, 'middle')
S.text(106, 328, 'trzustka', 12, 650, 'middle')
S.text(343, 198, 'śledziona', 12, 650, 'middle')
S.text(206, 270, 'aorta', 12, 650)
S.leader([(203, 266), (164, 279)])
S.text(240, 62, ['żołądek', 'usunięty'], 11.5, 500, 'middle', .75)

# ---------------- legenda-drzewko
Y0 = 398
S.path('M14 %sH366' % f(Y0 - 12), stroke='cc', sw=.8, sop=.3)


def galaz(x, y, poz):
    """poz: [(nr, nazwa, poziom)]; poziom 0 = gałąź pnia. Zwraca y pod blokiem."""
    rodzic = {}
    lin = []
    for nr_, nm, lv in poz:
        xx = x + 9 + 14 * lv
        nl = nm if isinstance(nm, list) else [nm]
        if lv:
            xr, yr = rodzic[lv - 1]
            lin.append('M%s %sV%sH%s' % (f(xr), f(yr + 9), f(y), f(xx - 8)))
        rodzic[lv] = (xx, y)
        for q in [r_ for r_ in rodzic if r_ > lv]:
            del rodzic[q]
        poz_ = (xx, y, nr_, lv)
        ELE.append(poz_)
        S.text(xx + (13 if lv == 0 else 11.5), y + 4.2, nl, 12.5 if lv == 0 else 12, 700 if lv == 0 else 600, lh=13.6)
        y += 17.4 + 13.6 * (len(nl) - 1)
    LIN.extend(lin)
    return y


ELE, LIN = [], []
n0 = len(S.body)
y1 = galaz(8, Y0 + 4, [(1, 't. żołądkowa lewa', 0), ('1a', 'gałęzie przełykowe (2–3)', 1), ('1b', ['gałęzie wpustowe', 'i żołądkowe'], 1)])
y2 = galaz(8, y1 + 9, [(3, 't. śledzionowa', 0), ('3a', 'gałęzie trzustkowe', 1), ('3b', 'tt. żołądkowe krótkie', 1), ('3c', ['t. żołądkowo-sieciowa', 'lewa'], 1), ('3d', 'gałęzie śledzionowe (5–8)', 1)])
y3 = galaz(178, Y0 + 4, [(2, 't. wątrobowa wspólna', 0), ('2a', 't. wątrobowa właściwa', 1), ('2b', 't. żołądkowa prawa', 2), ('2c', 'gałąź lewa', 2), ('2d', 'gałąź prawa', 2), ('2e', 't. pęcherzykowa', 3),
                         ('2f', 't. żołądkowo-dwunastnicza', 1), ('2g', ['t. trzustkowo-', 'dwunastnicza górna tylna'], 2), ('2h', ['t. trzustkowo-', 'dwunastnicza górna przednia'], 2), ('2i', 't. żołądkowo-sieciowa prawa', 2)])
for x, y, n_, lv in ELE:
    if lv == 0:
        glowny(S, x, y, n_)
    else:
        numer(S, x, y, n_, r=8)
S.body.insert(n0, '<path d="%s" style="%s"/>' % (''.join(LIN), S._st('none', 'cc', 1, sop=.45)))
print('legenda', y1, y2, y3)
for i, (c_, n_) in enumerate((('grn', 'przewód żółciowy wspólny'), ('mix', 'żyła wrotna'))):
    yy = max(y2 + 8, y3 - 21) + 16 * i
    S.path('M9 %sH25' % f(yy), stroke='cc', sw=6.6)
    S.path('M9 %sH25' % f(yy), stroke=c_, sw=5)
    S.text(34, yy + 4, n_, 11.5, 500, op=.85)
S.h = round(max(y3, yy + 12))
