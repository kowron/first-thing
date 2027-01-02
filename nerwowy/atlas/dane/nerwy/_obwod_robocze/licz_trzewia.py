"""Narządy do pól Heada (t. V, s. 297–298): bryły postaci z zacienieniem policzonym razem, żeby leżały w sobie jak w ciele. Wynik: bryly/obw_trzewia.npz"""
import sys; from pathlib import Path
sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'narzedzia')]
import numpy as np, cialo as C
from _bryly_wspolne import cien, zapisz_tk
SP = {'serce': [('komory-serca', 'S'), ('przedsionek-prawy', 'S'), ('przedsionek-lewy', 'S')], 'przelyk': [('przelyk', 'S')], 'zoladek': [('zoladek', 'S')], 'watroba': [('watroba', 'S')], 'pecherzyk': [('pecherzyk-zolciowy', 'S')], 'cienkie': [('dwunastnica', 'S'), ('jelito-czcze', 'S'), ('jelito-krete', 'S')], 'grube': [('okreznica-wstepujaca', 'S'), ('okreznica-poprzeczna', 'S'), ('okreznica-zstepujaca', 'S'), ('wyrostek-robaczkowy', 'S'), ('odbytnica', 'S')], 'pecherz': [('pecherz-moczowy', 'S')], 'nerka': [('nerka', 'L'), ('nerka', 'P')], 'jadro': [('jadro', 'L'), ('jadro', 'P'), ('najadrze', 'L'), ('najadrze', 'P')]}
B = {}
for k, L in SP.items():
    V, T, N, o = [], [], [], 0
    for i, s in L: v, t, n, _ = C._jedna(i, s); V.append(v); T.append(t+o); N.append(n); o += len(v)
    B[k] = dict(v=np.concatenate(V).astype(float), t=np.concatenate(T), n=np.concatenate(N).astype(float))
W = [(b['v'], b['t']) for b in B.values()]
for b in B.values(): b['a'] = np.clip(cien(b['v'], b['n'], W, zasieg=45., ile=56, moc=1., od=.5)*1.06, .12, 1)
zapisz_tk('obw_trzewia', B, krok=.02)
