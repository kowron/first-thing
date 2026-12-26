"""Naczynia głowy i szyi: zęby, dziąsła, ślinianki, język, podniebienie, migdałek, gardło, przełyk (wykonuje naczynia.py)."""
import pickle
sys.path.insert(0, T3+'/odd_src'); ZB = pickle.load(open(T3+'/cache/pok_zb_zeby.pkl', 'rb')); SLN = pickle.load(open(T3+'/cache/pok_zb_slin.pkl', 'rb')); PRZ = ob('p-przelyk')
def lustro(P, m): return np.asarray(P, float)*A(m, 1, 1)
def wierzcholki(k):
    """otwory wierzchołków korzeni zęba k (lewa strona): po jednym punkcie na każdy korzeń + kierunek w głąb korzenia"""
    v = np.asarray(ZB[k]['r'][0], float); kor = np.asarray(ZB[k]['k'][0], float).mean(0); a = jedn(v.mean(0)-kor); a = a if a[2]*(1 if k[0] == 'g' else -1) > 0 else -a; h = v@a; L = np.ptp(h); W = []; I = np.argsort(-h)
    for i in I:
        if h[i] < h.max()-L*.33: break
        if all(np.linalg.norm((v[i]-w)-a*np.dot(v[i]-w, a)) > 3.1 for w in W):
            s = np.linalg.norm(v-v[i], axis=1) < 1.6
            if h[i] >= h[s].max()-1e-6 and len(W) < 3: W.append(v[i])
    return [(w, -a) for w in W]
STALE = {'g': ['gm3', 'gm2', 'gm1', 'gp2', 'gp1', 'gc', 'gi2', 'gi1'], 'd': ['dm3', 'dm2', 'dm1', 'dp2', 'dp1', 'dc', 'di2', 'di1']}; WI = {k: wierzcholki(k) for q in STALE.values() for k in q}; print('korzenie', {k: len(w) for k, w in WI.items()})
def zebowe(U, i, cz_osi, nid, czs, zeby, r, st, d, przes=0., miedzy=True):
    """od naczynia biegnącego w kości: gałązka do każdego otworu wierzchołka i między zęby do brzegu dziąsła"""
    e = U.w(i, cz_osi, st); m = 1 if st == 'L' else -1; sl = [x for x in U.L(i, st) if x['cz'] in czs]; 
    def daj(P, r_, u):
        if sl: x = sl.pop(0); x['ro'], x['ul'] = e, u; U.ksztalt(x, gladz(krzywa(np.vstack([U.pkt(e, u), P]), 1.8), .7), None); x['R'] = np.linspace(r_[0], r_[1], len(x['P'])); x['zm'] |= {'od', 'i'}; x['i'] = nid; return x
        return U.dodaj(nid, np.vstack([U.pkt(e, u), P]), r_, e, st=st, ul=u, k=1.8, gl=.7)
    for k in zeby:
        for n, (w_, a) in enumerate(WI[k]):
            p = lustro(w_, m)+A(przes*m, przes, 0); a = lustro(a, m); Q = rowno(e['P'], .6); c = np.linalg.norm(Q-(p-a*3), axis=1)+np.maximum(0, (Q[:, 2]-p[2])*(-1 if k[0] == 'g' else 1))*2.; u = float(np.clip(c.argmin()/(len(Q)-1)-.02, .03, .985)); s = U.pkt(e, u); daj([s*.55+(p-a*2.4)*.45+A(0, 0, .8*d), p-a*1.6, p+a*.6, p+a*4.5], r, u)
    if miedzy:
        for a_, b_ in zip(zeby[:-1], zeby[1:]):
            q = lustro((np.asarray(ZB[a_]['o'], float)+np.asarray(ZB[b_]['o'], float))/2, m); w_ = lustro((WI[a_][0][0]+WI[b_][0][0])/2, m); Q = rowno(e['P'], .6); u = float(np.clip(np.linalg.norm(Q-w_, axis=1).argmin()/(len(Q)-1), .03, .985)); s = U.pkt(e, u); U.dodaj(nid, [s, w_*.7+s*.3, w_*.35+q*.65+A(przes, 0, 0), q+A(0, -.4, 0)], (r[0]*.9, r[1]*.85), e, st=st, ul=u, k=2., gl=.7)
