"""Lekkie ciało próbne dla silnika (zanim CIAŁO wyda paczki): silnik/proba/cialo/{spis,podstawa,miesnie}.json, dekoder w atlas3d_src/proba.js"""
import sys, base64, json, os, re, numpy as np
sys.path.insert(0, '/tmp/claude-0/s/560123589124/scratchpad/t3d/lib'); from baza import *
W = T3+'/silnik/proba/cialo'; os.makedirs(W, exist_ok=True); K = json.load(open(T3+'/klasy.json'))
def paczka(nazwa, L):
    V, N, I, O, nv, ni = [], [], [], [], 0, 0
    for id, n, g, mat, gl, pl, lekko in L:
        try: v, t = siatka(*pl, lekko=lekko)
        except Exception as e: print('-', n, e); continue
        if len(t) < 4: continue
        nr = normalne(v, t.astype('i8')); c = (v.min(0)+v.max(0))/2; s = 'L' if c[0] > 8 and abs(v[:, 0]).min() > 1 else 'P' if c[0] < -8 and abs(v[:, 0]).min() > 1 else 'S'
        O.append(dict(id=id, n=n, la='', g=g, mat=mat, str=s, gleb=gl, t=[ni, int(t.size)], w=[nv, len(v)], b=[round(float(x), 1) for x in c]+[round(float(np.linalg.norm(v-c, axis=1).max()), 1)]))
        V.append(v); N.append(nr); I.append(t+nv); nv += len(v); ni += t.size
    v = np.concatenate(V).astype('<f4'); n = (np.concatenate(N)*127).round().astype('i1'); i = np.concatenate(I).astype('<u4'); b = lambda a: base64.b64encode(a.tobytes()).decode()
    json.dump(dict(proba=1, n=nv, poz=b(v), nor=b(n), idx=b(i), obiekty=O), open(f'{W}/{nazwa}.json', 'w')); print(nazwa, nv, len(i)//3, len(O), os.path.getsize(f'{W}/{nazwa}.json')//1024, 'KB')
N = {f: q[0] for f, q in PLIKI.items()}
kos = [(f, N[f], 'kosc', 'kosc', 3, [f], 5200 if re.search('mandib|maxilla|frontal|parietal|occipital|temporal|sphenoid|zygom', N[f], re.I) else 1500 if PLIKI[f][2] > 20 else 700) for f in K['B']]
chr_ = [(f, q, 'chrzastka', 'chrzastka', 3, [f], 300) for f, q in N.items() if re.search('costal cartilage', q, re.I)]
ser = [(f, q, 'narzad', 'serce', 2, [f], 2500) for f, q in N.items() if re.search('Wall of (ventricle|.*atrium)', q) and 'avity' not in q]
nar = [(f, q, 'narzad', 'nerka', 2, [f], 1200) for f, q in N.items() if re.search('^(Right|Left) kidney$', q)]
sk = [('skora', 'skóra', 'skora', 'skora', 0, ['Skin'], 24000)]
paczka('podstawa', kos+chr_+ser+nar+sk)
P0 = 'pectoralis major|deltoid|rectus abdominis|external oblique|biceps|triceps|trapezius|latissimus|gluteus maximus|sartorius|gastrocnemius|rectus femoris|vastus lateralis|vastus medialis|sternocleidomastoid|tibialis anterior|brachioradialis|masseter|temporalis|semitendinosus|biceps femoris|gracilis|flexor carpi|palmaris longus'
P1 = 'pectoralis minor|serratus anterior|internal oblique|brachialis|soleus|adductor|vastus intermedius|gluteus medius|piriformis|iliacus|psoas|popliteus|flexor digitorum|pronator|supinator|subscapularis|infraspinatus|teres|scalene|pterygoid|semimembranosus|tibialis posterior|quadratus'
mie = [(f, q, 'miesien', 'miesien', 0, [f], 900) for f, q in N.items() if re.search(P0, q, re.I) and not re.search('arter|vein|nerve|tendon of|branch|fascia|bursa', q, re.I)]
j = {m[0] for m in mie}; mie += [(f, q, 'miesien', 'miesien', 1, [f], 700) for f, q in N.items() if f not in j and re.search(P1, q, re.I) and not re.search('arter|vein|nerve|branch|fascia|bursa|bone|tubercle', q, re.I)]
paczka('miesnie', mie)
json.dump(dict(paczki=[dict(n='podstawa'), dict(n='miesnie')]), open(W+'/spis.json', 'w'))
