# python3 kam_ark.py <katalog> <wyjście.jpg> [wzór] [ile na stronę] [kolumn] – arkusz po 3 najgorsze kadry świata, od najgorszych światów; opis pod kadrem
import sys, json, glob, re; from PIL import Image, ImageDraw
K, O = sys.argv[1:3]; wz = sys.argv[3] if len(sys.argv) > 3 else ''; IL = int(sys.argv[4]) if len(sys.argv) > 4 else 24; KO = int(sys.argv[5]) if len(sys.argv) > 5 else 6
P = []
for f in glob.glob(K + '/w_*.json'):
    w = json.load(open(f))
    if wz and not re.search(wz, w['sw']): continue
    for i, o in enumerate(w['naj']): P.append((o['w'], w['sw'], i, o))
P.sort(key=lambda q: -q[0]); 
if wz: P.sort(key=lambda q: (q[1], q[2]))
for st in range(0, len(P), IL):
    Q = P[st:st + IL]; im0 = Image.open(f"{K}/{Q[0][1].replace(':', '@')}_{Q[0][2]}.jpg"); W = 300; H = round(W * im0.height / im0.width); im = Image.new('RGB', (KO * W, -(-len(Q) // KO) * (H + 36)), 'white'); d = ImageDraw.Draw(im)
    for n, (w, sw, i, o) in enumerate(Q):
        x, y = n % KO * W, n // KO * (H + 36); im.paste(Image.open(f"{K}/{sw.replace(':', '@')}_{i}.jpg").resize((W - 4, H)), (x, y)); d.text((x + 2, y + H + 1), f"{sw} s{o['s']} x{o['x']} q{o['q']} y{o['yaw']} p{o['pit']}" + (' PRZ' if o['prz'] else ''), fill='black'); d.text((x + 2, y + H + 12), f"f{o['f']} gl{o['gl']} ty{o['ty']} bl{o['bl']} zs{o.get('zs')} pl{o.get('pl')}", fill='red'); d.text((x + 2, y + H + 23), ' '.join(o['co'])[:62].encode('ascii', 'replace').decode(), fill='blue')
    n = O.replace('.jpg', f'_{st // IL}.jpg'); im.save(n, quality=82); print(n, len(Q))
    if st // IL >= int(sys.argv[6] if len(sys.argv) > 6 else 1): break
