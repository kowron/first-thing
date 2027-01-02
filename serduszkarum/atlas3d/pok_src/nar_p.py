"""Narzędzia regionów układu pokarmowego: wszystko z odd_src/nar_g.py (siatki z bazy, tnij, odsun, tasma, plachta, grubo, Pw.linia, kapsula, plaszcz, kula, podglad…)
i klasa Region – zbiera bryły, linie, rury i punkty, zapisuje paczki siatek oraz pok/<region>.json.
  import sys; sys.path.insert(0, T3+'/pok_src'); from nar_p import *
  R = Region('zoladek')                                   # paczka „pok-zoladek”; druga: R.paczka(2) → „pok-zoladek-2”
  v, t = baza_('Stomach')                                  # siatka z bazy BodyParts3D (nazwy: lib/baza.py szukaj('regex'))
  R.bryla('p-zoladek', 'S', v, t, 'zoladek', n='żołądek', cel=6000, p=1)          # st: 'S' | 'L' | 'P' | 'LP' (lustro x' = l − x, l=0.); cel = najwięcej trójkątów; dowolne pola wpisu b: p, lt, widok, sc, w=id w drzewie (gdy inne niż nazwa obiektu)
  R.bryla('tlo-przekroju', 'S', v, t, 'sluzowka', tlo=1)   # obiekt tła sceny: bez wpisu b, pokazuje go tylko sc.pokaz:['tlo-przekroju']
  R.bryla('swiatlo-zoladka', 'S', v, t, 'jama', tlo=1)     # światło narządu: w przekroju silnik wycina nim dziurę i rysuje ścianę w barwie śluzówki
  R.linia('p-krzywizna-mniejsza', 'S', P, r=.7, p=2, widok=[0,5]);  R.rura('p-przewod-trzustkowy', 'S', P, r=[1.2,2], bar?);  R.naczynie('p-…', 'S', P, r, 't'|'z'|'l'|'n')
  R.punkt('p-wpust', 'S', [x,y,z], n=[0,0,1], r=6);  R.scena('p-zoladek', tnij=[0,1,0,120], widok=[0,4], ukryj=[…], pokaz=[…], szklo=[…], mm=260)
  R.zapisz()                                               # paczki + pok/zoladek.json + wydruk liczby trójkątów i wagi
Potem: python3 lib/pok.py sklej && python3 lib/pok.py sprawdz zoladek;  podgląd w silniku: bash pok_src/podglad.sh zoladek …"""
import os, sys, json
T3 = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, T3+'/odd_src')
import nar_g; from nar_g import *
nar_g.SKALA = 1.
nar_g.BAR.update({'jelito': 'e8a58c', 'krete': 'd98f86', 'okreznica': 'c99a78', 'zoladek': 'e59a86', 'przelyk': 'd98d80', 'watroba': '9a4a34', 'zolc': '6f9a3a', 'trzustka': 'e8b96a', 'slinianka': 'e3b98a', 'zab': 'f2e8d0', 'szkliwo': 'fbf8f0', 'zebina': 'e8d29a', 'cement': 'cdb98e', 'miazga': 'd8574e', 'dziaslo': 'e08a8a', 'jezyk': 'd4706a', 'otrzewna': '8fd0d8', 'krezka': 'e6cf9a', 'siec': 'ecc874', 'tluszcz': 'f0d489', 'sledziona': '8a4a78', 'warga': 'd9776e', 'nerw': 'f0c94a', 'jama': '6fd0dc'})
MAT_P = {'chrzastka': 'chrzastka', 'miesien': 'miesien', 'wiezadlo': 'sciegno', 'kosc': 'kosc', 'jama': 'jama'}
class Region:
    def __init__(s, nazwa): s.nazwa = nazwa; s.P = [Paczka('pok-'+nazwa)]; s.sc = {}
    def paczka(s, nr):
        """kolejna paczka (doczytywana osobno): R.paczka(2).bryla(…) – ten sam zapis co R.bryla"""
        while len(s.P) < nr: s.P.append(Paczka(f'pok-{s.nazwa}-{len(s.P)+1}'))
        return _Cz(s, s.P[nr-1])
    def bryla(s, *a, **k): _Cz(s, s.P[0]).bryla(*a, **k)
    def linia(s, id_, st, P, r=.6, **k): s.P[0].linia(id_, st, P, r, **k)
    def naczynie(s, id_, st, P, r, kol, **k): s.P[0].linia(id_, st, P, r, kol, **k)
    def rura(s, id_, st, P, r, od=None, l=None, **k):
        """przewód: rura z drzewem odejść (początek dociągany do rodzica z drzewa albo od='p-…')"""
        q = s.P[0]; n = len(q.e); q.linia(id_, st, P, r, l=l, **k)
        for e in q.e[n:]: e.pop('l', None); e.update({'od': od} if od is not None else {})
    def punkt(s, *a, **k): s.P[0].punkt(*a, **k)
    def scena(s, id_, **k): s.sc[id_] = k
    def zapisz(s):
        W = dict(v=1, e=[], b=[], pk=[], sc=s.sc); tr = 0
        for q in s.P:
            if q.O: d = q.zapisz(); tr += d['trojkaty']; print(q.pak, d['trojkaty'], 'trójkątów', d['kB'], 'KB')
            d = q.dane(); [W[k].extend(d[k]) for k in ('e', 'b', 'pk')]
        f = f'{T3}/pok/{s.nazwa}.json'; json.dump(W, open(f+'.tmp', 'w'), ensure_ascii=False, separators=(',', ':')); os.replace(f+'.tmp', f)
        print(f, {k: len(W[k]) for k in ('e', 'b', 'pk', 'sc')}, os.path.getsize(f)//1024, 'KB; razem', tr, 'trójkątów'); return W
class _Cz:
    def __init__(s, R, P): s.R, s.P = R, P
    def bryla(s, id_, st, v, t, bar, n='', tlo=0, **k):
        m = len(s.P.b); s.P.bryla(id_, st, v, t, bar, n, **k)
        if tlo: del s.P.b[m:]
