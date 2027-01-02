"""Karty struktur do spaceru – wyłącznie z rejestrów (dane/rejestr_*.json) – i miejsca napisów policzone z modelu. python3 karty.py → ../dane/ucho-karty.json

karta: pl, la, skr (krótki napis), r (należy do), cz (części), za (co za ścianą), lacz (co łączy albo do czego się przyczepia), zam (co zamyka), wym (wymiary), czyn (czynność), s (strona)
napis: {i: identyfikator, p: pomieszczenie, x: punkt na powierzchni – taki, który widać z największej liczby miejsc, n: normalna, o: gdzie stanąć, żeby go zobaczyć (stanowiska.json), r: wielkość obszaru w mm, w: waga (mniejsza – ważniejsza), t: 1 – tylko „w tym miejscu także”}"""
import glob, json, sys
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
obce = lambda x, r: r and r.startswith('nerw-') and not x.startswith(('nerw', 'gal', 'czesc', 'zwoj', 'splot', 'struna'))                 # kanał, którym biegnie nerw, nie jest częścią nerwu
K = {}; lista = lambda x: [] if not x else x if isinstance(x, list) else [x]
for i in sorted(w_sp | dod):
    s = R[i]; k = dict(pl=s['pl'], la=s.get('la'), skr=s.get('skr'), r=None if obce(i, s.get('rodzic')) else s.get('rodzic'), s=s['strona'], wym=s.get('wymiar'), czyn=s.get('czynnosc')); k['za'] = lista(s.get('za_sciana')); k['lacz'] = [x for x in lista(s.get('laczy')) if x in R]; k['zam'] = [x for x in lista(s.get('zamyka')) if x in R]
    cz = lista(s.get('czesci')) or sorted((x for x in w_sp if R[x].get('rodzic') == i and not obce(x, i)), key=lambda x: R[x].get('kolej', 0)); k['cz'] = [x for x in cz if x in w_sp | dod]; K[i] = {a: b for a, b in k.items() if b}
for i in {x for k in K.values() for l in ('za', 'lacz', 'zam') for x in k.get(l, [])} | {k['r'] for k in K.values() if 'r' in k}:
    if i not in K: K[i] = dict(pl=R[i]['pl'], la=R[i].get('la'), s=R[i]['strona'], tylko=1)
# — miejsca napisów
WAZ = {'sciana-pokrywkowa': 0, 'sciana-zyly-szyjnej': 0, 'sciana-blednikowa': 0, 'sciana-bloniasta': 0, 'sciana-szyjno-tetnicza': 0, 'sciana-sutkowa': 0, 'jama-sutkowa': 0, 'blona-bebenkowa': 1, 'mloteczek': 1, 'kowadelko': 1, 'strzemiaczko': 1, 'wzgorek': 1, 'okienko-przedsionka': 1, 'okienko-slimaka': 1, 'ujscie-bebenkowe-trabki-sluchowej': 1, 'wejscie-do-jamy-sutkowej': 1, 'struna-bebenkowa': 1, 'wynioslosc-piramidowa-jamy-bebenkowej': 1, 'miesien-napinacz-blony-bebenkowej': 1, 'miesien-strzemiaczkowy': 1, 'przewod-sluchowy-zewnetrzny-kostny': 1, 'przewod-sluchowy-zewnetrzny-chrzestny': 1, 'zachylek-kulisty': 1, 'zachylek-eliptyczny': 1, 'grzebien-przedsionka': 1, 'kanal-polkolisty-przedni': 1, 'kanal-polkolisty-tylny': 1, 'kanal-polkolisty-boczny': 1, 'slimak': 0, 'przedsionek': 0, 'schody-przedsionka': 1, 'schody-bebenka': 1, 'osklepek-slimaka': 1, 'wrzecionko': 1, 'blaszka-spiralna-kostna': 1, 'odnoga-wspolna-kanalow-polkolistych': 1, 'jama-muszli': 1, 'skrawek': 1, 'ciesn-przewodu-sluchowego-zewnetrznego': 1, 'czesc-napieta-blony-bebenkowej': 1, 'czesc-wiotka-blony-bebenkowej': 1, 'pepek-blony-bebenkowej': 1, 'stozek-swietlny': 1, 'wynioslosc-kanalu-nerwu-twarzowego': 1, 'wynioslosc-kanalu-polkolistego-bocznego': 1}
ob = {}
for n, c in enumerate(D['czesci']):
    v, t, l = Z[f'v{n}'].astype(float), Z[f't{n}'].astype(int), Z[f'l{n}']; m = trimesh.Trimesh(v, t, process=False); nv = np.asarray(m.vertex_normals); pw = np.zeros(len(v)); np.add.at(pw, t.ravel(), np.repeat(m.area_faces / 3, 3)); pok = {'pj': 'pj', 'slimak-zamkniety': ['l1'], 'slimak-otwarty': ['l2'], 'blaszka-blonna': ['l2'], 'schody-bebenka': []}.get(c['n'], {'pj': 'pj'}.get(c['pok'], [c['pok']]))
    if c.get('sciana'): nv = -nv
    for q in pok:
        if c['mat'] == 'niebo': continue
        for e in np.unique(l):
            if not E[e] or c['n'] == 'kapsulka' and 'slimak' in E[e]: continue
            j = l == e
            for k, i in enumerate(E[e]):
                if q == 'v' and i in ('schody-przedsionka', 'kanal-spiralny-slimaka', 'slimak'): continue                 # z przedsionka widać tylko otwór; schody nazywają się w ślimaku
                if q == 'p' and c['n'] == 'jama' or c['mat'] == 'blednik' and q == 'v' and v[j].mean(0)[0] > -3.2: continue
                ob.setdefault((q, i, 0 if k == 0 else 1), []).append((v[j], nv[j] * (-1 if c['n'] == 'blona' and q == 'j' else 1), pw[j]))
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh
ST = {k: np.array(v) for k, v in json.load(open(Path(__file__).parent / 'stanowiska.json')).items()}; SK = {'p': 1., 'j': 1., 'v': .5}; SC = {}
for q, war in (('p', ('p', 'pj', 'j')), ('j', ('j', 'pj', 'p')), ('v', ('v',))):
    v, t, n = [], [], 0
    for k, c in enumerate(D['czesci']):
        if c['pok'] in war and c['mat'] != 'cienka' and not (c['n'] == 'blona' and q == 'p'): v.append(Z[f'v{k}']); t.append(Z[f't{k}'] + n); n += len(v[-1])
    SC[q] = rtcs.EmbreeScene(); TriangleMesh(SC[q], np.vstack(v).astype(np.float32), np.vstack(t).astype(np.int32))
