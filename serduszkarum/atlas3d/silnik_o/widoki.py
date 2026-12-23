"""Najlepszy kierunek patrzenia na każdą tętnicę: promienie (embree) od osi na zewnątrz – jak najmniej kości na drodze, jak największa rozpiętość na ekranie, raczej od przodu.
python3 silnik/widoki.py [dane3d.json]  – dopisuje pole widok:[azymut,wysokość] egzemplarzom L/S, które go nie mają (prawa strona = odbicie, robi to silnik)."""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'lib')); from baza import *
import trimesh
def kier(az, el): a, e = np.radians(az), np.radians(el); return np.array([np.sin(a)*np.cos(e), -np.cos(a)*np.cos(e), np.sin(e)])
AZ, EL = np.arange(-180, 180, 15), [0, 14, -12, 32, -35]; K = [(int(a), e) for e in EL for a in AZ]; D = np.array([kier(*k) for k in K])
def main(f):
    d = json.load(open(f)); E = d['e']; kos = [x for x in json.load(open(T3+'/klasy.json'))['B'] if 'trapezius' not in PLIKI[x][0]]
    M = trimesh.Trimesh(*siatka(*kos, lekko=1500), process=False); dz = {}
    for n, c in enumerate(E):
        if c.get('od'): dz.setdefault(c['od'][0], []).append(n)
    gr = {}
    for n, c in enumerate(E):
        if c['s'] != 'P' or not any(q['i'] == c['i'] and q['s'] in 'LS' for q in E): gr.setdefault((c['i'], c['s']), []).append(n)
    ile = 0
    for (i, s), N in gr.items():
        if any(E[n].get('widok') for n in N): continue
        P = []; W = []; dl = max(E[n]['dl'] for n in N)
        def dod(n, do, w):
            o = np.array(E[n]['os'], float).reshape(-1, 3)/20; l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(o, axis=0), axis=1))]; q = np.linspace(0, min(do, l[-1]), 9); P.append(np.stack([np.interp(q, l, o[:, k]) for k in range(3)], 1)); W.append(np.full(9, w))
        for n in N[:14]: dod(n, 1e9, 1.)
        for n in [g for n in N for g in dz.get(n, []) if E[g]['i'] != i][:16]: dod(n, max(18, dl*.3), .5)
        P = np.concatenate(P); W = np.concatenate(W); W = W/W.sum(); np_ = len(P); O = np.repeat(P, len(D), 0)+np.tile(D, (np_, 1))*1.5; loc, ir, _ = M.ray.intersects_location(O, np.tile(D, (np_, 1)), multiple_hits=True)
        h = np.bincount(ir, minlength=len(O)).reshape(np_, -1); zas = (W[:, None]*np.minimum(1, h/2)).sum(0)*.6+(W[:, None]*(h > 0)).sum(0)*.4
        c = (P*W[:, None]).sum(0); Q = P-c; tot = max(1e-6, (W*(Q**2).sum(1)).sum()); roz = np.sqrt(np.clip(1-((Q@D.T)**2*W[:, None]).sum(0)/tot, 0, 1)); os_ = np.array([0, -80 if c[2] > 1400 else -55 if c[2] < 800 else -90]); w = c[:2]-os_; wl = np.linalg.norm(w)+1e-6; zew = D[:, :2]@w/wl*min(1, wl/50)
        if abs(c[0]) > 60 and c[2] < 800 or abs(c[0]) > 170: b = c[:2]-np.array([np.sign(c[0])*(105 if c[2] < 800 else 270), os_[1]]); bl = np.linalg.norm(b)+1e-6; zew = .55*zew+.45*(D[:, :2]@b/bl*min(1, bl/18))
        oc = -2.1*zas+1.35*roz+.55*zew+.34*np.cos(np.radians([k[0] for k in K]))-.007*np.abs([k[1] for k in K])+.05*np.array([k[0] % 90 == 0 for k in K]); k = K[int(np.argmax(oc))]; ile += 1
        for n in N: E[n]['widok'] = [k[0], k[1]]
    json.dump(d, open(f, 'w'), ensure_ascii=False, separators=(',', ':')); print(f, 'kierunki:', ile); return {k[0]: E[N[0]].get('widok') for k, N in gr.items()}
if __name__ == '__main__':
    w = main(sys.argv[1] if len(sys.argv) > 1 else T3+'/dane3d.json')
    if '-v' in sys.argv: print(w)
