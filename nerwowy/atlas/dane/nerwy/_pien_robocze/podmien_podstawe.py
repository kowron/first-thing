#!/usr/bin/env python3
"""Wkłada gładki, rzeźbiony pień (dane/nerwy/bryly/pien.npz) do wspólnej podstawy mózgowia w miejsce uproszczonego: cztery bryły o tych samych nazwach, reszta podstawy bez zmian. Uruchamia się po licz_pien.py."""
from narzedzia_pnia import *
import importlib.util
from nerwy import wczytaj_bryly, zapisz_bryly
s = importlib.util.spec_from_file_location('mp', TU.parents[2]/'narzedzia/mozgowie_podstawa.py'); mp = importlib.util.module_from_spec(s); s.loader.exec_module(mp)
P, N = wczytaj_bryly('mozgowie_podstawa', pelne=True), wczytaj_bryly('pien', pelne=True)
def zamknij(b):
    """domyka brzegi kawałka wachlarzem trójkątów schowanym w środku pnia: przekroje mózgowia zamykają pustą bryłę tylko wtedy, gdy jest szczelna"""
    v, t, n = (np.asarray(b[k]) for k in 'vtn'); _, i, inv = np.unique(np.round(v, 3), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); v, n, t = v[i], n[i], inv[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]; e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); kl = {}
    for a_, b_ in e: kl[(a_, b_)] = kl.get((a_, b_), 0)+1
    nast = {}
    for (a_, b_), k in kl.items():
        for _ in range(k-kl.get((b_, a_), 0)): nast.setdefault(a_, []).append(b_)
    V, N, T = [v], [n], [t]; m = len(v)
    while nast:
        p = next(iter(nast)); L = [p]
        while True:
            q = nast[L[-1]].pop(); [nast.pop(L[-1]) for _ in [0] if not nast[L[-1]]]
            if q == p or q not in nast: break
            L.append(q)
        c = v[L].mean(0); V.append(c[None]); N.append(np.array([[0, 0, 1.]])); T.append(np.array([[b_, a_, m] for a_, b_ in zip(L, L[1:]+L[:1])])); m += 1
    return dict(v=np.concatenate(V), t=np.concatenate(T), n=np.concatenate(N))
W_ = {}
for a, b, cala in (('srodmozgowie', 'cz-sr', 1), ('odnogi-mozgu', 'cz-od', 0), ('most', 'cz-mo', 1), ('rdzen-przedluzony', 'cz-rd', 1)):
    v, t, n = (np.asarray(N[b][k], float if k != 't' else int) for k in 'vtn'); lv, lt, ln = v*[-1, 1, 1]+[2*X0, 0, 0], t[:, ::-1], n*[-1, 1, 1]; W_[a] = dict(zip('vtn', (W.zlacz((v, t, n), (lv, lt, ln)) if cala else (v, t, n))))
    W_[a] = zamknij(W_[a])
    if not cala: W_['odnogi-p'] = dict(v=lv, t=lt, n=ln)
a = mp.zaciemnienie(W_, sila=1.15)
for k in ('srodmozgowie', 'odnogi-mozgu', 'most', 'rdzen-przedluzony'): P[k] = dict(**W_[k], a=a[k]); print(k, len(W_[k]['t']))
zapisz_bryly('mozgowie_podstawa', {k: (b['v'], b['t'], b['n'], b['a']) for k, b in P.items()})
