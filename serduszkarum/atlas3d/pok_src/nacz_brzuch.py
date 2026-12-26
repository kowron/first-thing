"""Naczynia brzucha: żołądek, dwunastnica, trzustka, wątroba, pęcherzyk, śledziona, jelito cienkie i grube, odbytnica (wykonuje naczynia.py; T – tętnice, Z – żyły)."""
ZO, DW, TR, WA, SL, PE = ob('p-zoladek'), ob('p-dwunastnica'), ob('p-trzustka'), ob('p-watroba'), ob('p-sledziona'), ob('p-pecherzyk-zolciowy')
JEL = ob(*[f'p-jelito-{a}{b}' for a in ('czcze', 'krete') for b in ('', '-2', '-3')]); OKR = ob('p-jelito-slepe', 'p-okreznica-wstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-zstepujaca'); ESI = ob('p-okreznica-esowata', 'p-odbytnica'); ODB = ob('p-odbytnica'); OE = ob('p-okreznica-zstepujaca', 'p-okreznica-poprzeczna', 'p-okreznica-esowata'); PRZ = ob('p-przelyk'); WYR = ob('p-wyrostek-robaczkowy')
rng = np.random.default_rng(7)
def scienne(U, e, nid, S, lista, L, r, faza=0, off=.5, rozw=True, p=4, zjazd=0., kret=.35):
    """gałązki na obie ściany narządu z naczynia biegnącego wzdłuż jego brzegu: lista = [(ułamek osi, bok ±1 (−1 = ściana przednia), dł. ×)]"""
    for n, (u, bok, m) in enumerate(lista):
        s = U.pkt(e, u); q, _, nn = S.naj(s); t = U.kier(e, u); k = np.cross(t, nn[0]); k = k*(1 if k[1] > 0 else -1)*bok; k = jedn(k)+t*zjazd; Q = chod(S, s, k, L*m, off+r[0]*.6, kret=kret, faza=n*1.7+faza); W = U.dodaj(nid, np.vstack([s, Q[1:]]), r, e, p=p, ul=u); W['widok'] = [0 if bok < 0 else 180, 5] if n < 2 else None
        if rozw:
            for v, sg in ((.42, 1), (.62, -1)):
                a = U.pkt(W, v); _, _, m_ = S.naj(a); t2 = U.kier(W, v); k2 = t2*.75+np.cross(m_[0], t2)*sg*.8; U.dodaj(nid, chod(S, a, k2, L*m*.36, off+r[1]*.6, krok=2., faza=n+v), (r[1]*1.15, r[1]*.8), W, p=4, ul=v, k=2.)
def wolne(U, e, ids, bok, n, S, od_=.05, do=.95, ods=8.):
    """n miejsc na osi e jak najdalej od istniejących gałązek po tej samej stronie (bok: −1 przód, 1 tył)"""
    d = dlg(e['P'])[-1]; Z = [c['ul']*d for c in U.dzieci(e) if c['i'] in ids and (c['P'][min(len(c['P'])-1, 5)]-c['P'][0])[1]*bok > -1]; W = []
    for _ in range(n):
        x = np.linspace(od_, do, 90)*d; m = np.min([np.abs(x-z) for z in Z], axis=0) if Z else np.full(90, 99.)+np.cos((x-x.mean())/d); i = int(m.argmax())
        if m[i] < ods*.55: break
        W.append(x[i]/d); Z.append(x[i])
    return [(u, bok, float(.85+.3*rng.random())) for u in sorted(W)]
# ———————————————————————————————————————————————— ŻOŁĄDEK
for U, a in ((T, 't'), (Z, 'z')):
    r = (.68, .36) if a == 't' else (.92, .5); L_, P_z, SP, SL_ = f'{a}-zoladkowa-lewa', f'{a}-zoladkowa-prawa', f'{a}-zoladkowo-sieciowa-prawa', f'{a}-zoladkowo-sieciowa-lewa'; off = .5 if a == 't' else 1.05
    U.nowe_id(L_, (2, 3, 4), L_+'--gg-przelykowe'); U.nowe_id(L_, (5, 6, 7, 8), L_+'--gg-wpustowe'); U.nowe_id(L_, range(9, 19), L_+'--gg-zoladkowe'); U.nowe_id(P_z, range(2, 10), P_z+'--gg-zoladkowe')
    U.nowe_id(SP, range(2, 16), SP+'--gg-zoladkowe'); U.nowe_id(SP, range(16, 28), SP+'--gg-sieciowe'); U.nowe_id(SL_, range(2, 12), SL_+'--gg-zoladkowe'); U.nowe_id(SL_, range(12, 18), SL_+'--gg-sieciowe')
    for i, n, L, od_, do in ((L_, 4, 40, .5, .97), (P_z, 2, 26, .45, .93), (SP, 4, 38, .16, .97), (SL_, 4, 38, .12, .95)):
        e = U.w(i, 1)
        for bok in (-1, 1): scienne(U, e, i+'--gg-zoladkowe', ZO, wolne(U, e, {i+'--gg-zoladkowe', i+'--gg-wpustowe'}, bok, n, ZO, od_, do), L, r, faza=bok+n, off=off)
    e = U.w(L_, 1); g = float(dlg(e['P'])[int(e['P'][:, 2].argmax())]/dlg(e['P'])[-1])          # kolano: gałązki wpustowe na przód i tył części wpustowej i na dno
    scienne(U, e, L_+'--gg-wpustowe', ZO, [(g+.02, -1, 1.), (g+.035, 1, .9)], 30, r, faza=5, off=off)
    S_ = [x for i in (L_, P_z, SP, SL_) for x in U.L(i+'--gg-zoladkowe')+U.L(i+'--gg-wpustowe')]+U.L(('tt' if a == 't' else 'z')+'-zoladkowe-krotkie'); U.dociagnij(S_, ZO, off, 9., .25, .5, 'żołądek '+a)
    for n, (x, (kx, x0)) in enumerate(zip(U.L(L_+'--gg-przelykowe'), ((.05, (16, -122.5, 1123)), (-.55, (8, -118, 1122)), (.55, (24, -118, 1123))))):       # 2–3 gałązki z kolana: na część brzuszną przełyku i przez rozwór przełykowy w górę
        st = U.pkt(x['ro'], x['ul']); Q = chod(PRZ, A(*x0), (kx, .35, 1), 33-5*(n % 2), off+.3, kret=.3, faza=n); U.ksztalt(x, gladz(krzywa(np.vstack([st, st*.45+Q[0]*.55+A((n-1)*1.5, -1.5, -.5), Q]), 2.5), .8)); y = U.pkt(x, .62); U.dodaj(L_+'--gg-przelykowe', chod(PRZ, y, (.9*(-1)**n, 0, .7), 10, off+.2, krok=2.), (r[1]*1.1, r[1]*.9), x, ul=.62, k=2.)
