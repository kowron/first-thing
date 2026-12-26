"""Wydzielenie z gotowych plików żył, które wymienianka ma jako osobne pozycje (26.12). Puścić po każdym przeliczeniu kg.py, kd.py albo zatoki.py; powtórne użycie nic nie zmienia.
  z-siec-grzbietowa-stopy          ← z-luk-grzbietowy-stopy, części 10+ (kd.json; Bochenek V, s. 514, 522)
  z-zespolenie-szyjno-odpromieniowe ← z-odpromieniowa, część 1 (kg.json; s. 497)
  z-zatoki-brzezne                 ← dolny odcinek zatoki potylicznej, od otworu wielkiego do opuszki (zatoki.json; s. 470); potyliczna zostaje na grzebieniu
  z-ramienna-wspolna               ← tylko po prawej: żż. ramienne łączą się już w połowie ramienia (kg.json; s. 490–491, 498); po lewej dwie żyły do dołu pachowego
Pole „odP” = rodzic po prawej stronie, gdy jest inny niż po lewej (czyta je sklej w lib/tetnice.py)."""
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
    A, B = (next(c for c in N if c['id'] == RA and c['cz'] == k) for k in (0, 1)); PA, PB = os_(A), os_(B); rA, rB = np.array(A['r']), np.array(B['r']); lus = [-1, 1, 1]
    ia = int(abs(PA[:, 2]-1141).argmin()); ib = int(abs(PB[:, 2]-1128).argmin()); nowe = []
    kop = lambda c, P, r, **k: ustaw({**{a: b for a, b in c.items() if a not in ('os', 'r')}, 'str': 'P', **k}, P, r)
    rW = np.interp(np.linspace(0, 1, ia+1), [0, .3, 1], [3.7, 3.45, 3.]); nowe.append(kop(A, PA[:ia+1]*lus, rW, id=RW, od='z-pachowa', widok=[30, 0])); s = PA[ia]
    nowe.append(kop(A, PA[ia:]*lus, rA[ia:], od=RW))
    X, _ = tetnica('t-ramienna'); t = X[np.linalg.norm(X-(s+PB[ib])/2-[0, 0, -2], axis=1).argmin()]                      # boczna przechodzi za tętnicą
    Q = krzywa([s, s*.6+t*.4+[0, 6.4, -1], t+[0, 6.6, -1], t*.35+PB[ib-3]*.65+[0, 2.6, 0], PB[ib], PB[ib+4]], .8); Q = rowno(gladz(rowno(Q, 1.), None, 1.6), 2.4); Q[0] = s
    nowe.append(kop(B, np.vstack([Q, PB[ib+5:]])*lus, np.r_[np.linspace(2., rB[ib], len(Q)), rB[ib+5:]], od=RW))
    for c in N:
        if c['id'] == RA:
            c['lustro'] = False
            if c['cz'] >= 20 and os_(c)[:, 2].max() < 1115: nowe.append(kop(c, os_(c)*lus, c['r'], od=RA))
        elif c['od'] == RA and c['str'] == 'L' and os_(c)[0, 2] > 1141: c['odP'] = RW; print('  po prawej do', RW, c['id'], c['cz'])
    for c in nowe: c.pop('lustro', None)
    N += nowe
zap('kg', d)
# ── czaszka
d = wcz('zatoki'); N = d['nacz']; PO, BR = 'z-zatoka-potyliczna', 'z-zatoki-brzezne'
if not any(c['id'] == BR for c in N):
    L, P = (next(c for c in N if c['id'] == PO and c['str'] == s) for s in 'LP'); Q = os_(L); r = np.array(L['r']); i = int(np.linalg.norm(Q-np.array([0, -36.6, 1487.2]), axis=1).argmin()); j = next(k for k in range(i, len(Q)) if abs(Q[k, 0]) < .8)
    gora = {**{a: b for a, b in L.items() if a not in ('os', 'r')}, 'str': 'S', 'od': BR}
    N.insert(N.index(P)+1, ustaw(gora, Q[j:], r[j:])); L['id'] = P['id'] = BR; L['p'] = P['p'] = 3; ustaw(L, Q[:j+1], r[:j+1]); K = os_(P); K = np.vstack([K[:-1], Q[j]]) if np.linalg.norm(K[-1]-Q[j]) < 3 else np.vstack([K, Q[j]]); ustaw(P, K, np.interp(np.linspace(0, 1, len(K)), np.linspace(0, 1, len(P['r'])), P['r']))
    print('potyliczna od', Q[j], 'brzeżna prawa kończy się', os_(P)[-1])
zap('zatoki', d)
