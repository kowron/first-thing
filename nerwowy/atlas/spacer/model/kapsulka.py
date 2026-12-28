"""Błędnik kostny oglądany z zewnątrz: prawdziwa kość, a nie odlew ze szkła. python3 kapsulka.py – dopisuje do ROB/model.npz + model.json (po buduj_model.py, przed pakuj.py; ok. pół minuty).

Ściana kostna = to, co leży najwyżej ok. 0,4 mm od światła przedsionka, kanałów i ślimaka (OpenEar). Okienka są w niej naprawdę otwarte.
Ślimak ma dwie wersje: zamkniętą (miejsce „Kanały”) i otwartą (miejsce „Ślimak”): od strony patrzącego ściana jest zdjęta, a wrzecionko i blaszka spiralna zostają – jak w wypreparowanej kości. Przegroda między schodami przy wrzecionku jest kostna (blaszka spiralna), a dalej błoniasta (przewód ślimakowy).
Dawne kawałki `wrzecionko` i `blaszka` znikają z miejsca „l”; `schody-bebenka` zostają tylko jako prześwit za wzgórkiem."""
import json, sys, time
import numpy as np, trimesh, fast_simplification
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from zrodlo import siatki, ROB
from pole import Kratka, smin, smax
import jama
T0 = time.time(); log = lambda *a: print(f'{time.time() - T0:5.1f}', *a, flush=True)
D = json.load(open(ROB + '/model.json')); Z = np.load(ROB + '/model.npz'); M = siatki(); E = D['etykiety']; NOWE = ('kapsulka', 'slimak-zamkniety', 'slimak-otwarty', 'blaszka-blonna', 'wrzecionko', 'blaszka')
CZ = [dict(c, v=Z[f'v{i}'].astype(float), t=Z[f't{i}'], lab=Z[f'l{i}']) for i, c in enumerate(D['czesci'])]; ST = {c['n']: c for c in CZ}; CZ = [c for c in CZ if c['n'] not in NOWE]
def et(*ids):
    if list(ids) not in E: E.append(list(ids))
    return E.index(list(ids))
P = D['punkty']; BAS, SZC = np.array(P['BAS']), np.array(P['SZC']); OSL = SZC - BAS; OSL /= np.linalg.norm(OSL)
CIE = np.array([.12, .52, .85]); CIE -= OSL * (CIE @ OSL); CIE /= np.linalg.norm(CIE)                    # stąd się patrzy na otwarty ślimak: z boku i nieco z góry, prostopadle do osi wrzecionka
def upr(v, t, ile, ile_gl=6):
    m = trimesh.Trimesh(v, t, process=True); trimesh.smoothing.filter_taubin(m, lamb=.5, nu=.52, iterations=ile_gl); v, t = np.asarray(m.vertices, np.float32), np.asarray(m.faces, np.int32)
    for agg in (3, 5): v, t = fast_simplification.simplify(v, t, target_count=int(ile), agg=agg) if len(t) > ile * 1.05 else (v, t)
    return np.asarray(v, float), np.asarray(t, int)
def os_(p): q = p - BAS; h = q @ OSL; return h, np.linalg.norm(q - np.outer(h, OSL), axis=1)
def okienka(K):
    """otwory w ścianie: okienko przedsionka (owal) i okienko ślimaka (kółko)"""
    o = jama.osie_strz(); s = jama.STO; q = [(K.X - s[0]) * float(a[0]) + (K.Y - s[1]) * float(a[1]) + (K.Z - s[2]) * float(a[2]) for a in o]; ow = np.maximum((np.sqrt((q[0] / .72) ** 2 + (q[1] / 1.42) ** 2) - 1) * .72, np.abs(q[2] - .2) - 1.0)
    rw = M['Round_Window'][0]; c = rw.mean(0); n = jama.OKR_N / np.linalg.norm(jama.OKR_N); k = K.rura([c - n * .5, c + n * 1.5], [.68, .74]); return np.minimum(ow, k)
