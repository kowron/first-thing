"""Układ oddechowy na człowieku 3D: odd/<region>.json (+ paczki siatek cialo/wyjscie/odd-*.json) → dane3d_odd.json dla silnika.
  python3 lib/odd.py sklej [region…]      – skleja regiony, dociąga początki oskrzeli i naczyń do osi rodziców, dopisuje prawe strony i pola silnika
  python3 lib/odd.py sprawdz [region]     – id z drzewa, braki (najpierw wymienianka), zakresy, paczki, liczba trójkątów
Zapis regionu: {v:1, e:[rury i linie], b:[bryły i łatki], pk:[punkty]} – kontrakt w BRIEF_ODD.md, doprecyzowania w USTALENIA.md (wpis ODD-SILNIK 01:34). Rury można też podać zapisem Regionu z lib/tetnice.py ({nacz:[{id,str,cz,od,os,r}]}, mm).
Wynik: {v:1, e, b, pk, sc:{id: scena}, paczki:[…]}; b[].rod = nr bryły-rodzica, lt:1 = łatka (pokazuje się dopiero przy wyborze), p = ważność 1–4."""
import sys, os, json, re, math
import numpy as np
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum'); WYJ = T3+'/cialo/wyjscie'
TT = {}
def _w(n, od=None, r='odd', gl=0):
    r = n.get('r', r); TT[n['id']] = dict(id=n['id'], n=n['n'], la=n.get('la'), od=od, r=r, typ=n.get('typ'), s=n.get('s', ''), gl=gl, c=[c['id'] for c in n.get('c', [])])
    for c in n.get('c', []): _w(c, n['id'], r, gl+1)
_w(json.load(open(R+'/data/mapa_odd.json'))['drzewo'])
def przodkowie(i):
    r = []; i = TT[i]['od']
    while i: r.append(i); i = TT[i]['od']
    return r
