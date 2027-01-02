"""Układ pokarmowy na człowieku 3D (wzór: lib/odd.py). Trzy wejścia: pok_dane/*.json (drzewo z opisami i unaczynieniem), pok/<region>.json (geometria), cialo/wyjscie/pok-*.json (siatki).
  python3 lib/pok.py sklej [region…]     – drzewo → mapa_pok.json; geometria → dane3d_pok.json (dla silnika). Czego regiony jeszcze nie dały, bierze z próbki (pok/_probka.json: narządy z bazy)
  python3 lib/pok.py drzewo              – samo drzewo (sekunda)
  python3 lib/pok.py sprawdz [region]    – drzewo (id, okolice, strony, Łacina Brzuszka), pole nacz (id naczyń istnieją, braki), geometria, paczki, limity
Drzewo regionu pok_dane/<region>.json: {"wezly":[węzeł, …]} – węzeł o id z korzenia (_korzen.json) uzupełnia go i dokłada dzieci w `c`; węzeł nowy leżący na wierzchu listy potrzebuje pola `od` (id rodzica). Przyjmuję też {"drzewo": węzeł | [węzły]} i samą listę.
Geometria pok/<region>.json: {v:1, e, b, pk, sc?} jak w układzie oddechowym (BRIEF_ODD.md, USTALENIA wpis ODD-SILNIK 01:34). Lustro na prawą stronę: regiony `usta` i `zeby` – wpisy `L` bez odpowiednika `P` odbijam sam; pozostałe regiony nigdy, chyba że lu:1."""
import sys, os, json, re, math, signal
import numpy as np
signal.signal(signal.SIGPIPE, signal.SIG_DFL)      # „| head” nie kończy się błędem
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum'); BRZ = os.environ.get('BRZUSZEK', '/home/user/first-thing/brzuszek'); WYJ = T3+'/cialo/wyjscie'; DANE = T3+'/pok_dane'
REGIONY = ['usta', 'zeby', 'zoladek', 'grube', 'watroba', 'otrzewna']; LUSTRO = {'usta', 'zeby'}
OKOLICE = {'usta', 'jezyk', 'podniebienie', 'gardlo', 'zeby', 'slinianki', 'przelyk', 'zoladek', 'cienkie', 'grube', 'odbytnica', 'watroba', 'zolc', 'trzustka', 'otrzewna', 'sledziona', 'pok'}
CZESCI = {'czesc', 'powierzchnia', 'sciana', 'obszar', 'warstwa', 'kat', 'brzeg', 'bruzda', 'linia', 'linia-or', 'zachylek', 'otwor', 'fald', 'grupa-linii'}
BARY = {'mleczny', 'mleczny-korzen', 'chrzastka', 'miesien', 'wiezadlo', 'blona', 'kosc', 'sluzowka', 'wezel', 'obszar', 'jama', 'przewod', 'zatoka', 'gruczol', 'droga', 'szklo', 'oplucna',
        'jelito', 'krete', 'okreznica', 'zoladek', 'watroba', 'zolc', 'trzustka', 'slinianka', 'zab', 'szkliwo', 'zebina', 'cement', 'miazga', 'dziaslo', 'jezyk', 'otrzewna', 'krezka', 'siec', 'tluszcz', 'sledziona', 'przelyk', 'nerw', 'warga'} | {f'plat{i}' for i in range(1, 6)} | {f'segment{i}' for i in range(1, 11)}
