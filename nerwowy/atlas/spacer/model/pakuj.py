"""model.npz → dane dla przeglądarki: zacienienie zagłębień i światło z okien policzone promieniami, siatki spakowane koderem atlasu. python3 pakuj.py → ../dane/ucho-model.js"""
import json, subprocess, sys, time, zlib
from pathlib import Path
import numpy as np, trimesh
from embreex import rtcore_scene as rtcs
from embreex.mesh_construction import TriangleMesh
from zrodlo import ROB, ATLAS
import jama
T0 = time.time(); D = json.load(open(ROB + '/model.json')); Z = np.load(ROB + '/model.npz'); C = D['czesci']; TU = Path(__file__).parent
for i, c in enumerate(C):
    c['v'], c['t'], c['l'] = Z[f'v{i}'].astype(float), Z[f't{i}'].astype(int), Z[f'l{i}']
    if c.get('sciana'): c['t'] = c['t'][:, ::-1]                                              # ściany zwrócone ku powietrzu
    elif not c.get('dwustronna') and trimesh.Trimesh(c['v'], c['t'], process=False).volume < 0: c['t'] = c['t'][:, ::-1]
W = {c['n']: c for c in C}; g = np.random.default_rng(1)
def scena(L):
    v, t, n = [], [], 0
    for c in L: v.append(c['v']); t.append(c['t'] + n); n += len(c['v'])
    s = rtcs.EmbreeScene(); TriangleMesh(s, np.vstack(v).astype(np.float32), np.vstack(t).astype(np.int32)); return s
def norm(c, zewn=False):
    n = np.asarray(trimesh.Trimesh(c['v'], c['t'], process=False).vertex_normals); return -n if zewn else n
KIER = (lambda n: (lambda i: np.c_[np.sqrt(i / n) * np.cos(i * 2.39996), np.sqrt(i / n) * np.sin(i * 2.39996), np.sqrt(1 - i / n)])(np.arange(n) + .5))(72)       # kierunki z rozkładem kosinusowym
def uklad(n): s = np.where(n[:, 2] >= 0, 1., -1.); a = -1 / (s + n[:, 2]); b = n[:, 0] * n[:, 1] * a; return np.c_[1 + s * n[:, 0] ** 2 * a, s * b, -s * n[:, 0]], np.c_[b, s + n[:, 1] ** 2 * a, -n[:, 1]]
def cien(s, p, n, zas):
    """ile otwartej przestrzeni widać: 1 – nic w pobliżu, 0 – zagłębienie"""
    a, b = uklad(n); o = np.zeros(len(p))
    for k in KIER: d = a * k[0] + b * k[1] + n * k[2]; q = s.run((p + n * .03).astype(np.float32), d.astype(np.float32), query='DISTANCE'); o += np.where(q > 90, 1, np.clip(q / zas, 0, 1) ** .8)
    return o / len(KIER)
def okno(s, p, n, P, Nn, pole):
    """światło z jasnej powierzchni (punkty P, normalne Nn, pole mm²)"""
    e = np.zeros(len(p))
    for q, m in zip(P, Nn): d = q - p; r = np.linalg.norm(d, axis=1); d /= r[:, None]; k = np.clip((d * n).sum(1) + .06, 0, 1) * np.clip(np.abs(d @ m) + .1, 0, 1) / np.maximum(r, .6) ** 2; j = k > 1e-5; f = np.zeros(len(p)); f[j] = s.run((p[j] + n[j] * .04).astype(np.float32), d[j].astype(np.float32), query='DISTANCE'); e += k * (f > r - .35)
    return e * pole / len(P)