def potomkowie(i): return [i]+[x for c in TT[i]['c'] for x in potomkowie(c)]
CZESCI = {'czesc', 'powierzchnia', 'sciana', 'obszar', 'warstwa', 'kat', 'brzeg', 'bruzda', 'linia', 'linia-or', 'zachylek', 'otwor', 'fald', 'grupa-linii'}       # typy, które na większej bryle są łatką, linią albo punktem
BARY = {'chrzastka', 'miesien', 'wiezadlo', 'blona', 'kosc', 'sluzowka', 'oplucna', 'wezel', 'obszar', 'jama', 'zatoka', 'przewod', 'gruczol', 'droga', 'szklo'} | {f'plat{i}' for i in range(1, 6)} | {f'segment{i}' for i in range(1, 11)}
P_TYP = {'plat': 1, 'segment': 3, 'miesien': 3, 'chrzastka': 2, 'zatoka': 2, 'kosc': 2, 'malzowina': 2, 'jama': 2, 'narzad': 1, 'wiezadlo': 3, 'blona': 3, 'wezly': 3, 'staw': 3, 'przewod': 3}
def spis_paczek(kat=None):
    """{paczka: {ob: {(id obiektu, strona)}, tr, kB}} – wprost z nagłówków plików cialo/wyjscie/odd-*.json"""
    kat = kat or WYJ; W = {}
    for f in sorted(os.listdir(kat)):
        if not re.match(r'odd-[\w-]+\.json$', f) or (f == 'odd-proba.json' and kat == WYJ): continue
        j = json.load(open(kat+'/'+f)); S = {}; tr = 0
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
def sklej(regiony=None, kat=None, wyjscie=None, paczki=None, druk=True):
    kat = kat or T3+'/odd'; uw = []; E, B, PK, SC = [], [], [], {}; SP = spis_paczek(paczki)
    for f in sorted(os.listdir(kat)):
        if not f.endswith('.json') or f.startswith('_') or (regiony and f[:-5] not in regiony): continue
        reg = f[:-5]; d = json.load(open(kat+'/'+f)); lus = reg != 'klatka'; n0 = len(E); W = _rury(d, reg)
        for x, L in (('e', W), ('b', d.get('b', [])), ('pk', d.get('pk', []))):
            for c in L:
                if c['i'] not in TT: uw.append(f'{reg}/{x}: nieznane id {c["i"]}')
        W = [w for w in W if w['i'] in TT]; praw = {(w['i'], w['cz']) for w in W if w['s'] == 'P'}; E += W; mapa = {n0+j: j for j in range(len(W))}
        for w in W:
            if isinstance(w['od'], (list, tuple)): w['od'] = [w['od'][0]+n0, w['od'][1]]        # numery we własnym pliku
        for j, w in enumerate(list(W)):
            if w['s'] == 'L' and (w['k'].get('lu') or (lus and w['k'].get('lu', 1))) and (w['i'], w['cz']) not in praw:
                q = dict(w, s='P', P=w['P']*[-1, 1, 1], k=dict(w['k'])); q['lz'] = n0+j; E.append(q)
                if q['k'].get('widok'): q['k']['widok'] = [-q['k']['widok'][0], q['k']['widok'][1]]
        for w in E[n0:]:                                                                      # lustro: rodzic też po prawej, jeżeli jest
            if 'lz' in w and isinstance(w['od'], list): z = next((k for k in range(n0, len(E)) if E[k].get('lz') == w['od'][0]), None); w['od'] = [z, w['od'][1]] if z is not None else w['od']
        jest = {(c['i'], c.get('s', 'S')) for c in d.get('b', [])}
        for c in d.get('b', []):
            if c['i'] not in TT: continue
            c = {**c, 's': c.get('s', 'S')}; B.append(c)
            if c['s'] == 'L' and (c['i'], 'P') not in jest and (c.get('ob', c['i']), 'P') in SP.get(c.get('pak'), {}).get('ob', {}):
                q = {**c, 's': 'P'}; B.append(q)
                if q.get('widok'): q['widok'] = [-q['widok'][0], q['widok'][1]]
        jp = {(c['i'], c.get('s', 'S')) for c in d.get('pk', [])}
        for c in d.get('pk', []):
            if c['i'] not in TT: continue
            c = {**c, 's': c.get('s', 'S')}; PK.append(c)
            if c['s'] == 'L' and lus and (c['i'], 'P') not in jp and c.get('lu', 1): PK.append({**c, 's': 'P', 'x': [-c['x'][0], *c['x'][1:]], **({'n': [-c['n'][0], *c['n'][1:]]} if c.get('n') else {}), **({'widok': [-c['widok'][0], c['widok'][1]]} if c.get('widok') else {})})
        for i, s in (d.get('sc') or {}).items(): SC.setdefault(i, s)
    # sceny: najwyżej jedna na id (pierwsza podana); potomkowie dziedziczą w silniku
    for L in (E, B, PK):
        for c in L:
            k = c['k'] if 'k' in c else c; s = k.pop('sc', None)
            if s: SC.setdefault(c['i'], s)
    # ——— rodzice rur: tylko rury tego samego rodzaju (drogi oddechowe do dróg, naczynia do naczyń); linie są samodzielne
    rodz = lambda w: 'l' if w['k'].get('l') else w['k'].get('kol') or 'o'; ix = {}
    for n, w in enumerate(E): ix.setdefault(w['i'], []).append(n)
    def petla(k, n):
        for _ in range(60):
            if k == n: return True
            o = E[k].get('rod')
            if o is None: return False
            k = o[0]
        return True
    por = sorted(range(len(E)), key=lambda n: (TT[E[n]['i']]['gl'], E[n]['cz'], n))
    for n in por:
        w = E[n]; o = w['od']; w['rod'] = None
        if w['k'].get('l') or o is False: continue
        if isinstance(o, list): K = [o[0]] if 0 <= o[0] < len(E) and not petla(o[0], n) else []
        else:
            K = []; L = [o] if o else ([w['i']] if w['cz'] else [])+przodkowie(w['i'])
            for i in L:
                K = [k for k in ix.get(i, []) if k != n and rodz(E[k]) == rodz(w) and (E[k]['s'] in (w['s'], 'S') or w['s'] == 'S') and not petla(k, n) and not (i == w['i'] and E[k]['cz'] >= w['cz'])]
                if K: break
        if not K: continue
        nb = min(((*_na_osi(w['P'][0], E[k]['P']), k) for k in K), key=lambda a: a[0]); lim = 3+E[nb[3]]['r'].max()*1.6
        if nb[0] > lim: uw.append(f"{w['i']} {w['s']}{w['cz'] or ''}: początek {nb[0]:.1f} mm od osi rodzica {E[nb[3]]['i']}")
        if nb[0] > 14 and not o: continue                                                     # naczynie bez wspólnego pnia: osobny korzeń
        w['rod'] = [nb[3], round(float(nb[1]), 4)]
        if nb[0] > .05:                                                                       # dociągnięcie początku z wygaszaniem
            l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(w['P'], axis=0), axis=1))]; g = np.exp(-(l/max(4*nb[0], 1.5))**2)[:, None]; g[-1] *= 0 if len(l) > 2 and l[-1] > 3*nb[0] else 1; w['P'] = w['P']+(nb[2]-w['P'][0])*g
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
            if L is PK: k.setdefault('p', 3)
            if k.get('l') or k.get('kol'): k.setdefault('p', 3)
            k.pop('lu', None)
    e = [dict(i=w['i'], s=w['s'], **({'cz': w['cz']} if w['cz'] else {}), **({'od': w['rod']} if w['rod'] else {}), dl=round(float(np.linalg.norm(np.diff(w['P'], axis=0), axis=1).sum()), 1), os=np.round(w['P']*20).astype(int).ravel().tolist(), r=np.round(w['r']*50).astype(int).tolist(), **w['k']) for w in E]
    for c in PK: c['x'] = [round(float(x), 2) for x in c['x']]
    W = dict(v=1, e=e, b=B, pk=PK, sc=SC, wym=wazne(), paczki=sorted({c['pak'] for c in B if c.get('pak')})); f = wyjscie or T3+'/dane3d_odd.json'; json.dump(W, open(f+'.tmp', 'w'), ensure_ascii=False, separators=(',', ':')); os.replace(f+'.tmp', f)
    if druk:
        id_ = {c['i'] for c in e} | {c['i'] for c in B} | {c['i'] for c in PK}; print(f'{f}: rur i linii {len(e)}, brył {len(B)}, punktów {len(PK)}, scen {len(SC)}, id {len(id_)}/{len(TT)}, paczki {W["paczki"]}, {os.path.getsize(f)//1024} KB')
        for u in uw[:60]: print('UWAGA', u)
        if len(uw) > 60: print('UWAGA … i jeszcze', len(uw)-60)
    return W, uw
