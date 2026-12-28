"""Bryły ucha dla zwykłych okolic atlasu (o-ucho, o-blednik, o-kosc-skroniowa) → dane/nerwy/bryly/ucho.npz. W pliku okolicy wystarczy:  B = wczytaj_bryly('ucho')

Układ ciała (mm), strona LEWA – tak rysują autorzy okolic; prawa powstaje z odbicia. Kluczem jest identyfikator struktury z rejestru. Bryły nie mają dziur. Źródło i licencja: zr='openear' (dane/nerwy/zrodla.json)."""
import sys
import numpy as np, trimesh, fast_simplification
from zrodlo import ROB, ATLAS, do_ciala
sys.path.insert(0, ATLAS + '/narzedzia'); from nerwy import zapisz_bryly
Z = np.load(ROB + '/bryly.npz'); B = {}
for k in sorted({n[:-2] for n in Z.files}):
    p = do_ciala(Z[k + '|v']); p = np.c_[-p[:, 0] - 1.6, p[:, 1], p[:, 2]]; m = trimesh.Trimesh(p, Z[k + '|t'], process=True)                   # lewe ucho: x → −x − 1,6 (dane/sceny_ucho.json, ustawienie_modelu)
    if len(m.faces) > 20000: m = trimesh.Trimesh(*fast_simplification.simplify(np.asarray(m.vertices, np.float32), np.asarray(m.faces, np.int32), target_count=16000, agg=5), process=True)
    if m.volume < 0: m.invert()
    dziury = int((np.unique(np.sort(m.edges, axis=1), axis=0, return_counts=True)[1] % 2).sum())
    B[k] = (np.asarray(m.vertices), np.asarray(m.faces)); print(f'{k:44s} {len(m.faces):6d} {"bez dziur" if not dziury else f"DZIURY: {dziury} krawędzi"} {m.volume:8.2f} mm³')
zapisz_bryly('ucho', B)