def pola(K, wyg): fv = K.gladko(K.bryla(*M['Scala_Vestibuli']), wyg); ft = K.gladko(K.bryla(*M['Scala_Tympani']), wyg); return fv, ft
b_ = ST['blednik']; j_ = np.array([bool(e) and e[0] == 'schody-przedsionka' for e in E])[b_['lab']] & (np.linalg.norm(b_['v'] - (-4.05, 2.75, -4.1), axis=1) < 1.9); b_['lab'][j_] = next(i for i, e in enumerate(E) if e and e[0] == 'otwor-przedsionkowy-slimaka')      # wejście do schodów widziane z przedsionka nazywa się otworem przedsionkowym
drz = cKDTree(np.vstack([ST['blednik']['v'], ST['schody-bebenka']['v']])); lab_ = np.r_[ST['blednik']['lab'], ST['schody-bebenka']['lab']]
OKS = et('okienko-slimaka', 'zakret-podstawny-slimaka', 'slimak'); JEST_SL = np.array([any(a in ('slimak', 'schody-przedsionka', 'schody-bebenka') for a in e) and 'przedsionek' not in e for e in E])
def slimakowe(p): return JEST_SL[lab_[drz.query(p)[1]]]                                                   # czy najbliższe światło należy do ślimaka
PRZ_ = et('przedsionek', 'blednik-kostny'); ZAK = et('zakret-podstawny-slimaka', 'podstawa-slimaka', 'slimak', 'blednik-kostny'); SLI = et('slimak', 'kanal-spiralny-slimaka', 'blednik-kostny'); OSK = et('osklepek-slimaka', 'slimak', 'blednik-kostny'); WRZ = et('wrzecionko', 'slimak'); BLA = et('blaszka-spiralna-kostna', 'slimak'); BLO = et('przewod-slimakowy', 'sciana-bebenkowa-przewodu-slimakowego'); SP = et('schody-przedsionka', 'kanal-spiralny-slimaka', 'slimak', 'blednik-kostny'); SB = et('schody-bebenka', 'kanal-spiralny-slimaka', 'slimak'); SZP = et('szpara-osklepka', 'osklepek-slimaka', 'slimak')
def nazwij(v):
    """etykieta z najbliższego miejsca światła; to, co jest rzeźbą wewnętrznej ściany przedsionka, z zewnątrz nazywa się po prostu przedsionkiem"""
    l = lab_[drz.query(v)[1]].copy(); h, _ = os_(v)
    for e in np.unique(l):
        a = E[e][0]; j = l == e
        if a.startswith(('sciana-', 'zachylek-', 'plamk', 'grzebien-', 'piramida-', 'otwor-')): l[j] = PRZ_
        elif a in ('szpara-osklepka', 'osklepek-slimaka'): l[j] = OSK
        elif a in ('schody-przedsionka', 'schody-bebenka', 'podstawa-slimaka', 'zakret-podstawny-slimaka', 'otwor-przedsionkowy-slimaka'): l[j] = np.where(h[j] < 1.5, ZAK, SLI)
    return l
def dodaj(n, v, t, lab, mat, **x): u, inv = np.unique(t, return_inverse=True); CZ.append(dict(n=n, v=v[u], t=inv.reshape(-1, 3), lab=np.asarray(lab)[u], pok='l', mat=mat, **x)); log(n, len(t))
def bez_wnetrza(v, t, f, K, okn, zas=2.6):
    """wewnętrzna powierzchnia zostaje tylko przy okienkach – dalej i tak jej nie widać"""
    c = v[t].mean(1); w = np.abs(K.probka(f, c)) < .14; d = np.min([np.linalg.norm(c - o, axis=1) for o in okn], axis=0); return t[~(w & (d > zas))]
SZ = Kratka((-15, -2, -13.5), (2.6, 14.6, 5.4), .2); S1, S2 = SZ.szum(1.6, 5), SZ.szum(.5, 6)                              # nierówności wspólne dla obu siatek, żeby szew się zgadzał
def szum(K, f): return nd.map_coordinates(f, [(a - lo) / SZ.h for a, lo in zip((K.X, K.Y, K.Z), SZ.lo)], order=1, mode='nearest')
def sciana(K, m): return K.gladko(m, .16) - (.42 + .06 * np.clip(szum(K, S1), -1.5, 1.5)) + .035 * szum(K, S2)
def przytnij(v, t, f):
    """zostawia część siatki, w której f > 0; brzeg cięcia jest równy, bo trójkąty dzieli się tam, gdzie f = 0"""
    f = np.where(np.abs(f) < 1e-6, 1e-6, f); V, T, kr = list(v), [], {}
    def na(a, b):
        k = (min(a, b), max(a, b))
        if k not in kr: s = f[a] / (f[a] - f[b]); kr[k] = len(V); V.append(v[a] + (v[b] - v[a]) * s)
        return kr[k]
    for q in t:
        d = f[q] > 0
        if d.all(): T.append(list(q))
        elif d.any():
            i = int(np.argmax(d if d.sum() == 1 else ~d)); a, b, c = q[i], q[(i + 1) % 3], q[(i + 2) % 3]; x, y = na(a, b), na(a, c)
            T += [[a, x, y]] if d.sum() == 1 else [[x, b, c], [x, c, y]]
    u, inv = np.unique(np.array(T), return_inverse=True); return np.array(V)[u], inv.reshape(-1, 3)