def powierz(c, ile): m = trimesh.Trimesh(c['v'], c['t'], process=False); a = m.area_faces; i = g.choice(len(a), ile, p=a / a.sum()); return m.triangles_center[i], m.face_normals[i], a.sum()
s1 = scena([W[n] for n in ('przewod', 'niebo', 'blona')]); s2k = ('jama', 'blona', 'mloteczek', 'kowadelko', 'strzemiaczko', 'wyrostek-przedni', 'staw-kowadelkowo-mloteczkowy', 'blona-wtorna'); s2 = scena([W[n] for n in s2k]); s2b = scena([W[n] for n in s2k if n != 'blona']); s3 = scena([W['blednik']]); wn = dict(W['blednik']); s4 = scena([W[n] for n in ('kapsulka', 'slimak-zamkniety', 'n-VIII')]); s5 = scena([W[n] for n in ('kapsulka', 'slimak-otwarty', 'blaszka-blonna', 'n-VIII')])
NB, OB, PB = powierz(W['niebo'], 40), powierz(W['blona'], 56), None; i = np.linalg.norm((W['blednik']['v'] - D['punkty']['PODST']), axis=1).argmin(); okp = np.array(D['punkty']['PODST']); OP = okp + np.array(jama.STO_N) * .5 + np.outer(np.cos(np.arange(12)) * .4, jama.osie_strz()[0]) + np.outer(np.sin(np.arange(12)) * .9, jama.osie_strz()[1])
ob, buf, poz = [], [], 0
def wpisz(a): global poz; b = a.tobytes(); buf.append(b); p = poz; poz += len(b); return p
for c in C:
    v, n = c['v'], norm(c); p = c['pok']; a = np.full(len(v), .85); s = np.zeros(len(v))
    if p == 'p': a = cien(s1, v, n, 3.2); s = okno(s1, v, n, *NB)
    elif p in ('j', 'pj'):
        if c['n'] in ('blona', 'pierscien'): s = okno(s1, v, -n if c['n'] == 'blona' and (n @ jama.N).mean() > 0 else n, *NB); a = cien(s2b, v, np.sign((n @ jama.N).mean()) * n if c['n'] == 'blona' else n, 1.8)
        else: a = cien(s2, v, n, 2.0); s = okno(s2b, v, n, *OB)
    elif c['n'] == 'blednik': a = cien(s3, v, n, 1.7)
    elif p == 'l': 
        a = cien(s5 if c['n'] in ('slimak-otwarty', 'blaszka-blonna') else s4, v, n, 1.6 if c['n'] in ('slimak-otwarty', 'blaszka-blonna') else 3.0)
        if c['n'] == 'slimak-otwarty': ci = np.array(D['punkty']['CIE']); sz = np.array([D['etykiety'][e][0] in ('schody-przedsionka', 'schody-bebenka', 'szpara-osklepka', 'wrzecionko', 'blaszka-spiralna-kostna') for e in c['l']]); s = np.where((np.abs((v - np.array(D['punkty']['BAS'])) @ ci - .12) < .09) & (n @ ci > .8), 1., np.where(sz, .25, 0.))          # przekrój kości, wyściółka, powierzchnia z zewnątrz
    if p == 'z':                                                                                # płyty opony i mózgu miękko znikają na brzegach
        s = np.ones(len(v)); k = np.hypot((v[:, 0] + 4) / 9.5, (v[:, 2] - 2.5) / 8.5); s = np.clip((1 - k) / .45, 0, 1) ** 2 if c['n'] in ('opona', 'plat') else s
    s = {'z': s ** 2, 'p': s * 1.5, 'j': s * 1.1, 'pj': s * 1.5}.get(p, s); At = np.c_[np.clip(a, 0, 1) * 255, np.clip(np.sqrt(np.clip(s, 0, 1)), 0, 1) * 255, c['l']].round().astype(np.uint8); print(f"{time.time() - T0:5.1f} {c['n']:18s} {len(c['t']):6d} zacienienie {a.mean():.2f} światło {np.percentile(s, [10, 50, 90]).round(3)}", flush=True)
    c['sr'] = v.mean(0).round(2).tolist(); ob.append(dict(id=c['n'], nv=len(v), nt=len(c['t']), krok=.008 if c['n'] in ('opona', 'plat', 'tetnica', 'zatoka', 'opuszka', 'przewod') else .005, p=wpisz(v.astype('<f4')), nn=wpisz(n.astype('<f4')), t=wpisz(c['t'].astype('<u4')), a=wpisz(At), d={k: c[k] for k in ('pok', 'mat', 'sciana', 'bryla', 'dwustronna', 'sciegno') if k in c}))
    r = len(buf[-1]) % 4
    if r: buf.append(b'\0' * (4 - r)); poz += 4 - r
Path(ROB + '/pak.bin').write_bytes(b''.join(buf)); json.dump(dict(pak='ucho', ob=ob), open(ROB + '/pak.json', 'w')); r = subprocess.run(['node', ATLAS + '/narzedzia/koder.mjs', ROB + '/pak', ROB + '/ucho_pak.json'], capture_output=True, text=True); print(r.stdout[-600:], r.stderr[-800:])
if r.returncode: sys.exit(1)
J = json.load(open(ROB + '/ucho_pak.json')); J['etykiety'] = D['etykiety']; J['punkty'] = D['punkty']; (TU.parent / 'dane').mkdir(exist_ok=True); w = json.dumps(J, ensure_ascii=False, separators=(',', ':')); (TU.parent / 'dane' / 'ucho-model.json').write_text(w); print('ucho-model.json', len(w) // 1024, 'KB, spakowane', len(zlib.compress(w.encode(), 9)) // 1024, 'KB')
