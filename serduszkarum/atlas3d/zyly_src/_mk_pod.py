"""podgląd żył miednicy/kd: python3 _mk_pod.py nazwa plik1.json[,plik2] widoki... [--k kości] [--m mięśnie] [--n narządy] [--bok 900] [--plec m|k] [--z id,id – wyróżnij] ; żyły niebieskie, tętnice (plik tetnice/...) czerwone, wyróżnione żółte"""
import sys; sys.path.insert(0, sys.path[0]+'/../lib'); import argparse, subprocess; from baza import *; from PIL import Image
a = argparse.ArgumentParser(); a.add_argument('nazwa'); a.add_argument('pliki'); a.add_argument('w', nargs='+'); a.add_argument('--k', default='@noga'); a.add_argument('--m', default=''); a.add_argument('--n', default=''); a.add_argument('--bok', type=int, default=900); a.add_argument('--plec', default='m'); a.add_argument('--z', default=''); a.add_argument('--prawa', action='store_true'); a.add_argument('--zen', default=''); a.add_argument('--bez', default=''); q = a.parse_args(sys.argv[1:])
NOGA = "re:^Left (hip bone|femur|tibia|fibula|patella|talus|calcaneus|medial cuneiform bone|intermediate cuneiform bone|lateral cuneiform bone|cuboid bone|(first|second|third|fourth|fifth) metatarsal bone)$;Navicular bone of left foot;re:phalanx of left .*toe"
MIED = "Left hip bone;Sacrum;Coccyx;Fifth lumbar vertebra"; SRED = MIED+";Right hip bone;Fourth lumbar vertebra"
G, buf = [], b''
def dodaj(n, v, t, kol, op=1):
    global buf
    v = np.asarray(v, '<f4'); t = np.asarray(t, '<u4'); N = normalne(v, t.astype('i8')); G.append(dict(n=n, k=kol, op=op, v=[len(buf), v.size], m=[len(buf)+v.nbytes, N.size], t=[len(buf)+v.nbytes*2, t.size])); buf += v.tobytes()+N.astype('<f4').tobytes()+t.tobytes()
for g, kol in ((q.k, 'e6d9bd'), (q.m, 'b06a5e'), (q.n, 'c9a08c')):
    L = [x for x in g.replace('@noga', NOGA).replace('@mied', MIED).replace('@sred', SRED).split(';') if x]
    if L: v, t = siatka(*L, lekko=9000); dodaj('s', v, t, kol)
if q.zen:
    Z = np.load(T3+'/cialo/zenskie.npz')
    for n in q.zen.split(','): dodaj('z', Z[n+'_v'], Z[n+'_t'], 'd9a59a')
WY = set(q.z.split(',')); V = {}
for f in q.pliki.split(','):
    for c in json.load(open(T3+'/'+f+'.json'))['nacz']:
        if c.get('plec', q.plec) != q.plec or c['id'] in q.bez.split(','): continue
        P = np.array(c['os'], float).reshape(-1, 3); kol = 'c8161d' if f[0] == 't' else 'ffc21a' if c['id'] in WY else '2f5fb8'
        for s in ([1, -1] if q.prawa and c['str'] == 'L' and c.get('lustro', True) else [1]): v, t = rura(P*[s, 1, 1], c['r'], 10); w = V.setdefault(kol, [[], [], 0]); w[0].append(v); w[1].append(t+w[2]); w[2] += len(v)
for k, w in V.items(): dodaj('n', np.concatenate(w[0]), np.concatenate(w[1]), k)
wid = [[float(z) for z in w.split('/')] for w in q.w]; p = f'{T3}/podglad/.t{os.getpid()}'; open(p+'.bin', 'wb').write(buf); json.dump(dict(g=G, w=wid, bok=q.bok), open(p+'.json', 'w')); o = f'{T3}/podglad/zmk/{q.nazwa}.png'
r = subprocess.run(['node', T3+'/lib/pokaz.js', p, o], capture_output=True, text=True, timeout=170); print(r.stdout[-300:], r.stderr[-300:]); os.remove(p+'.bin'); os.remove(p+'.json')
i = Image.open(o).convert('RGB'); b = i.height; n = i.width//b; k = 2 if n in (2, 4) else min(3, n); O = Image.new('RGB', (b*k, b*((n+k-1)//k))); [O.paste(i.crop((j*b, 0, j*b+b, b)), (j % k*b, j//k*b)) for j in range(n)]; O.thumbnail((1800, 1800)); O.save(o)