# ——— wymienianka: karta → id w drzewie (gdy nazwa się różni)
WYM = {'małżowina nosowa górna': 'o-malzowina-gorna', 'chrząstka nalewkowata': 'o-chrzastki-nalewkowate', 'chrząstka rożkowata': 'o-chrzastki-rozkowate', 'chrząstka klinowata': 'o-chrzastka-klinowata', 'przewód nosowo-łzowy': 'o-przewod-nosowo-lzowy', 'splot płucny': 'o-splot-plucny', 'oskrzele główne': 'o-oskrzela-glowne', 'gałęzie i żyły oskrzelowe': 'o-gg-oskrzelowe', 'tętnica płucna': 'o-t-plucna-prawa', 'zachyłek żebrowo-śródpiersiowy': 'o-zachylek-zebrowo-srodpiersiowy-przedni'}
def _nm(s): s = re.sub(r'\([^)]*\)', '', s.lower()); s = re.sub(r'\bmięsień\b', 'm.', s).replace('mięśnie', 'mm.').replace('tętnice', 'tt.').replace('tętnica', 't.').replace('żyły', 'żż.').replace('żyła', 'ż.').replace('gałęzie', 'gg.').replace('gałąź', 'g.'); return ' '.join(re.sub(r'[^a-ząćęłńóśźż ]', ' ', s).split())
def wymienianka():
    """[(karta, pozycja, id | None)] z § oddech; segmenty rozpoznawane po numerze i stronie, naczynia tylko te, które są w drzewie oddechowym"""
    N = {}
    for i, q in TT.items(): N.setdefault(_nm(q['n']), []).append(i)
    LA = {}
    for i, q in TT.items():
        if q['la']: LA.setdefault(q['la'].lower(), []).append(i)
    W = []; jest = False; kar = ''; nr = 0
    for l in open(R+'/data/wym_src.txt', encoding='utf8'):
        l = l.rstrip('\n')
        if l.startswith('§'): jest = l.startswith('§ oddech'); continue
        if not jest or not l.strip(): continue
        if l[0] in '@': continue
        if l[0] == '>': kar = l[2:].split('|')[0].strip(); tyt = l[2:].split('|')[1].strip(); nr = 0; continue
        p = [x.strip() for x in l.split('|')]; nr += 1
        if kar in ('o-segp', 'o-segl'): W.append((tyt+' – segmenty', p[0], f"o-s{nr}-{'p' if kar == 'o-segp' else 'l'}")); continue
        k = WYM.get(p[0]) or next(iter(N.get(_nm(p[0]), []) or LA.get(p[1].lower() if len(p) > 1 else '', [])), None); W.append((tyt, p[0], k if k in TT else None if re.match('tętnic|gałąź', p[0]) else 'BRAK WĘZŁA '+(k or '?')))
    return W
def wazne():
    """id pozycji z wymienianki (pole `wym` w danych): silnik i plansze podpisują je w pierwszej kolejności"""
    W = {x[2] for x in wymienianka() if x[2] in TT}
    return sorted(W | {i for i in ('o-oskrzele-glowne-prawe', 'o-oskrzele-glowne-lewe', 'o-tchawica', 'o-zachylek-zebrowo-srodpiersiowy-tylny') if i in TT})