P_TYP = {'narzad': 1, 'uklad': 1, 'miesien': 3, 'kosc': 2, 'jama': 2, 'wiezadlo': 3, 'blona': 3, 'wezly': 3, 'przewod': 2, 'plat': 2, 'zab': 2, 'gruczol': 2, 'grupa': 2}
TT = {}; NACZ = {}; UWAGI_D = []
def _wczytaj(f): return json.load(open(f, encoding='utf8'))
# ——— drzewo ———
def drzewo(druk=False):
    """scala korzeń i regiony; zwraca węzeł główny, wypełnia TT (id → {n, la, od, r, typ, s, gl, c}) i NACZ (id → {t, z, tt, zt, lt, nt, s})"""
    TT.clear(); NACZ.clear(); UWAGI_D.clear(); uw = UWAGI_D; K = _wczytaj(DANE+'/_korzen.json')['drzewo']; ID = {}
    def spisz(n, zr): 
        ID[n['id']] = n; n.setdefault('c', []); n['_z'] = zr
        for c in n['c']: spisz(c, zr)
    spisz(K, '_korzen')
    def wloz(n, od, zr):
        """węzeł z regionu: istniejący – uzupełnia pola i dokłada dzieci; nowy – dołącza do rodzica"""
        i = n.get('id')
        if not i: uw.append(f'{zr}: węzeł bez id pod {od}'); return
        dz = n.get('c') or []; q = ID.get(i)
        if q is None:
            r = ID.get(n.get('od') or od)
            if r is None: uw.append(f'{zr}: {i} – nie ma rodzica {n.get("od") or od}'); return
            q = {k: v for k, v in n.items() if k not in ('c', 'od')}; q['c'] = []; q['_z'] = zr; ID[i] = q; r['c'].append(q)
        else:
            if q['_z'] not in ('_korzen', zr): uw.append(f'{zr}: {i} jest już w regionie {q["_z"]} – pola łączę')
            for k, v in n.items():
                if k not in ('id', 'c', 'od') and v not in (None, '', [], {}): q[k] = v
            q['_z'] = zr if q['_z'] == '_korzen' else q['_z']
        for c in dz: wloz(c, i, zr)
    for f in sorted(os.listdir(DANE), key=lambda f: REGIONY.index(f[:-5]) if f[:-5] in REGIONY else 99):
        if not f.endswith('.json') or f.startswith('_') or f == 'naczynia_braki.json': continue
        try: d = _wczytaj(DANE+'/'+f)
        except Exception as e: uw.append(f'{f}: {e}'); continue
        L = d if isinstance(d, list) else d.get('wezly') or d.get('drzewo') or []; L = [L] if isinstance(L, dict) else L
        for n in L: wloz(n, None, f[:-5])
    def idz(n, od=None, r='pok', gl=0):
        r = n.get('r') or r; n['r'] = r; TT[n['id']] = dict(id=n['id'], n=n.get('n', n['id']), la=n.get('la'), en=n.get('en'), od=od, r=r, typ=n.get('typ'), s=n.get('s', ''), i=n.get('i', ''), gl=gl, z=n.pop('_z', ''), x=n.get('x') or [], bo=n.get('bo'), boi=n.get('boi') or '', c=[c['id'] for c in n['c']])
        if n.get('nacz'): NACZ[n['id']] = n['nacz']
        if r not in OKOLICE: uw.append(f"{n['id']}: nieznana okolica „{r}”")
        for c in n['c']: idz(c, n['id'], r, gl+1)
        if not n['c']: del n['c']
    idz(K); return K
drzewo()
def przodkowie(i):
    r = []; i = TT[i]['od']
    while i: r.append(i); i = TT[i]['od']
    return r
def potomkowie(i): return [i]+[x for c in TT[i]['c'] for x in potomkowie(c)]
def naczynia_atlasu():
    """id tętnic i żył z drzew Serduszkarum (+ dorysowane: pok/naczynia.json, pok_dane/naczynia_braki.json)"""
    W = {}
    for k, f in (('t', 'mapa_tetnic.json'), ('z', 'mapa_zyl.json')):
        S = {}
        def w(n, od=None):
            S[n['id']] = dict(n=n['n'], od=od)
            for c in n.get('c', []): w(c, n['id'])
        w(_wczytaj(f'{R}/data/{f}')['drzewo']); W[k] = S
    W['braki'] = {}
    f = DANE+'/naczynia_braki.json'
    if os.path.exists(f):
        for q in _wczytaj(f): W['braki'][q.get('id')] = q
    return W
# ——— geometria ———
def spis_paczek(kat=None):
    """{paczka: {ob: {(id obiektu, strona)}, tr, kB}} – wprost z nagłówków plików cialo/wyjscie/pok-*.json"""
    kat = kat or WYJ; W = {}
    for f in sorted(x for x in os.listdir(kat) if not x.startswith('tor_')):       # tor_<region>.json = osie światła na później (GRA.md), nie geometria atlasu
        if not re.match(r'pok-[\w-]+\.json$', f): continue
        try: j = _wczytaj(kat+'/'+f)
        except Exception as e: print('UWAGA paczka w trakcie zapisu?', f, e); continue
        S = {}; tr = 0; ot = 0
        for o in j['ob']:
            for s in (('L', 'P') if o.get('l') is not None else (o.get('str') or 'S',)): S[o['id'], s] = o; tr += o['nt']
        W[f[:-5]] = dict(ob=S, tr=tr, kB=os.path.getsize(kat+'/'+f)/1024)
    return W
