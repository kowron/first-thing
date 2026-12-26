# napisy ryciny warga-przekroj (wykonywane w jej skrypcie)
S.text(190, 16, 'przekrój strzałkowy wargi dolnej', 11.5, 500, 'middle', .8)
S.text(10, 33, '← przód', 11.5, 500, op=.8)
S.text(370, 33, 'jama ustna →', 11.5, 500, 'end', .8)


def pk(y, a, b):
    return na(s_od_y(y, a, b))[0]


S.label(8, 58, 'czerwień wargi', 'część pośrednia')
S.leader([(50, 77), pk(112, s_cz, s_cz + 130)])
S.label(8, 247, ['część', 'skórna'])
S.leader([(50, 247), pk(233, 0, s_cz)])
S.label(8, 294, ['włos', 'z gruczołem', 'łojowym'])
S.leader([(38, 290), WLOS[1][1](-9, 1)])
S.label(8, 356, ['bruzda', 'bródkowo-', 'wargowa'])
S.leader([(53, 352), pk(357, 0, 90)])
S.label(370, 62, 'część śluzowa', anchor='end')
S.leader([(296, 66), pk(108, s_sl, s_dz)])
S.text(370, 98, 'siekacz dolny', 11.5, 500, 'end', .8)
S.text(228, 428, ['sklepienie', 'przedsionka dolne'], 12.5, 650, 'middle')
S.leader([(250, 416), (269, 371)])
S.text(372, 428, [('dziąsło', 12.5, 650, None), ('bez gruczołów', 11.5, 500, .8)], 12.5, 650, 'end')
S.leader([(338, 416), (296, 318)])
# numery
for n, (x, y), (a, b) in ((1, (162, 326), (182, 326)), (2, (130, 180), (143.5, 182)), (6, (272, 136), (217, 122)), (5, (272, 187), (236, 187)), (4, (272, 238), (235, 226)), (3, (272, 322), (241, 322))):
    L_ = math.hypot(a - x, b - y)
    S.leader([(x + (a - x) * 7 / L_, y + (b - y) * 7 / L_), (a, b)])
    S.num(x, y, n, fill='hi')
S.path('M10 458H370', stroke='cc', sw=1, sop=.3)
for i, (nm, sub) in enumerate((('mięsień okrężny ust', 'u góry haczyk ku przodowi'), ('włókna promieniste', 'wypuklają czerwień wargi'), ('tkanka podśluzowa', 'przedłuża tkankę podskórną'),
                               ('gruczoły wargowe', 'częściowo wpuklone w mięsień'), ('tętnica wargowa dolna', 'po wewnętrznej stronie mięśnia'), ('żyła wargowa', 'uchodzi do żyły twarzowej'))):
    x, y = (17, 192)[i // 3], 474 + 33 * (i % 3)
    S.num(x, y, i + 1, fill='hi')
    S.label(x + 13, y + 4.3, nm, sub)
S.label(10, 428, 'gruczoł potowy')
S.leader([(86, 416), (147.5, 360.5)])