for st in 'LP':
    zebowe(T, 't-zebodolowa-dolna', 0, 't-zebodolowa-dolna--gg-zebowe', (), STALE['d'], (.4, .3), st, 1); zebowe(T, 't-zebodolowa-gorna-tylna', 0, 't-zebodolowa-gorna-tylna--gg-zebowe', range(2, 8), STALE['g'][:5], (.4, .3), st, -1); zebowe(T, 'tt-zebodolowe-gorne-przednie', 1, 'tt-zebodolowe-gorne-przednie--gg-zebowe', range(2, 5), STALE['g'][5:], (.38, .3), st, -1)
    zebowe(Z, 'z-zebodolowa-dolna', 0, 'z-zebodolowa-dolna', range(1, 10), STALE['d'], (.42, .34), st, 1, .5, False); zebowe(Z, 'z-zebodolowe-gorne', 1, 'z-zebodolowe-gorne', range(10, 16), STALE['g'][:5], (.42, .34), st, -1, .5, False); zebowe(Z, 'z-zebodolowe-gorne', 2, 'z-zebodolowe-gorne', range(20, 23), STALE['g'][5:], (.42, .34), st, -1, .5, False)
# ——— ślinianki
def odbij(S, m): return Sc(S[0]*A(m, 1, 1), S[1][:, ::m], zlacz=False)
GPU = {st: odbij(tuple(map(np.asarray, SLN['pu_przyuszna'])), m) for st, m in (('L', 1), ('P', -1))}; GPO = {st: odbij(tuple(map(np.asarray, SLN['po_podszczekowa'])), m) for st, m in (('L', 1), ('P', -1))}; GPJ = {st: odbij(tuple(map(np.asarray, SLN['po_podjezykowa'])), m) for st, m in (('L', 1), ('P', -1))}
def do_gruczolu(U, rodz, S, nid, n, r, st, zakres=(.02, .98), gleb=3., ods=.12, p=4):
    """n gałązek od naczynia rodz do gruczołu S: równomiernie na odcinku, który jest najbliżej"""
    Q = rowno(rodz['P'], .8); d = S.odl(Q); x = np.linspace(0, 1, len(Q)); ok = (x > zakres[0])&(x < zakres[1])&(d < d[(x > zakres[0])&(x < zakres[1])].min()+7); I = np.where(ok)[0]; W = []
    for j, i in enumerate(np.linspace(0, len(I)-1, n+2)[1:-1].round().astype(int)):
        k = I[i]; s = Q[k]; q, _, nn = S.naj(s); c = S.m.vertices.mean(0); K = q[0]-nn[0]*gleb; t = jedn(np.cross(nn[0], (0, .3, 1)))*(-1)**j; G = U.dodaj(nid, [s, (s+q[0])/2+t*.6, K, K+t*4+jedn(c-K)*2.5, K+t*7+jedn(c-K)*6], r, rodz, st=st, p=p, ul=k/(len(Q)-1), k=2.); W.append(G); a_ = U.pkt(G, .6); U.dodaj(nid, [a_, a_-t*3+jedn(c-a_)*3, a_-t*6+jedn(c-a_)*6], (r[1]*1.05, r[1]*.85), G, st=st, ul=.6, k=2.)
    return W