# błędnik z zewnątrz: punkt i kierunek patrzenia (k: obrót i wzniesienie kamery), z którego go widać; pierwszeństwo ma widok, w którym miejsce się otwiera (MIEJSCA w src/spacer.js)
for q, war in (('l1', ('kapsulka', 'slimak-zamkniety', 'n-VIII')), ('l2', ('kapsulka', 'slimak-otwarty', 'blaszka-blonna', 'n-VIII'))):
    v, t, n = [], [], 0
    for k, c in enumerate(D['czesci']):
        if c['n'] in war: v.append(Z[f'v{k}']); t.append(Z[f't{k}'] + n); n += len(v[-1])
    SC[q] = rtcs.EmbreeScene(); TriangleMesh(SC[q], np.vstack(v).astype(np.float32), np.vstack(t).astype(np.int32))
def ku(az, el): return np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)])
_i = np.arange(90) + .5; _el = np.arcsin(1 - 2 * _i / 90); _az = (_i * 2.39996 + np.pi) % (2 * np.pi) - np.pi; ORB = {'l1': (.05, .2), 'l2': (.22, .5)}
def z_zewnatrz(v, n, od, rr, q):
    K_ = [ORB[q]] + [(a, e) for a, e in zip(_az, _el) if abs(e) < 1.15]; D_ = np.array([ku(*k) for k in K_]); kand = np.argsort(od)[np.unique(np.linspace(0, len(v) - 1, min(len(v), 70)).astype(int))]; naj = (-9, od.argmin(), K_[0])
    for c in kand:
        pr = D_ @ n[c]; ok = np.where(pr > .25)[0]
        if not len(ok): continue
        ok = ok[SC[q].run(np.tile(v[c] + n[c] * .06, (len(ok), 1)).astype(np.float32), D_[ok].astype(np.float32), query='DISTANCE') > 30]
        for j in ok:
            oc = min(pr[j], .75) + .45 * (D_[j] @ D_[0]) + (.5 if j == 0 else 0) - .7 * od[c] / max(rr, .4)
            if oc > naj[0]: naj = (oc, c, K_[j])
    return naj[1], [round(float(a), 2) for a in naj[2]]