def _rury(d, reg):
    """rury regionu w jednym zapisie: {i, s, cz, od, P [mm], r [mm], …reszta}"""
    W = []
    for c in d.get('e', []):
        P = np.array(c['os'], float).reshape(-1, 3)/20; W.append(dict(i=c['i'], s=c.get('s', 'S'), cz=c.get('cz', 0), od=c.get('od'), P=P, r=np.array(c['r'], float)/50, k={k: v for k, v in c.items() if k not in ('i', 's', 'cz', 'od', 'os', 'r', 'dl')}))
    for c in d.get('nacz', []):
        W.append(dict(i=c['id'], s=c.get('str', 'S'), cz=c.get('cz', 0), od=c.get('od'), P=np.array(c['os'], float).reshape(-1, 3), r=np.atleast_1d(np.array(c['r'], float)), k={k: v for k, v in c.items() if k not in ('id', 'str', 'cz', 'od', 'os', 'r', 'zr')}))
    for w in W:
        w['reg'] = reg; n = len(w['P'])
        if len(w['r']) != n: w['r'] = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(w['r'])), w['r'])
    return W
def _na_osi(p, Q):
    A, B = Q[:-1], Q[1:]; u = np.clip(np.einsum('ij,ij->i', p-A, B-A)/np.maximum(np.einsum('ij,ij->i', B-A, B-A), 1e-9), 0, 1); X = A+(B-A)*u[:, None]; D = np.linalg.norm(X-p, axis=1); j = int(np.argmin(D)); l = np.r_[0, np.cumsum(np.linalg.norm(B-A, axis=1))]
    return D[j], (l[j]+u[j]*(l[j+1]-l[j]))/max(l[-1], 1e-9), X[j]
def _probka(jest):
    """próbka (narządy z bazy) tylko dla pozycji, których żaden region jeszcze nie narysował: ani sam, ani przez potomka"""
    f = T3+'/pok/_probka.json'
    if not os.path.exists(f): return None
    d = _wczytaj(f); ok = lambda i: i in TT and not any(x in jest for x in potomkowie(i)) and not any(x in jest for x in d.get('zamiast', {}).get(i, []))
    return {k: [c for c in d.get(k, []) if ok(c['i'])] for k in ('e', 'b', 'pk')}
