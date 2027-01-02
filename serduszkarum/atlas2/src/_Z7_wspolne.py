"""Wspólne dla zlecenia Z7 (żyły kończyny dolnej). Cm jak w T9/T10; ujęcie przyśrodkowe: x dodatnie = ku przodowi (na rysunku w prawo), y w dół, 0 = środek głowy kości udowej, kolano 44, podeszwa 89."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from _T10_wspolne import *
from _T8_wspolne import smugi
from _Z2_wspolne import ZTab, otworz
from _Z1_wspolne import zapisz_gladko
POWIEZ = ('#b7a88c', '#ece2cd', '#fdf9ee', '#8b7b5e')

def powiez(P, g, kat, op=.42, n=420, dl=46, seed=3, r=26):
    """Powięź: przejrzysta, włóknista błona na mięśniach."""
    if P.sucho or g.is_empty: return g
    P.bryla(g, POWIEZ, r=r, op=op, wyp=.4, kontur=.8, konturop=.4, cien=None, wlokna=smugi(g, kat, n, dl, seed), w_moc=.8); return g
def okienko(P, g, pod='#8d6a55'):
    """Otwór w powięzi z wywiniętym, jasnym brzegiem."""
    if P.sucho: return g
    P.plama(g, pod, .55, 3); P.dolek(g, .55, 5); c = list(g.exterior.coords)
    P.kreska(c, '#fffaf0', 4.2, .95, gladka=False); P.kreska(c, '#9a8763', 1.1, .8, gladka=False); return g
def obok(Z, id_, t, bok, r, do=None, a=0., b=1., dod=(), przed=(), pdo=6, **k):
    """Żyła wzdłuż tętnicy t (odsunięcie bok: + w prawo / w dół). do – część: ujście doprowadzone do jej osi, pdo jedn. dalej z prądem krwi; przed / dod – punkty dodane na obwodzie / przy ujściu."""
    p = list(przed)+Z.wzdluz(t, bok, a, b)+list(dod)
    if isinstance(do, dict) and not dod:
        i, _ = Z._najbl(do, p[-1]); j = max(0, i-int(pdo/2)); p.append(do['c'][j])          # oś zapisana od ujścia ku obwodowi
    return Z.zyla(id_, p, r, do=do, **k)
def para(Z, id_, tet, r, mostki=2, seed=1, od=.08, do_=.92, **k):
    """Dwie żyły towarzyszące z poprzecznymi połączeniami (jak Z.towarzyszace, ale mostki bez „przeciętych” kółek i równo rozłożone)."""
    a = Z.towarzyszace(id_, tet, r, mostki=0, seed=seed, **k); mostek(Z, a, mostki, seed, od, do_); return a
def mostek(Z, a, n, seed=1, od=.08, do_=.92):
    """Poprzeczne połączenia między dwiema żyłami."""
    rnd = random.Random(seed*13+n); L = min(c['s'][-1] for c in a)
    for j in range(n):
        t = od+(do_-od)*(j+rnd.uniform(.25, .75))/n; sk = (1 if j % 2 else -1)*rnd.uniform(5, 11)/L
        q0 = Z.punkt(a[0], min(.97, max(.03, t-sk))); i, _ = Z._najbl(a[1], q0); ln = a[1]['c']; q1 = ln[max(0, min(len(ln)-1, i+(5 if j % 2 else -5)))]
        l = math.dist(q0, q1) or 1; e = (1 if j % 2 else -1)*.18; md = ((q0[0]+q1[0])/2-(q1[1]-q0[1])*e, (q0[1]+q1[1])/2+(q1[0]-q0[0])*e)
        Z.zyla(a[0]['id'], [q0, md, q1], float(min(a[0]['r'].min(), a[1]['r'].min()))*.72, do=a[1], zp=a[0], klin=False, z=a[0]['z'], g=a[0]['g'], w=a[0]['w'], tlo=a[0]['tlo'], pod=a[0]['pod'])
