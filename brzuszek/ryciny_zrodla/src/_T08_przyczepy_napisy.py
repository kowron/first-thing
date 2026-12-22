# napisy ryciny przyczepy-krezek (exec)
S.text(190, 15, 'tylna ściana brzucha od przodu, strona prawa ciała po lewej;', 11.5, 500, 'middle', op=.8)
S.text(190, 29, 'wątroba, żołądek i jelita usunięte', 11.5, 500, 'middle', op=.8)
P_ = lambda x, y, t, s=13: S.text(*p(x, y), t, s, 700, 'middle', fill='teal')
P_(2, 27, 'piętro górne', 14)
P_(36, 134, 'piętro dolne', 14)
P_(36, 146.5, 'część lewa', 12.5)
P_(-40.5, 137, ['część', 'prawa'], 12.5)
S.text(190, 399, 'jama otrzewnowa miednicy', 12.5, 700, 'middle', fill='teal')
podpis(S, 7, 62, 'dwunastnica', p(-32, 69))
podpis(S, 7, 148, ['nerka', 'prawa'], p(-59, 86))
podpis(S, 7, 244, ['wtórna', 'otrzewna', 'ścienna'], p(-50, 161), w=0)
podpis(S, 373, 98, 'trzustka', p(56, 58), strona='p')
podpis(S, 373, 124, ['więzadło', 'przeponowo-', 'okrężnicze'], p(80.5, 66), strona='p', size=12)
podpis(S, 373, 186, ['nerka', 'lewa'], p(56, 97), strona='p')
podpis(S, 373, 292, ['moczowód', 'lewy'], p(33.4, 208), strona='p')
podpis(S, 373, 346, 'odbytnica', p(7, 231), strona='p')


def nr(x, y, t, fill='hi', r=8.4):
    S.circle(x, y, r + 1.2, fill='bg', op=.9)
    S.num(x, y, t, r=r, fill=fill, size=13)


for c, t, n in ((c1, .405, '1'), (c2, .49, '2'), (c3, .2, '3')):
    nr(*point_at(c, arclen(c)[-1] * t), n)
nr(*p(-69.5, 134), 'A', 'bg')
nr(*p(76, 112), 'B', 'bg')
S.path('M14 410H366', stroke='cc', sw=1, sop=.25)
y = 428
for n, nm, sub in (('1', 'krezka okrężnicy poprzecznej', ['wzdłuż przedniego brzegu trzustki']), ('2', 'krezka jelita cienkiego', ['od L2 po lewej do prawego', 'stawu krzyżowo-biodrowego']),
                   ('3', 'krezka okrężnicy esowatej', ['zygzakiem do granicy S2 i S3'])):
    nr(17, y, n)
    S.label(31, y + 4.4, nm, sub)
    y += 20 + 14 * len(sub) + 3
y = 428
for n, nm, sub in (('A', ['pole okrężnicy', 'wstępującej'], 'jelito ślepe bez pola'), ('B', ['pole okrężnicy', 'zstępującej'], 'węższe, sięga wyżej')):
    nr(244, y, n, 'bg')
    S.label(258, y + 4.4, nm, sub)
    y += 54