N = []; slepe = []; KAN = {}; UJ = Path(__file__).parent / 'ujecia.json'; UJ = json.loads(UJ.read_text()) if UJ.exists() and '--kandydaci' not in sys.argv else {}
for (q, i, wt), L in ob.items():
    if wt and (q, i, 0) in ob: continue
    v, n, a = (np.concatenate([x[k] for x in L]) for k in range(3)); sr = (v * a[:, None]).sum(0) / a.sum(); od = np.linalg.norm(v - sr, axis=1); rr = float(np.sqrt((od ** 2 * a).sum() / a.sum())); w = dict(i=i, p=q, r=round(rr, 2), w=WAZ.get(i, 2 if not wt else 3), **({'t': 1} if wt and i not in WAZ else {})); x = od.argmin(); o = None
    if q[0] == 'l': x, w['k'] = z_zewnatrz(v, n, od, rr, 'l2' if q == 'l2' else 'l1'); w['p'] = 'l'; w |= {'l1': {'z': 1}, 'l2': {'z': 2}}.get(q, {})
    if q in ST:                                                                             # punkt widoczny z jak największej liczby stanowisk, a przy tym blisko środka obszaru
        oko = ST[q] + (0, 1.15 * SK[q], 0); kand = np.argsort(od)[np.unique(np.linspace(0, len(v) - 1, min(len(v), 160)).astype(int))]; T = []
        for c in kand:
            k = v[c] + n[c] * .06 - oko; dl = np.linalg.norm(k, axis=1); D_ = k / dl[:, None]; prz = -(D_ @ n[c]); ok = np.where((dl > 1.1 * SK[q]) & (dl < 13) & (prz > .18) & (np.abs(D_[:, 1]) < .93))[0]
            if not len(ok): continue
            ok = ok[SC[q].run(oko[ok].astype(np.float32), D_[ok].astype(np.float32), query='DISTANCE') > dl[ok] - .01]
            if not len(ok): continue
            ide = np.clip(2.2 * rr + 2.2 * SK[q], 2.6 * SK[q], 7 * SK[q]); kos = np.abs(dl[ok] - ide) / SK[q] + 3 * (1 - prz[ok]) + 3 * np.clip(np.abs(D_[ok, 1]) - .55, 0, 1); T.append((1.6 * min(len(ok), 30) / 30 - od[c] / max(rr, .4), c, [ST[q][s] for s in ok[np.argsort(kos)[:40]]]))
        for _, c, S_ in sorted(T, key=lambda a: -a[0])[:40:8]:                                                      # kandydaci: do 5 punktów, do każdego po 6 różnych stanowisk; najlepszego wybiera proby/ujecia.mjs, patrząc naprawdę
            W_ = []
            for s in S_:
                if all(np.linalg.norm(s - r_) > 1.1 * SK[q] for r_ in W_): W_.append(s)
            KAN.setdefault(q + '|' + i, []).extend([[*map(lambda a: np.round(a, 2).tolist(), (v[c], n[c], s))] for s in W_[:6]])
        if T: _, x, S_ = max(T, key=lambda a: a[0]); o = S_[0]
        if o is None: slepe.append((q, i))
    w |= dict(x=v[x].round(2).tolist(), n=n[x].round(2).tolist()) | ({'o': o.round(2).tolist()} if o is not None else {}); u = UJ.get(q + '|' + i); w |= dict(zip('xno', u[:3])) | ({'b': 1} if u[3] else {}) if u else {}; N.append(w)
print('nie widać z żadnego stanowiska:', slepe); Path(ROB + '/kandydaci.json').write_text(json.dumps(KAN)) if '--kandydaci' in sys.argv else None
wy = dict(karty=K, napisy=sorted(N, key=lambda q: (q['p'], q['w'], q['i']))); p = Path(__file__).parent.parent / 'dane' / 'ucho-karty.json'; p.write_text(json.dumps(wy, ensure_ascii=False, separators=(',', ':'))); print('karty', len(K), 'napisy', len(N), p.stat().st_size // 1024, 'KB')
ZR = {k: {a: z[a] for a in ('n', 'lic', 'licUrl', 'zmiany') if a in z} for k, z in json.load(open(ATLAS + '/dane/nerwy/zrodla.json')).items() if z.get('spacer')}
(p.parent / 'spis.json').write_text(json.dumps(dict(st=[[i, K[i]['pl'], K[i].get('la'), *([R[i]['inne_pl']] if R[i].get('inne_pl') else [])] for i in sorted(K) if not K[i].get('tylko')], zr=ZR), ensure_ascii=False, separators=(',', ':')))                          # dla atlasu: szukanie i „Źródła modeli”
