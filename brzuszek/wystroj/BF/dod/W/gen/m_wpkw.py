"""w_pkw – kwitnąca paproć (kwiat paproci: nagroda za całe opanowane Wiaderko). Ta sama paproć co w m_rosliny, z kwiatem na szczycie i pąkami przy łodydze"""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'gen'))
import stary
from wyc import *
from m_rosliny import paproc

def kwiat(x, y, r, a0=0):
    """osiem smukłych płatków, każdy z nacięciem, na nich mniejsza gwiazdka: bez pierścieni i bez kropki w środku (nie oko)"""
    pt = lambda L, w: shape('0,0! %f,%f %f,%f %f,0! %f,%f %f,%f' % (L * .36, -w * .40, L * .72, -w * .5, L, L * .72, w * .5, L * .36, w * .40), res=.5)
    big = cut(U(*around(8, lambda i: pt(r * 1.22, r * .60), 0, -90 + 22.5 + a0, x, y)), *around(8, lambda i: T(drop(r * .34, r * .15, 1), r * .74, 0), 0, -90 + 22.5 + a0, x, y))
    sm = U(*around(8, lambda i: pt(r * .78, r * .36), 0, -90 + a0, x, y))
    return big, sm

def pak(x, y, r, a):
    """pąk: kropla z dwoma działkami"""
    return T(drop(r * 2.0, r * 1.25, 1.2), x, y, a), U(T(leaf(r * 1.5, r * .8, .45), x, y, a - 34), T(leaf(r * 1.5, r * .8, .45), x, y, a + 34))

def pkw(id='w_pkw'):
    F = paproc(); P = Piece(id, tol=.26)
    fern = F.L[0][1]
    top = kwiat(0, -200, 19)
    b = [pak(26, -140, 7.6, -28), pak(-28, -104, 7.6, -146), pak(32, -70, 7.0, -30)]
    P.add(3, U(fern, *[ribbon([(0, y + 16), (x * .5, y + 6), (x, y)], 2.6) for (x, y) in ((26, -140), (-28, -104), (32, -70))]), soft=.3)
    P.add(6, top[0], soft=.2); P.add(5, U(top[1], *[q[0] for q in b]), soft=.2); P.add(2, U(*[q[1] for q in b]), soft=.2)
    return P

def kw(id='w_kw'):
    P = Piece(id, symm=True, tol=.24); a, b = kwiat(0, 0, 58)
    P.add(2, both(*around(8, lambda i: T(leaf(66, 22, .56), 0, 0), 0, -90, 0, 0)), soft=.2); P.add(6, a, soft=.2); P.add(5, b, soft=.2)
    return P

def pieces(): return [pkw(), kw()]
