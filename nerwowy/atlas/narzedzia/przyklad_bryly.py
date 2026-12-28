"""PRZYKŁAD okolicy z bryłami: szklane mózgowie z jądrami, własna nić głębokości, suwak rozsuwania, narząd z błon jedna w drugiej.
Kształty są umowne – chodzi o sposób. Skopiuj do dane/nerwy/<okolica>.py, zmień nazwę w Okolica(...), podstaw swoje siatki i:  python3 narzedzia/zbuduj.py okolica <okolica>
Zasady i zakresy wartości: BRIEF_OKOLICA.md, rozdział 7."""
import sys; from pathlib import Path; sys.path.insert(0, str(Path(__file__).resolve().parent)); sys.path.insert(0, str(Path(__file__).resolve().parents[2]/'narzedzia'))
import numpy as np
from nerwy import *

O = Okolica('przyklad_bryly', 'Przykład – bryły w szkle', widok=dict(
    cel=(0, -80, 1560), szer=170, wys=150, az=40, el=12,                                  # skosem: para jąder widziana od przodu przypomina oczy
    glebokosc=[dict(id='kora', n='kora', tlo={'mozg': .5, 'jadro-*': .6}),                 # węzły nici głębokości od góry; [] = bez nici
               dict(id='jadra', n='jądra', tlo={'mozg': .13}, start=True),
               dict(id='komory', n='komory', tlo={'mozg': .06, 'jadro-*': .22})],
    rozsun={'jadro-a': (34, -10, 0), 'jadro-b': (52, 0, 10), 'pasmo-x': (70, 0, 0)},       # mm, lewa strona; prawa jedzie lustrzanie
    rozsunNazwy=['złożone', 'rozłożone'], rozsunStart=0),
    tlo=dict(czaszka='brak', twarz='brak', kregoslup='brak', skora=.35))


def elipsoida(srodek, promienie, n=28):
    u, w = np.linspace(0, np.pi, n), np.linspace(0, 2*np.pi, 2*n, endpoint=False); m = 2*n
    v = np.array([[0, 0, 1]]+[[np.sin(a)*np.cos(b), np.sin(a)*np.sin(b), np.cos(a)] for a in u[1:-1] for b in w]+[[0, 0, -1]]); k = len(v)-1
    t = [[0, 1+i, 1+(i+1) % m] for i in range(m)]+[q for j in range(n-3) for i in range(m) for q in ([1+j*m+i, 1+(j+1)*m+i, 1+(j+1)*m+(i+1) % m], [1+j*m+i, 1+(j+1)*m+(i+1) % m, 1+j*m+(i+1) % m])]+[[k, 1+(n-3)*m+(i+1) % m, 1+(n-3)*m+i] for i in range(m)]
    return v*promienie+np.array(srodek), np.array(t)
def obrotowa(kontur, srodek, n=56):
    """bryła obrotowa wokół osi przód–tył; kontur: zamknięta linia [(promień, y)] – soczewka, tęczówka"""
    P = np.array(kontur, float); w = np.linspace(0, 2*np.pi, n, endpoint=False); m = len(P); v = np.array([[r*np.cos(a), y, r*np.sin(a)] for r, y in P for a in w])
    return v+np.array(srodek), np.array([q for i in range(m) for k in range(n) for q in ([i*n+k, (i+1) % m*n+k, (i+1) % m*n+(k+1) % n], [i*n+k, (i+1) % m*n+(k+1) % n, i*n+(k+1) % n])])
def blona(promien, grubosc, od, do, srodek, m=26):
    """czasza kulista o danej grubości, otwarta z przodu: od, do – kąty w radianach liczone od przodu (błona włóknista, naczyniowa, siatkówka)"""
    A = np.linspace(od, do, m); w = promien-grubosc
    return obrotowa([(max(1e-3, promien*np.sin(a)), -promien*np.cos(a)) for a in A]+[(max(1e-3, w*np.sin(a)), -w*np.cos(a)) for a in A[::-1]], srodek)


O.bryla('jądro A', *elipsoida((14, -82, 1562), (11, 20, 12)), id='jadro-a', mat='jadro', barwa='#B79BE8', strona='L+P', la='~nucleus A')
O.bryla('jądro B', *elipsoida((30, -92, 1560), (8, 18, 13)), id='jadro-b', mat='jadro', barwa='#E58AA4', strona='L+P', la='~nucleus B')
O.bryla('komora X', *elipsoida((5, -88, 1580), (3.5, 34, 7)), id='komora-x', mat='plyn', strona='L+P', la='~ventriculus X')
O.bryla('pasmo X', *elipsoida((22, -86, 1561), (2.2, 24, 15)), id='pasmo-x', mat='wlokna', strona='L+P', la='~fasciculus X')
O.nerw('droga próbna', [(8, -80, 1500), (18, -84, 1535), (22, -88, 1562), (30, -86, 1600), (34, -80, 1622)], id='droga-probna', r=(1.2, 1.), poziom=2, omin=False, la='~tractus')
O.karta('jądro A', opis='jedno zdanie o tym, czym ta część jest – z Bochenka')
if __name__ == '__main__': O.zapisz()
