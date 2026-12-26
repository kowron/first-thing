#!/usr/bin/env python3
"""Miara unaczynienia: przy każdym narządzie, w tętnicach i żyłach, to samo, co świeci w silniku (naczynia narządu + ich droga). Liczy:
  (1) odcinki bez rodzica – łańcuch rodziców nie dochodzi do serca/aorty, ż. głównej ani pnia ż. wrotnej, albo początek leży dalej niż promień rodzica + 1 mm od jego osi;
  (2) wolne końce – koniec odcinka (bez dalszego ciągu, bez gałęzi przy końcu) dalej niż 2 mm od narządu i od innego świecącego naczynia.
python3 pok_src/nacz_miara.py [id narządu …] [--wykaz N] [--kr]   (czyta gotowe pok/naczynia.json i dane3d_pok.json)"""
import os, sys, json; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_a = sys.argv[1:]; sys.argv = sys.argv[:1]; from nacz_lib import *; sys.argv += _a
def model(u):
    E = [dict(e) for e in json.load(open(T3+{'t': '/dane3d.json', 'z': '/dane3d_zyly.json'}[u]))['e']]; kl = lambda c: (c['i'], c.get('s') or 'S', c.get('cz') or 0); nr = {kl(c): n for n, c in enumerate(E)}; zm = []; nowe = []
    for c in json.load(open(T3+'/pok/naczynia.json'))[u]['e']:
        if 'zam' in c: n = nr[tuple(c['zam'])]; E[n].update({k: v for k, v in c.items() if k != 'zam'}); zm.append(n)
        else: nowe.append(c)
    for n in zm: nr[kl(E[n])] = n
    for c in nowe: E.append(dict(c)); nr[kl(c)] = len(E)-1; zm.append(len(E)-1)
    for n in zm:
        q = E[n].get('od')
        if q and isinstance(q[0], str): m = next((nr[q[0], x, q[2] or 0] for x in (q[1], 'S', 'L', 'P') if (q[0], x, q[2] or 0) in nr), None); E[n]['od'] = None if m is None else [m, q[3]]
    for e in E: e['P'] = np.array(e['os'], float).reshape(-1, 3)/20; e['R'] = np.array(e['r'], float)/50; e['s'] = e.get('s') or 'S'
    return E
KORZENIE = ('aorta-wstepujaca', 'pien-plucny', 'z-glowna-dolna', 'z-glowna-gorna', 'z-wrotna'); PNIE = KORZENIE+('luk-aorty', 'aorta-piersiowa', 'aorta-brzuszna'); M = {u: model(u) for u in 'tz'}; IX = {}
for u in 'tz':
    for n, e in enumerate(M[u]): IX.setdefault((u, e['i']), []).append(n)
DN = json.load(open(T3+'/dane3d_pok.json')); DD = json.load(open(T3+'/pok/naczynia.json')).get('nacz', {}); MP = json.load(open(T3+'/mapa_pok.json'))['drzewo']; OD, DZ = {}, {}
def _w(n, od=None):
    OD[n['id']] = od; DZ[n['id']] = [c['id'] for c in n.get('c', [])]; [_w(c, n['id']) for c in n.get('c', [])]
_w(MP); BR = {}
for b in DN['b']:
    if not b.get('lt') and b.get('bar') not in ('jama', 'obszar') or b.get('org'): BR.setdefault(b['i'], set()).add(b.get('ob', b['i']))
RB = {}
for b in DN['b']+DN['e']+DN['pk']:
    k = b.get('rod') if 'pak' in b and b.get('lt') else b.get('rb')
    if isinstance(k, int) and k >= 0: RB.setdefault(b['i'], set()).add(DN['b'][k].get('ob', DN['b'][k]['i']))
def bryly(i):
    """obiekty narządu pod naczyniami, tak jak w silniku"""
    pot = lambda i: [i]+[x for c in DZ[i] for x in pot(c)]; w = lambda L: {o for x in L for o in (*BR.get(x, ()), *(RB.get(x, ()) if x not in BR else ()))}; W = w([i]) or w(pot(i)); o = OD[i]
    while not W and o and OD[o]: W = w([o]) or w(pot(o)); o = OD[o]
    return W
_S = {}
def siatka(i):
    k = tuple(sorted({*bryly(i), *(x for j in DODAJ.get(i, '').split() if j in OD for x in bryly(j))}))
    if k not in _S: _S[k] = ob(*[x for x in k if any(o['id'] == x for o in O)]) if k else None
    return _S[k]