for st in 'LP':
    G_ = GPO[st]; print(st, 'podszczękowa: twarzowa', G_.odl(T.w('t-twarzowa', 0, st)['P']).min().round(1), 'podbródkowa', G_.odl(T.w('t-podbrodkowa', 0, st)['P']).min().round(1), 'przyuszna', [GPU[st].odl(x['P'][-1:])[0].round(1) for x in T.L('gg-przyusznicze', st)], 'podjęzykowa', GPJ[st].odl(T.w('t-podjezykowa', 0, st)['P']).min().round(1))
    do_gruczolu(T, T.w('t-twarzowa', 0, st), G_, 't-twarzowa--gg-gruczolowe', 3, (.55, .36), st, (.02, .5)); do_gruczolu(T, T.w('t-podbrodkowa', 0, st), G_, 't-twarzowa--gg-gruczolowe', 1, (.5, .34), st, (.02, .5)); do_gruczolu(T, T.w('t-podjezykowa', 0, st), GPJ[st], 't-podjezykowa', 3, (.45, .32), st, gleb=1.5)
    do_gruczolu(Z, Z.w('z-podbrodkowa', 0, st), G_, 'z-podbrodkowa', 2, (.62, .42), st, (.02, .6)); do_gruczolu(Z, Z.w('z-podjezykowa', min(e['cz'] for e in Z.L('z-podjezykowa', st)), st), GPJ[st], 'z-podjezykowa', 2, (.55, .4), st, gleb=1.5)
    for U, i, r in ((T, 'gg-przyusznicze', (.4, .3)), (Z, 'z-przyusznicze', (.5, .36))):
        for n, e in enumerate([x for x in U.L(i, st) if x['cz'] < 5]):
            c = GPU[st].m.vertices.mean(0)
            for u, sg in ((.55, 1), (.78, -1)): s = U.pkt(e, u); k = U.kier(e, u); t = jedn(np.cross(k, (1, 0, 0)))*sg; q = [s, s+k*2.5+t*3, s+k*5+t*7]; U.dodaj(i, q if GPU[st].wewn(q[-1])[0] else [s, s+jedn(c-s)*4+t*2, s+jedn(c-s)*7+t*4], r, e, st=st, ul=u, k=2.)
# ——— język
JEZ = ob('p-jezyk')
for st, m in (('L', 1), ('P', -1)):
    T.dociagnij(T.L('gg-grzbietowe-jezyka', st), JEZ, -.6, 9., .4, .8, 'gg. grzbietowe '+st); Z.dociagnij(Z.L('z-grzbietowe-jezyka', st), JEZ, -.4, 9., .4, .8)
    for U, i, r in ((T, 't-gleboka-jezyka', (.45, .32)), (Z, 'z-gleboka-jezyka', (.55, .4))):
        e = U.w(i, min(x['cz'] for x in U.L(i, st)), st)
        for n, u in enumerate((.12, .28, .44, .6, .76, .9)):
            # łukowate gałązki w miąższu, na przemian ku grzbietowi i ku brzegowi, każda z boczną odnogą (żyły idą innym łukiem niż tętnice)
            s = U.pkt(e, u); bok = .62 if n % 2 else -.10; pw = (.34 if n % 2 else -.30)*(1 if U is T else -.8); L = 15.-(n % 3)*2.; x = np.linspace(0, L, 8); t_ = x/L; K = s+np.c_[m*(bok*x*t_+1.5*np.sin(t_*2.6+n)*(t_ > 0)*t_), pw*x+2.2*np.sin(t_*np.pi)*(-1)**n*(1 if U is T else .5), x*(1-.16*t_)]
            w_ = JEZ.wewn(K)&(JEZ.odl(K) > 1.2); w_[0] = True; j = int(np.argmin(w_)) if not w_.all() else len(K)
            if j > 2:
                G = U.dodaj(i, K[:j], (r[0], r[1]*.8), e, st=st, ul=u, k=1.8)
                for v, z_ in ((.45, 1), (.7, -1)):
                    a_ = U.pkt(G, v); kr = U.kier(G, v); b_ = jedn(np.cross(kr, A(m*.4, 1, .2)))*z_; Q = np.array([a_+kr*y*.75+b_*(y*.55+.05*y*y) for y in (0, 1.8, 3.6, 5.4)]); o_ = JEZ.wewn(Q)&(JEZ.odl(Q) > .9)
                    if o_[1:].all(): U.dodaj(i, Q, (r[1]*.9, r[1]*.65), G, st=st, ul=v, k=1.5)
    e = T.w('gg-grzbietowe-jezyka', 1, st)
    for cz_ in (1, 2, 3):
        e = T.w('gg-grzbietowe-jezyka', cz_, st); s = T.pkt(e, .72); T.dodaj('gg-grzbietowe-jezyka', chod(JEZ, s, (m*(1 if cz_ != 3 else -1), .5*(-1)**cz_, .2), 9, -.6, krok=1.8, faza=cz_), (.4, .3), e, st=st, ul=.72, k=1.8)
