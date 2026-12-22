# napisy, legenda i przekrój strzałkowy ryciny trzustka-sasiedztwo
S.text(190, 13, 'od przodu; żołądek usunięty, trzustka przezroczysta', 11.5, 500, 'middle', .8)
for nm, a, b in (('głowa', 107, 176), ('szyjka', 180, 205), ('trzon', 209, 314), ('ogon', 318, 357)):
    klamra(S, u(a, 0)[0], u(b, 0)[0], 36)
    S.text((u(a, 0)[0] + u(b, 0)[0]) / 2, 29.5, nm, 13, 700, 'middle')
px = lambda x, y: (x * 380 / 900, y * 380 / 900)
for t_, xy, cel in ((1, (283, 160), None), (2, (150, 290), (213, 300)), (3, (312, 392), None), (4, (352, 712), None), (5, (660, 482), (612, 414)), (6, (610, 800), (560, 745)), (7, (410, 283), None),
                    (8, (486, 290), (420, 372)), (9, (456, 738), (392, 712)), (10, (560, 185), None), (12, (608, 262), (540, 318)), (13, (620, 655), None), (14, (762, 232), None)):
    numer(S, *px(*xy), t_, px(*cel) if cel else None)
S.path(polyline([px(558, 512), px(509, 499)]) + polyline([px(558, 520), px(507, 533)]), stroke='bg', sw=2.8, sop=.7)
S.leader([px(558, 512), px(509, 498)], r=1.8)
S.leader([px(558, 520), px(507, 533)], r=1.8)
numer(S, *px(563, 516), 11)
S.text(*px(205, 778), 'dwunastnica', 12, 650, 'middle')
S.label(374, 319, ['zgięcie okrężnicy', 'śledzionowe'], anchor='end', size=12)

# ================= legenda: część -> co za nią =================
LY = 372
def grupa(x, y, nazwa, poz, w):
    s = szr(nazwa, 12, 700) + 14
    S.rect(x, y - 11, s, 17, 8.5, fill='hi', fop=.75, stroke='cc', sw=1.1)
    S.text(x + s / 2, y + 2, nazwa, 12, 700, 'middle', halo=False)
    y += 20
    for n, nm, sub in poz:
        S.num(x + 8, y - 1, n, r=7.6)
        sl = [] if not sub else ([sub] if isinstance(sub, str) else sub)
        S.label(x + 20, y + 3.3, nm, sl or None)
        y += 17.5 + 13.6 * len(sl)
    return y + 7
S.path('M14 %sH366' % f(LY - 17), stroke='cc', sw=.9, sop=.3)
y1 = grupa(10, LY + 2, 'za głową', [(1, 'żyła główna dolna', 'z naczyniami nerkowymi prawymi'), (2, 'przewód żółciowy wspólny', None)], 180)
y1 = grupa(10, y1, 'za szyjką', [(3, 'początek żyły wrotnej', 'z połączenia żył 4 i 5'), (4, 'żyła krezkowa górna', None), (5, 'żyła śledzionowa', 'biegnie za trzonem'), (6, 'żyła krezkowa dolna', 'uchodzi do śledzionowej')], 180)
y2 = grupa(206, LY + 2, 'za trzonem', [(7, 'aorta', None), (8, 'pień trzewny', 'nad brzegiem górnym'), (9, 'tętnica krezkowa górna', None), (10, 'część lędźwiowa przepony', None), (11, 'naczynia nerkowe lewe', None), (12, 'lewe nadnercze', None), (13, 'lewa nerka', None)], 160)
y2 = grupa(206, y2, 'za ogonem', [(14, 'śledziona', None)], 160)
S.text(206 + 20 + szr('śledziona') + 5, y2 - 7 - 17.5 + 3.3, 'poniżej wnęki', 11.5, 500, op=.8)
print('legenda', y1, y2)
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '_T11_trz_przekroj.py'), encoding='utf-8').read())