def sklej(regiony=None, kat=None, wyjscie=None, druk=True, probka=True, mapa=True):
    kat = kat or T3+'/pok'; uw = list(UWAGI_D); E, B, PK, SC = [], [], [], {}; SP = spis_paczek(); K = drzewo(); WEJ = []
    for f in sorted(x for x in os.listdir(kat) if not x.startswith('tor_')):       # tor_<region>.json = osie światła na później (GRA.md), nie geometria atlasu
        if not f.endswith('.json') or f.startswith('_') or f == 'naczynia.json' or (regiony and f[:-5] not in regiony): continue
        try: WEJ.append((f[:-5], _wczytaj(kat+'/'+f)))
        except Exception as e: uw.append(f'{f}: {e}')
    if probka:
        q = _probka({c['i'] for _, d in WEJ for k in ('e', 'b', 'pk') for c in d.get(k, [])} | {c['id'] for _, d in WEJ for c in d.get('nacz', [])})
        if q: WEJ.append(('_probka', q))
    def _region(reg, d):
        lus = reg in LUSTRO; n0 = len(E); W = _rury(d, reg)
        for x, L in (('e', W), ('b', d.get('b', [])), ('pk', d.get('pk', []))):
            for c in L:
                if c['i'] not in TT: uw.append(f'{reg}/{x}: id {c["i"]} nie ma w drzewie (pok_dane) – pomijam')
        num = {j: n for n, j in enumerate(j for j, w in enumerate(W) if w['i'] in TT)}; W = [w for w in W if w['i'] in TT]; praw = {(w['i'], w['cz']) for w in W if w['s'] == 'P'}; E.extend(W)
        for w in W:
            if isinstance(w['od'], (list, tuple)): w['od'] = [num[w['od'][0]]+n0, w['od'][1]] if w['od'][0] in num else None      # numery we własnym pliku
        for j, w in enumerate(list(W)):
            if w['s'] == 'L' and (w['k'].get('lu') or (lus and w['k'].get('lu', 1))) and (w['i'], w['cz']) not in praw:
                q = dict(w, s='P', P=w['P']*[-1, 1, 1], k=dict(w['k'])); q['lz'] = n0+j; E.append(q)
                if q['k'].get('widok'): q['k']['widok'] = [-q['k']['widok'][0], q['k']['widok'][1]]
        for w in E[n0:]:
            if 'lz' in w and isinstance(w['od'], list): z = next((k for k in range(n0, len(E)) if E[k].get('lz') == w['od'][0]), None); w['od'] = [z, w['od'][1]] if z is not None else w['od']
        jest = {(c['i'], c.get('s', 'S')) for c in d.get('b', [])}
        for c in d.get('b', []):
            if c['i'] not in TT: continue
            c = {**c, 's': c.get('s', 'S')}; P_ = SP.get(c.get('pak'), {}).get('ob', {})
            if SP.get(c.get('pak')) and (c.get('ob', c['i']), c['s']) not in P_: uw.append(f"{reg}: brak obiektu {c.get('ob', c['i'])} {c['s']} w {c.get('pak')}"); continue
            if not SP.get(c.get('pak')): uw.append(f"{reg} {c['i']}: brak paczki {c.get('pak')}"); continue
            B.append(c)
            if c['s'] == 'L' and (c['i'], 'P') not in jest and (c.get('ob', c['i']), 'P') in P_:
                q = {**c, 's': 'P'}; B.append(q)
                if q.get('widok'): q['widok'] = [-q['widok'][0], q['widok'][1]]
        jp = {(c['i'], c.get('s', 'S')) for c in d.get('pk', [])}
        for c in d.get('pk', []):
            if c['i'] not in TT: continue
            c = {**c, 's': c.get('s', 'S')}; PK.append(c)
            if c['s'] == 'L' and lus and (c['i'], 'P') not in jp and c.get('lu', 1): PK.append({**c, 's': 'P', 'x': [-c['x'][0], *c['x'][1:]], **({'n': [-c['n'][0], *c['n'][1:]]} if c.get('n') else {}), **({'widok': [-c['widok'][0], c['widok'][1]]} if c.get('widok') else {})})
        for i, s in (d.get('sc') or {}).items(): SC.setdefault(i, s)
    for reg, d in WEJ:
        n0 = len(E), len(B), len(PK)
        try: _region(reg, d)
        except Exception as e: del E[n0[0]:], B[n0[1]:], PK[n0[2]:]; uw.append(f'{reg}: BŁĄD w danych, region pominięty – {type(e).__name__}: {e}')
    for L in (E, B, PK):                                                                       # sceny: najwyżej jedna na id (pierwsza podana); potomkowie dziedziczą w silniku
        for c in L:
            k = c['k'] if 'k' in c else c; s = k.pop('sc', None)
            if s: SC.setdefault(c['i'], s)
    # ——— rodzice rur: tylko rury tego samego rodzaju (przewody do przewodów, naczynia do naczyń); linie są samodzielne
    rodz = lambda w: 'l' if w['k'].get('l') else w['k'].get('kol') or 'o'; ix = {}
    for n, w in enumerate(E): ix.setdefault(w['i'], []).append(n)
    def petla(k, n):
        for _ in range(60):
            if k == n: return True
            o = E[k].get('rod')
            if o is None: return False
            k = o[0]
        return True
    for n in sorted(range(len(E)), key=lambda n: (TT[E[n]['i']]['gl'], E[n]['cz'], n)):
        w = E[n]; o = w['od']; w['rod'] = None
        if w['k'].get('l') or o is False: continue
        if isinstance(o, list): KN = [o[0]] if 0 <= o[0] < len(E) and not petla(o[0], n) else []
        else:
            KN = []; L = [o] if o else ([w['i']] if w['cz'] else [])+przodkowie(w['i'])
            for i in L:
                KN = [k for k in ix.get(i, []) if k != n and rodz(E[k]) == rodz(w) and (E[k]['s'] in (w['s'], 'S') or w['s'] == 'S') and not petla(k, n) and not (i == w['i'] and E[k]['cz'] >= w['cz'])]
                if KN: break
        if not KN: continue
        nb = min(((*_na_osi(w['P'][0], E[k]['P']), k) for k in KN), key=lambda a: a[0]); lim = 3+E[nb[3]]['r'].max()*1.6
        if nb[0] > lim: uw.append(f"{w['i']} {w['s']}{w['cz'] or ''}: początek {nb[0]:.1f} mm od osi rodzica {E[nb[3]]['i']}")
        if nb[0] > 14 and not o: continue
        w['rod'] = [nb[3], round(float(nb[1]), 4)]
        if nb[0] > .05: l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(w['P'], axis=0), axis=1))]; g = np.exp(-(l/max(4*nb[0], 1.5))**2)[:, None]; g[-1] *= 0 if len(l) > 2 and l[-1] > 3*nb[0] else 1; w['P'] = w['P']+(nb[2]-w['P'][0])*g
    # ——— bryły: rodzic, łatka, ważność
    bix = {}
    for n, c in enumerate(B): bix.setdefault(c['i'], []).append(n)
    pelne = {c['i'] for c in B if not c.get('lt') and c.get('bar') != 'obszar' and (c.get('lt') == 0 or TT[c['i']]['typ'] not in CZESCI)}
    def ojciec(i, s):
        for p in przodkowie(i):
            L = [n for n in bix.get(p, []) if not B[n].get('lt') and p in pelne]
            if L: return next((n for q in (s, 'S', 'L', 'P') for n in L if B[n]['s'] == q), L[0])
        return None
    for c in B:
        o = ojciec(c['i'], c['s'])
        if o is not None: c['rod'] = o
        if 'lt' not in c and o is not None and (c.get('bar') == 'obszar' or TT[c['i']]['typ'] in CZESCI): c['lt'] = 1
        if not c.get('lt'): c.pop('lt', None)
        c.setdefault('p', 3 if c.get('lt') else P_TYP.get(TT[c['i']]['typ'], 2)); c.setdefault('ob', c['i'])
        if c.get('bar') not in BARY: uw.append(f"{c['i']}: nieznana barwa {c.get('bar')}")
    for L in (E, PK):
        for w in L:
            k = w['k'] if 'k' in w else w; o = ojciec(w['i'], w['s'])
            if (L is PK or k.get('l')) and o is not None: k['rb'] = o; k.setdefault('lt', 1 if (k.get('p') or 3) > 2 else 0)
            if not k.get('lt'): k.pop('lt', None)
            if L is PK or k.get('l') or k.get('kol'): k.setdefault('p', 3)
            k.pop('lu', None)
    e = [dict(i=w['i'], s=w['s'], **({'cz': w['cz']} if w['cz'] else {}), **({'od': w['rod']} if w['rod'] else {}), dl=round(float(np.linalg.norm(np.diff(w['P'], axis=0), axis=1).sum()), 1), os=np.round(w['P']*20).astype(int).ravel().tolist(), r=np.round(w['r']*50).astype(int).tolist(), **w['k']) for w in E]
    for c in PK: c['x'] = [round(float(x), 2) for x in c['x']]
    W = dict(v=1, e=e, b=B, pk=PK, sc=SC, wym=wazne(), nacz=nacz(), paczki=sorted({c['pak'] for c in B if c.get('pak')})); f = wyjscie or T3+'/dane3d_pok.json'; json.dump(W, open(f+'.tmp', 'w'), ensure_ascii=False, separators=(',', ':')); os.replace(f+'.tmp', f)
    if mapa: g = T3+'/mapa_pok.json'; q = _wczytaj(DANE+'/_korzen.json'); json.dump({**{k: q[k] for k in ('v', 'tytul', 'zrodlo', 'regiony')}, 'drzewo': K}, open(g+'.tmp', 'w'), ensure_ascii=False, indent=0); os.replace(g+'.tmp', g)
    if druk:
        id_ = {c['i'] for c in e} | {c['i'] for c in B} | {c['i'] for c in PK}; print(f'{f}: rur i linii {len(e)}, brył {len(B)}, punktów {len(PK)}, scen {len(SC)}, id z miejscem {len(id_)}/{len(TT)}, unaczynienie {len(W["nacz"])}, regiony {[r for r, _ in WEJ]}, paczki {W["paczki"]}, {os.path.getsize(f)//1024} KB')
        for u in uw[:60]: print('UWAGA', u)
        if len(uw) > 60: print('UWAGA … i jeszcze', len(uw)-60)
    return W, uw