def sprawdz(region=None):
    prz = json.load(open(T3+'/przydzial_odd.json')); kat = T3+'/odd'; SP = spis_paczek(); SA = {}; zle = []; n = {}
    for f in sorted(os.listdir(kat)):
        if not f.endswith('.json') or f.startswith('_') or (region and f[:-5] != region): continue
        d = json.load(open(kat+'/'+f)); reg = f[:-5]; W = _rury(d, reg)
        for w in W:
            P, r, k = w['P'], w['r'], f"{reg} {w['i']} {w['s']}{w['cz'] or ''}"; SA.setdefault(w['i'], set()).add('linia' if w['k'].get('l') else 'rura')
            if w['i'] not in TT: zle.append(k+': nieznane id')
            if len(P) < 2 or not np.isfinite(P).all() or not np.isfinite(r).all(): zle.append(k+': zła oś'); continue
            if (np.abs(P[:, 0]) > 430).any() or (P[:, 1] < -330).any() or (P[:, 1] > 140).any() or (P[:, 2] < 700).any() or (P[:, 2] > 1660).any(): zle.append(k+': poza ciałem')
            if r.max() > 14 or r.min() < .02: zle.append(k+f': promień {r.min():.2f}–{r.max():.2f} mm')
            if w['k'].get('l') and r.max() > 1.2: zle.append(k+f': linia za gruba ({r.max():.1f} mm)')
            s = np.linalg.norm(np.diff(P, axis=0), axis=1)
            if len(s) and s.max() > 25: zle.append(k+f': skok osi {s.max():.0f} mm')
        for c in d.get('b', []):
            k = f"{reg} {c['i']} {c.get('s', 'S')}"; SA.setdefault(c['i'], set()).add('bryła')
            if c['i'] not in TT: zle.append(k+': nieznane id')
            if c.get('bar') not in BARY: zle.append(k+f": nieznana barwa „{c.get('bar')}”")
            o = SP.get(c.get('pak'))
            if not o: zle.append(k+f": brak pliku cialo/wyjscie/{c.get('pak')}.json")
            elif (c.get('ob', c['i']), c.get('s', 'S')) not in o['ob']: zle.append(k+f": brak obiektu {c.get('ob', c['i'])} {c.get('s', 'S')} w {c['pak']}")
        for c in d.get('pk', []):
            k = f"{reg} {c['i']} {c.get('s', 'S')}"; SA.setdefault(c['i'], set()).add('punkt')
            if c['i'] not in TT: zle.append(k+': nieznane id')
            if len(c.get('x', [])) != 3 or not np.isfinite(c['x']).all(): zle.append(k+': zły punkt')
        for c in [*d.get('e', []), *d.get('b', []), *d.get('pk', [])]:
            t = (c.get('sc') or {}).get('tnij')
            if t and (len(t) != 4 or abs(math.hypot(*t[:3])-1) > .02): zle.append(f"{reg} {c['i']}: płaszczyzna cięcia bez wektora jednostkowego")
        n[reg] = (len(W), len(d.get('b', [])), len(d.get('pk', [])))
    ma = lambda i: any(x in SA for x in potomkowie(i)); print('regiony (rury i linie, bryły, punkty):', n)
    for r, L in prz.items():
        if region and r != region: continue
        b = [i for i in L if not ma(i)]; print(f'{r}: ma miejsce {len(L)-len(b)}/{len(L)}'+(f'; brakuje: {", ".join(b[:80])}{" …" if len(b) > 80 else ""}' if b else ''))
    W = wymienianka(); w0 = [x for x in W if x[2] and (x[2] not in TT or not ma(x[2]))]; print(f'wymienianka: {len([x for x in W if x[2]])-len(w0)} z {len(W)} pokazanych; w układzie Tętnice: {sorted({x[1] for x in W if not x[2]})}')
    for x in w0: print('  BRAK z wymienianki:', *x)
    tr = sum(q['tr'] for q in SP.values()); kb = sum(os.path.getsize(f'{WYJ}/{p}.json') for p in SP if os.path.exists(f'{WYJ}/{p}.json'))/1024; print(f'paczki odd-*: {len(SP)} plików, {tr} trójkątów (limit 260 tys.), {kb:.0f} KB (limit 1600)')
    if len(SP) > 5: zle.append('za dużo paczek odd-* (najwyżej 5)')
    if tr > 260000: zle.append('za dużo trójkątów')
    if kb > 1640: zle.append('paczki za ciężkie')
    print('uwag:', len(zle)); [print('  ', z) for z in zle[:80]]; return zle
if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['sprawdz']: sprawdz(a[1] if len(a) > 1 else None)
    elif a[:1] == ['sklej']: sklej([x for x in a[1:] if not x.startswith('-')] or None)
    else: print(__doc__)
