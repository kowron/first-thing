S.h = 474
A = lambda dx, y: (CX + dx, y + DY)
S.text(190, 16, 'przekrój czołowy przez zęby trzonowe, widok od przodu', 11.5, 500, 'middle', .85)
S.text(8, 33, '← prawa', 11.5, 500, op=.8)
S.text(372, 33, 'lewa →', 11.5, 500, 'end', .8)
# góra
S.label(137, 47, ['mięsień', 'bródkowo-językowy'], anchor='middle')
wsk(S, [(164, 65.5), A(-10, 176)])
podpis(S, 372, 54, 'przewód ślinianki podszczękowej', None)
wsk(S, [(234, 58), A(44, 190.5)], r=1.5)
podpis(S, 372, 80, 'ślinianka podjęzykowa', None)
wsk(S, [(283, 84), (264, 146), A(63, 188)])
podpis(S, 8, 78, 'błona śluzowa', A(-51, 95.4))
podpis(S, 8, 101, 'fałd podjęzykowy', None)
wsk(S, [(103, 98), (116.6, 146), A(-60, 163)])
podpis(S, 8, 152, 'żuchwa', None)
wsk(S, [(31, 156), A(-117, 196)])
S.text(CX - 41, 121 + DY, 'język', 14, 700, 'middle')
# kierunki: nad i pod przeponą
S.marker('st', 'cc', 1.0)
for y0, y1, nazwa, yt in ((166, 128, 'jama ustna', 118), (262, 300, 'szyja', 318)):
    S.path('M352 %sV%s' % (y0, y1), stroke='cc', sw=2.4, sop=.8, extra='marker-end:%s' % S.ref('st'))
S.text(372, 116, 'jama ustna', 11.5, 600, 'end', .9)
S.text(352, 320, 'szyja', 11.5, 600, 'middle', .9)
podpis(S, 372, 344, ['ślinianka', 'podszczękowa'], A(80, 262), k=0)
# gwiazda ryciny
S.text(CX, 352, [('przepona jamy ustnej', 14, 700), ('oba mięśnie żuchwowo-gnykowe', 11.5, 500, .85)], 14, 700, 'middle')
wsk(S, [(CX, 339), A(0, 264)], r=2.2)
# kolejność pośrodku
for n_, (x, y) in ((1, (34, 117)), (2, (14, 242.4)), (3, (57, 228)), (4, (27, 269))):
    S.num(CX + x, y + DY, n_, r=7.4, fill='hi')
Y0 = 392
S.path('M14 %sH366' % (Y0 - 14), stroke='cc', sw=1, sop=.3)
S.text(12, Y0 + 3, 'Pośrodku, kolejno od góry:', 12.5, 700)
for i, (nm, sub) in enumerate((('język', 'z mięśniami bródkowo-językowymi'), ('mięśnie bródkowo-gnykowe', None), ('mięśnie żuchwowo-gnykowe', 'przepona'), ('przednie brzuśce mięśni dwubrzuścowych', None))):
    y = Y0 + 19 + 17.6 * i
    S.num(20, y, i + 1, r=7.4, fill='hi')
    S.text(33, y + 4.3, nm, 12.5, 650)
    if sub:
        S.text(33 + szer(nm) * .89 + 6, y + 4.3, sub, 11.5, 500, op=.8)
