#!/usr/bin/env python3
"""Dane próbne PANELU (nie do atlasu): tętnice próbne silnika (silnik/proba/dane3d.json) + zmyślone zastępniki dla brakujących id (miejsce i strona odejścia z tablic 2D: dane.json/boki).
Wynik: silnik/proba/dane3d_panel.json. Gdy pojawi się prawdziwe T3/dane3d.json, zloz3d.py używa jego."""
import json, math, os, random
TU = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(TU); A = os.path.join(os.path.dirname(T3), 'atlas56'); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum')
czyt = lambda p: json.load(open(p, encoding='utf8')); random.seed(5)
drz = czyt(R+'/data/mapa_tetnic.json')['drzewo']; boki = czyt(A+'/silnik/wyjscie/dane.json')['boki']
def zloz():
    """prawdziwe regiony, które już są (T3/tetnice), a reszta z danych próbnych silnika"""
    import sys, shutil; sys.path.insert(0, T3+'/lib'); import tetnice as M; P = TU+'/proba/panel_t'; shutil.rmtree(P, ignore_errors=True); os.makedirs(P+'/tetnice'); jest = set()
    for f in sorted(os.listdir(T3+'/tetnice')):
        if f.endswith('.json') and not f.startswith('_'):
            try: j = czyt(T3+'/tetnice/'+f)
            except ValueError: continue
            jest |= {c['id'] for c in j['nacz']}; json.dump(j, open(P+'/tetnice/'+f, 'w'))
    j = czyt(TU+'/proba/tetnice/_proba.json'); j['nacz'] = [c for c in j['nacz'] if c['id'] not in jest]; json.dump(j, open(P+'/tetnice/_proba.json', 'w')); M.T3 = P; M.sklej(wyjscie=TU+'/proba/dane3d_baza.json', druk=False); return czyt(TU+'/proba/dane3d_baza.json')
d = zloz(); E = d['e']
KOL = []
def w(n, p):
    if n.get('typ') != 'grupa': KOL.append((n['id'], p, n)); p = n['id']
    for c in n.get('c', []): w(c, p)
w(drz, None)
dz = {}
for i, p, n in KOL: dz.setdefault(p, []).append(i)
ma = {}
for k, e in enumerate(E): ma.setdefault((e['i'], e['s']), []).append(k)
PR = {'t-podobojczykowa': 't-podobojczykowa-prawa', 't-szyjna-wspolna': 't-szyjna-wspolna-prawa'}
WIELE = {'tt-miedzyzebrowe-tylne': 9, 'tt-ledzwiowe': 4, 'gg-przelykowe': 3, 'gg-oskrzelowe': 2, 'tt-jelita-czczego-i-kretego': 8, 'gg-miedzyzebrowe-przednie': 5, 'tt-przeszywajace': 3, 'tt-dloniowe-srodrecza': 3, 'tt-podeszwowe-srodstopia': 4, 'gg-zoladkowe-krotkie': 4, 'gg-trzustkowe': 4, 'tt-sromowe-zewnetrzne': 2, 'tt-skroniowe-glebokie': 2, 'gg-skrzydlowe': 3}
SR = {'aorta-piersiowa': {'tt-miedzyzebrowe-tylne', 't-podzebrowa', 'tt-przeponowe-gorne'}, 'aorta-brzuszna': {'tt-ledzwiowe', 't-przeponowa-dolna', 't-nadnerczowa-srodkowa'}, 't-podstawna': None}
def egz(i, p, s, cz, f, bok):
    rk = ma.get((p, s)) or ma.get((PR.get(p, p), s)) or ma.get((p, 'S')) or ma.get((p, 'L'))
    if not rk: return
    r = E[max(rk, key=lambda k: E[k]['dl'])]; P = [[r['os'][3*j+q]/20 for q in range(3)] for j in range(len(r['os'])//3)]; n = len(P); x = f*(n-1); a = min(n-2, int(x)); u = x-a
    q0 = [P[a][q]+(P[a+1][q]-P[a][q])*u for q in range(3)]; i0, i1 = max(0, a-2), min(n-1, a+3); t = [P[i1][q]-P[i0][q] for q in range(3)]; l = math.sqrt(sum(x*x for x in t)) or 1; t = [x/l for x in t]
    v = [1, 0, 0]; 
    if abs(t[0]) > .8: v = [0, 0, 1]
    bx = 1 if bok == 'P' else -1
    if s == 'P': bx = -bx
    dot = sum(v[q]*t[q] for q in range(3)); v = [(v[q]-dot*t[q]) for q in range(3)]; l = math.sqrt(sum(x*x for x in v)) or 1; v = [x/l*bx for x in v]; g = [random.uniform(-.35, .35) for _ in range(3)]; g[1] -= .25
    dl = max(14, min(120, r['dl']*random.uniform(.22, .5))); r0 = max(.4, min(.62*r['r'][min(len(r['r'])-1, round(x))]/50, 3.2)*random.uniform(.55, .9)); os_, rr = [], []
    for k in range(13):
        c = k/12; b = [q0[q]+dl*(v[q]*(c-.18*c*c)+t[q]*(.32*c+.3*c*c)+g[q]*.5*c*c)+dl*.03*math.sin(c*7+q) for q in range(3)]
        if k == 0: b = q0
        os_ += [round(z*20) for z in b]; rr.append(max(15, round(r0*(1-.45*c)*50)))
    ma.setdefault((i, s), []).append(len(E)); E.append(dict(i=i, s=s, **({'cz': cz} if cz else {}), od=[E.index(r), round(f, 4)], dl=round(dl*1.1, 1), os=os_, r=rr))
ile = 0; jest = {e['i'] for e in E}
for i, p, n in KOL:
    if i in jest or p is None or n.get('typ') in ('serce', 'kolo') or i in PR.values(): continue
    L = dz[p]; b = boki.get(i); m = WIELE.get(i, 1); ile += 1
    strony = ['S'] if (p, 'S') in ma and not (p in SR and (SR[p] is None or i in SR[p])) else ['L', 'P']
    for s in strony:
        for c in range(m):
            f = b[1] if b else (L.index(i)+1)/(len(L)+1)
            if n.get('u') == 'dalej': f = 1
            elif m > 1: f = min(.98, max(.03, (c+.7)/(m+.4) if m > 2 else f+(c-.5)*.1))
            egz(i, p, s, c+1 if m > 1 else 0, min(1, max(0, f)), b[0] if b else ('P' if L.index(i) % 2 else 'L'))
json.dump(d, open(TU+'/proba/dane3d_panel.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print('dopisane zastępniki:', ile, 'egzemplarzy razem', len(E), 'id', len({e['i'] for e in E}))