# ——— podniebienie, migdałek, gardło
PT, PM = ob('p-podniebienie-twarde'), ob('p-podniebienie-miekkie')
for st, m in (('L', 1), ('P', -1)):
    MG = ob('p-migdalek-podniebienny', s=st); e = T.w('t-podniebienna-wieksza', 0, st); T.dociagnij([x for x in T.L('t-podniebienna-wieksza', st) if x['cz']], PT, -.3, 6., .4, .8)
    for n, (u, k) in enumerate(((.3, (-m, -.5, 0)), (.38, (m, -.4, -.4)), (.55, (m, -.5, -.4)), (.74, (m, -.3, -.4)), (.82, (-m, .1, 0)))): s = T.pkt(e, u); q, d, nn = PT.naj(s); T.dodaj('t-podniebienna-wieksza', chod(PT, s, k, 9 if n in (0, 4) else 7, -.3 if PT.wewn(s)[0] else .3, krok=1.6, kret=.5, faza=n), (.42, .3), e, st=st, ul=u, k=1.8)
    # żyły podniebienne: z tętnicą podniebienną większą i zstępującą do splotu skrzydłowego
    s1, s2 = T.w('t-podniebienna-zstepujaca', 0, st)['P'], e['P']; X = np.vstack([s1, s2[1:]])+A(m*1.5, .8, .3); X = gladz(rowno(X, 2.2), 1.); sp = min(Z.L('z-splot-skrzydlowy', st), key=lambda x: np.linalg.norm(x['P']-X[0], axis=1).min()); u = Z.ulam(sp, X[0]); V = Z.dodaj('z-podniebienne', np.vstack([Z.pkt(sp, u), Z.pkt(sp, u)*.5+X[1]*.5, X[2:]]), (.85, .75, .45), sp, st=st, p=3, ul=u, k=2.2); V['widok'] = [20*m, -20]
    for n, x in enumerate([x for x in T.L('t-podniebienna-wieksza', st) if x['cz']][:6]):
        P = x['P']+A(.3*m, 1.0, 0); u = Z.ulam(V, P[0]); Z.dodaj('z-podniebienne', np.vstack([Z.pkt(V, u), P[1:]]), (.5, .36), V, st=st, ul=u, k=1.8)
    a_ = Z.pkt(V, .42); q, _, nn = PM.naj(a_+A(-4*m, 8, -6)); Z.dodaj('z-podniebienne', np.vstack([a_, a_*.5+q[0]*.5, chod(PM, q[0], (-.4*m, .8, -.4), 8, -.3, krok=1.8)]), (.55, .38), V, st=st, ul=.42, k=1.8)
    T.dociagnij(T.L('tt-podniebienne-mniejsze', st)+T.L('t-podniebienna-wstepujaca', st), PM, -.4, 11., .55, .92, 'podniebienie miękkie '+st)
    for i, cz_ in (('tt-podniebienne-mniejsze', 1), ('t-podniebienna-wstepujaca', 0)):
        e = T.w(i, cz_, st)
        for n, u in enumerate((.8, .93)): s = T.pkt(e, u); T.dodaj(i, chod(PM, s, (-.8*m, .3*(-1)**n, .5*(-1)**n), 8, -.3, krok=1.6, faza=n), (.4, .3), e, st=st, ul=u, k=1.6)
    if MG:
        T.dociagnij(T.L('g-migdalkowa', st), MG, -.8, 12., .5, .9, 'migdałek '+st); e = T.w('g-migdalkowa', 0, st)
        for n, u in enumerate((.72, .86)): s = T.pkt(e, u); q, _, nn = MG.naj(s); T.dodaj('g-migdalkowa', [s, q[0]-nn[0]*1.5, q[0]-nn[0]*3+A(-m*1.5, 2*(-1)**n, 2.5*(-1)**n)], (.42, .32), e, st=st, ul=u, k=1.5)
        c = MG.m.vertices.mean(0); e = min(T.L('gg-gardlowe', st), key=lambda x: np.linalg.norm(x['P'][-1]-c)); q, _, nn = MG.naj(e['P'][-1]); T.dodaj('gg-gardlowe', [e['P'][-1], (e['P'][-1]+q[0])/2, q[0]-nn[0]*2], (.4, .3), e, st=st, ul=1., k=1.5)
        e = Z.w('z-podniebienna-zewnetrzna', 0, st); u = Z.ulam(e, c); s = Z.pkt(e, u); print('ż. podniebienna zewn. – migdałek', st, np.linalg.norm(s-c).round(1))
        for n in (-1, 1): q, _, nn = MG.naj(s+A(0, 2.*n, 3.*n)); Z.dodaj('z-podniebienna-zewnetrzna', [s, (s+q[0])/2+A(0, n, n), q[0]-nn[0]*2.5], (.55, .4), e, st=st, ul=u, k=1.6)
