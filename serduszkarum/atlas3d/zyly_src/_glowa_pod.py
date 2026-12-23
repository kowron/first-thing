"""podgląd po sklejeniu: python3 _glowa_pod.py out.png "az,el,x,y,z,kadr;…" [--kosci 'wzory;'] [--mies 'id;id'] [--zyly regex] [--tet regex] [--wyr regex] [--przezr .5] [--strony LS|LPS] [--bok 700]"""
import sys, os, re, json, subprocess, argparse; T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path[:0] = [T3+'/lib', T3+'/tetnice_src']; from zyly import *; import mozg_narz
a = argparse.ArgumentParser(); a.add_argument('o'); a.add_argument('w'); a.add_argument('--kosci', default='re:^(Left |Right )?(parietal|occipital|temporal|sphenoid|frontal|zygomatic|lacrimal|nasal|palatine) bone$;Mandible;Left maxilla;Right maxilla;Hyoid bone;Thyroid cartilage;Cricoid cartilage;re:^(Atlas|Axis|.*cervical vertebra)$;First thoracic vertebra;Left clavicle;Right clavicle;Manubrium;re:^(Left|Right) first rib$')
for k in ('mies', 'zyly', 'tet', 'wyr'): a.add_argument('--'+k, default='')
a.add_argument('--przezr', type=float, default=1); a.add_argument('--strony', default='LPS'); a.add_argument('--bok', type=int, default=700); a.add_argument('--obce', default='1'); q = a.parse_args()
b = json.load(open(T3+'/cache/zgl_cialo_miesnie-glowa.json')); B = np.fromfile(T3+'/cache/zgl_cialo_miesnie-glowa.bin', 'u1'); n = b['n']*12; mozg_narz._CI['miesnie-glowa'] = (np.frombuffer(B[:n].tobytes(), '<f4').reshape(-1, 3), np.frombuffer(B[n:n+b['m']*4].tobytes(), '<u4').reshape(-1, 3), b['o'])
G, buf = [], b''
def dodaj(n, v, t, kol, op=1):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.astype('<f4').tobytes()+N.astype('<f4').tobytes()+t.tobytes()
for y in [z for z in q.kosci.split(';') if z]:
    try: v, t = siatka(y); dodaj('k', v, t, 'e6d9bd', q.przezr)
    except KeyError: pass
for y in [z for z in q.mies.split(';') if z]: dodaj('m', *mozg_narz.cialo(y, paczka='miesnie-glowa'), 'b0564c', .75 if q.przezr < 1 else 1)
def rury(L, kol):
    V, T, o = [], [], 0
    for P, r in L: v, t = rura(P, r); V.append(v); T.append(t+o); o += len(v)
    if V: dodaj('n', np.concatenate(V), np.concatenate(T), kol)
W, u = sklej(None if q.obce == '1' else ['glowa', 'klatka'], druk=False); W = [c for c in W if re.search(q.zyly, c['i']) and c['s'] in q.strony and c['P'][:, 2].max() > 1300]
if q.tet: rury([(np.array(c['os']).reshape(-1, 3)/20, np.array(c['r'])/50) for c in json.load(open(T3+'/dane3d.json'))['e'] if re.search(q.tet, c['i']) and c['s'] in q.strony], 'c8161d')
rury([(c['P'], c['r']) for c in W if c['reg'] == 'glowa' and not (q.wyr and re.search(q.wyr, c['i']))], '3f6fd0'); rury([(c['P'], c['r']) for c in W if c['reg'] != 'glowa' and not (q.wyr and re.search(q.wyr, c['i']))], '6fb0c8'); rury([(c['P'], c['r']) for c in W if q.wyr and re.search(q.wyr, c['i'])], 'ffc21a')
wid = [[float(z) for z in w.split(',')] for w in q.w.split(';')]; p = f'{T3}/podglad/.g{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w'))
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.o)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-600:]); os.remove(p+'.bin'); os.remove(p+'.json')
