"""Dopełnienie tętnic do wymienianki (26.12): gałązki t. głębokiej ramienia do trzech głów m. trójgłowego (Bochenek t. V, s. 336; bez osobnej nazwy). python3 tetnice_src/dopelnienie.py → tetnice/dopelnienie.json"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from tetnice import *
R = Region('dopelnienie'); G = 't-gleboka-ramienia'
A = next(np.array(c['os'], float).reshape(-1, 3) for c in json.load(open(T3+'/tetnice/kg.json'))['nacz'] if c['id'] == G and c['cz'] == 0)
for cz, z, D in ((11, 1212, [(1, 9, -7), (2, 20, -21), (1, 28, -42)]), (12, 1192, [(-2, 1, -9), (0, -1, -22), (3, -2, -42)]), (13, 1163, [(6, 7, -5), (12, 14, -16), (16, 17, -34)])):      # głowa długa, przyśrodkowa, boczna
    s = A[abs(A[:, 2]-z).argmin()]; R.dodaj(G, np.vstack([s, s+np.array(D, float)]), (.75, .6, .36), od=G, cz=cz, p=4)
R.zapisz()
