#!/usr/bin/env python3
"""Wspólna podstawa mózgowia dostaje móżdżek z zakrętami (z bryly/mozdzek.npz): dwie zamknięte połowy stykające się pośrodku."""
import sys; from pathlib import Path; D = Path(__file__).resolve().parents[1]; sys.path.insert(0, str(D.parents[1]/'narzedzia'))
import numpy as np; from nerwy import wczytaj_bryly, zapisz_bryly
z = np.load(D/'bryly/mozdzek.npz'); v, t, n, a = (z['_lekki|'+q].astype(float if q != 't' else int) for q in 'vtna'); _, i, inv = np.unique(np.round(v, 3), axis=0, return_index=True, return_inverse=True); inv = inv.ravel(); v, n, a, t = v[i], n[i], a[i], inv[t]; t = t[(t[:, 0] != t[:, 1]) & (t[:, 1] != t[:, 2]) & (t[:, 0] != t[:, 2])]
B = wczytaj_bryly('mozgowie_podstawa', pelne=True); print({k: np.asarray(w).shape for k, w in B['mozdzek'].items()}); lu = np.array([-1., 1, 1]); B['mozdzek'] = {'v': np.concatenate([v, v*lu-[1.3, 0, 0]]), 't': np.concatenate([t, t[:, ::-1]+len(v)]), 'n': np.concatenate([n, n*lu]), 'a': np.concatenate([a, a])}
zapisz_bryly('mozgowie_podstawa', {k: tuple(w[q] for q in 'vtna' if q in w) for k, w in B.items()})
