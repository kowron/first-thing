# napisy i legenda ryciny watroba-wyciski
def kolko(x, y, t_, kol=None, op=.5, r=9, size=12.5):
    S.circle(x, y, r, fill='bg', stroke='cc', sw=1.3)
    if kol:
        S.circle(x, y, r - .6, fill=kol, fop=op)
    S.add('<text x="%s" y="%s" style="font-size:%spx;font-weight:750;fill:currentColor;text-anchor:middle">%s</text>' % (f(x), f(y + size * .36), f(size), t_))


S.text(190, 14, 'widok od dołu · przód u góry · strona prawa po lewej', 11.5, 500, 'middle', .8)
S.leader([(282.5, 192.6), pz(264.5, 215)], r=1.8)
kolko(291.5, 193.6, '1', *KOL['1'])
for t_, (x, y) in (('2', (304, 143)), ('3', (212, 153.5)), ('4', (147, 206.5)), ('5', (108, 121)), ('6', (88, 208)), ('7', (145, 261)), ('G', (269, 179.5))):
    kolko(*pz(x, y), t_, *(KOL[t_] if t_ in KOL else (None,)))
M = dict(size=11.5)
podpis(S, 62, 42, 'płat prawy', None, strona='c', **M)
podpis(S, 152, 32, ['pęcherzyk', 'żółciowy'], (166, 68), strona='p', skad=(147, 50), **M)
podpis(S, 208, 32, ['płat', 'czworoboczny'], (208, 72), strona='c', skad=(208, 50), **M)
podpis(S, 312, 42, 'płat lewy', None, strona='c', **M)
podpis(S, 374, 190, 'wnęka', (240, 171), strona='p', **M)
podpis(S, 374, 214, 'płat ogoniasty', (222, 204), strona='p', **M)
podpis(S, 374, 262, 'żyła główna dolna', (188, 245), strona='p', **M)
podpis(S, 6, 282, ['powierzchnia tylna'], (98, 247), sub=['bez otrzewnej'], skad=(84, 269), **M)

LY = 338
S.path('M14 %sH366' % f(LY - 33), stroke='cc', sw=.9, sop=.3)
S.text(8, LY - 15, 'Siedem wycisków i jedna wypukłość', 13, 700)
def kol_leg(x, y, poz, w):
    for t_, nm, l2 in poz:
        kolko(x + 9, y, t_, *(KOL[t_] if t_ in KOL else (None,)), r=8.4, size=12)
        S.label(x + 23, y + 4.4, nm, l2)
        y += 19.5 + 13.8 * len(l2)
    return y
a = kol_leg(8, LY + 2, [('1', 'przełykowy', ['przełyk; brzeg tylny płata lewego']), ('2', 'żołądkowy', ['dno i trzon żołądka; płat lewy']),
                        ('3', 'odźwiernikowy', ['część odźwiernikowa żołądka;', 'płat czworoboczny']), ('4', 'dwunastniczy', ['dwunastnica; płat prawy, przy', 'wnęce i szyjce pęcherzyka'])], 180)
b = kol_leg(195, LY + 2, [('5', 'okrężniczy', ['zgięcie okrężnicy prawe', 'i początek poprzecznej;', 'przód płata prawego']), ('6', 'nerkowy', ['nerka prawa; za okrężniczym,', 'dzieli je tępy grzebień']),
                          ('7', 'nadnerczowy', ['nadnercze prawe; na powierzchni', 'tylnej, obok żyły głównej dolnej']), ('G', 'guz sieciowy', ['wypukłość, nie wycisk;', 'przylega do sieci mniejszej'])], 176)
S.path('M14 %sh24' % f(max(a, b) - 1), stroke='cc', sw=1.6, dash='5 4', op=.8)
S.text(46, max(a, b) + 3, 'żołądek przechodzi w dwunastnicę: wyciski 1–4 tworzą jeden ciąg', 11.5, 500, op=.8)
S.h = round(max(a, b) + 14)
