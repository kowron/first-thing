"""Zlecenie Z6 (żyły kończyny górnej): gładkie ujścia, przycinanie do zarysu kończyny, siatki o wielobocznych oczkach, gładki zapis. Fakty: Bochenek t. V, s. 489–501."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _Z4_wspolne import *
from _Z1_wspolne import siec, zapisz_gladko
def plaster(G, a, seed=1, luz=.22, luk=.10):
    """Krzywe siatki o wielobocznych (plaster miodu) oczkach boku a w polu G – dla siec()."""
    rnd = random.Random(seed); x0, y0, x1, y1 = G.bounds; h = a*math.sqrt(3); W = {}; E = []
    def w(i, j, k):
        q = (i, j, k)
        if q not in W: W[q] = (x0+(i*3+(1.5 if j % 2 else 0)+k)*a+rnd.uniform(-luz, luz)*a, y0+j*h/2+rnd.uniform(-luz, luz)*a)
        return q
    for j in range(-1, int((y1-y0)/h*2)+3):
        for i in range(-1, int((x1-x0)/a/3)+2):
            p, q = w(i, j, 0), w(i, j, 1); E.append((p, q)); o = 0 if j % 2 else -1        # poziomy bok i dwa skośne w dół
            E.append((q, w(i+o+1, j+1, 0))); E.append((p, w(i+o, j+1, 1)))
    E = [(p, q) for p, q in E if G.contains(Point(W[p])) and G.contains(Point(W[q]))]
    while True:                                                              # bez ślepych odnóg
        st = {}; [(st.__setitem__(p, st.get(p, 0)+1), st.__setitem__(q, st.get(q, 0)+1)) for p, q in E]; E2 = [(p, q) for p, q in E if st[p] > 1 and st[q] > 1]
        if len(E2) == len(E): break
        E = E2
    out = []
    for p, q in E:
        a_, b_ = W[p], W[q]
        l = math.dist(a_, b_); e = rnd.choice((-1, 1))*rnd.uniform(.3, 1)*luk*l; m_ = ((a_[0]+b_[0])/2-(b_[1]-a_[1])/l*e, (a_[1]+b_[1])/2+(b_[0]-a_[0])/l*e)
        out.append([a_, m_, b_])
    return out
