"""Wydzielenie z gotowych plików żył, które wymienianka ma jako osobne pozycje (26.12). Puścić po każdym przeliczeniu kg.py, kd.py albo zatoki.py; powtórne użycie nic nie zmienia.
  z-siec-grzbietowa-stopy          ← z-luk-grzbietowy-stopy, części 10+ (kd.json; Bochenek V, s. 514, 522)
  z-zespolenie-szyjno-odpromieniowe ← z-odpromieniowa, część 1 (kg.json; s. 497)
  z-zatoki-brzezne                 ← dolny odcinek zatoki potylicznej, od otworu wielkiego do opuszki (zatoki.json; s. 470); potyliczna zostaje na grzebieniu
  z-ramienna-wspolna               ← po obu stronach tak samo: żż. ramienne łączą się nieco powyżej połowy ramienia w jeden pień po przyśrodkowej stronie tętnicy, przedłużający się w ż. pachową (kg.json; s. 490–491, 498). Wszystkie dopływy z kart (odłokciowa, poboczne łokciowe, głęboka ramienia, mięśniowe) uchodzą poniżej, do żż. ramiennych"""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))+'/../lib'); from zyly import *
def wcz(f): return json.load(open(f'{T3}/zyly/{f}.json'))
def zap(f, d): json.dump(d, open(f'{T3}/zyly/{f}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
os_ = lambda c: np.array(c['os'], float).reshape(-1, 3)
def ustaw(c, P, r): c['os'] = [round(float(x), 2) for x in np.asarray(P).ravel()]; c['r'] = [round(float(x), 2) for x in r]; return c
# ── stopa
d = wcz('kd'); N = d['nacz']; LU, SI = 'z-luk-grzbietowy-stopy', 'z-siec-grzbietowa-stopy'
if not any(c['id'] == SI for c in N):
    L = os_(next(c for c in N if c['id'] == LU and c['cz'] == 0)); n = 0
    for c in N:
        if c['id'] == LU and c['cz'] >= 10:
            c['id'] = SI; c['cz'] -= 9; c['od'] = LU if np.linalg.norm(L-os_(c)[0], axis=1).min() < .3 else SI; n += 1
            if c['cz'] == 1: c['widok'] = [15, 60]
    zap('kd', d); print(SI, n)
# ── kończyna górna
d = wcz('kg'); N = d['nacz']; ZE, RW, RA = 'z-zespolenie-szyjno-odpromieniowe', 'z-ramienna-wspolna', 'z-ramienne'
if not any(c['id'] == ZE for c in N):
    c = next(c for c in N if c['id'] == 'z-odpromieniowa' and c['cz'] == 1); c['id'] = ZE; c['cz'] = 0
if not any(c['id'] == RW for c in N):
    w = lambda id, cz=0: next(c for c in N if c['id'] == id and c['cz'] == cz); naj = lambda P, z: int(abs(P[:, 2]-z).argmin())
    A, B = w(RA), w(RA, 1); PA, PB = os_(A), os_(B); rA, rB = np.array(A['r']), np.array(B['r']); ia, ib = naj(PA, 1214), naj(PB, 1203); s = PA[ia]
    wsp = ustaw({**{a: b for a, b in A.items() if a not in ('os', 'r')}, 'id': RW, 'widok': [-20, 0]}, PA[:ia+1], np.interp(np.linspace(0, 1, ia+1), [0, .3, 1], [3.75, 3.55, 3.4])); N.insert(N.index(A), wsp)
    def zaczep(P, r, i, *q, r0=None):
        """nowy początek osi: przez punkty q do wierzchołka i, dalej bez zmian"""
        Q = krzywa([*q, P[i], P[i+3]], .8); Q = rowno(gladz(rowno(Q, .8), None, 1.2), 2.); Q[0] = q[0]; return np.vstack([Q, P[i+4:]]), np.r_[np.linspace(r0 or r[i], r[i], len(Q)), r[i+4:]]
    X, _ = tetnica('t-ramienna'); t = X[naj(X, 1212)]; ustaw(B, *zaczep(PB, rB, ib, s, t+[-2.2, -5.6, 1.2], t+[2.4, -5, -2], r0=1.9)); B['od'] = RW                       # boczna przechodzi przed tętnicą
    PA, rA = PA[ia:], rA[ia:]; ustaw(A, PA, np.where(PA[:, 2] > 1186, np.maximum(rA, 2.45), rA)); A['od'] = RW                                                              # przyśrodkowa grubsza powyżej ujścia ż. odłokciowej
    N.remove(w(RA, 20))                                                                                                                                                    # mostek leżał powyżej połączenia
    O = w('z-odlokciowa'); P = os_(O); ustaw(O, *zaczep(P, np.array(O['r']), naj(P, 1158), PA[naj(PA, 1187)], (167.6, -75.2, 1179.5), (168, -72.6, 1170)))
    O = w('z-poboczne-lokciowe'); P = os_(O); ustaw(O, *zaczep(P, np.array(O['r']), naj(P, 1190), PA[naj(PA, 1198)], (166.3, -73.2, 1195.5)))
    O = w('z-gleboka-ramienia'); P = os_(O); ustaw(O, *zaczep(P, np.array(O['r']), naj(P, 1200), PA[naj(PA, 1206)], (160.3, -74.6, 1206.6), (160.2, -70.4, 1207), (163, -67.2, 1206)))
zap('kg', d)
# ── czaszka
d = wcz('zatoki'); N = d['nacz']; PO, BR = 'z-zatoka-potyliczna', 'z-zatoki-brzezne'
if not any(c['id'] == BR for c in N):
    L, P = (next(c for c in N if c['id'] == PO and c['str'] == s) for s in 'LP'); Q = os_(L); r = np.array(L['r']); i = int(np.linalg.norm(Q-np.array([0, -36.6, 1487.2]), axis=1).argmin()); j = next(k for k in range(i, len(Q)) if abs(Q[k, 0]) < .8)
    gora = {**{a: b for a, b in L.items() if a not in ('os', 'r')}, 'str': 'S', 'od': BR}
    N.insert(N.index(P)+1, ustaw(gora, Q[j:], r[j:])); L['id'] = P['id'] = BR; L['p'] = P['p'] = 3; ustaw(L, Q[:j+1], r[:j+1]); K = os_(P); K = np.vstack([K[:-1], Q[j]]) if np.linalg.norm(K[-1]-Q[j]) < 3 else np.vstack([K, Q[j]]); ustaw(P, K, np.interp(np.linspace(0, 1, len(K)), np.linspace(0, 1, len(P['r'])), P['r']))
    print('potyliczna od', Q[j], 'brzeżna prawa kończy się', os_(P)[-1])
zap('zatoki', d)