# gałęzie sieciowe t. śledzionowej: 4 długie, cienkie, za trzustką, do tylnej ściany sieci większej
e = T.w('t-sledzionowa', 1); T.nowe_id('t-sledzionowa', range(2, 8), 't-sledzionowa--gg-sledzionowe')
for n, (u, x, z) in enumerate(((.24, 17, 984), (.42, 34, 978), (.6, 51, 981), (.78, 68, 990))):
    s = T.pkt(e, u); dol = A(s[0], 0, 0); q = TR.m.vertices; m = np.abs(q[:, 0]-s[0]) < 7; ty, zd = q[m][:, 1].max(), q[m][:, 2].min(); P = [s, A(s[0]+.5, ty+2., s[2]-5), A(s[0]+1, ty+2.4, (s[2]+zd)/2), A(s[0]+1.5, ty+.5, zd-2), A(s[0]*.6+x*.4, ty-14, zd-12), A(s[0]*.3+x*.7, -150-n*.5, 1030), A(x, -160, 1012), A(x+2, -166, z+12), A(x+3, -168, z)]
    W = T.dodaj('t-sledzionowa--gg-sieciowe', P, (.6, .5, .36), e, p=4, ul=u); 
    if n == 1: W['widok'] = [20, 5]
    for v, sg in ((.72, 1), (.84, -1)): a_ = T.pkt(W, v); T.dodaj('t-sledzionowa--gg-sieciowe', [a_, a_+A(sg*4, -.6, -6), a_+A(sg*8, -1, -15), a_+A(sg*9, -1, -24)], (.4, .34), W, ul=v)
