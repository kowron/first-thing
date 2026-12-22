# napisy ryciny przedsionek-przod (wykonywane w jej skrypcie)
S.text(190, 16, 'widok od przodu, wargi odchylone, szczęki zwarte', 11.5, 500, 'middle', .8)
S.text(14, 33, '← prawa', 11.5, 500, op=.8)
S.text(366, 33, 'lewa →', 11.5, 500, 'end', .8)
# strzałka śliny
mk = S.marker('sl', 'teal', .95)
dS_ = 'M46.5 249.5Q48 257 53.2 262.5'
S.path(dS_, stroke='bg', sw=5.2, sop=.85)
S.path(dS_, stroke='teal', sw=2.7, extra='marker-end:' + mk)
# na strukturach
S.text(134, 152, 'warga górna', 12.5, 650, 'middle')
S.text(262, 366, 'warga dolna', 12.5, 650, 'middle')
# u góry
S.label(10, 54, 'brodawka ślinowa górna', ['ujście przewodu ślinianki przyusznej,', 'przy 2. górnym zębie trzonowym'])
S.leader([(76, 87), (46.4, 233.6)])
S.label(10, 122, 'kąt ust')
S.leader([(17, 127), (10.5, 258)])
S.label(370, 54, 'wędzidełko wargi górnej', anchor='end')
S.leader([(238, 49.8), (228, 49.8), (216.6, 157)])
S.label(370, 76, ['sklepienie', 'przedsionka górne'], anchor='end')
S.leader([(292, 95), (281, FG_Y(281))])
S.label(370, 122, 'dziąsło', anchor='end')
S.leader([(343, 127), (296, 213)])
# u dołu
S.label(10, 418, 'policzek')
S.leader([(26, 407), (31, 300)])
S.label(78, 418, ['brodawka', 'międzyzębowa'])
bx, by = min(DB, key=lambda q: abs(q[0] - 156))
S.leader([(122, 407), (bx, by + 6.5)])
S.text(214, 418, ['wędzidełko', 'wargi dolnej'], 12.5, 650, 'middle')
S.leader([(206, 407), (212.6, 350)])
S.label(370, 418, ['sklepienie', 'przedsionka dolne'], anchor='end')
S.leader([(330, 407), (296, FD_Y(296))])
# ograniczenia
S.text(10, 457, 'Ograniczenia przedsionka jamy ustnej', 14, 700)
for x, a, b, bz in ((8, 'od zewnątrz', 'wargi i policzki', (('soft', 1), ('musc', .24))), (131, 'od wewnątrz', 'dziąsła i zęby', (('musc', .62),)), (254, 'u góry i u dołu', 'sklepienia', (('hi', .85),))):
    S.rect(x, 466, 118, 38, 9, fill='bg')
    for k, o in bz:
        S.rect(x, 466, 118, 38, 9, fill=k, fop=o)
    S.rect(x, 466, 118, 38, 9, stroke='cc', sw=1.3)
    S.text(x + 59, 482, [(a, 11.5, 500, .85), (b, 12.5, 650, None)], 11.5, 500, 'middle', halo=False)
