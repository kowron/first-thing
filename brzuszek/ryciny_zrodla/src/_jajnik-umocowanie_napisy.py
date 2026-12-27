def odn(pts):
    S.path(polyline(pts), stroke='bg', sw=3, sop=.75)
    S.leader(pts)
def nap(x, y, nm, sub, pts, strona='l', kol='cc'):
    L_ = [(q, 12.5, 650, None) for q in nm] + [(q, 11.5, 500, .8 if kol == 'cc' else .95) for q in (sub or [])]
    S.text(x, y, L_, 12.5, anchor='start' if strona == 'l' else 'end', fill=kol)
    if pts:
        odn(pts)
def pil(x, y, t):
    w = szr(t, 12, 650) + 14
    S.rect(x, y - 12, w, 17, 8.5, fill='hi', fop=.75, stroke='cc', sw=1.1)
    S.text(x + w / 2, y + .8, t, 12, 650, 'middle', halo=False)
a, b = UA, UB
W1 = lambda t: szr(t) + 4
S.text(11, 19, 'Umocowanie jajnika', 14, 700)
S.text(369, 19, 'strona prawa, widok od środka', 11.5, 500, 'end', op=.8)
S.text(11, 37, '← przód', 11.5, 500, op=.85)
S.text(369, 37, 'tył →', 11.5, 500, 'end', op=.85)
nap(11, 92, ['więzadło wieszadłowe', 'jajnika'], ['prowadzi tętnicę', 'i żyłę jajnikową'], [(11 + W1('więzadło wieszadłowe'), 88), a(210, 76)])
nap(11, 184, ['jajowód'], None, [(11 + W1('jajowód'), 180), a(184, 139)])
nap(11, 222, ['krezka jajnika'], ['krótka;', 'wchodzą nią', 'naczynia'], [(11 + W1('krezka jajnika'), 218), a(181, 174)], kol='teal')
nap(11, 306, ['więzadło szerokie', 'macicy'], ['przecięte: blaszka', 'przednia i tylna'], [(11 + W1('więzadło szerokie'), 302), a(152.5, 222)], kol='teal')
nap(372, 232, ['strzępek', 'jajnikowy'], None, [(372 - W1('strzępek'), 228), a(238, 138)], 'p')
nap(372, 284, ['strzępki', 'jajowodu'], None, [(372 - W1('strzępki'), 280), a(263, 153)], 'p')
nap(372, 332, ['moczowód'], ['wzdłuż brzegu', 'wolnego jajnika'], [(372 - W1('moczowód'), 328), a(249, 176)], 'p')
nap(372, 402, ['więzadło właściwe jajnika'], ['do macicy'], [(372 - W1('więzadło właściwe jajnika'), 398), a(188, 210)], 'p')
S.text(*a(207, 176), 'jajnik', 12.5, 650, 'middle')
# ---------------- dołek
S.path('M11 436H369', stroke='cc', sw=1, sop=.3)
S.text(11, 457, 'Dołek jajnikowy', 14, 700)
S.text(369, 457, 'otrzewna zdjęta', 11.5, 500, 'end', op=.8)
nap(11, 486, ['naczynia biodrowe wspólne'], None, [(11 + W1('naczynia biodrowe wspólne'), 482), b(239, 10)])
nap(11, 522, ['kąt podziału'], ['tu leży dołek'], [(11 + W1('kąt podziału'), 518), b(231, 104)]) if 0 else None
nap(11, 524, ['dołek jajnikowy'], ['w kącie podziału', 'tych naczyń'], [(11 + W1('dołek jajnikowy'), 520), b(224, 128)])
for n, (x, y) in {1: (146, 170), 2: (267, 104), 3: (240, 62), 4: (176, 190), 5: (76, 184), 6: (207, 219), 7: (216, 256)}.items():
    S.num(*b(x, y), n, r=8, size=12)
S.text(*b(212, 169), 'jajnik', 11.5, 600, 'middle')
y = 778
def poz(x, y, n, t, w):
    S.num(x + 8, y - 4.2, n, r=8, size=12)
    nl = lamana(t, w / .9, 12.5, 650)
    S.text(x + 21, y, nl, 12.5, 650)
    return y + 15 * len(nl) + 5
pil(11, y, 'od góry')
q = poz(11, y + 21, 1, 'naczynia biodrowe zewnętrzne', 172)
pil(11, q + 4, 'od tyłu')
q = poz(11, q + 25, 2, 'naczynia biodrowe wewnętrzne', 172)
q = poz(11, q, 3, 'moczowód', 130)
pil(212, y, 'bocznie')
z = poz(212, y + 21, 4, 'nerw zasłonowy', 160)
z = poz(212, z, 5, 'więzadło pępkowe przyśrodkowe', 150)
z = poz(212, z, 6, 'naczynia zasłonowe', 160)
z = poz(212, z, 7, 'zasłaniacz wewnętrzny', 160)
print('dół', q, z)
