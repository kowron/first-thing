"""Buduje paczki ciała: python3 cialo/buduj.py podstawa|narzady|… [--od-nowa]   → cialo/wyjscie/<paczka>.json + spis.json"""
import sys, os, json, time, hashlib, subprocess, pickle
for _z in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "NUMBA_NUM_THREADS"): os.environ[_z] = "1"
import numpy as np
from multiprocessing import Pool
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from siatki import *; import obiekty, swiatlo, wlokna
from scipy.spatial import cKDTree
SK = {'podstawa': .62, 'miesnie-tulow': .66, 'miesnie-kd': .74, 'miesnie-kg': .82, 'narzady': .85, 'miesnie-glowa': .78, 'mozg': .72, 'zenskie': .9}   # mnożnik budżetu trójkątów paczki
WYJ = C3+'/wyjscie/'; os.makedirs(WYJ, exist_ok=True)
def nazwy(zr, str_):
    if zr is None: return []
    L = zr if isinstance(zr, list) else [zr]; w = {'L': ('left', 'Left'), 'P': ('right', 'Right')}.get(str_)
    return [(x.replace('~', w[1]) if x.startswith('~') else x.replace('~', w[0])) if w else x for x in L]
_MOD = open(C3+'/modele.py').read().split('\n# =====')
def _zrodlo(f): return next((hashlib.md5(x.encode()).hexdigest() for x in _MOD if f'def {f}(' in x), '')      # zmiana kodu w dziale modeli = nowe liczenie
def przed_kosc(v, t, kosc, kier, zas, s):
    """punkty mięśnia leżące po niewłaściwej stronie cienkiej kości przesuwa wzdłuż kier przed jej powierzchnię"""
    d = np.array(kier, float)*([-1, 1, 1] if s == 'P' else [1, 1, 1]); d /= np.linalg.norm(d); sc = scena(*wczytaj(nazwy(kosc.replace('_', ' '), s if s != 'S' else 'L'))); p = v-d*.6; r = np.zeros(len(v)); D = np.tile(d.astype('f4'), (len(v), 1))
    for _ in range(3): h = sc.run((p+d*r[:, None]).astype('f4'), D, query='DISTANCE'); m = (h < 1e4) & (r+h < zas); r[m] += h[m]+.3
    r = np.where(r > 0, r+1.5, 0); x = r.copy()
    for _ in range(6): x = np.maximum(r, swiatlo.rozmyj(x, t, 1, .6))
    return v+d*x[:, None]
def przygotuj(a):
    """siatka gęsta i gładka jednego obiektu jednej strony"""
    o, s = a; k = hashlib.md5(repr((nazwy(o['zr'], s), o['dl'], o['sk'], o.get('f'), o.get('arg'), _zrodlo(o['f']) if o.get('f') else 5 if not o.get('przed') else 7, o.get('puch'), o.get('przed'), *([o['sx']] if o.get('sx') else []), *(['oko3'] if o.get('na_oku') else []), *([s] if o.get('f') and not o.get('lustro', True) else []))).encode()).hexdigest()[:16]; c = f'{ROB}{k}.npz'
    if os.path.exists(c) and not o.get('swiezo'): z = np.load(c); return z['v'], z['t'], (z['w'] if 'w' in z.files else None), (dict(sz=int(z['q'][0]), dl=int(z['q'][1])) if 'q' in z.files else None), (z['n'] if 'n' in z.files else None)
    ww = ()
    if o.get('f'):
        import modele; r = getattr(modele, o['f'])(s, *(o.get('arg') or [])); v, t = r[:2]; ww = r[2:]
    else:
        V, T, q = [], [], 0
        for x in nazwy(o['zr'], s):
            for f in pliki(x) or [None]:
                if f is None: raise KeyError(x)
                v, t = wczytaj(f)
                if o['dl']:
                    m = len(v); v, t, n0 = zagesc(v, t, o['dl']); g = np.full(len(v), .0); g[:n0] = len(v)/n0
                    if o['sk']: v = wygladz(v, t, o['sk'], g)
                V.append(v); T.append(t+q); q += len(v)
        v, t = np.concatenate(V), np.concatenate(T)
    if o.get('sx'): v = v*[o['sx'], 1, 1]
    if o.get('puch'): v = v+normalne(v, t)*o['puch']
    if o.get('na_oku'):      # mięśnie gałki: leżą na twardówce, nie w niej
        w = wczytaj('Left sclera' if s != 'P' else 'Right sclera')[0]; A = np.c_[2*w, np.ones(len(w))]; q = np.linalg.lstsq(A, (w**2).sum(1), rcond=None)[0]; oko = q[:3]; R = np.quantile(np.linalg.norm(w-oko, axis=1), .9); d = v-oko; r = np.linalg.norm(d, axis=1); n_ = normalne(v, t); zew = (n_*d).sum(1) > 0; m = r < R+2.2; r2 = np.where(m, np.maximum(r, np.where(zew, R+.75, R+.15)), r); r2 = np.where(m & ~zew, np.minimum(r2, np.maximum(r, R+.15)), r2); v = oko+d*(r2/np.maximum(r, 1e-6))[:, None]
    if o.get('przed'): v = przed_kosc(v, t, *o['przed'], s)
    if len(ww) > 3: np.savez(c, v=v.astype('f4'), t=t.astype('i4'), n=ww[3].astype('f4')); return v, t, None, None, ww[3]
    if len(ww): np.savez(c, v=v.astype('f4'), t=t.astype('i4'), w=ww[0].astype('f4'), q=np.array(ww[1:3])); return v, t, ww[0], dict(sz=ww[1], dl=ww[2]), None
    np.savez(c, v=v.astype('f4'), t=t.astype('i4')); return v, t, None, None, None