OKN = [jama.STO, M['Round_Window'][0].mean(0)]
# — całość zamknięta: przedsionek z kanałami i osobno ślimak
K = Kratka((-14.6, -1.6, -13.0), (2.2, 14.2, 5.0), .11); fv, ft = pola(K, .1); L = np.minimum(fv, ft); zew = sciana(K, L); f = smax(smax(zew, -L, .05), -okienka(K), .12); l, n = nd.label(f < 0); g = np.bincount(l.ravel()); g[0] = 0; f = np.where((l == g.argmax()) | (f >= 0), f, .1)
v, t = K.siatka(f); v, t = upr(v, t, 34000); t = bez_wnetrza(v, t, L, K, OKN); lab = nazwij(v); lab = np.where(np.linalg.norm(v - OKN[1], axis=1) < 1.05, OKS, lab); sl = slimakowe(v[t].mean(1)); log('całość', len(t), 'ślimak', sl.sum()); dodaj('kapsulka', v, t[~sl], lab, 'kosc-blednika'); dodaj('slimak-zamkniety', v, t[sl], lab, 'kosc-blednika')
# — ślimak otwarty
K = Kratka((-6.2, -1.6, -13.0), (2.2, 9.6, -1.6), .075); fv, ft = pola(K, .07); prz = smax(np.abs(fv - ft) * .5 - .07, np.maximum(fv, ft) - .24, .05); L = np.maximum(np.minimum(fv, ft), -prz); zew = sciana(K, np.minimum(fv, ft))
qx, qy, qz = K.X - BAS[0], K.Y - BAS[1], K.Z - BAS[2]; H = qx * OSL[0] + qy * OSL[1] + qz * OSL[2]; RR = np.sqrt(np.maximum(qx ** 2 + qy ** 2 + qz ** 2 - H ** 2, 0)); PRZOD = qx * CIE[0] + qy * CIE[1] + qz * CIE[2]
# podział przegrody: przy wrzecionku kość, przy ścianie błona. Dla każdego kąta i zwoju – najmniejszy i największy promień przegrody
i = np.argwhere((prz < 0) & (np.minimum(fv, ft) < .05)); p = i * K.h + K.lo; h, r = os_(p); e1 = np.cross(OSL, CIE); q = p - BAS; kat = np.arctan2(q @ e1, q @ CIE); W = []
for a in np.linspace(-np.pi, np.pi, 73)[:-1]:
    j = np.where(np.abs((kat - a + np.pi) % (2 * np.pi) - np.pi) < .06)[0]
    if len(j) < 8: continue
    j = j[np.argsort(h[j])]
    for s in np.split(j, np.where(np.diff(h[j]) > .3)[0] + 1):
        if len(s) > 12: r0, r1 = np.percentile(r[s], (3, 97)); W.append((*(p[s].mean(0)), r0, r1))
