#!/usr/bin/env python3
"""Wkłada nową korę (bryly/kora.npz) do wspólnej podstawy mózgowia w miejsce dotychczasowej: bryły „k-…”, reszta bez zmian. Po podziel_kore.py."""
from licz_kora import *
from nerwy import wczytaj_bryly, zapisz_bryly
P, N = wczytaj_bryly('mozgowie_podstawa', pelne=True), wczytaj_bryly('kora', pelne=True); P = {k: b for k, b in P.items() if not k.startswith('k-')}; NK = {k: b for k, b in N.items() if k.startswith('k-')}
zapisz_bryly('mozgowie_podstawa', {k: (b['v'], b['t'], b['n'], b['a']) for k, b in {**NK, **P}.items()}); print(sum(len(b['t']) for b in NK.values()), 'trójkątów kory')
