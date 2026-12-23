"""Co świeci przy narządzie (wykonuje naczynia.py na końcu): zostają tylko naczynia, które do narządu dochodzą, i ich droga do aorty, serca albo pnia ż. wrotnej.
Pień idący dalej jest dzielony za ostatnią potrzebną gałęzią (to samo id, nowa część), a dalszy ciąg przy tym narządzie ukryty. Wynik: NACZ_ORG[narząd][t|z] dostaje napis „-id|strona|cz,cz;…” (ukryte) i „~…” (dopiero w zbliżeniu)."""
import builtins; id, len, max, min, any, all = (getattr(builtins, x) for x in ("id", "len", "max", "min", "any", "all"))       # wcześniejsze pliki nadpisują nazwy
PNIE = ('aorta-wstepujaca', 'pien-plucny', 'luk-aorty', 'aorta-piersiowa', 'aorta-brzuszna', 'z-glowna-dolna', 'z-glowna-gorna', 'z-wrotna'); _sc = {}; WATR = ('z-watrobowe', 'z-wrotna--g-prawa', 'z-wrotna--g-lewa')
_d = json.load(open(T3+'/dane3d_pok.json')); _oD, _dZ = {}, {}
def _spis(n, od=None): _oD[n['id']] = od; _dZ[n['id']] = [c['id'] for c in n.get('c', [])]; [_spis(c, n['id']) for c in n.get('c', [])]
_spis(json.load(open(T3+'/mapa_pok.json'))['drzewo']); _BR, _RB = {}, {}
for b in _d['b']:
    if not b.get('lt') and b.get('bar') not in ('jama', 'obszar') or b.get('org'): _BR.setdefault(b['i'], set()).add(b.get('ob', b['i']))
for b in _d['b']+_d['e']+_d['pk']:
    k = b.get('rod') if 'pak' in b and b.get('lt') else b.get('rb')
    if isinstance(k, int) and k >= 0: _RB.setdefault(b['i'], set()).add(_d['b'][k].get('ob', _d['b'][k]['i']))
def _bryly(i):
    pot = lambda i: [i]+[x for c in _dZ[i] for x in pot(c)]; w = lambda L: {o for x in L for o in (*_BR.get(x, ()), *(_RB.get(x, ()) if x not in _BR else ()))}; W = w([i]) or w(pot(i)); o = _oD[i]
    while not W and o and _oD[o]: W = w([o]) or w(pot(o)); o = _oD[o]
    return tuple(sorted(x for x in W if any(q['id'] == x for q in O)))
# krezki, sieci, więzadła i okolice: naczynia biegną w nich do sąsiedniego narządu, więc jego ściana też się liczy
_b1 = _bryly
def _bryly(i): return tuple(sorted({*_b1(i), *(x for j in DODAJ.get(i, '').split() if j in _oD for x in _b1(j))}))
def odleglosc(k, P):
    """odległość punktów od narządu (0 = w środku); dalekie punkty tylko w przybliżeniu"""
    if k not in _sc: S = ob(*k); t = S.m.triangles; _sc[k] = (S, cKDTree(np.vstack([S.m.vertices, t.mean(1)])), float(np.percentile(S.m.edges_unique_length, 98)), S.m.bounds)
    S, kd, bok, B = _sc[k]; P = np.atleast_2d(P); d = kd.query(P)[0]; wsr = ((P > B[0]-3)&(P < B[1]+3)).all(1); J = np.where(wsr&(d < max(bok, 4)+4) | wsr&(d < 60)&(len(k) < 4))[0]
    if len(J):
        q, dd, n = S.naj(P[J]); w = np.einsum('ij,ij->i', P[J]-q, n) < 0
        if S.m.is_watertight and w.any(): w[w] = S.m.contains(P[J][w])
        elif w.any(): w &= dd < 12
        d[J] = np.where(w, 0, dd)
    return d
_pam = {}
def _odl(k, zb, X):
    """odległości z pamięcią (klucz: narząd i niezmieniona oś)"""
    M = _pam.setdefault(k, {}); br = [n for n, e in enumerate(zb) if id(e) not in M or M[id(e)][0] is not e['P']]
    if br:
        D = odleglosc(k, np.vstack([X[n] for n in br])); a = 0
        for n in br: M[id(zb[n])] = (zb[n]['P'], D[a:a+len(X[n])]); a += len(X[n])
    return np.concatenate([M[id(e)][1] for e in zb])