W = np.array(W); dW, iW = cKDTree(W[:, :3]).query(p, 14); w = np.exp(-(dW / .9) ** 2) + 1e-9; r0, r1 = ((W[iW, k] * w).sum(1) / w.sum(1) for k in (3, 4)); ul = np.full(K.n, 2., np.float32); ul[tuple(i.T)] = np.clip((r - r0) / np.maximum(r1 - r0, .2), -.5, 1.5); log('przegroda najgrubsza', prz.min().round(3), 'zwoje', len(W), 'szerokość', (W[:, 4] - W[:, 3]).round(1)[::9])
d_, naj = nd.distance_transform_edt(ul > 1.9, return_indices=True); bl = nd.gaussian_filter(ul[tuple(naj)], 2.2); KOST = .56 - .012 * np.clip(H, 0, 4)                 # część kostna zwęża się ku szczytowi
R0 = np.interp(H, [-1.4, 0, .9, 1.8, 2.6, 3.2], [2.6, 1.95, 1.45, .95, .55, .3])                          # wrzecionko: to, co leży w osi
i = np.argwhere(zew < .4); w = np.zeros(K.n, np.float32); w[tuple(i.T)] = slimakowe(i * K.h + K.lo); poza = zew >= .4; _, naj = nd.distance_transform_edt(poza, return_indices=True); SL = nd.gaussian_filter(w[tuple(naj)], 3.); SL = (SL - .5) * .55                    # dodatnie: ślimak, ujemne: przedsionek i kanały
zdj = smin(smin(PRZOD - .12, H + 2.7, .1), SL - .12, .08); zdj = nd.gaussian_filter(zdj, 1.)                 # co zdejmujemy: połowa ślimaka od strony patrzącego
wr = RR - R0; sk = smax(zew, -L, .04); lam = smax(prz, (bl - KOST) * .9, .05)
kosc = np.minimum(smax(sk, zdj, .05), np.minimum(smax(smax(sk, wr, .06), -(H + 1.4), .1), lam)); kosc = np.maximum(kosc, -np.where(zdj < 0, np.maximum(prz - .02, -(bl - KOST) * .9), 1.)); kosc = np.minimum(kosc, smax(smax(np.abs(H + 1.75) - .3, RR - 2.7, .2), -np.minimum(fv, ft), .04)); kosc = smax(kosc, -okienka(K), .1); l, n = nd.label(kosc < 0); g = np.bincount(l.ravel()); g[0] = 0; kosc = np.where((l == g.argmax()) | (kosc >= 0), kosc, .1)
v, t = upr(*K.siatka(kosc), 26000, 12); t = t[K.probka(SL, v[t].mean(1)) > -.2]; h, r = os_(v); pr = lambda f: K.probka(f, v); lb = nazwij(v); lab = np.where(pr(wr) < .03, WRZ, lb); bv, bt = pr(fv), pr(ft); wn = np.minimum(bv, bt) < .13; lab = np.where(wn & (pr(wr) > .03), np.where(bv < bt, SP, SB), lab); lab = np.where((pr(prz) < .07) & (pr(bl) < 1.0) & (pr(wr) > -.1), BLA, lab); lab = np.where(wn & (np.linalg.norm(v - SZC, axis=1) < .8), SZP, lab)
dodaj('slimak-otwarty', v, t, lab, 'kosc-blednika')
blon = np.maximum(np.maximum(prz, -(bl - KOST + .05) * .9), np.maximum(zdj, np.maximum(zew + .1, np.minimum(fv, ft) - .12))); v, t = upr(*K.siatka(blon), 6000, 12); dodaj('blaszka-blonna', v, t, np.full(len(v), BLO), 'blona-slimaka')
n8 = next(c for c in CZ if c['n'] == 'n-VIII'); h, r = os_(n8['v']); n8['v'], n8['t'] = przytnij(n8['v'], n8['t'], np.minimum(np.maximum(-(h + 1.0), r - 4.8), np.maximum(-(h + 1.75), r - 4.2))); n8['lab'] = np.full(len(n8['v']), n8['lab'][0])          # nerw kończy się w podstawie ślimaka; dalej biegnie w kości
D['punkty']['CIE'] = CIE.round(3).tolist(); D['czesci'] = [{k: x for k, x in c.items() if k not in ('v', 't', 'lab')} | dict(nv=len(c['v']), nt=len(c['t'])) for c in CZ]
json.dump(D, open(ROB + '/model.json', 'w'), ensure_ascii=False); np.savez_compressed(ROB + '/model.npz', **{f'{k}{i}': c[n] for i, c in enumerate(CZ) for k, n in (('v', 'v'), ('t', 't'), ('l', 'lab'))}); log('razem', sum(len(c['t']) for c in CZ), 'etykiet', len(E))
if '--podglad' in sys.argv:
    from podglad import rysuj
    S = {c['n']: c for c in CZ}; g = lambda n, b: (S[n]['v'], S[n]['t'], b); A = g('kapsulka', (225, 212, 190)); N = g('n-VIII', (240, 215, 110)); O = (g('slimak-otwarty', (235, 222, 200)), g('blaszka-blonna', (220, 150, 140)))
    rysuj([A, g('slimak-zamkniety', (215, 200, 178)), N], ROB + '/k1.png', [((0, -.2, -1), (0, 1, 0), (-5, 5, -4), 19), (-CIE, (0, 1, 0), (-1.5, 4.5, -8), 11)]); rysuj([A, *O, N], ROB + '/k2.png', [(-CIE, (0, 1, 0), (-1.5, 4.5, -8), 10), ((-.6, -.4, -.7), (0, 1, 0), (-1.5, 4.5, -8), 10)])
