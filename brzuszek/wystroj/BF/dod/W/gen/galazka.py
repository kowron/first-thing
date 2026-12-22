"""gałązka do stopki, paginy i końców stron: SVG (maska) z łodygą i listkami w tym samym kroju co łodyga na liście pytań
python3 galazka.py -> data-URI; galazka(L, n, wys) zwraca adres"""
import math


def galazka(L=104, n=5, H=22, lisc=10.5):
    y = lambda t: H * .56 + 2.2 * math.sin(t * math.pi * 1.7)
    f = lambda v: ('%.1f' % v).rstrip('0').rstrip('.').replace('-0.', '-.') if abs(v) >= .05 else '0'
    d = ''
    # łodyga: gruba przy środku strony, cieńsza na końcu
    up, dn = [], []
    N = 9
    for i in range(N + 1):
        t = i / N
        w = 1.15 - .55 * t
        x = 1 + (L - 9) * t
        up.append((x, y(t) - w))
        dn.append((x, y(t) + w))
    d += 'M' + 'L'.join('%s %s' % (f(a), f(b)) for a, b in up + dn[::-1]) + 'Z'

    def leaf(px, py, a, s):
        P = [(0, 0), (-.06, -.44), (.16, -.80), (.64, -.98), (.80, -.50), (.52, -.08), (0, 0)]
        c, q = math.cos(a), math.sin(a)
        R = [(px + (x * c - yy * q) * s, py + (x * q + yy * c) * s) for x, yy in P]
        return 'M%s %sC' % (f(R[0][0]), f(R[0][1])) + ' '.join('%s %s' % (f(a_), f(b_)) for a_, b_ in R[1:]) + 'Z'

    for i in range(n):
        t = .12 + .70 * i / (n - 1)
        s = lisc * (1 - .34 * t)
        x = 1 + (L - 9) * t
        up_ = i % 2 == 0
        d += leaf(x, y(t), math.radians(8 if up_ else 74), s)
    d += leaf(L - 9, y(1), math.radians(40), lisc * .74)
    return "%%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 %d %d'%%3E%%3Cpath d='%s'/%%3E%%3C/svg%%3E" % (L, H, d)


if __name__ == '__main__':
    s = galazka()
    print(len(s))
    print(s)