# gg. przełykowe t. przeponowej dolnej – tylko lewej: do części brzusznej przełyku
e = T.w('t-przeponowa-dolna', 1, 'L'); Q = rowno(e['P'], .8); d = PRZ.odl(Q); j = int(d.argmin()); print('przeponowa dolna lewa – przełyk', d[j].round(1), Q[j].round())
for n, du in enumerate((-5, 6)): k = int(np.clip(j+du, 3, len(Q)-4)); s = Q[k]; W = T.dodaj('t-przeponowa-dolna--gg-przelykowe', np.vstack([s, chod(PRZ, s, (.2*(-1)**n, -.8, .5-n), 13, .5, krok=2., faza=n)]), (.55, .36), e, st='L', ul=k/(len(Q)-1), k=2.); a_ = T.pkt(W, .55); T.dodaj('t-przeponowa-dolna--gg-przelykowe', chod(PRZ, a_, (.3, -.2, (-1)**n), 8, .5, krok=2.), (.4, .34), W, st='L', ul=.55, k=2.)
# ———————————————————————————————————————————————— TRZUSTKA I DWUNASTNICA
T.nowe_id('gg-trzustkowe', (1, 2, 3), 't-trzustkowa-wielka'); T.dociagnij(T.L('gg-trzustkowe'), TR, .4, 8., .35, .7, 'trzustka t'); e = T.w('t-sledzionowa', 1)
for n, u in enumerate((.2, .33, .45, .56, .68, .8, .9)):                                # liczne gałązki do trzonu i ogona, na przednią i tylną powierzchnię
    s = T.pkt(e, u); tyl = n % 2; q, _, nn = TR.naj(s+A(0, 5 if tyl else -6, -3)); W = T.dodaj('gg-trzustkowe', np.vstack([s, s*.5+q[0]*.5+nn[0]*1.2, chod(TR, q[0], (.35*(-1)**(n//2), .25 if tyl else -.25, -1), 17, .4, krok=2., faza=n)]), (.55, .36), e, ul=u, k=2.); a_ = T.pkt(W, .6); _, _, m_ = TR.naj(a_); tt = T.kier(W, .6); T.dodaj('gg-trzustkowe', chod(TR, a_, tt*.7+np.cross(m_[0], tt)*(-1)**n*.8, 9, .35, krok=1.8), (.4, .32), W, ul=.6, k=1.8)
Z.dociagnij(Z.L('z-sl--trzustkowe')+Z.L('z-km-g--trzustkowe'), TR, .3, 8., .4, .8, 'trzustka z')
e = T.w('t-watrobowa-wspolna'); 
for n, (u, k, L) in enumerate(((.3, (.4, -.4, -1), 13), (.55, (-.2, -.5, -1), 15), (.82, (-.7, -.4, -1), 14))): s = T.pkt(e, u); W = T.dodaj('t-watrobowa-wspolna--gg-trzustkowe', np.vstack([s, chod(TR, s+A(0, -1, -3), k, L, .3, faza=n)]), (.55, .34), e, ul=u); a_ = T.pkt(W, .55); T.dodaj('t-watrobowa-wspolna--gg-trzustkowe', chod(TR, a_, jedn(T.kier(W, .55))*.8+A((-1)**n, 0, 0)*.8, 7, .3, krok=1.8), (.4, .32), W, ul=.55, k=1.8)
T.nowe_id('tt-trzustkowo-dwunastnicze-gorne', range(3, 8), 'tt-trzustkowo-dwunastnicze--gg-dwunastnicze'); GD, GT = 'tt-trzustkowo-dwunastnicze--gg-dwunastnicze', 'tt-trzustkowo-dwunastnicze--gg-trzustkowe'
dw_o = np.array([DW.m.vertices[np.abs(DW.m.vertices[:, 2]-z) < 5].mean(0) for z in (1070, 1050, 1030, 1010, 995)])
def dwun(U, i, cz, nd, nt, ln, r, tyl, us):
    """liczne równoległe gałązki łuku: do pętli dwunastnicy (nd) i do głowy trzustki (nt)"""
    e = U.w(i, cz); Zj = [c['ul'] for c in U.dzieci(e)]
    for n, u in enumerate(us):
        s = U.pkt(e, u); q, d, nn = DW.naj(s); qt, dt, nt_ = TR.naj(s)
        if d[0] < 16 and not any(abs(u-x) < .05 for x in Zj):
            k = jedn(np.cross(U.kier(e, u), nn[0])); k = k*(1 if np.dot(k, A(-1, .3 if tyl else -.3, 0)) > 0 or s[2] < 1012 and k[2] < 0 else -1); U.dodaj(nd, np.vstack([s, chod(DW, s, k, 17+6*(n % 2), .4, krok=2., faza=n)]), r, e, ul=u, k=2.)
        if dt[0] < 14:
            k = jedn(np.cross(U.kier(e, u), nt_[0])); k = k*(1 if np.dot(k, A(1, 0, 0)) > 0 else -1)+U.kier(e, u)*.25; W = U.dodaj(nt, np.vstack([s, chod(TR, s, k, ln+5*(n % 2), .3, krok=2., faza=n*2)]), r, e, ul=min(1, u+.02), k=2.); a_ = U.pkt(W, .5); _, _, m_ = TR.naj(a_); tt = U.kier(W, .5); U.dodaj(nt, chod(TR, a_, tt*.8+np.cross(m_[0], tt)*(-1)**n*.7, 7, .3, krok=1.8), (r[1]*1.1, r[1]*.9), W, ul=.5, k=1.8)
us = np.linspace(.3, .97, 6); dwun(T, 'tt-trzustkowo-dwunastnicze-gorne', 1, GD, GT, 15, (.52, .34), False, us); dwun(T, 'tt-trzustkowo-dwunastnicze-gorne', 2, GD, GT, 14, (.5, .34), True, np.linspace(.28, .97, 6)); dwun(T, 't-trzustkowo-dwunastnicza-dolna', 1, GD, GT, 14, (.5, .34), False, np.linspace(.42, .9, 4)); dwun(T, 't-trzustkowo-dwunastnicza-dolna', 3, GD, GT, 14, (.5, .34), True, np.linspace(.2, .85, 4))
T.dociagnij(T.L(GD), DW, .4, 9., .3, .6, 'dwunastnica t'); T.dociagnij(T.L(GT), TR, .3, 9., .3, .6)
for i, tyl in (('z-tdg-przednia', False), ('z-tdg-tylna', True), ('z-trzustkowo-dwunastnicza-dolna', False)):
    M = [x for x in Z.L(i) if x['ro']['i'] != i or x['P'].shape[0] > 14]
    for e in M[:2]: dwun(Z, i, e['cz'], i, i, 12, (.66, .46), tyl, np.linspace(.3, .95, 5))
    Z.dociagnij([x for x in Z.L(i) if x['p'] == 4], DW, .7, 5., .3, .6)
# ———————————————————————————————————————————————— WĄTROBA, PĘCHERZYK, ŚLEDZIONA
T.nowe_id('t-watrobowa-wlasciwa--g-prawa', (3,), 't-watrobowa--g-plata-ogoniastego'); OG = ob('p-w-plat-ogoniasty'); e = T.w('t-watrobowa--g-plata-ogoniastego', 3); so = OG.m.vertices.mean(0); q, _, nn = OG.naj(e['P'][-1]*.4+so*.6); kon = q[0]-nn[0]*4
T.ksztalt(e, gladz(krzywa(np.vstack([e['P'][:max(4, len(e['P'])*2//3)], e['P'][-1]*.5+kon*.5, kon]), 2.4), 1.), None)
for n, k in enumerate(((.3, .2, 1), (.6, .8, -.2), (-.2, .9, .5))): s = T.pkt(e, .7+.12*n); T.dodaj('t-watrobowa--g-plata-ogoniastego', [s, s+jedn(k)*5+A(0, 0, 1), s+jedn(k)*11], (.55, .36), e, ul=.7+.12*n)
Z.nowe_id('z-wrotna--g-lewa', (2,), 'z-wrotna--g-plata-czworobocznego')
def do_srodka(U, e, S, gleb=3.):
    """koniec naczynia wystający z narządu wprowadza gleb mm pod powierzchnię (dalsza połowa osi przesuwa się łagodnie)"""
    q, _, nn = S.naj(e['P'][-1:]); 
    if S.m.contains(e['P'][-1:])[0]: return
    d = q[0]-nn[0]*gleb-e['P'][-1]; u = dlg(e['P'])/dlg(e['P'])[-1]; w = np.clip((u-.35)/.65, 0, 1); U.ksztalt(e, e['P']+d*(w*w*(3-2*w))[:, None])
for U in (T, Z):
    for x in [x for x in U.E if x['i'].startswith(('t-watrobowa-wlasciwa--g-', 't-watrobowa--g-', 'z-wrotna--g-')) and x['cz'] != 1]: do_srodka(U, x, WA)
# t. pęcherzykowa: gałąź idąca po wolnej (dolnej) ścianie = powierzchowna, między pęcherzykiem a wątrobą = głęboka
for U, i in ((T, 't-pecherzykowa'), (Z, 'z-pecherzykowa')):
    e = U.w(i, 1); c3 = U.w(i, 3); n = U.podziel(e, c3['ul'], i+'--A', 1)
    U.nowe_id(i, (4, 5), i+'--A'); U.nowe_id(i, (3, 6, 7), i+'--B'); m = [np.mean([WA.odl(x['P'][len(x['P'])//2:]).mean() for x in U.L(i+k)]) for k in ('--A', '--B')]; print('pęcherzyk', i, 'odległość od wątroby A, B:', np.round(m, 1))
    if m[0] < m[1]: gA, gB = '--g-gleboka', '--g-powierzchowna'
    else: gA, gB = '--g-powierzchowna', '--g-gleboka'
    if U is Z: Z.nowe_id(i, (30, 31, 32), 'z-pecherzykowe-glebokie'); gA = gB = ''
    for e in U.L(i+'--A'): e['i'] = i+gA; e['zm'].add('i')
    for e in U.L(i+'--B'): e['i'] = i+gB; e['zm'].add('i')
    if U is Z:                                                                    # z powrotem jeden pień: numery części bez powtórzeń
        for e in U.L(i): e['zm'].discard('i') if e['z0'] else None
        n['cz'] = 9
    U.dociagnij([x for x in U.E if x['i'].startswith(i) and x['i'] != 'z-pecherzykowe-glebokie' and (x['cz'] != 1 or x['i'] != i)], PE, .45, 12., .15, .4, 'pęcherzyk '+U.u)
v = PE.m.vertices; d = WA.odl(v); G = v[d < 3.5]; W0 = [x for x in Z.L('z-pecherzykowa') if len(x['P']) > 8]
for n, i in enumerate(np.linspace(0, len(G)-1, 11).astype(int)):                    # żż. pęcherzykowe głębokie: 12–15, z górnej ściany wprost do dołu pęcherzyka
    s = G[np.argsort(G@A(.35, .55, .6))[i]]; q, _, nn = PE.naj(s); k = jedn(nn[0]*.8+A(0, .2, .8)); e = min(W0, key=lambda x: np.linalg.norm(x['P']-s, axis=1).min()); u = Z.ulam(e, s); st = Z.pkt(e, u)
    if np.linalg.norm(st-s) < 16: Z.dodaj('z-pecherzykowe-glebokie', [st, q[0]+nn[0]*.6, q[0]+k*6+A((-1)**n, 0, 0), q[0]+k*13+A(2.*(-1)**n, .5, 0)], (.62, .4), e, ul=u, k=2.)
# żyły wrotne dodatkowe: sieciowe (z krzywizny mniejszej w sieci mniejszej do brzegów wnęki) i przeponowe
WN = ob('p-w-wneka'); wv = WN.m.vertices; bl = [wv[np.argmin(np.linalg.norm(wv-A(*x), axis=1))] for x in ((-6, -150, 1112), (2, -146, 1118), (-14, -152, 1108))]; e = Z.w('z-zoladkowa-lewa', 1); ep = Z.w('z-zoladkowa-prawa', 1); w0 = Z.w('z-wrotna--g-lewa', 1)
for n, (r_, u, c) in enumerate(((w0, .16, (18, -158, 1113)), (w0, .3, (19, -150, 1121)), (w0, .06, (8, -164, 1086)))):
    q, _, nn = WA.naj(bl[n]); s = q[0]-nn[0]*3; z_, _, m_ = ZO.naj(A(*c)); K = z_[0]+m_[0]*.9; st = Z.pkt(r_, u); W = Z.dodaj('z-wrotne-dodatkowe-sieciowe', np.vstack([st, s, s*.62+K*.38+A(0, -2.5, 1), s*.3+K*.7+A(0, -2, 1), K, chod(ZO, K, (.5, -.6*(-1)**n, -.6), 9, .9)[1:]]), (.8, .7, .5), r_, p=3, ul=u); W['widok'] = [10, 5]
PRZEP = ob('p-w-pole-watrobowe', 'p-w-bez-otrzewnej'); e = max(Z.L('z-wrotna--g-prawa'), key=lambda x: x['P'][:, 2].max()); el = max(Z.L('z-wrotna--g-lewa'), key=lambda x: x['P'][:, 2].max())
for n, c in enumerate(((-45, -70, 1172), (-20, -75, 1172), (-70, -75, 1166), (28, -95, 1172), (4, -110, 1180), (-32, -110, 1182))):
    q, _, nn = WA.naj(A(*c)); r_ = min([x for x in Z.E if x['i'].startswith('z-wrotna--g-')], key=lambda x: np.linalg.norm(x['P'][len(x['P'])//2:]-q[0], axis=1).min()); u = max(.55, Z.ulam(r_, q[0])); st = Z.pkt(r_, u); t = jedn(np.cross(nn[0], (0, 1, .2))); Z.dodaj('z-wrotne-dodatkowe-przeponowe', [st, st*.45+q[0]*.55, q[0]-nn[0]*3, q[0]+nn[0]*1.5, q[0]+nn[0]*2.4+t*6, q[0]+nn[0]*2.2+t*13+A(0, 2, -1)], (.7, .6, .42), r_, p=4, ul=u)
# śledziona: gałęzie wchodzą przez wnękę i dzielą się w miąższu
e0 = T.w('t-sledzionowa', 1)                                                            # w danych podstawowych 3 z 6 gałęzi to kikuty – wszystkie 6 prowadzę obok żył wnęki (przed nimi)
for n, x in enumerate(sorted(T.L('t-sledzionowa--gg-sledzionowe'), key=lambda x: x['cz'])):
    V = Z.w('z-sledzionowa', 2+n); Q = rowno(V['P'], 3.)+A(-.6, -3., 1.4); u = (1., 1., .985, .985, .96, .94)[n]; st = T.pkt(e0, u); j = max(1, int(np.linalg.norm(Q-st, axis=1).argmin())+2); Q = Q[j:-1] if len(Q)-j > 4 else Q[2:-1]; x['ro'], x['ul'] = e0, u; x['zm'].add('od'); T.ksztalt(x, gladz(krzywa(np.vstack([st, st*.5+Q[0]*.5+A(0, -.8, 0), Q]), 2.6), 1.)); x['R'] = np.linspace(1.35, .7, len(x['P'])); x['p'] = 3; x['zm'].add('p')
for U, i, r in ((T, 't-sledzionowa--gg-sledzionowe', (.62, .4)), (Z, 'z-sledzionowa', (.9, .55))):
    M = [x for x in U.L(i) if (1 < x['cz'] < 9) and x['P'][-1][0] > 82 and (U is T or x['cz'] != 1)]
    for n, e in enumerate(M):
        for u, k in ((.62, (.7, .5, .55)), (.8, (.7, -.55, -.5))): s = U.pkt(e, u); k = jedn(k); Q = np.array([s+k*x+A(0, math.sin(x*.4+n)*.6, 0) for x in (0, 4, 8, 12)]); q = SL.wewn(Q[-1:]+k*2); Q = Q if q[0] else Q[:3]; U.dodaj(i, Q, r, e, p=4, ul=u)
# ———————————————————————————————————————————————— JELITO CIENKIE: tętniczki proste do nowych pętli
os_ = np.load(T3+'/cache/pok_zol_petle.npz')['P']; bk = json.load(open(T3+'/pok/zoladek.json')); BK = np.array(next(x for x in bk['e'] if x['i'] == 'p-brzeg-krezkowy')['os'], float).reshape(-1, 3)/20; tb = cKDTree(BK); q, d, n_ = JEL.naj(os_[::20]); RJ = float(np.median(d)); J = 'tt-jelita-czczego-i-kretego'; JP = 'tt-jelitowe-krotkie'
pr = [e for e in T.L(J) if e.get('p') == 4 and e['R'][0] < .435]; prs = {id(e) for e in pr}; rodz = {id(e['ro']): e['ro'] for e in pr if id(e['ro']) not in prs}; AR = list(rodz.values())+[e for e in T.L(J) if id(e) not in prs and id(e) not in rodz and e.get('p') == 4]
wie = np.vstack([e['P'][1:-1] for e in AR]); czyj = np.concatenate([[n]*(len(e['P'])-2) for n, e in enumerate(AR)]); nrw = np.concatenate([np.arange(1, len(e['P'])-1) for e in AR]); kd = cKDTree(wie); TJ = gf(np.gradient(os_, axis=0), 3, axis=0); TJ /= np.linalg.norm(TJ, axis=1)[:, None]
wolny_slot = list(pr); zaj = {}; PROSTE = []; dl_max = 40.
def wyrostek(U, a):
    """t. (ż.) wyrostka w nowym przebiegu: od naczynia krętniczo-okrężniczego za końcem jelita krętego, wolnym brzegiem krezeczki, na końcu wzdłuż wyrostka (V 384); osie z pok_src/gr_reszta.py"""
    f = T3+'/cache/pok_gr_wyrostek.npz'
    if not os.path.exists(f): return
    z = np.load(f); W = sorted(U.L(a+'-wyrostka-robaczkowego'), key=lambda e: e['cz']); M = W[0]; P = z[a]; _d = lambda e: np.linalg.norm(rowno(e['P'], 1.)-P[0], axis=1).min(); ro = min((e for e in U.E if e['i'].startswith(a+'-kretniczo-okreznicza') and '--g-okr' not in e['i']), key=lambda e: _d(e)+(9 if '--' in e['i'] else 0)); u = U.ulam(ro, P[0]); M['ro'], M['ul'] = ro, u; M['zm'].add('od'); U.ksztalt(M, gladz(np.vstack([U.pkt(ro, u), P[1:]]), 1.), np.linspace(M['R'][0], M['R'][-1]*.8, len(P)))
    for n in range(len([k for k in z.files if k[0] == a and len(k) > 1])):
        g = z[f'{a}{n}']
        if n+1 < len(W): e = W[n+1]; e['ro'], e['ul'] = M, U.ulam(M, g[0]); e['zm'].add('od'); U.ksztalt(e, np.vstack([U.pkt(M, e['ul']), g[1:]]))
        else: U.dodaj(a+'-wyrostka-robaczkowego', g, (.5, .34) if a == 't' else (.62, .45), M, k=1.4)
    print('wyrostek', a, 'od', ro['i'], round(u, 2), 'gałązek', len(W)-1)
def arkady(U, id, Pkt, Wn, zrodla, r, kr, L_ods=13., co=2, sl=1.3, przes=0., p=3, dl_l=105.):
    """łuki przyjelitowe dla odcinka jelita bez dojścia: Pkt – kolejne punkty brzegu krezkowego, Wn – kierunki ku krezce; łuk biegnie L_ods mm od jelita, zaczyna się na najbliższym naczyniu zrodla; długi odcinek → kilka łuków, każdy z własnym dojściem"""
    Q = Pkt+Wn*L_ods+przes; Q = np.stack([gf(Q[:, k], sl, mode='nearest') for k in range(3)], 1) if len(Q) > 3 else Q; d = dlg(Q); n = max(1, int(round(d[-1]/dl_l))); gr = np.linspace(0, len(Q)-1, n+1).round().astype(int); W = []
    for a, b in zip(gr[:-1], gr[1:]):
        q = Q[a:b+1]
        if len(q) < 2: q = np.vstack([q, q[-1:]+A(3, 0, -3)])
        wie_ = [(e, np.linalg.norm(e['P'][1:, None]-q[None], axis=2)) for e in zrodla]; e, D = min(wie_, key=lambda x: x[1].min()+x[1].min(0)[0]*.35); i, j = np.unravel_index(D.argmin(), D.shape); st = e['P'][i+1]; u = U.ulam(e, st)
        m = len(q)//2; j = int(np.clip(j, 0, len(q)-1)); 
        if j > m: q = q[::-1]; j = len(q)-1-j
        pocz = [st, st*.6+q[j]*.4+A(0, -2, -1), st*.25+q[j]*.75+A(0, -1.5, 0)] if np.linalg.norm(st-q[j]) > 9 else [st]
        W1 = U.dodaj(id, np.vstack([*pocz, q[j:]]), r, e, p=p, ul=u, k=kr, gl=1.2); W.append(W1)
        if j > 1: W.append(U.dodaj(id, np.vstack([q[j], q[:j][::-1]]), (r[0]*.8, r[1]), W1, p=p, ul=U.ulam(W1, q[j]), k=kr, gl=1.))
    return W
def brzeg(i): c = os_[i]; b = BK[tb.query(c)[1]]; ui = b-c; ui = ui-TJ[i]*np.dot(ui, TJ[i]); ui = jedn(ui); return c, c+ui*(RJ+.7), ui
# pętle, do których arkady atlasu nie sięgają (po prawej stronie i w miednicy): własne łuki w krezce
MI = list(range(5, len(os_)-4, 6)); poza = [i for i in MI if kd.query(brzeg(i)[1])[0] > dl_max*.72]; CI = []
for i in poza:
    if CI and i-CI[-1][-1] <= 12: CI[-1].append(i)
    else: CI.append([i])
NOWE_L = []; zr = AR+[e for e in T.L(J) if e['cz'] < 60 and id(e) not in prs and e not in AR]+[T.w('t-krezkowa-gorna')]
for L_ in CI:
    L_ = list(range(max(5, L_[0]-6), min(len(os_)-4, L_[-1]+7), 3)); X = [brzeg(i) for i in L_]; NOWE_L.append((np.array([x[1] for x in X]), np.array([x[2] for x in X]))); W = arkady(T, J, *NOWE_L[-1], zr, (.75, .5), 3.2, sl=2.2); AR += W; zr += W
print('łuki dla pętli bez dojścia:', len(CI), [round(float(dlg(x[0])[-1])) for x in NOWE_L]); AR = [e for e in AR if len(e['P']) > 2]; wie = np.vstack([e['P'][1:-1] for e in AR]); czyj = np.concatenate([[n]*(len(e['P'])-2) for n, e in enumerate(AR)]); kd = cKDTree(wie)
for i in range(5, len(os_)-4, 6):                                                      # co 12 mm wzdłuż jelita
    c = os_[i]; b = BK[tb.query(c)[1]]; ui = b-c; ui = ui-TJ[i]*np.dot(ui, TJ[i]); ui = jedn(ui); b = c+ui*(RJ+.7); dd, m = kd.query(b, k=24); koszt = dd+np.array([6.*zaj.get(int(x)//2, 0) for x in m]); j = int(koszt.argmin()); dd, m = dd[j], int(m[j])
    if dd > dl_max: continue
    zaj[m//2] = zaj.get(m//2, 0)+1; e = AR[czyj[m]]; st = wie[m]; w = np.cross(TJ[i], ui); RR = []
    for sg in (1, -1): O_ = np.array([c+(ui*np.cos(f)+sg*w*np.sin(f)+TJ[i]*.1*sg*f)*(RJ+.6) for f in np.radians([24, 48, 72, 96, 118])]); q, _, nn = JEL.naj(O_); ok = np.linalg.norm(q-O_, axis=1) < 5; RR.append(np.where(ok[:, None], q+nn*.5, O_))
    PROSTE.append((e, st, b, c, ui, TJ[i], RR, dd))
def slot(P, r, ro, ul):
    """nowa tętniczka prosta; najpierw zużywa miejsca po dawnych (rysowanych do innych pętli)"""
    P = gladz(krzywa(P, 2.8), .8)
    if wolny_slot: e = wolny_slot.pop(0); e['ro'], e['ul'] = ro, ul; e['zm'] |= {'od', 'os', 'i'}; e['i'] = JP; e['P'] = P; e['R'] = np.linspace(r[0], r[1], len(P)); return e
    return T.dodaj(JP, P, r, ro, ul=ul, k=2.8)
for n_p, (e, st, b, c, ui, tj, RR, dd) in enumerate(PROSTE):                                # co szósta tętniczka od razu, reszta dopiero w zbliżeniu (pole blisko)
    u = T.ulam(e, st); st = T.pkt(e, u); sr = st*.5+b*.5+ui*min(4, dd*.16)+A(0, -min(3., dd*.08), 0); W = slot(np.vstack([st, sr, b, RR[0]]), (.44, .34), e, u); j = T.ulam(W, b); W['blisko'] = n_p % 6 != 0; W['rzad'] = n_p; slot(np.vstack([T.pkt(W, j), RR[1]]), (.38, .33), W, j)
print('tętniczki proste', len(PROSTE), 'pętli bez dojścia', len(range(5, len(os_)-4, 6))-len(PROSTE), 'zostało dawnych', len(wolny_slot), 'promień jelita', round(RJ, 1))
J = 'z-jelita-czczego-i-kretego'; pr = [e for e in Z.L(J) if e.get('p') == 4 and not Z.dzieci(e) and e['R'][0] < .6]; prs = {id(e) for e in pr}; AR = [e for e in Z.L(J) if id(e) not in prs and e.get('p', 0) >= 3 and e['R'][0] < 1.]; zr = [e for e in Z.L(J) if id(e) not in prs]+[Z.w('z-krezkowa-gorna')]
for X in NOWE_L: W = arkady(Z, J, *X, zr, (1., .7), 3.2, sl=2.2, przes=A(1.2, -1.2, 1.2)); AR += W; zr += W
AR = [e for e in AR if len(e['P']) > 2]; wie = np.vstack([e['P'][1:-1] for e in AR]); czyj = np.concatenate([[n]*(len(e['P'])-2) for n, e in enumerate(AR)]); kd = cKDTree(wie); sl_z = list(pr)
for n, (e0, st0, b, c, ui, tj, RR, dd0) in enumerate(PROSTE):
    if n % 2 and dd0 > 16: continue
    s_ = tj*1.3; dd, m = kd.query(st0+s_); 
    if dd > 14: continue
    e = AR[czyj[m]]; u = Z.ulam(e, wie[m]); st = Z.pkt(e, u); P = np.vstack([st, st*.5+(b+s_)*.5+ui*min(4, dd0*.16)+A(0, -min(3., dd0*.08)-.4, 0), b+s_+ui*.4, RR[n % 2]+s_]); P = gladz(krzywa(P, 2.8), .8)
    if sl_z: x = sl_z.pop(0); x['blisko'] = n % 6 != 0; x['rzad'] = n; x['ro'], x['ul'] = e, u; x['zm'] |= {'od', 'os'}; x['P'] = P; x['R'] = np.linspace(.62, .5, len(P))
    else: Z.dodaj(J, P, (.62, .5), e, ul=u, k=2.8, blisko=n % 6 != 0, rzad=n)
for U, S_ in ((T, wolny_slot), (Z, sl_z)):                                               # reszta dawnych końcówek: krótkie kikuty w krezce zamiast gałązek do nieistniejących pętli
    for e in S_: e['P'] = e['P'][:3]; e['R'] = e['R'][:3]; e['zm'].add('os')
    print('nieużyte', U.u, len(S_))
# ———————————————————————————————————————————————— JELITO GRUBE
KO = 't-kretniczo-okreznicza'
for U, a in ((T, 't'), (Z, 'z')):
    KO = a+'-kretniczo-okreznicza'; e = U.w(KO, 1); g2 = U.w(KO, 2); n = U.podziel(e, g2['ul'], KO+'--g-okreznicza', 1); U.nowe_id(KO, range(100, 104), KO+'--g-okreznicza'); U.nowe_id(KO, (2,), KO+'--g-jelita-kretego'); U.nowe_id(KO, (4, 8, 9), KO+'--g-katnicza-tylna'); U.nowe_id(KO, (5, 6, 7), KO+'--g-katnicza-przednia')
    for i, cz_, m, gl, dr in ((a+'-okreznicza-prawa', 3, (3, 4), ('--g-wstepujaca', '--g-zstepujaca'), 100), (a+'-okreznicza-lewa', 3, (3, 4), ('--g-wstepujaca', '--g-zstepujaca'), 100), (a+'-okreznicza-srodkowa', 2, (2,), ('--g-lewa', '--g-prawa'), 100)):
        e = U.w(i, 1); g3 = U.w(i, cz_); n = U.podziel(e, g3['ul'], i+gl[0], 1); U.nowe_id(i, m, i+gl[1])
        for x in list(U.L(i)):
            y = x
            while y['i'] == i and y['ro'] is not None and y is not e: y = y['ro']
            if x is not e and x['cz'] < 100: x['i'] = i+gl[0]; x['zm'].add('i')
        for _ in range(4):
            for x in list(U.L(i)):
                if x is not e and x['ro'] is not None and x['ro']['i'] != i: x['i'] = x['ro']['i']; x['zm'].add('i')
    G_ = [x for x in U.E if (x['i'].startswith(KO) or x['i'].startswith(a+'-okreznicza-')) and x.get('p') == 4]; U.dociagnij([x for x in G_ if '-lewa--g-zstep' in x['i']], OE, .4 if a == 't' else .8, 20., .3, .6); G_ = [x for x in G_ if '-lewa--g-zstep' not in x['i']]; U.dociagnij(G_, OKR, .4 if a == 't' else .8, 20., .3, .6, 'okrężnica '+a)
    U.dociagnij(U.L(KO+'--g-katnicza-przednia')+U.L(KO+'--g-katnicza-tylna'), OKR, .5, 14., .45, .7, 'kątnica '+a)
    E_ = U.L('tt-esicze' if a == 't' else 'z-esicze'); U.dociagnij([x for x in E_ if x.get('p') == 4], ESI, .4 if a == 't' else .8, 24., .2, .5, 'esica '+a); wyrostek(U, a)
# esica: łuk wzdłuż brzegu krezkowego i gałązki na obie ściany tam, gdzie arkady atlasu nie sięgają
g_ = np.load(T3+'/cache/pok_gr_osie.npz'); EP, ew = g_['P'], g_['w']; TE = np.gradient(gf(EP, 4, axis=0), axis=0); TE /= np.linalg.norm(TE, axis=1)[:, None]; KE = ob('p-krezka-okreznicy-esowatej'); ESW = ob('p-okreznica-esowata'); I_e = np.arange(int(ew[5])+8, int(ew[6])-4, 7); cE = EP[I_e]; q, _, _ = KE.naj(cE); uE = q-cE; uE -= TE[I_e]*np.einsum('ij,ij->i', uE, TE[I_e])[:, None]; uE /= np.maximum(np.linalg.norm(uE, axis=1), 1e-6)[:, None]; uE = gf(uE, 2, axis=0); uE /= np.linalg.norm(uE, axis=1)[:, None]
_s = ESW.naj(cE+uE*14)[0]; rE = np.clip(np.einsum('ij,ij->i', _s-cE, uE), 7, 24); bE = cE+uE*(rE+.6)[:, None]
for U, i, a in ((T, 'tt-esicze', 't'), (Z, 'z-esicze', 'z')):
    zr = [e for e in U.L(i) if e['cz'] < 60]+[e for e in U.L(a+'-odbytnicza-gorna') if e['cz'] in (1, 16)]; W = arkady(U, i, bE, uE, zr, (.95, .7) if a == 't' else (1.3, 1.), 3.4, L_ods=9.+(a == 'z')*1.5, sl=1.6, przes=0 if a == 't' else A(0, -.8, .8), dl_l=95.); w3 = np.vstack([e['P'] for e in W]); w4 = np.concatenate([[n]*len(e['P']) for n, e in enumerate(W)])
    for n in range(1, len(bE)-1, 2):
        k = int(np.linalg.norm(w3-bE[n], axis=1).argmin()); e = W[w4[k]]; st = w3[k]; bk_ = np.cross(TE[I_e[n]], uE[n]); G = U.dodaj(i, np.vstack([st, st*.4+bE[n]*.6, chod(ESW, bE[n], bk_-uE[n]*.25, 25, .45+.35*(a == 'z'), faza=n)]), (.52, .36) if a == 't' else (.72, .5), e, k=2.8); U.dodaj(i, chod(ESW, bE[n], -bk_-uE[n]*.25, 23, .45+.35*(a == 'z'), faza=n+3), (.46, .36) if a == 't' else (.62, .48), G, ul=U.ulam(G, bE[n]), k=2.8)
# żyły zaotrzewnowe jelit (zespolenia z żż. nerkowymi i jądrowymi)
def blisko(U, wzor, p): c = [(np.linalg.norm(e['P']-p, axis=1).min(), n) for n, e in enumerate(U.E) if e['i'] in wzor and len(e['P']) > 4]; return U.E[min(c)[1]] if c else None
CEL = ('z-nerkowa-prawa', 'z-nerkowa-lewa', 'z-nerkowa', 'z-jadrowa', 'z-jadrowa-lewa', 'z-jadrowa-prawa', 'z-jajnikowa', 'z-jadrowa--l', 'z-torebkowe'); print('cele zaotrzewnowe', sorted({e['i'] for e in Z.E if 'nerk' in e['i'] or 'jadr' in e['i'] or 'jajn' in e['i']}))
CEL = tuple({e['i'] for e in Z.E if ('nerkow' in e['i'] or 'jadrow' in e['i'] or 'splot-wiciowaty' in e['i']) and e['i'][:2] == 'z-'})
ile = 0
for n, (S_, c) in enumerate(((OKR, (-78, -88, 965)), (OKR, (-78, -88, 995)), (OKR, (-76, -90, 940)), (OKR, (82, -86, 990)), (OKR, (80, -86, 955)), (OKR, (82, -88, 1015)), (DW, (-58, -98, 1035)), (DW, (-55, -100, 1010)), (DW, (-20, -112, 992)))):
    q, _, nn = S_.naj(A(*c)); K = q[0]+nn[0]*.8; e = blisko(Z, CEL, K); 
    if e is None: continue
    u = Z.ulam(e, K); st = Z.pkt(e, u); 
    if np.linalg.norm(st-K) > 62: continue
    ml = st*.5+K*.5+A(0, 3, 0); W = Z.dodaj('z-zaotrzewnowe-jelit', np.vstack([st, st*.75+K*.25+A(0, 2.5, 3), ml, K+A(0, 2, 0), chod(S_, K, (0, -.3, 1 if n % 2 else -1), 12, .8)]), (.62, .55, .42), e, p=4, ul=u); W['widok'] = [160, 5]; ile += 1
    a_ = Z.pkt(W, .6); Z.dodaj('z-zaotrzewnowe-jelit', chod(S_, a_*.3+K*.7, (0, .1, -1 if n % 2 else 1), 12, .8), (.5, .4), W, ul=.75)
print('zaotrzewnowe', ile)
# ———————————————————————————————————————————————— ODBYTNICA
for U, L in ((T, ('t-odbytnicza-gorna', 't-odbytnicza-srodkowa', 't-odbytnicza-dolna')), (Z, ('z-odbytnicza-gorna', 'z-odbytnicze-srodkowe', 'z-odbytnicze-dolne', 'z-splot-odbytniczy'))):
    for i in L:
        X = U.L(i)
        if i.endswith('gorna'): pien = [x for x in X if x['cz'] in (1, 9)]; U.dociagnij(pien, ODB, .6, 10., .45, .7, i+' pień'); X = [x for x in X if x['cz'] not in (1, 9, 16)]
        U.dociagnij(X, ODB, .45 if U is T else .8, 22., .15 if 'splot' in i else .35, .45 if 'splot' in i else .75, i)
e = T.w('t-krzyzowa-posrodkowa'); 
for n, z in enumerate((858, 846, 834, 822)):                                              # drobne gałązki trzewne przed kością krzyżową do tylnej ściany odbytnicy
    u = float(np.interp(-z, -e['P'][:, 2], dlg(e['P'])/dlg(e['P'])[-1])); s = T.pkt(e, u); q, d, nn = ODB.naj(s+A(2.5*(-1)**n, -4, -3))
    if d[0] < 30: T.dodaj('t-krzyzowa-posrodkowa--gg-odbytnicze', np.vstack([s, s*.5+q[0]*.5+A(1.5*(-1)**n, 0, -1), chod(ODB, q[0], (.7*(-1)**n, -.2, -.7), 12, .45, krok=2., faza=n)]), (.5, .34), e, ul=u, k=2.)