def lustrzane(a, b):
    """czy strona P jest odbiciem L; zwraca przesunięcie l (x' = l − x) albo None"""
    va, vb = a[0], b[0]; l = round(float(np.median([va[:, 0].min()+vb[:, 0].max(), va[:, 0].max()+vb[:, 0].min()])), 1); 
    best = None
    for q in {l, 0., 1.3}:
        m = va[::max(1, len(va)//400)]*[-1, 1, 1]+[q, 0, 0]; d = cKDTree(vb).query(m)[0]; e = np.percentile(d, 95)
        if best is None or e < best[0]: best = (e, q)
    return best[1] if best[0] < 2.2 else None
def zbuduj(pak):
    t0 = time.time(); S = [o for o in obiekty.SPIS if o['pak'] == pak]; zad = [(o, s) for o in S for s in (('L',) if o.get('odbij') else ('L', 'P') if o['para'] else ('S',))]
    with Pool(3) as p: G = p.map(przygotuj, zad, chunksize=4)
    print('pusto:', [o['id'] for (o, _), g in zip(zad, G) if not len(g[1])]); print('siatki', round(time.time()-t0, 1), 's, trójkątów', sum(len(g[1]) for g in G)); E = []
    for (o, s), (v, t, w, q, nn) in zip(zad, G):
        if s == 'P' and E and E[-1]['o']['id'] == o['id'] and o.get('lustro', True):
            l = lustrzane((E[-1]['v'], E[-1]['t']), (v, t))
            if l is not None: E[-1]['l'] = l; continue
        E.append(dict(o=o if q is None else {**o, 'd': {**(o.get('d') or {}), **q}}, w0=w, n0=nn, s=s, v=v.astype('f8'), t=t.astype('i8'), l=(0. if o['odbij'] is True else float(o['odbij'])) if o.get('odbij') else None))
    U = uprosc([(e['v'], e['t'], round(e['o']['tr']*(SK.get(pak, 1) if pak != 'podstawa' or e['o']['g'] in ('kosc', 'chrzastka') else 1)), 2.5, e['o'].get('wn', .6), dict(n=e['n0'], lock=e['n0'] is not None)) for e in E])
    for e, (v, t, n, u) in zip(E, U): e['v'], e['t'], e['n'] = v, t, n; e['wl'] = e['w0'][u] if e['w0'] is not None else None
    print('uproszczone', round(time.time()-t0, 1), 's; trójkątów z lustrem', sum(len(e['t'])*(1 if e['l'] is None else 2) for e in E), '; tylko L:', sum(e['l'] is not None for e in E), 'rozłączne pary:', [e['o']['id'] for e in E if e['s'] == 'P'][:40])
    for e in E:
        if e['wl'] is None and e['o']['mat'] in ('miesien', 'sciegno', 'przepona'):
            w = [wlokna_obj(e)]; e['wl'], q = w[0]; e['o'] = {**e['o'], 'd': {**(e['o'].get('d') or {}), **q}}
        if e['o']['mat'] == 'serce':      # tłuszcz nasierdziowy: wzdłuż bruzd, czyli przy naczyniach wieńcowych
            from scipy.spatial import cKDTree as KD; import re
            W, q = wlokna_obj({**e, 'o': {**e['o'], 'os_': (.55, -.55, -.62), 'mat': 'miesien'}}); f = T3+'/tetnice/klatka.json'; P = [wczytaj(x)[0] for x in ('re:^(Great|Middle|Small) cardiac vein', 're:^Anterior interventricular vein', 'Coronary sinus', 're:^(Right|Left) coronary artery$', 're:circumflex branch of left coronary') if any(pliki(y) for y in [x])]
            if os.path.exists(f): P += [np.array(c['os'], float).reshape(-1, 3) for c in json.load(open(f))['nacz'] if re.search('^t-wiencowa|^g-miedzykomorowa|^g-okalajaca', c['id']) and not c.get('cz')]
            d_ = KD(np.concatenate(P)).query(e['v'])[0]; W[:, 3] = 255*np.clip(1.12-d_/7.2, 0, 1); e['wl'] = swiatlo_rozmyj4(W, e['t']); e['o'] = {**e['o'], 'd': {**(e['o'].get('d') or {}), **q}}
        if e['o'].get('apo') == 'skosny':      # rozcięgno m. skośnego zewnętrznego: blaszka pochewki m. prostego i więzadło pachwinowe
            x, z = np.abs(e['v'][:, 0]), e['v'][:, 2]; b = np.interp(z, [800, 905, 925, 985, 1060, 1130, 1200], [150, 150, 122, 84, 76, 74, 66]); e['wl'][:, 3] = np.maximum(e['wl'][:, 3], 255*np.clip((b+7-x)/14, 0, 1)*(e['v'][:, 1] < -90))
    print('włókna', round(time.time()-t0, 1), 's')
    swiatlo_grup(E, pak); print('światło', round(time.time()-t0, 1), 's'); zapisz(pak, E); print('razem', round(time.time()-t0, 1), 's')
    if pak == 'zenskie':      # dla regionu „miednica”
        D = {}
        for e in E:
            for z in 'LP' if e['l'] is not None else 'S': m = z == 'P'; D[f"{e['o']['id']}_{z}_v"] = (e['v']*[-1, 1, 1] if m else e['v']).astype('f4'); D[f"{e['o']['id']}_{z}_t"] = (e['t'][:, ::-1] if m else e['t']).astype('i4')
        np.savez(C3+'/zenskie.npz', **D)
def wlokna_obj(e):
    """włókna liczone osobno dla każdej bryły obiektu (np. mięśnie glistowate), kierunek zapasowy: o['os_'] (dla strony P odbity)"""
    o, v, t = e['o'], e['v'], e['t']; k, l = skladowe(v, t); W = np.zeros((len(v), 4)); W[:, 1:3] = 128; Q = []
    d = o.get('os_'); d = None if d is None else np.array(d, float)*([-1, 1, 1] if e['s'] == 'P' else [1, 1, 1])
    for i in range(k):
        f = t[l == i]
        if len(f) < 24: continue
        u = np.unique(f); m = np.full(len(v), -1); m[u] = np.arange(len(u))
        try: w, q = wlokna.wlokna(v[u], m[f], d, o.get('sciegna', (1, 1)), o.get('prog', .40), o.get('srodek', False), o.get('brz')); W[u] = w; Q.append((len(f), q))
        except Exception as x: print('włókna', o['id'], i, x)
    q = max(Q, key=lambda a: a[0])[1] if Q else dict(sz=10, dl=60); return W, q
def swiatlo_rozmyj4(W, t): W = W.copy(); W[:, 3] = swiatlo.rozmyj(W[:, 3], t, 3, .5); return W
def scena_z(E):
    V, T, q = [], [], 0
    for e in E:
        V.append(e['v']); T.append(e['t']+q); q += len(e['v'])
        if e['l'] is not None: V.append(e['v']*[-1, 1, 1]+[e['l'], 0, 0]); T.append(e['t'][:, ::-1]+q); q += len(e['v'])
    return np.concatenate(V), np.concatenate(T)
def swiatlo_grup(E, pak):
    """okluzja grupami; pole 'ag' obiektu = grupa zasłaniania (domyślnie g), 'tlo' = dodatkowe siatki zasłaniające z pliku"""
    gr = {}
    for e in E: gr.setdefault(e['o'].get('ag') or {'chrzastka': 'kosc', 'sciegno': 'miesien'}.get(e['o']['g'], e['o']['g']), []).append(e)
    tl = ROB+'tlo_kosc.npz'
    for g, L in gr.items():
        if g == 'kosc' and pak == 'podstawa': v, t = scena_z(L); np.savez(tl, v=v.astype('f4'), t=t.astype('i4'))
        warstwy = sorted({e['o']['gleb'] for e in L}) if g in ('miesien', 'mozg') else [None]
        for w in warstwy:
            v, t = scena_z([e for e in L if (w is None or e['o']['gleb'] >= w) and not e['o'].get('nie_zaslania')])
            if (g in ('miesien', 'oko') or g == 'kosc' and pak != 'podstawa') and os.path.exists(tl): z = np.load(tl); t = np.concatenate([t, z['t']+len(v)]); v = np.concatenate([v, z['v']])
            if g == 'skora': v, t = scena_z([e for e in L if (e['o'].get('d') or {}).get('plec') != 'k'])
            s = scena(v, t); z = {'kosc': 32., 'skora': 25., 'mozg': 9., 'oko': 8., 'narzad': 30., 'miesien': 20.}.get(g, 30.)
            for e in L:
                if w is not None and e['o']['gleb'] != w: continue
                r = float(np.linalg.norm(e['v'].max(0)-e['v'].min(0))); a, h = swiatlo.okluzja(e['v'], e['n'], s, 96, e['o'].get('zas', z)); e['a'] = np.stack([swiatlo.rozmyj(a, e['t'], 1), swiatlo.rozmyj(h, e['t'], 1), swiatlo.wypuklosc(e['v'], e['n'], e['t'], e['o'].get('ks', min(9, max(2.5, r/28))))], 1)
def zapisz(pak, E):
    E.sort(key=lambda e: (e['o']['mat'],)); b = b''; ob = []
    def daj(x):
        nonlocal b; p = len(b); b += x.tobytes(); b += b'\0'*(-len(b) % 4); return p
    for e in E:
        o, v, t, n = e['o'], e['v'], e['t'], e['n']; q = np.random.default_rng(1).integers(0, len(t), 400); L = np.median(np.linalg.norm(v[t[:, 0]]-v[t[:, 1]], axis=1)); krok = float(np.clip(L/48, .01, .2)); krok = float(f'{krok:.2g}')
        a = e['a']; A = np.stack([np.round(np.clip(a[:, 0], 0, 1)*63)*4, np.round(np.clip(a[:, 1], 0, 1)*63)*4, np.clip(np.round(a[:, 2]*31)*4+128, 0, 252)], 1).astype('u1')
        if e.get('wl') is not None: A = np.concatenate([A, np.clip(np.round(e['wl']), 0, 255).astype('u1')], 1)
        ob.append(dict(id=o['id'], n=o['n'], la=o['la'], g=o['g'], mat=o['mat'], gleb=o['gleb'], str=o.get('strona', e['s']), nv=len(v), nt=len(t), krok=krok, p=daj(v.astype('<f4')), nn=daj(n.astype('<f4')), t=daj(t.astype('<u4')), a=daj(np.ascontiguousarray(A)), w=int(e.get('wl') is not None), l=e['l'], d=o.get('d')))
    p = f'{ROB}k_{pak}'; open(p+'.bin', 'wb').write(b); json.dump(dict(pak=pak, ob=ob), open(p+'.json', 'w'), ensure_ascii=False)
    r = subprocess.run(['node', '--max-old-space-size=4000', C3+'/koder.mjs', p, WYJ+pak+'.json'], capture_output=True, text=True); print(r.stdout[-900:], r.stderr[-2500:])
    if r.returncode: raise SystemExit(1)
    q = json.loads(r.stdout.strip().split('\n')[-1]); f = WYJ+'spis.json'; s = json.load(open(f)) if os.path.exists(f) else dict(v=2, paczki={}); s['paczki'][pak] = dict(plik=pak+'.json', kB=q['kB'], punkty=q['punkty'], trojkaty=q['trojkaty'], obiekty=[dict(id=o['id'], n=o['n'], la=o['la'], g=o['g'], str='L+P' if o['l'] is not None else o['str'], gleb=o['gleb']) for o in ob]); json.dump(s, open(f, 'w'), ensure_ascii=False)
if __name__ == '__main__':
    for p in [a for a in sys.argv[1:] if not a.startswith('-')] or ['podstawa']: zbuduj(p)