def nacz():
    """unaczynienie do silnika i panelu: {id: {t:[id…], z:[id…], tt, zt, s}} (tylko id, które istnieją; reszta w `sprawdz`; bez chłonki i nerwów – zakres z 13:05)"""
    A = naczynia_atlasu(); W = {}; dod = _dodane()
    for i, q in NACZ.items():
        W[i] = {k: [x for x in q.get(k) or [] if x in A[k] or x in dod[k]] if k in 'tz' else q[k] for k in ('t', 'z', 'tt', 'zt', 's') if q.get(k)}
    return W
def _dodane():
    """id naczyń dorysowanych przez zlecenie NACZYNIA: pok/naczynia.json = {t:{e:[…]}, z:{e:[…]}, drzewo?:{t:[węzły], z:[węzły]}}"""
    f = T3+'/pok/naczynia.json'; W = dict(t=set(), z=set())
    if os.path.exists(f):
        d = _wczytaj(f)
        for k in 'tz': W[k] = {c.get('i') or c.get('id') for c in (d.get(k) or {}).get('e', [])} | {n['id'] for n in (d.get('drzewo') or {}).get(k, [])}
    return W
# ——— Łacina Brzuszka: każda pozycja ma mieć miejsce w drzewie i na modelu ———
SWIATY = ('ustna', 'przewod', 'gruczoly'); PREP = ('prep-jama-ustna', 'prep-zoladek', 'prep-jelito-grube', 'prep-watroba')
def _nm(s): s = re.sub(r'\([^)]*\)', '', (s or '').lower()); return ' '.join(re.sub(r'[^a-ząćęłńóśźżüö ]', ' ', s).split())
def lacina():
    """[(rozdział, pl, la, id | None)] – dopasowanie po łacinie, potem po polskiej nazwie (też z pól `sla`, `spl`, `alias` węzła)"""
    LA, PL = {}, {}
    for i, q in TT.items():
        for x in re.split(r'[;,/]| s\. ', q['la'] or ''): LA.setdefault(_nm(x), []).append(i)
        PL.setdefault(_nm(q['n']), []).append(i)
    def w(n):
        for x in n.get('alias') or []: LA.setdefault(_nm(x), []).append(n['id']); PL.setdefault(_nm(x), []).append(n['id'])
        for c in n.get('c', []): w(c)
    def znajdz(M, L, reg):       # ta sama nazwa w dwóch narządach (np. „dno”): pierwszeństwo ma region działu Łaciny
        for y in L:
            K = _nm(y) and M.get(_nm(y))
            if K: return next((i for i in K if TT[i]['z'] in reg), K[0])
    w(drzewo()); W = []
    for s in _wczytaj(BRZ+'/data/lacina.json')['worlds']:
        for q in s['sections']:
            if s['id'] not in SWIATY and q['id'] not in PREP: continue
            for x in q['items']: W.append((q['id'], x['pl'], x['la'], znajdz(LA, [x['la'], *(x.get('sla') or [])], ROZDZ[q['id']].split('/')) or znajdz(PL, [x['pl'], *(x.get('spl') or [])], ROZDZ[q['id']].split('/'))))
    return W
