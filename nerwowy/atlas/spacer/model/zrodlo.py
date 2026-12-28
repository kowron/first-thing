"""Siatki ucha z OpenEar w układzie spaceru.

Układ ucha (mm): X – do przodu, Y – w górę, Z – na bok (−Z = ku środkowi głowy). Początek: środek błony bębenkowej. Ucho prawe.
Najpierw poprawka obrotu z `dane/sceny_ucho.json` (opis.ustawienie_modelu), potem zamiana osi. `do_ciala()` i `z_ciala()` przeliczają między tym układem a układem naszego ciała (z przesunięciem w czaszce).
"""
import json, os, shutil
import numpy as np
TU = os.path.dirname(os.path.abspath(__file__)); ATLAS = os.path.dirname(os.path.dirname(TU))
S = os.environ.get('ATLAS_SCRATCH', '/tmp/claude-0/s/560123589124/scratchpad'); ZM = S + '/nerw/atlas/zrodla_modeli'; ROB = S + '/nerw/atlas/spacer/rob'
os.makedirs(ROB, exist_ok=True)
for _n in ('model.npz', 'model.json', 'bryly.npz'):                                              # policzony model leży też w repozytorium (posrednie/), więc nazwy i pakowanie działają bez przeliczania od nowa
    if not os.path.exists(ROB + '/' + _n): shutil.copy(TU + '/posrednie/' + _n, ROB)
_u = json.load(open(ATLAS + '/dane/sceny_ucho.json'))['opis']['ustawienie_modelu']
R = np.array(_u['macierz'], float); C = np.array(_u['srodek_obrotu'], float); D = np.array(_u['przesuniecie_w_czaszce'], float)
_q, _r = np.linalg.qr(R); R = _q * np.sign(np.diag(_r))                                      # macierz w pliku jest zaokrąglona: najbliższy czysty obrót
OSIE = np.array([[0, -1, 0], [0, 0, 1], [-1, 0, 0]], float)                                   # ciało (x+ lewa, y− przód, z góra) → ucho (X przód, Y góra, Z bok)
def z_ciala(p): return (np.asarray(p, float) - C - D) @ OSIE.T
def do_ciala(p): return np.asarray(p, float) @ OSIE + C + D
def siatki():
    b = TU + '/zrodlo/ucho_openear_alpha_prawe'; z = np.load(b + '.npz'); return {q['name']: ((z['v%d' % q['i']] - C) @ R.T @ OSIE.T, z['t%d' % q['i']].astype(np.int64)) for q in json.load(open(b + '.json'))}
