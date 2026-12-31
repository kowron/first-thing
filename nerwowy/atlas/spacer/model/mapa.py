"""Ucho z zewnątrz dla mapki spaceru: te same bryły co okolica `o-ucho` (dane/nerwy/bryly/malzowina.npz i ucho_tkanka.npz), uproszczone i przeliczone na układ spaceru. python3 mapa.py → ../dane/ucho-mapa.json (ok. 20 s)."""
import json, subprocess, sys, zlib; from pathlib import Path
from zrodlo import ROB, ATLAS, z_ciala
sys.path.insert(0, ATLAS+'/dane/nerwy'); from _bryly_wspolne import *
import trimesh, fast_simplification as fs
M, W, PL = wczytaj_tk('malzowina'), wczytaj_tk('ucho_tkanka'), wczytaj_tk('ucho_plat'); L = []
def dod(id, zrodla, ile, barwa, barwa2=None, szklo=0):
    """scala bryły, zszywa brzegi i upraszcza razem z zacienieniem; barwa2 – druga barwa mieszana polem w"""
    V, T, N, A, o = [], [], [], [], 0
    for b in zrodla: V.append(b['v']); T.append(b['t'].astype(int)+o); N.append(b['n']); A.append(np.c_[b.get('a', np.ones(len(b['v']))), b.get('w', np.zeros(len(b['v'])))]); o += len(b['v'])
    v, t, n, a = map(np.concatenate, (V, T, N, A)); _, i, j = np.unique(np.round(v/.03), axis=0, return_index=True, return_inverse=True); v, n, a, t = v[i], n[i], a[i], j.ravel()[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
    from scipy.spatial import cKDTree; dr = cKDTree(v)
    if len(t) > ile: v2, t2 = fs.simplify(v.astype('f4'), t.astype('i4'), target_count=ile, agg=6); v2 = v2.astype(float); k = dr.query(v2)[1]; n, a, v, t = n[k], a[k], v2, t2
    b = czysta(dict(v=v, t=zwrot(v, t, n), n=n, a=a)); p = z_ciala(np.c_[-b['v'][:, 0]-1.6, b['v'][:, 1:]]); n = (b['n']*[-1, 1, 1])@__import__('zrodlo').OSIE.T; L.append((id, p, zwrot(p, b['t'], n), n, b['a'], dict(barwa=barwa, barwa2=barwa2 or barwa, szklo=szklo))); print(id, len(b['t']))
skora = [w for k, w in M.items() if k.startswith('malzowina-') and k != 'malzowina-chrzastka']+[M['przewod-chrzestny-skora'], PL['skora-otwarta']]
dod('skora', skora, 15000, '#E5BFA9', '#D0907C', 1); dod('plat', [PL['plat-skora']], 5000, '#E0B8A2', None, 1); L[-1][-1]['zanik'] = 1                    # bok głowy zanika ku brzegowi: pole w to krycie
dod('przewod', [W['przewod-kostny'], W['przewod-chrzestny']], 3600, '#DDAA96', '#B97A68', 2)
dod('blona', [W['blona-bebenkowa'], W['pierscien']], 1800, '#E2DBD3', '#CF8F82'); dod('jama', [W['jama'], W['jama-sutkowa'], W['jama-ujscie']], 3600, '#C98C80', None, 3)
dod('kosteczki', [W[k] for k in ('mloteczek', 'kowadelko', 'strzemiaczko')], 3600, '#EADBBF', '#C9A987'); dod('blednik', [w for k, w in W.items() if k.startswith('blednik-') and k != 'blednik-dolek'], 9000, '#F1E8D6', '#C2A07C')
dod('nerwy', [W[k] for k in ('nerw-vii', 'nerw-viii-slimakowy', 'nerw-viii-przedsionkowy')], 3000, '#EBDCA8')
buf, ob, poz = [], [], 0
def wpisz(a):
    global poz; b = a.tobytes(); b += b'\0'*(-len(b) % 4); buf.append(b); p = poz; poz += len(b); return p
for id, v, t, n, a, d in L: ob.append(dict(id=id, nv=len(v), nt=len(t), krok=.02 if id in ('skora', 'plat') else .01, p=wpisz(v.astype('<f4')), nn=wpisz(n.astype('<f4')), t=wpisz(t.astype('<u4')), a=wpisz(np.c_[a*255, np.zeros(len(a))].round().clip(0, 255).astype('u1')), d=d))
Path(ROB+'/mapa.bin').write_bytes(b''.join(buf)); json.dump(dict(pak='mapa', ob=ob), open(ROB+'/mapa.json', 'w')); r = subprocess.run(['node', ATLAS+'/narzedzia/koder.mjs', ROB+'/mapa', ROB+'/mapa_pak.json'], capture_output=True, text=True); print(r.stdout[-300:], r.stderr[-600:]); r.returncode and sys.exit(1)
w = json.dumps(json.load(open(ROB+'/mapa_pak.json')), separators=(',', ':')); (Path(__file__).parent.parent/'dane/ucho-mapa.json').write_text(w); print('ucho-mapa.json', len(w)//1024, 'KB, spakowane', len(zlib.compress(w.encode(), 9))//1024, 'KB')
