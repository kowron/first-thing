"""Kierunki włókien mięśniowych (aWl: u wzdłuż włókna, a, b w poprzek, ścięgno) dla warstw przewodu i zapis paczki z włóknami."""
from zol_lib import *; import json, subprocess, swiatlo, wlokna
from siatki import ROB, scena
def pasuje(E):
    """zwraca f(ob, v, t) -> (W [n,4] 0–255, dict(sz, dl))"""
    Z = E['Z']; from zol_brzuch import ulamek; hq, _ = ulamek(Z['v'], Z['t'], Z['I']['M'], Z['I']['G']); g = Z['gv']; Tz = cKDTree(Z['v']); st = np.sign(Z['fv'])
    def cewka(C, v, i=None):
        P, A, B, s = [C[k] if i is None else C[k][i] for k in ('P', 'A', 'B', 's')]; j = cKDTree(P).query(v)[1]; d = v-P[j]; return s[j]-s[0]+(d*norma(np.gradient(P, axis=0))[j]).sum(1), np.arctan2((d*B[j]).sum(1), (d*A[j]).sum(1)), s[-1]-s[0]
    def f(ob, v, t):
        w = lambda u, a, b=None: np.stack([np.clip(u, 0, 1), np.clip(a, 0, 1), np.clip(b if b is not None else 0*a+.5, 0, 1), 0*a], 1)*255
        if ob in ('zoladek-otw-miesnie', 'zol-m-okrezna', 'zol-m-podluzna', 'zol-m-skosne', 'p-zwieracz-odzwiernika'):
            j = Tz.query(v)[1]; q, h = hq[j], g[j]/260.
            tri = lambda x, n: 1-np.abs((x*n) % 2-1)      # zagęszczenie wzoru włókien
            if 'podluzna' in ob: return w(h, tri(q, 3.), .5+.4*st[j]), dict(sz=170, dl=255)
            if 'skosne' in ob: sk = E['sko'][j]; return w(1-h, tri(sk, 3.), .5+.4*st[j]), dict(sz=200, dl=255)
            return w(q, tri(E['okr'][j], 2.6), .5+.4*st[j]), dict(sz=255, dl=170)
        if ob.startswith('p-m-') and ob.endswith('przelykowy'): c = v-v.mean(0); return w(.5+0*c[:, 0], np.abs(np.sin(c[:, 2]*2.))), dict(sz=20, dl=20)
        C = None; i = None
        if ob.startswith(('czcze-otw', 'sc-')): C, i = E['CJ'], (E['CJ']['s'] >= E['JO'][0]) & (E['CJ']['s'] <= E['JO'][1])
        elif ob.startswith('krete-otw'): C, i = E['CJ'], (E['CJ']['s'] >= E['KO'][0]) & (E['CJ']['s'] <= E['KO'][1])
        elif ob.startswith('dwun-otw'): C = E['CD']
        elif ob.startswith(('przelyk-w', 'przelyk-otw', 'p-rozwor')): C = E['CPg']
        if C is not None:
            s, k, L = cewka(C, v, i); L = max(L, 1.); podl = 'podluzna' in ob or 'blaszka' in ob or ob == 'przelyk-otw-miesnie'
            return (w(s/L, .5+.5*np.cos(k), .5+.5*np.sin(k)), dict(sz=26, dl=int(min(255, L)))) if podl else (w(np.abs(k)/np.pi, s/L, .5+.4*np.sign(k)), dict(sz=int(min(255, L)), dl=45))
        if ob[:2] in ('w-', 'z-'):
            c = v-v.min(0); L = c.max(0)+1e-6; u = c/L; wzd = ob[2:] in ('podluzna', 'blaszka'); return (w(u[:, 0], u[:, 2], u[:, 1]) if wzd else w(u[:, 2], u[:, 0], u[:, 1])), dict(sz=90, dl=60)
        try: return wlokna.wlokna(v, np.asarray(t, 'i8'))
        except Exception as e: print('  włókna', ob, e); return w(0*v[:, 0], 0*v[:, 0]), dict(sz=20, dl=40)
    return f
def zapisz(s, fw, skala=1.):
    """to samo co nar_g.Paczka.zapisz, z włóknami dla barwy 'miesien'"""
    WYJ = T3+'/cialo/wyjscie/'; U = uprosc([(o['v'], o['t'], o['cel']*skala, o['bl'], .5) for o in s.O]); b = bytearray(); ob = []
    def daj(x): p = len(b); b.extend(x.tobytes()); b.extend(b'\0'*(-len(b) % 4)); return p
    L = sorted(zip(s.O, U), key=lambda a: a[0]['bar'])
    for o, (v, t, n, _) in L:
        v, t = np.asarray(v, 'f8'), np.asarray(t, 'i8'); t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; u = np.zeros(len(v), bool); u[t.ravel()] = True; k = np.cumsum(u)-1; v, n, t = v[u], n[u], k[t]
        sc = scena(o['v'], o['t']); r = float(np.linalg.norm(v.max(0)-v.min(0))); ao, go = swiatlo.okluzja(v, n, sc, 48, min(14., max(3., r*.35))); a = np.stack([swiatlo.rozmyj(ao, t, 1), swiatlo.rozmyj(go, t, 1), swiatlo.wypuklosc(v, n, t, min(6, max(1.2, r/28)))], 1)
        K = np.median(np.linalg.norm(v[t[:, 0]]-v[t[:, 1]], axis=1)); krok = float(f'{float(np.clip(K/48, .01, .1)):.2g}'); A = np.stack([np.round(np.clip(a[:, 0], 0, 1)*63)*4, np.round(np.clip(a[:, 1], 0, 1)*63)*4, np.clip(np.round(a[:, 2]*31)*4+128, 0, 252)], 1).astype('u1'); w = o['bar'] == 'miesien'; d = None
        if w: q, d = fw(o['ob'], v, t); A = np.concatenate([A, np.clip(np.round(q/2)*2, 0, 255).astype('u1')], 1)
        ob.append(dict(id=o['ob'], n=o['n'], la='', g=o['g'], mat={'miesien': 'miesien', 'wiezadlo': 'sciegno', 'jama': 'jama'}.get(o['bar'], 'narzad'), gleb=o['gleb'], str=o['st'], nv=len(v), nt=len(t), krok=krok, p=daj(v.astype('<f4')), nn=daj(n.astype('<f4')), t=daj(t.astype('<u4')), a=daj(np.ascontiguousarray(A)), w=int(w), l=o['l'], d=d)); o['wyn'] = (v, t)
    p = f'{ROB}k_{s.pak}'; open(p+'.bin', 'wb').write(bytes(b)); json.dump(dict(pak=s.pak, ob=ob), open(p+'.json', 'w'), ensure_ascii=False); r = subprocess.run(['node', '--max-old-space-size=3000', T3+'/cialo/koder.mjs', p, WYJ+s.pak+'.json'], capture_output=True, text=True)
    if r.returncode: print(r.stdout[-400:], r.stderr[-1500:]); raise SystemExit(1)
    return json.loads(r.stdout.strip().split('\n')[-1])
