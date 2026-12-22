# Wspólne wzory kropkowania (jak w dawnych atlasach): kA gęsty, kB średni, kC rzadki; ciemny tusz. kW – jasne drobiny (śnieg, iskry).
from pioro import *
def tile(T, r0, seed, jitter=.35):
    rnd = random.Random(seed); P = []; fails = 0
    while fails < 900:
        x, y = rnd.uniform(0, T), rnd.uniform(0, T); r = r0*(1+rnd.uniform(-jitter, jitter)*.5)
        ok = all(min(abs(x-a), T-abs(x-a))**2+min(abs(y-b), T-abs(y-b))**2 > r*r for a, b in P)
        if ok: P.append((x, y)); fails = 0
        else: fails += 1
    # kropki przy krawędzi powtarzamy po drugiej stronie, żeby wzór był bez szwu
    Q = []
    for x, y in P:
        for dx in (0, T, -T):
            for dy in (0, T, -T):
                if -.7 < x+dx < T+.7 and -.7 < y+dy < T+.7: Q.append((x+dx, y+dy))
    return Q
def pat(id, T, r0, w, col, op, seed):
    return f'<pattern id="{id}" width="{T}" height="{T}" patternUnits="userSpaceOnUse">{dots(tile(T, r0, seed), col, w, op)}</pattern>'
INK = '#071336'
DEFS = pat('kA', 34, 2.25, 1.1, INK, .4, 1)+pat('kB', 40, 3.0, 1.05, INK, .36, 2)+pat('kC', 44, 4.6, 1.05, INK, .32, 3)+pat('kW', 56, 7.5, 1.3, '#fff', .8, 4)
if __name__ == '__main__': print(len(DEFS))
