"""Karty struktur do spaceru – wyłącznie z rejestrów (dane/rejestr_*.json) – i miejsca napisów policzone z modelu. python3 karty.py → ../dane/ucho-karty.json

karta: pl, la, skr (krótki napis), r (należy do), cz (części), za (co za ścianą), lacz (co łączy albo do czego się przyczepia), zam (co zamyka), wym (wymiary), czyn (czynność), s (strona)
napis: {i: identyfikator, p: pomieszczenie, x: punkt na powierzchni, n: normalna, r: wielkość obszaru w mm, w: waga (mniejsza – ważniejsza), t: 1 – tylko „w tym miejscu także”}"""
import glob, json
from pathlib import Path
import numpy as np, trimesh
from zrodlo import ROB, ATLAS
D = json.load(open(ROB + '/model.json')); Z = np.load(ROB + '/model.npz'); E = D['etykiety']; R = {}
for f in glob.glob(ATLAS + '/dane/rejestr_*.json'):
    for s in json.load(open(f))['struktury']: R[s['id']] = s
w_sp = {x for e in E for x in e}; dod = set()
for i in list(w_sp):                                                                      # nadrzędne nazwy (np. kosteczki słuchowe) i to, co za ścianą – też mają kartę
    x = R[i].get('rodzic')
    while x: dod.add(x); x = R[x].get('rodzic')
    dod |= set(R[i].get('za_sciana') or []) | set(R[i].get('zamyka') or [] if isinstance(R[i].get('zamyka'), list) else [])
K = {}; lista = lambda x: [] if not x else x if isinstance(x, list) else [x]
for i in sorted(w_sp | dod):
    s = R[i]; k = dict(pl=s['pl'], la=s.get('la'), skr=s.get('skr'), r=s.get('rodzic'), s=s['strona'], wym=s.get('wymiar'), czyn=s.get('czynnosc')); k['za'] = lista(s.get('za_sciana')); k['lacz'] = [x for x in lista(s.get('laczy')) if x in R]; k['zam'] = [x for x in lista(s.get('zamyka')) if x in R]
    cz = lista(s.get('czesci')) or sorted((x for x in w_sp if R[x].get('rodzic') == i), key=lambda x: R[x].get('kolej', 0)); k['cz'] = [x for x in cz if x in w_sp | dod]; K[i] = {a: b for a, b in k.items() if b}
for i in {x for k in K.values() for l in ('za', 'lacz', 'zam') for x in k.get(l, [])} | {k['r'] for k in K.values() if 'r' in k}:
    if i not in K: K[i] = dict(pl=R[i]['pl'], la=R[i].get('la'), s=R[i]['strona'], tylko=1)