def widoczne(i, u):
    """(własne, droga) – numery odcinków; rozgałęzienia w wątrobie tylko tam, gdzie są na liście"""
    E = M[u]; ids = list(dict.fromkeys((DN['nacz'][i].get(u) or [])+(DD.get(i, {}).get(u) or []))); zb = {n for x in ids for n in IX.get((u, x), [])}; dr = set()
    if u == 'z' and any(x in ids for x in ('z-watrobowe', 'z-wrotna--g-prawa', 'z-wrotna--g-lewa')) and any(E[n].get('kol') == 2 for n in zb): dr |= set(IX.get(('z', 'z-watrobowe'), []))-zb
    for n in list(zb | dr):
        for _ in range(60):
            if not E[n].get('od'): break
            n = E[n]['od'][0]
            if n not in zb: dr.add(n)
    for q in DD.get(i, {}).get(u) or []:
        if q[0] == '-':
            H = {(a, s, int(c)) for a, s, l in (x.split('|') for x in q[1:].split(';')) for c in l.split(',')}; h = {n for n in zb | dr if (E[n]['i'], E[n]['s'], E[n].get('cz') or 0) in H}; zb -= h; dr -= h
    return zb, dr
def sprawdz(i, u):
    E = M[u]; zb, dr = widoczne(i, u); W = sorted(zb | dr); bez, kon = [], []; S = siatka(i)
    if not W: return bez, kon, 0
    dz = {}; [dz.setdefault(E[n]['od'][0], []).append(n) for n in W if E[n].get('od')]
    for n in W:
        e = E[n]; o = e.get('od')
        if not o:
            if e['i'] not in KORZENIE: bez.append((99., n))
            continue
        q = E[o[0]]; P = rowno(q['P'], .4); d = np.linalg.norm(P-e['P'][0], axis=1); j = int(d.argmin()); lim = float(np.interp(j/(max(len(P)-1, 1)), np.linspace(0, 1, len(q['R'])), q['R']))+1
        if d[j] > lim: bez.append((d[j]-lim+1, n))
    # punkty wszystkich świecących naczyń (co 1 mm) z numerem odcinka
    X, N, Rr = [], [], []
    for n in W: p = rowno(E[n]['P'], 1.); X.append(p); N += [n]*len(p); Rr.append(np.interp(np.linspace(0, 1, len(p)), np.linspace(0, 1, len(E[n]['R'])), E[n]['R']))
    X = np.vstack(X); N = np.array(N); Rr = np.concatenate(Rr); kd = cKDTree(X); kand = []
    for n in W:
        e = E[n]; L = dlg(e['P'])[-1]
        if e['i'] in PNIE or any((1-E[c]['od'][1])*L < 2.+float(e['R'][-1]) for c in dz.get(n, [])): continue
        k = e['P'][-1]; J = [j for j in kd.query_ball_point(k, 4.) if N[j] != n and N[j] not in dz.get(n, [])]; J = [j for j in J if np.linalg.norm(X[j]-k)-Rr[j] <= 2 and not (e.get('od') and N[j] == e['od'][0] and L < 6)]
        if not J: kand.append(n)
    if kand:
        if S is None: d = np.full(len(kand), 999.)
        else:
            K = np.array([E[n]['P'][-1] for n in kand]); q, d, nn = S.naj(K); w = np.einsum('ij,ij->i', K-q, nn) < 0; w &= S.m.contains(K) if S.m.is_watertight else (d < 25); d = np.where(w, 0, d-np.array([E[n]['R'][-1] for n in kand]))
        kon = [(float(x), n) for x, n in zip(d, kand) if x > 2]
    return bez, kon, len(W)
if __name__ == '__main__':
    a = [x for x in _a if x.startswith('p-')]; wy = int(_a[_a.index('--wykaz')+1]) if '--wykaz' in _a else 0; SB = SK = 0; ZL = {}
    for i in a or DN['nacz']:
        for u in 'tz':
            if not DN['nacz'][i].get(u): continue
            b, k, ile = sprawdz(i, u); SB += len(b); SK += len(k)
            for t, L in (('bez rodzica', b), ('koniec', k)):
                for d, n in L: q = ZL.setdefault((t, u, M[u][n]['i'], M[u][n]['s'], M[u][n].get('cz') or 0), [0, d, set()]); q[0] += 1; q[1] = max(q[1], d); q[2].add(i)
            if (b or k) and '--kr' not in _a: print(f"{i:34s} {u} odcinków {ile:4d}  bez rodzica {len(b):3d}  wolne końce {len(k):3d}   "+', '.join(f"{x}×{c}" for x, c in sorted({y: sum(M[u][n]['i'] == y for _, n in b+k) for y in {M[u][n]['i'] for _, n in b+k}}.items(), key=lambda x: -x[1])[:7]))
    for k, q in sorted(ZL.items(), key=lambda x: -x[1][1])[:wy]: print(k, round(q[1], 1), sorted(q[2])[:3], len(q[2]))
    print('RAZEM: odcinki bez rodzica', SB, '| wolne końce dalej niż 2 mm', SK, '| różnych odcinków', len(ZL))