def swieci(U, ids):
    """to, co silnik pokazałby bez list: (naczynia narządu, droga)"""
    zb = [e for e in U.E if e['i'] in ids]; dr = []; wid = {id(e) for e in zb}; st = list(zb)
    if U is Z and any(e['i'].startswith(('z-wrotna', 'z-krezkowa', 'z-sledz', 'z-zolad', 'z-jelita', 'z-okrezn', 'z-kretn', 'z-esicz', 'z-odbytnicza-gorna', 'z-pecherz', 'z-tdg', 'z-trzust', 'z-sl--', 'z-km-', 'z-wyrost', 'z-przedod', 'z-przypep')) for e in zb): st += [e for e in U.E if e['i'] in WATR]
    for e in st:
        while e is not None:
            if id(e) not in wid: wid.add(id(e)); dr.append(e)
            e = e['ro']
    return zb, dr
def potrzebne(U, ids, k, glowne=()):
    """{id(e): ułamek osi, do którego naczynie jest potrzebne}; None = nie świeci"""
    zb, dr = swieci(U, ids); W = zb+dr; nr = {id(e): n for n, e in enumerate(W)}; wz = {id(e) for e in zb}; X = [rowno(e['P'], 1.) for e in zb]; gr = np.r_[0, np.cumsum([len(x) for x in X])]
    if not zb: return {}, W
    XA = np.vstack(X); D = _odl(k, zb, X); dz = {}; [dz.setdefault(id(e['ro']), []).append(e) for e in W if e['ro'] is not None]; watroba = any(i in ids for i in WATR); kont, lacz = {}, {}; N = np.repeat(np.arange(len(zb)), np.diff(gr)); kd = cKDTree(XA)
    for n, e in enumerate(zb):
        d = D[gr[n]:gr[n+1]]-e['R'][-1]; J = np.where(d <= 1.7)[0]; kont[id(e)] = float(J[-1]/max(len(d)-1, 1)) if len(J) else 0.
        if U is Z and not watroba and e['i'] in WATR: kont[id(e)] = 0.
        q = e['P'][-1]; lacz[id(e)] = {id(zb[N[j]]): float((j-gr[N[j]])/max(gr[N[j]+1]-gr[N[j]]-1, 1)) for j in kd.query_ball_point(q, 1.4+min(e['R'][-1], 2.5)) if N[j] != n and np.linalg.norm(XA[j]-q) <= 1.4+zb[N[j]]['R'].mean() and zb[N[j]] is not e['ro'] and zb[N[j]]['ro'] is not e}
    kol = sorted(W, key=U.gl, reverse=True); zle = set(); okr = {id(e): dlg(e['P'])[-1] for e in W}
    for _o in range(6):
        f = {id(e): 0. if id(e) in zle or id(e) not in wz else 1. for e in W}
        for _ in range(12):
            nowe = {}
            for e in kol:
                i = id(e); m = max([c['ul'] for c in dz.get(i, []) if nowe.get(id(c), f[id(c)]) > 0], default=0.)
                if i in zle: nowe[i] = 0.; continue
                if i in wz:
                    m = max(m, kont[i])
                    if m < 1 and any(f.get(j, 0) > 0 and f[j]*okr[j] >= u*okr[j]-.6 for j, u in lacz[i].items()): m = 1.
                if e['i'] in PNIE: m = 1. if m > 0 else 0.
                nowe[i] = m
            if nowe == f: break
            f = nowe
        # pętla naczyń, które tylko trzymają się nawzajem, bez kontaktu z narządem: nie świeci
        ok = {id(e) for e in zb if kont[id(e)] > 0 and f[id(e)] > 0}
        for _ in range(60):
            n0 = len(ok); ok |= {id(e['ro']) for e in W if id(e) in ok and e['ro'] is not None}|{i for i in f if f[i] > 0 and i in lacz and any(j in ok for j in lacz[i])}
            if len(ok) == n0: break
        nz = {i for i in f if f[i] > 0 and i not in ok}
        if not nz: break
        zle |= nz
    return f, W
