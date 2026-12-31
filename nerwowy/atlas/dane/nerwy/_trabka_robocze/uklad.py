"""Wspólny układ trąbki słuchowej (mm ciała, lewa strona): oś od ujścia bębenkowego do gardłowego i kształt światła w każdym jej miejscu"""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[1]/'_powieki_robocze'), str(Path(__file__).resolve().parent)]
from _bryly_wspolne import *
OS = linia([(25.4, -96.2, 1502.9), (19.75, -103.4, 1497.6), (14.26, -110.4, 1491.4), (9.4, -116.6, 1485.6)], .1); KR = np.r_[0, np.cumsum(np.linalg.norm(np.diff(OS, axis=0), axis=1))]; DL = KR[-1]; CIESN = 11.
T_ = np.gradient(OS, axis=0); T_ /= np.linalg.norm(T_, axis=1)[:, None]; UP = np.array([0, 0, 1.])-T_*T_[:, 2:3]; UP /= np.linalg.norm(UP, axis=1)[:, None]; BOK = np.cross(T_, UP); BOK *= np.sign(BOK[:, :1])        # BOK – w bok ciała, UP – ku górze
pol_a = lambda s: np.interp(s, [0, 5, CIESN, 16, 24, DL-2, DL], [2.3, 1.5, .55, .27, .36, 1.2, 1.9])                 # półszerokość światła
pol_b = lambda s: np.interp(s, [0, 5, CIESN, 16, 24, DL-2, DL], [2.6, 1.9, 1.05, 1.7, 2.7, 4.0, 4.3])                # półwysokość światła
grub = lambda s: np.interp(s, [CIESN, 16, 24, DL-3, DL], [.7, 1.1, 1.7, 2.6, 2.9])                                  # grubość blaszki przyśrodkowej
def miejsce(s, a=0., b=0.): i = int(np.clip(np.searchsorted(KR, s), 0, len(KR)-1)); return OS[i]+BOK[i]*a+UP[i]*b