GD_ = [ob(i, s=s_) for i in ('p-zwieracz-gorny', 'p-zwieracz-srodkowy', 'p-zwieracz-dolny') for s_ in 'LP']; ZW = Sc(np.vstack([x.m.vertices for x in GD_]), np.vstack([x.m.faces+sum(len(y.m.vertices) for y in GD_[:n]) for n, x in enumerate(GD_)]))
for st, m in (('L', 1), ('P', -1)):
    T.dociagnij([x for x in T.L('gg-gardlowe', st) if x['cz'] < 5], ZW, .4, 8., .35, .7, 'gg. gardłowe '+st); Z.dociagnij([x for x in Z.L('z-gardlowe', st) if x.get('p') == 4 or len(x['P']) < 12], ZW, .7, 7., .3, .7)
    for x in [x for x in T.L('gg-gardlowe', st) if x['cz'] < 5]:
        for u, sg in ((.6, 1), (.85, -1)): s = T.pkt(x, u); T.dodaj('gg-gardlowe', chod(ZW, s, (-.4*m, .5, .8*sg), 9, .4, krok=1.8, faza=u*9), (.38, .3), x, st=st, ul=u, k=1.8)
    # gałązka t. tarczowej górnej do dolnej części gardła (III 154) i przełyk szyjny: t. i ż. tarczowa dolna
    e = T.w('t-tarczowa-dolna', 0, st)
    for n, (u, L) in enumerate(((.88, 26), (.97, 20))): s = T.pkt(e, u); W = T.dodaj('t-tarczowa-dolna--gg-przelykowe', np.vstack([s, chod(PRZ, s, (-.1*m, .45*n, -1), L, .5, faza=n)]), (.55, .34), e, st=st, ul=u); a_ = T.pkt(W, .55); T.dodaj('t-tarczowa-dolna--gg-przelykowe', chod(PRZ, a_, (-m*.8, .3-n, -.6), 9, .5, krok=1.8), (.38, .3), W, st=st, ul=.55, k=1.8)
    e = Z.w('z-tarczowa-dolna', min(x['cz'] for x in Z.L('z-tarczowa-dolna', st)), st) if Z.L('z-tarczowa-dolna', st) else None
    if e is not None:
        Q = rowno(e['P'], .8); d = PRZ.odl(Q); k = int(d.argmin()); print('ż. tarczowa dolna – przełyk', st, d[k].round(1), Q[k].round())
        if d[k] < 26: s = Q[k]; q, _, nn = PRZ.naj(s); Z.dodaj('z-tarczowa-dolna--gg-przelykowe', np.vstack([s, s*.55+q[0]*.45+A(m*3, 0, 0), chod(PRZ, q[0], (-.2*m, .3, 1), 24, .8)]), (.75, .5), e, st=st, ul=k/(len(Q)-1))
T.dociagnij(T.L('gg-przelykowe'), PRZ, .5, 9., .4, .75, 'gg. przełykowe aorty'); Z.dociagnij(Z.L('z-przelykowe')+Z.L('z-nk--przelykowe')+Z.L('z-rg--przelykowe'), PRZ, .8, 13., .4, .75, 'żż. przełykowe')
def opisy_glowy(w):
    w(Z, 'z-podniebienne', 'z-splot-skrzydlowy', 'żż. podniebienne', None, '~Palatine veins', 'III 133', 'Z podniebienia twardego i miękkiego; towarzyszą t. podniebiennej większej i zstępującej i uchodzą do splotu skrzydłowego.', 'p-podniebienie =p-jama-ustna')
    w(Z, 'z-tarczowa-dolna--gg-przelykowe', 'z-tarczowa-dolna', 'dopływy z przełyku', None, '~Oesophageal tributaries of inferior thyroid vein', 'III 166', 'Z części szyjnej przełyku; tędy krew płynie do ż. ramienno-głowowej.', 'p-przelyk')