def wazne():
    """id pozycji z Łaciny Brzuszka (pole `wym` w danych): silnik podpisuje je w pierwszej kolejności"""
    return sorted({x[3] for x in lacina() if x[3]} | {i for i in TT if TT[i]['gl'] <= 2})
ROZDZ = {'ustna-sciana': 'usta', 'ustna-zeby': 'zeby', 'ustna-sliniaki': 'usta/zeby', 'ustna-podniebienie': 'usta', 'ustna-gardlo': 'usta', 'przewod-zoladek': 'zoladek', 'przewod-cienkie': 'zoladek', 'przewod-slepe': 'grube', 'przewod-odbytnica': 'grube', 'watroba-powierzchnie': 'watroba', 'watroba-naczynia': 'watroba', 'otrzewna-ogolne': 'otrzewna', 'otrzewna-zachylki': 'otrzewna', 'prep-jama-ustna': 'usta/zeby', 'prep-zoladek': 'zoladek', 'prep-jelito-grube': 'grube', 'prep-watroba': 'watroba/otrzewna'}
def sprawdz(region=None):
    zle = list(UWAGI_D); kat = T3+'/pok'; SP = spis_paczek(); SA = {}; n = {}; drzewo(); A = naczynia_atlasu(); dod = _dodane()
    for i, q in TT.items():
        if region and q['z'] != region: continue
        if q['z'] != '_korzen':
            if not q['s']: zle.append(f'{i}: brak strony książki (s)')
            if len(q['i']) < 30: zle.append(f'{i}: brak opisu (i)')
            if not re.match(r'p-[a-z0-9-]+$', i): zle.append(f'{i}: id tylko z małych liter bez polskich znaków, z początkiem p-')
        for x in q['x']:
            if x not in TT: zle.append(f'{i}: x → nieznane id {x}')
        if q['bo'] or q['boi']: zle.append(f'{i}: usuń pola bo/boi (oznaczenia odwołane 12:40; treść boi przenieś do i)')
    for i, q in NACZ.items():
        if region and TT[i]['z'] != region: continue
        if any(q.get(k) for k in ('lt', 'nt', 'l', 'n')): zle.append(f'{i}: usuń z nacz pola lt/nt (bez układu chłonnego i unerwienia – BRIEF_POK, Najważniejsze pkt 4); na stronę i tak nie trafiają')
        for k in 'tz':
            for x in q.get(k) or []:
                if x not in A[k] and x not in dod[k] and x not in A['braki']: zle.append(f'{i}: nacz.{k} → nieznane id {x} (nie ma go w mapie {"tętnic" if k == "t" else "żył"} ani w naczynia_braki.json)')
    NAR = [i for i in TT if TT[i]['typ'] == 'narzad' and (not region or TT[i]['z'] == region)]; b = [i for i in NAR if i not in NACZ]; print(f'unaczynienie: {len([i for i in NACZ if not region or TT[i]["z"] == region])} pozycji; narządy bez pola nacz: {", ".join(b) or "brak"}')
    for f in sorted(x for x in os.listdir(kat) if not x.startswith('tor_')):       # tor_<region>.json = osie światła na później (GRA.md), nie geometria atlasu
        if not f.endswith('.json') or f.startswith('_') or f == 'naczynia.json' or (region and f[:-5] != region): continue
        d = _wczytaj(kat+'/'+f); reg = f[:-5]; W = _rury(d, reg)
        for w in W:
            P, r, k = w['P'], w['r'], f"{reg} {w['i']} {w['s']}{w['cz'] or ''}"; SA.setdefault(w['i'], set()).add('linia' if w['k'].get('l') else 'rura')
            if w['i'] not in TT: zle.append(k+': nie ma go w drzewie')
            if len(P) < 2 or not np.isfinite(P).all() or not np.isfinite(r).all(): zle.append(k+': zła oś'); continue
            if (np.abs(P[:, 0]) > 260).any() or (P[:, 1] < -330).any() or (P[:, 1] > 140).any() or (P[:, 2] < 700).any() or (P[:, 2] > 1600).any(): zle.append(k+': poza ciałem')
            if r.max() > 45 or r.min() < .02: zle.append(k+f': promień {r.min():.2f}–{r.max():.2f} mm')
            if w['k'].get('l') and r.max() > 1.6: zle.append(k+f': linia za gruba ({r.max():.1f} mm)')
            s = np.linalg.norm(np.diff(P, axis=0), axis=1)
            if len(s) and s.max() > 25: zle.append(k+f': skok osi {s.max():.0f} mm')
        for c in d.get('b', []):
            k = f"{reg} {c['i']} {c.get('s', 'S')}"; SA.setdefault(c['i'], set()).add('bryła')
            if c['i'] not in TT: zle.append(k+': nie ma go w drzewie')
            if c.get('bar') not in BARY: zle.append(k+f": nieznana barwa „{c.get('bar')}”")
            o = SP.get(c.get('pak'))
            if not o: zle.append(k+f": brak pliku cialo/wyjscie/{c.get('pak')}.json")
            elif (c.get('ob', c['i']), c.get('s', 'S')) not in o['ob']: zle.append(k+f": brak obiektu {c.get('ob', c['i'])} {c.get('s', 'S')} w {c['pak']}")
        for c in d.get('pk', []):
            k = f"{reg} {c['i']} {c.get('s', 'S')}"; SA.setdefault(c['i'], set()).add('punkt')
            if c['i'] not in TT: zle.append(k+': nie ma go w drzewie')
            if len(c.get('x', [])) != 3 or not np.isfinite(c['x']).all(): zle.append(k+': zły punkt')
        for c in [*[(x['i'], x.get('sc')) for q in 'eb' for x in d.get(q, [])], *[(x['i'], x.get('sc')) for x in d.get('pk', [])], *(d.get('sc') or {}).items()]:
            t = (c[1] or {}).get('tnij')
            if t and (len(t) != 4 or abs(math.hypot(*t[:3])-1) > .02): zle.append(f"{reg} {c[0]}: płaszczyzna cięcia bez wektora jednostkowego")
        PA = [p for p in SP if p == 'pok-'+reg or re.match(f'pok-{reg}-\\w+$', p)]; tr = sum(SP[p]['tr'] for p in PA); kb = sum(SP[p]['kB'] for p in PA); p1 = sum(SP[c['pak']]['ob'][c.get('ob', c['i']), c.get('s', 'S')]['nt'] for c in d.get('b', []) if c.get('p') == 1 and c.get('pak') in SP and (c.get('ob', c['i']), c.get('s', 'S')) in SP[c['pak']]['ob'])
        n[reg] = dict(rury_linie=len(W), bryly=len(d.get('b', [])), punkty=len(d.get('pk', [])), paczki=PA, trojkaty=tr, KB=round(kb), widoczne_od_razu=p1)
        if tr > 76000: zle.append(f'{reg}: {tr} trójkątów (limit 75 tys.)')
        if kb > 560: zle.append(f'{reg}: paczki {kb:.0f} KB (limit 550)')
        if p1 > 12500: zle.append(f'{reg}: {p1} trójkątów widocznych od razu, p 1 (limit 12 tys.)')
    ma = lambda i: any(x in SA for x in potomkowie(i))
    for r, q in n.items(): print(r, q)
    L = [i for i in TT if TT[i]['z'] != '_korzen' and (not region or TT[i]['z'] == region)]; b = [i for i in L if not ma(i)]; print(f'drzewo: {len(L)} pozycji{" regionu "+region if region else ""}, z miejscem na modelu {len(L)-len(b)}'+(f'; bez miejsca: {", ".join(b[:90])}{" …" if len(b) > 90 else ""}' if b else ''))
    W = lacina(); W = [x for x in W if not region or region in ROZDZ[x[0]].split('/')]; bw = [x for x in W if not x[3]]; bm = [x for x in W if x[3] and not ma(x[3])]
    print(f'Łacina Brzuszka{" ("+region+")" if region else ""}: {len(W)} pozycji, w drzewie {len(W)-len(bw)}, z miejscem na modelu {len(W)-len(bw)-len(bm)}')
    for x in bw: print('  NIE MA W DRZEWIE:', x[0], '|', x[1], '|', x[2])
    for x in bm: print('  bez miejsca na modelu:', x[0], '|', x[1], '→', x[3])
    # zakres z 13:05: chłonka, nerwy i budowa mikroskopowa zostają tylko wtedy, gdy nazwa jest w Łacinie albo w notatkach Brzuszka
    import glob; NOT = _nm(' '.join(open(g, encoding='utf8').read() for g in glob.glob(BRZ+'/data/notatka/*.md'))); wL = {x[3] for x in lacina() if x[3]}
    poza = [i for i in L if re.search(r'węz(eł|ły) |chłonn|mlecz|nerw|splot (błoniow|pod[śs]luz|żołądk|trzewn)|grudk|komórk|nabłon|włosowat|kanalik|pęcherzyki wydz|wstawk|zrazik|beleczk|kosmk|gruczoły (żołądk|jelit|przeł|dwun|przewod)', TT[i]['n'].lower())]
    zost = [i for i in poza if i in wL or _nm(TT[i]['n']) in NOT]; poza = [i for i in poza if i not in zost]
    if poza: print(f'poza zakresem (chłonka, nerwy, mikroskopowe; nazwy nie ma w Łacinie ani notatkach) – do usunięcia albo decyzji: {len(poza)}: '+', '.join(poza))
    if zost: print(f'z tej samej grupy zostają, bo nazwa jest w Łacinie albo notatkach: {len(zost)}: '+', '.join(zost))
    print('uwag:', len(zle)); [print('  ', z) for z in zle[:120]]; return zle
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['sprawdz']: sprawdz(a[1] if len(a) > 1 else None)
    elif a[:1] == ['sklej']: sklej([x for x in a[1:] if not x.startswith('-')] or None, probka='--bez-probki' not in a)
    elif a[:1] == ['drzewo']: drzewo(); print(len(TT), 'węzłów,', len(NACZ), 'z unaczynieniem'); [print('UWAGA', u) for u in UWAGI_D]
    else: print(__doc__)
