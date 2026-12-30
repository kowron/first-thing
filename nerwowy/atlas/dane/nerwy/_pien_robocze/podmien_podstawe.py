#!/usr/bin/env python3
"""Wkłada gładki, rzeźbiony pień (dane/nerwy/bryly/pien.npz) do wspólnej podstawy mózgowia w miejsce uproszczonego: cztery bryły o tych samych nazwach, reszta podstawy bez zmian. Uruchamia się po licz_pien.py."""
from narzedzia_pnia import *
import importlib.util
from nerwy import wczytaj_bryly, zapisz_bryly
s = importlib.util.spec_from_file_location('mp', TU.parents[2]/'narzedzia/mozgowie_podstawa.py'); mp = importlib.util.module_from_spec(s); s.loader.exec_module(mp)
P, N = wczytaj_bryly('mozgowie_podstawa', pelne=True), wczytaj_bryly('pien', pelne=True)
W_ = {}
for a, b, cala in (('srodmozgowie', 'cz-sr', 1), ('odnogi-mozgu', 'cz-od', 0), ('most', 'cz-mo', 1), ('rdzen-przedluzony', 'cz-rd', 1)):
    v, t, n = (np.asarray(N[b][k], float if k != 't' else int) for k in 'vtn'); lv, lt, ln = v*[-1, 1, 1]+[2*X0, 0, 0], t[:, ::-1], n*[-1, 1, 1]; W_[a] = dict(zip('vtn', (W.zlacz((v, t, n), (lv, lt, ln)) if cala else (v, t, n))))
    if not cala: W_['odnogi-p'] = dict(v=lv, t=lt, n=ln)
a = mp.zaciemnienie(W_, sila=1.15)
for k in ('srodmozgowie', 'odnogi-mozgu', 'most', 'rdzen-przedluzony'): P[k] = dict(**W_[k], a=a[k]); print(k, len(W_[k]['t']))
zapisz_bryly('mozgowie_podstawa', {k: (b['v'], b['t'], b['n'], b['a']) for k, b in P.items()})