def tnij_w(U, e, u):
    """dzieli e w ułamku u (dokładnie w tym punkcie); dalszy ciąg = nowa część tego samego id"""
    P, R = e['P'], e['R']; d = dlg(P); x = u*d[-1]; j = int(np.searchsorted(d, x)); p = U.pkt(e, u); r = float(np.interp(x, d, R)); L = d[-1]; A_ = np.vstack([P[:j][d[:j] < x-.3], p]); B_ = np.vstack([p, P[j:][d[j:] > x+.3]]); RA = np.r_[R[:j][d[:j] < x-.3], r]; RB_ = np.r_[r, R[j:][d[j:] > x+.3]]
    if len(A_) < 2 or len(B_) < 2: return None
    n = dict(i=e['i'], s=e['s'], cz=1+max(q['cz'] for q in U.E if q['i'] == e['i'] and q['s'] == e['s']), P=B_, R=RB_, ro=e, ul=1., p=e.get('p', 3), z0=None, zm=set(), **{k: e[k] for k in ('plec', 'w_kosci', 'kol') if e.get(k) is not None})
    for c in U.dzieci(e):
        t = c['ul']*L; c['zm'].add('od')
        if t > x+.05: c['ro'], c['ul'] = n, (t-x)/(L-x)
        else: c['ul'] = min(1., t/x)
    U.E.append(n); e['P'], e['R'] = A_, RA; e['zm'].add('os'); return n
_LI = {(org, U.u): list(dict.fromkeys((q.get(U.u) or [])+NACZ_ORG.get(org, {}).get(U.u, []))) for org, q in _d['nacz'].items() for U in (T, Z)}; PUSTE, BEZ_CIECIA = [], []
def przebieg(co):
    for U in (T, Z):
        PAM = {}
        for (org, u), ids in _LI.items():
            if u != U.u or not ids: continue
            k = _bryly(org)
            if not k: BEZ_CIECIA.append((org, u)); continue
            kl = (k, tuple(ids))
            if kl not in PAM: PAM[kl] = potrzebne(U, ids, k)
            co(U, org, ids, *PAM[kl])
_t1 = time.time(); _c, _mx = {}, {}; _skr = 0
def _zbierz(U, org, ids, f, W):
    for e in W:
        x = f.get(id(e), 0); _mx[id(e)] = max(_mx.get(id(e), 0), x)
        if 0 < x < 1 and (1-x)*dlg(e["P"])[-1] > .9: _c.setdefault((U.u, id(e)), (U, e, []))[2].append(x*dlg(e['P'])[-1])
# każda gałąź zaczyna się na osi rodzica
def _osie():
    for U in (T, Z):
        for e in sorted(U.E, key=U.gl):
            if e['ro'] is None: continue
            o = np.linalg.norm(U.pkt(e['ro'], e['ul'])-e['P'][0])
            if o > .6:
                u = U.ulam(e['ro'], e['P'][0]); d = U.pkt(e['ro'], u)-e['P'][0]
                if np.linalg.norm(d) < min(o-.2, 3 if o < 25 else 6): e['ul'] = u; e['zm'].add('od')
                else: d = U.pkt(e['ro'], e['ul'])-e['P'][0]
                if .3 < np.linalg.norm(d) < 20: v = dlg(e['P'])/max(dlg(e['P'])[-1], 1e-6); U.ksztalt(e, e['P']+d*np.clip(1-v*1.6, 0, 1)[:, None])

_osie()
# gałązka dochodząca: naczynie z listy (pole nacz), które kończy się tuż obok narządu (do 14 mm), dostaje krótkie dojście do jego ściany
_doj = {}
def _dojscia(U, org, ids, f, W):
    k = _bryly(org); zyje = {(e['i'], e['s']) for e in W if f.get(id(e), 0) > 0}; gl = _d['nacz'][org].get(U.u) or []
    for i in gl:
        if any(z[0] == i for z in zyje): continue
        for st in sorted({e['s'] for e in U.L(i)}):
            if (k, U.u, i, st) in _doj: continue
            best = None
            for e in U.L(i, st):
                Q = rowno(e['P'], 1.); D = odleglosc(k, Q); n = int((D+np.abs(np.linspace(0, 1, len(D))-.7)*2).argmin())
                if best is None or D[n] < best[0]: best = (D[n], e, n/(len(Q)-1), Q[n])
            _doj[k, U.u, i, st] = best[0]
            if best[0] <= 14: _DOD.append((U, i, st, best, k, org))
