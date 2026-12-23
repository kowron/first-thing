"""kontrola Z2 – podgląd wszystkich żył po sklejeniu (glowa granat, zatoki fiolet, kg morski, reszta błękit) z tętnicami i dowolnym cięciem kości:
python3 _kz2_pod.py out.png "az,el,x,y,z,kadr;…" [--ciecie x>0,z<1545] [--kosci 'wz;wz'] [--mies 'nazwy z bazy;'] [--skora 1] [--zyly rx] [--bez rx] [--tet rx] [--wyr rx] [--przezr 1] [--strony LPS] [--bok 800]"""
import sys, os, re, json, subprocess, argparse; T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/lib'); from zyly import *
import trimesh
CZ = 're:^(Left |Right )?(parietal|occipital|temporal|sphenoid|frontal|zygomatic|lacrimal|nasal|palatine) bone$;Ethmoid;Vomer;re:maxilla$'; SZ = CZ+';Mandible;Hyoid bone;Thyroid cartilage;Cricoid cartilage;re:^(Atlas|Axis|.*cervical vertebra)$;First thoracic vertebra;Left clavicle;Right clavicle;Manubrium;re:^(Left|Right) first rib$'
KG = 're:^Left (humerus|radius|ulna|scapula|clavicle|scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)( bone)?$;re:^Left (first|second|third|fourth|fifth) metacarpal bone;re:phalanx.*left (thumb|index|middle|ring|little).*'
a = argparse.ArgumentParser(); a.add_argument('o'); a.add_argument('w')
for k in ('ciecie', 'mies', 'bez', 'tet', 'wyr', 'skora'): a.add_argument('--'+k, default='')
a.add_argument('--kosci', default='CZ'); a.add_argument('--zyly', default='.'); a.add_argument('--przezr', type=float, default=1); a.add_argument('--strony', default='LPS'); a.add_argument('--bok', type=int, default=800); q = a.parse_args()
G, buf = [], b''
def dodaj(n, v, t, kol, op=1):
    global buf
    if not len(t): return
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.astype('<f4').tobytes()+N.astype('<f4').tobytes()+t.astype('<u4').tobytes()
def tnij(v, t):
    if not q.ciecie: return v, t
    m = trimesh.Trimesh(v, t, process=False)
    for c in q.ciecie.split(','):
        i = 'xyz'.index(c[0]); w = float(c[2:]); n = np.zeros(3); n[i] = 1 if c[1] == '>' else -1; o = np.zeros(3); o[i] = w; m = trimesh.intersections.slice_mesh_plane(m, n, o)
    return np.array(m.vertices), np.array(m.faces)
for x, kol, op in [({'CZ': CZ, 'SZ': SZ, 'KG': KG, '-': ''}.get(q.kosci, q.kosci.replace('KG', KG).replace('SZ', SZ)), 'e6d9bd', q.przezr), (q.mies, 'b0564c', min(q.przezr*1.3, 1))]:
    for y in [z for z in x.split(';') if z]:
        try: dodaj('k', *tnij(*siatka(y)), kol, op)
        except KeyError as e: print('brak', e)
def rury(L, kol):
    V, T, o = [], [], 0
    for P, r in L: v, t = rura(P, r); V.append(v); T.append(t+o); o += len(v)
    if V: dodaj('n', np.concatenate(V), np.concatenate(T), kol)
W, u = sklej(druk=False); W = [c for c in W if re.search(q.zyly, c['i']) and c['s'] in q.strony and not (q.bez and re.search(q.bez, c['i']))]
if q.tet: rury([(np.array(c['os']).reshape(-1, 3)/20, np.array(c['r'])/50) for c in json.load(open(T3+'/dane3d.json'))['e'] if re.search(q.tet, c['i']) and c['s'] in q.strony], 'c8161d')
w_ = lambda c: bool(q.wyr and re.search(q.wyr, c['i']))
for R_, kol in (('glowa', '2f5fd0'), ('zatoki', '8a4fd0'), ('kg', '1fa0a0'), (None, '7fb8e0')): rury([(c['P'], c['r']) for c in W if (c['reg'] == R_ or (R_ is None and c['reg'] not in ('glowa', 'zatoki', 'kg'))) and not w_(c)], kol)
rury([(c['P'], c['r']) for c in W if w_(c)], 'ffc21a')
if q.skora: v, t = siatka('Skin', lekko=60000); dodaj('skora', v, t, 'f0b9a0', -1)
wid = [[float(z) for z in w.split(',')] for w in q.w.split(';')]; p = f'{T3}/podglad/.z{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w'))
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, os.path.abspath(q.o)], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-600:]); os.remove(p+'.bin'); os.remove(p+'.json')