# — miejsca napisów
WAZ = {'sciana-pokrywkowa': 0, 'sciana-zyly-szyjnej': 0, 'sciana-blednikowa': 0, 'sciana-bloniasta': 0, 'sciana-szyjno-tetnicza': 0, 'sciana-sutkowa': 0, 'jama-sutkowa': 0, 'blona-bebenkowa': 1, 'mloteczek': 1, 'kowadelko': 1, 'strzemiaczko': 1, 'wzgorek': 1, 'okienko-przedsionka': 1, 'okienko-slimaka': 1, 'ujscie-bebenkowe-trabki-sluchowej': 1, 'wejscie-do-jamy-sutkowej': 1, 'struna-bebenkowa': 1, 'wynioslosc-piramidowa-jamy-bebenkowej': 1, 'miesien-napinacz-blony-bebenkowej': 1, 'miesien-strzemiaczkowy': 1, 'przewod-sluchowy-zewnetrzny-kostny': 1, 'przewod-sluchowy-zewnetrzny-chrzestny': 1, 'zachylek-kulisty': 1, 'zachylek-eliptyczny': 1, 'grzebien-przedsionka': 1, 'kanal-polkolisty-przedni': 1, 'kanal-polkolisty-tylny': 1, 'kanal-polkolisty-boczny': 1, 'slimak': 0, 'przedsionek': 0, 'schody-przedsionka': 1, 'schody-bebenka': 1, 'osklepek-slimaka': 1, 'wrzecionko': 1, 'blaszka-spiralna-kostna': 1, 'odnoga-wspolna-kanalow-polkolistych': 1, 'jama-muszli': 1, 'skrawek': 1, 'ciesn-przewodu-sluchowego-zewnetrznego': 1, 'czesc-napieta-blony-bebenkowej': 1, 'czesc-wiotka-blony-bebenkowej': 1, 'pepek-blony-bebenkowej': 1, 'stozek-swietlny': 1, 'wynioslosc-kanalu-nerwu-twarzowego': 1, 'wynioslosc-kanalu-polkolistego-bocznego': 1}
ob = {}
for n, c in enumerate(D['czesci']):
    v, t, l = Z[f'v{n}'].astype(float), Z[f't{n}'].astype(int), Z[f'l{n}']; m = trimesh.Trimesh(v, t, process=False); nv = np.asarray(m.vertex_normals); pw = np.zeros(len(v)); np.add.at(pw, t.ravel(), np.repeat(m.area_faces / 3, 3)); pok = {'pj': 'pj', 'v': 'vl'}.get(c['pok'], c['pok'])
    if c.get('sciana'): nv = -nv
    for q in pok:
        if c['mat'] == 'niebo': continue
        for e in np.unique(l):
            if not E[e]: continue
            j = l == e
            for k, i in enumerate(E[e]):
                if c['mat'] == 'blednik' and q == 'l' and i.startswith(('sciana-', 'zachylek-', 'plamk', 'grzebien-', 'piramida-', 'otwor-')): continue
                if q == 'p' and c['n'] == 'jama' or c['mat'] == 'blednik' and q == 'v' and v[j].mean(0)[0] > -3.2: continue
                ob.setdefault((q, i, 0 if k == 0 else 1), []).append((v[j], nv[j] * (-1 if c['mat'] == 'blednik' and q == 'l' else 1), pw[j]))
N = []
for (q, i, wt), L in ob.items():
    if wt and (q, i, 0) in ob: continue
    v, n, a = (np.concatenate([x[k] for x in L]) for k in range(3)); sr = (v * a[:, None]).sum(0) / a.sum(); nz = (n * a[:, None]).sum(0); rr = float(np.sqrt((np.linalg.norm(v - sr, axis=1) ** 2 * a).sum() / a.sum())); c = {'v': (-5.8, 3.7, -3.1), 'p': (.6, -1.4, float(np.clip(sr[2] + 4, 3, 24)))}.get(q, (-9, 6.8, 6.9) if sr[0] < -5.5 and sr[1] > 3.5 else (-1.4, -.5 if sr[1] < 3.8 else 2., -3.4)); ku = np.array(c) - v; ku /= np.linalg.norm(ku, axis=1)[:, None]; d = np.linalg.norm(v - sr, axis=1) + (0 if q in 'lz' else .9 * min(rr, 2) * (1 - (n * ku).sum(1))); x = d.argmin(); N.append(dict(i=i, p=q, x=v[x].round(2).tolist(), n=n[x].round(2).tolist(), r=round(float(np.sqrt((np.linalg.norm(v - sr, axis=1) ** 2 * a).sum() / a.sum())), 2), w=WAZ.get(i, 2 if not wt else 3), **({'t': 1} if wt and i not in WAZ else {})))
wy = dict(karty=K, napisy=sorted(N, key=lambda q: (q['p'], q['w'], q['i']))); p = Path(__file__).parent.parent / 'dane' / 'ucho-karty.json'; p.write_text(json.dumps(wy, ensure_ascii=False, separators=(',', ':'))); print('karty', len(K), 'napisy', len(N), p.stat().st_size // 1024, 'KB')