_DOD = []; przebieg(_dojscia)
for U, i, st, (dd, e, u, p), k, org in _DOD:
    q, _, n = _sc[k][0].naj(p); q, n = q[0], n[0]; h = np.cross(q-p, U.kier(e, u)); b = U.kier(e, u)*min(2.5, dd*.3)
    U.dodaj(i, [p, p*.62+q*.38+b, q*.85+p*.15+b*.5, q-n*1.2], (.5, .34) if U is T else (.66, .46), e, st=st, ul=u, k=1.6, p=4)
print('dojścia', len(_DOD), [(o, i, s, round(float(b[0]), 1)) for _, i, s, b, _, o in _DOD])
_n = 0
def _podziel_wszystko():
    global _n, _skr
    _c.clear(); _mx.clear(); przebieg(_zbierz); n0 = _n+_skr
    for (u, _), (U, e, L) in _c.items():
        L = sorted(L); G = [[L[0]]]
        if _mx[id(e)] < 1 and (e['z0'] is None or e.get('p') == 4) and not any(c['ul']*dlg(e['P'])[-1] > L[-1]+.6 for c in U.dzieci(e)):       # gałązka wystająca poza narząd: kończy się na jego ścianie
            d = dlg(e['P']); x = L[-1]; p = U.pkt(e, x/d[-1]); m = d < x-.3; r = float(np.interp(x, d, e['R']))
            if m.sum() >= 1:
                for c in U.dzieci(e): c['ul'] = min(1., c['ul']*d[-1]/x); c['zm'].add('od')
                e['P'], e['R'] = np.vstack([e['P'][m], p]), np.r_[e['R'][m], r]; e['zm'].add('os'); L = [y for y in L if y < x-.5]; _skr += 1
                if not L: continue
                G = [[L[0]]]
        for x in L[1:]: (G[-1].append(x) if x-G[-1][0] < .5 else G.append([x]))
        y = e; pocz = 0.; cal = dlg(e['P'])[-1]
        for g in G:
            x = max(g); q = tnij_w(U, y, (x-pocz)/(cal-pocz)) if x-pocz > .4 and cal-x > .4 else None
            if q is not None: y, pocz = q, x; _n += 1
    return _n+_skr-n0
for _k in range(4):
    if not _podziel_wszystko(): break
_osie()
print('do podziału', len(_c), 'cięć', _n, 'skrócone gałązki', _skr, round(time.time()-_t1, 1), 's'); BEZ_CIECIA.clear()
def _spakuj(L):
    G = {}
    for e in L: G.setdefault((e['i'], e['s']), []).append(e['cz'])
    return ';'.join(f"{i}|{s}|{','.join(map(str, sorted(c)))}" for (i, s), c in sorted(G.items()))
def _wpisz(U, org, ids, f, W):
    zyje = {e['i'] for e in W if f.get(id(e), 0) > 0}; nic = [i for i in ids if i not in zyje]
    if nic: PUSTE.append((org, U.u, nic))
    if len(nic) == len(ids): return
    H = [e for e in W if f.get(id(e), 0) <= 0]; q = NACZ_ORG.setdefault(org, {}).setdefault(U.u, []); q[:] = [x for x in q if x[0] not in '-~' and x not in nic]
    if H: q.append('-'+_spakuj(H))
    # jelito cienkie: na początku pnie, łuki i pojedyncze tętniczki proste, żeby było widać jelito; reszta po przybliżeniu
    B = [e for e in W if f.get(id(e), 0) > 0 and (org == 'p-jelito-czcze' and e.get('blisko') or org in ('p-jelito-cienkie', 'p-jelito-krete', 'p-krezka-jelita') and e.get('p') == 4 and e['i'] in ('tt-jelita-czczego-i-kretego', 'z-jelita-czczego-i-kretego', 'tt-jelitowe-krotkie') and (e.get('rzad') is None and not (e['ro'] is not None and e['ro'].get('rzad') is not None) or (e.get('rzad') or 0) % 12 != 0))]
    if B: q.append('~'+_spakuj(B))
przebieg(_wpisz); print('bez brył', sorted(set(BEZ_CIECIA))); print('na liście, a nie dochodzą (najbliżej, mm):')
for org, u, L in PUSTE: U = T if u == 't' else Z; print('  ', org, u, *(f"{i}:{min(odleglosc(_bryly(org), rowno(e['P'], 2.)).min() for e in U.L(i)):.0f}" for i in L if U.L(i)))
print('cięcie', round(time.time()-_t1, 1), 's')
