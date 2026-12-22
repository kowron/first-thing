"""Wspólne dla zlecenia O3: tchawica i drzewo oskrzelowe w 3D (cm; x = lewa strona ciała, y = do góry, z = do przodu; y = 0 na wysokości szczytu płuca,
rozdwojenie tchawicy w (0, -6.9, 0)). Fakty: Bochenek t. IV s. 66–81, 99–105 (kierunki oskrzeli segmentowych, długości odcinków, średnice)."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import _O2_3d as o2
from _O2_wspolne import *
SKRZ = ('#8f9da2', '#d3dedd', '#fbfefc', '#566a72')         # chrząstka
SCI = ('#a86f62', '#e3b3a4', '#fbe3d8', '#7b463d')          # ściana (błona włóknista, więzadła obrączkowe)
BLON = ('#a9675d', '#dd9f92', '#f9d5c9', '#7b4038')         # ściana błoniasta
SLZ = ('#93463f', '#d58d80', '#f6cabd', '#6d2f2b')          # błona śluzowa
SEGP = {1: ('#9c4a4a', '#dd8a86', '#f8cfca', '#702f31'), 2: ('#94703a', '#d5b06e', '#f6e6bd', '#6a4d23'), 3: ('#4f7a4c', '#92bb87', '#d9eccf', '#355634'),
        4: ('#4a689c', '#8aa6d6', '#d3e0f6', '#304873'), 5: ('#2f7b7b', '#74b9b5', '#cdebe6', '#1f5656'), 6: ('#6b559e', '#a893d4', '#e2d8f5', '#483873'),
        7: ('#a0603a', '#dd9a70', '#f9d9c2', '#724024'), 8: ('#3a7896', '#7fb4cd', '#d2e9f2', '#255369'), 9: ('#7b7f36', '#b9bf6c', '#ecefbf', '#565a22'), 10: ('#9a4f7c', '#d790b8', '#f6d2e5', '#6d3356')}

# ------------------------------------------------------------------ rura o przekroju tchawicy (tył spłaszczony) i podkowy chrząstek
def ramka(c, przod=(0, 0, 1)):
    t = np.gradient(c, axis=0); t /= np.linalg.norm(t, axis=1, keepdims=True); f = np.zeros_like(c); g = np.asarray(przod, float)
    for i in range(len(c)):
        q = g-t[i]*(g@t[i])
        if np.linalg.norm(q) < .25 and i: q = f[i-1]-t[i]*(f[i-1]@t[i])
        elif np.linalg.norm(q) < .25: q = np.cross(t[i], (0, 1, 0))
        f[i] = q/np.linalg.norm(q)
    return t, f, np.cross(t, f)
def przekr(F, pl=1.):
    """Obrys przekroju: F = kąt od przodu; pl = spłaszczenie ściany tylnej (0 = koło)."""
    x, z = np.sin(F), np.cos(F); zz = .88*z; tyl = np.clip((-z-.42)/.58, 0, 1); return x*(1-.0*tyl), zz*(1-pl)+pl*np.where(z < -.42, -.42*.88-.16*np.sin(tyl*np.pi/2), zz)
def cewa(pts, r, n=80, m=72, pl=1., otw=(1, 1), gr=0., przod=(0, 0, 1)):
    """Ściana rury: siatka jednowarstwowa. otw = (początek, koniec): 1 = otwarty (równo ucięty), 0 = zaokrąglony."""
    c = os3(pts, n); r = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(r)), r)+gr; e = np.linspace(0, 1, n); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]
    for k, d in ((0, s), (1, s[-1]-s)):
        if not otw[k]: r = r*np.sqrt(np.clip(1-(1-np.clip(d/np.maximum(r, .02), 0, 1))**2, 0, 1))
    t, f, a = ramka(c, przod); F = np.linspace(0, 2*np.pi, m, endpoint=False); x, z = przekr(F, pl)
    G = c[None]+(x[:, None, None]*a[None]+z[:, None, None]*f[None])*r[None, :, None]; N = o2._norm(G, True); sg = np.sign(((G-c[None])*N).sum(-1).sum()) or 1
    return Siatka(G.reshape(-1, 3), (N*sg).reshape(-1, 3), np.stack(np.meshgrid(np.linspace(0, 1, m), e, indexing='ij'), -1).reshape(-1, 2), o2._siec(m, n, True))
def podkowy(pts, r, krok=.5, h=.34, luk=134, gr=.075, od=.12, do=None, pl=1., przod=(0, 0, 1), plytki=False, seed=1, lista=False):
    """Chrząstki w ścianie rury: podkowy otwarte ku tyłowi (oskrzela główne) albo nieregularne płytki (oskrzela wewnątrzpłucne)."""
    c0 = os3(pts, 400); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c0, axis=0), axis=1))]; r0 = np.interp(np.linspace(0, 1, 400), np.linspace(0, 1, len(r)), r); t, f, a = ramka(c0, przod); rnd = random.Random(seed); out = []; q = od; do = s[-1] if do is None else do; j = 0
    while q+h < do+.01:
        zak = [(-luk*rnd.uniform(.94, 1.03), luk*rnd.uniform(.94, 1.03))] if not plytki else [(u, u+rnd.uniform(70, 115)) for u in (rnd.uniform(0, 60)+k*122 for k in range(3))]
        for p0, p1 in zak:
            dq = 0 if not plytki else rnd.uniform(-.22, .22)*krok; hh = h*(rnd.uniform(.9, 1.1) if not plytki else rnd.uniform(.7, 1.15)); F = np.linspace(math.radians(p0), math.radians(p1), max(14, int((p1-p0)/3.4))); V = np.linspace(0, 1, 9); fi, vi = np.meshgrid(F, V, indexing='ij')
            nach = rnd.uniform(-.06, .06)*krok; sq = np.clip(q+dq+vi*hh+nach*np.sin(fi*1.0+j*2.1)*2, 0, s[-1]); ii = np.clip(np.interp(sq, s, np.arange(400)), 0, 398.999); i0 = ii.astype(int); w = (ii-i0)[..., None]
            C, A_, Q = (v[i0]*(1-w)+v[i0+1]*w for v in (c0, a, f)); R_ = np.interp(ii, np.arange(400), r0); x, z = przekr(fi, 0 if plytki else pl); G = C+(x[..., None]*A_+z[..., None]*Q)*(R_+gr*.25)[..., None]
            konc = np.minimum(fi-F[0], F[-1]-fi)*R_/(hh*.5); T = gr*np.sqrt(np.clip(1-(2*vi-1)**4, 0, 1))*np.sqrt(np.clip(1-(1-np.clip(konc, 0, 1))**2, 0, 1)); out.append(plat(G, T))
        q += krok*(1 if not plytki else rnd.uniform(.9, 1.1)); j += 1
    if lista: return out
    return suma(out)
def suma(l):
    if not l: return None
    v, n, u, t, b = [], [], [], [], 0
    for q in l: v.append(q.v); n.append(q.n); u.append(q.uv); t.append(q.t+b); b += len(q.v)
    return Siatka(np.vstack(v), np.vstack(n), np.vstack(u), np.vstack(t))
def pierscien(p, t, r0, r1, pl=0., przod=(0, 0, 1)):
    """Płaski pierścień (przecięta ściana) prostopadły do t; r0 = światło, r1 = brzeg; r0=0 daje krążek."""
    t = np.asarray(t, float); t /= np.linalg.norm(t); c = np.array([p-t*.01, p, p+t*.01]); _, f, a = ramka(c, przod); F = np.linspace(0, 2*np.pi, 60); x, z = przekr(F, pl); R_ = np.linspace(r0, r1, 4)
    G = p+(x[:, None, None]*a[1]+z[:, None, None]*f[1])*R_[None, :, None]; n = np.tile(t, (60*4, 1)); return Siatka(G.reshape(-1, 3), n, np.zeros((240, 2)), o2._siec(60, 4))

# ------------------------------------------------------------------ drzewo: id -> (punkty, promienie)
TCH = [(0, 3.75, 3.1), (0, 1.6, 2.55), (0, -1.5, 1.7), (0, -4.6, .75), (0, -6.9, .0)]
TCH_PR = [.95, 1.0, 1.02, 1.0, .98]
B = {
 'o-oskrzele-glowne-prawe': ([(-.08, -6.7, 0), (-.95, -8.0, -.2), (-2.05, -9.1, -.5), (-3.35, -10.45, -.95), (-3.8, -11.05, -1.1)], [.84, .82, .74, .64, .62]),
 'o-op-gorne-prawe': ([(-1.75, -8.8, -.45), (-2.75, -8.2, -.5), (-3.75, -7.95, -.5)], [.54, .48, .44]),
 'o-os1-p': ([(-3.6, -8.0, -.5), (-4.5, -6.4, -.3), (-5.1, -4.6, -.3), (-5.5, -2.9, -.4)], [.38, .33, .27, .21]),
 'o-os2-p': ([(-3.6, -7.95, -.6), (-5.0, -7.1, -1.6), (-6.6, -6.0, -2.9), (-7.9, -5.1, -4.0)], [.38, .33, .27, .21]),
 'o-os3-p': ([(-3.6, -8.0, -.4), (-5.2, -8.4, .9), (-7.0, -8.9, 2.4), (-8.8, -9.6, 3.6)], [.38, .33, .27, .21]),
 'o-op-srodkowe': ([(-3.7, -11.0, -.9), (-4.3, -11.9, 0), (-4.9, -12.6, .9)], [.46, .42, .38]),
 'o-os4-p': ([(-4.8, -12.5, .8), (-6.3, -13.2, 1.5), (-7.9, -13.9, 1.8), (-9.4, -14.5, 1.7)], [.34, .30, .25, .19]),
 'o-os5-p': ([(-4.8, -12.5, .8), (-5.1, -13.9, 2.1), (-5.0, -15.3, 3.5), (-4.75, -16.5, 4.8)], [.34, .30, .25, .19]),
 'o-op-dolne-prawe': ([(-3.75, -11.0, -1.1), (-4.35, -12.2, -1.6), (-5.0, -13.7, -2.2), (-5.4, -14.8, -2.6)], [.60, .56, .50, .45]),
 'o-os6-p': ([(-4.0, -11.6, -1.5), (-4.9, -11.5, -3.0), (-6.0, -11.2, -4.6), (-7.2, -10.8, -6.0)], [.32, .30, .25, .19]),
 'o-os7-p': ([(-4.6, -12.7, -1.7), (-4.15, -14.2, -1.2), (-3.8, -15.7, -.5), (-3.6, -17.0, .2)], [.32, .29, .24, .18]),
 'o-os8-p': ([(-5.2, -14.2, -2.3), (-6.2, -15.6, -1.0), (-7.2, -16.9, .4), (-8.0, -18.1, 1.6)], [.36, .32, .26, .20]),
 'o-os9-p': ([(-5.4, -14.7, -2.6), (-6.8, -16.0, -2.9), (-8.4, -17.6, -3.1), (-9.7, -19.2, -3.2)], [.36, .32, .26, .20]),
 'o-os10-p': ([(-5.4, -14.7, -2.6), (-5.75, -16.0, -3.7), (-5.95, -17.3, -5.0), (-6.05, -18.4, -6.1)], [.36, .32, .26, .20]),
 'o-oskrzele-glowne-lewe': ([(.08, -6.7, 0), (1.3, -7.85, -.25), (2.7, -8.95, -.65), (3.95, -10.0, -1.05), (4.4, -10.6, -1.25)], [.78, .72, .66, .61, .58]),
 'o-op-gorne-lewe': ([(3.75, -9.85, -.95), (4.75, -9.85, -.45), (5.7, -9.7, -.1)], [.54, .50, .46]),
 'o-galaz-gorna-l': ([(5.55, -9.75, -.15), (6.0, -8.9, 0), (6.15, -8.0, 0)], [.42, .40, .38]),
 'o-galaz-wstepujaca-l': ([(6.1, -8.2, 0), (6.1, -7.4, -.2), (6.15, -6.6, -.4)], [.36, .35, .34]),
 'o-os1-l': ([(6.15, -6.75, -.4), (6.1, -5.3, -.3), (6.0, -3.9, -.3), (5.85, -2.6, -.4)], [.33, .30, .25, .20]),
 'o-os2-l': ([(6.15, -6.75, -.4), (6.8, -5.9, -1.7), (7.6, -5.0, -3.0), (8.3, -4.3, -4.0)], [.33, .30, .25, .20]),
 'o-os3-l': ([(6.1, -8.15, 0), (7.3, -8.1, 1.3), (8.6, -8.2, 2.7), (9.8, -8.5, 3.8)], [.34, .31, .26, .20]),
 'o-galaz-dolna-l': ([(5.55, -9.75, -.15), (6.3, -10.35, .55), (6.9, -11.1, 1.2)], [.42, .38, .36]),
 'o-os4-l': ([(6.8, -10.95, 1.1), (8.0, -11.6, 2.1), (9.2, -12.3, 3.0), (10.3, -13.0, 3.6)], [.32, .29, .24, .18]),
 'o-os5-l': ([(6.8, -10.95, 1.1), (7.3, -12.2, 2.4), (7.8, -13.5, 3.7), (8.3, -14.8, 4.7)], [.32, .29, .24, .18]),
 'o-op-dolne-lewe': ([(4.35, -10.55, -1.25), (4.8, -11.7, -1.6), (5.4, -13.3, -2.2), (5.8, -14.6, -2.7)], [.57, .53, .48, .43]),
 'o-os6-l': ([(4.6, -11.4, -1.5), (5.4, -11.4, -3.0), (6.4, -11.2, -4.6), (7.5, -10.9, -6.0)], [.32, .30, .25, .19]),
 'o-os8-l': ([(5.5, -13.6, -2.3), (6.5, -15.0, -1.2), (7.7, -16.5, .2), (8.7, -17.9, 1.4)], [.38, .34, .27, .20]),
 'o-os7-l': ([(6.25, -14.6, -1.5), (6.5, -15.7, -.9), (6.8, -16.7, -.3), (7.1, -17.6, .2)], [.25, .23, .19, .15]),
 'o-os9-l': ([(5.8, -14.5, -2.7), (7.2, -15.9, -2.9), (8.7, -17.6, -3.1), (9.9, -19.2, -3.2)], [.36, .32, .26, .20]),
 'o-os10-l': ([(5.8, -14.5, -2.7), (6.4, -15.9, -3.8), (6.9, -17.2, -5.1), (7.3, -18.4, -6.2)], [.36, .32, .26, .20])}
SEG = [i for i in B if i.startswith('o-os') and i[4].isdigit()]
def nr(i): return int(i[4:].split('-')[0])

def drobne(i, gl=3, seed=0, poza=None):
    """Oskrzela podsegmentowe i dalsze (układ bardzo zmienny, u Bochenka bez nazw): kolejne podziały na dwie gałęzie. -> lista (punkty, promienie, rząd)."""
    pts, r = B[i]; rnd = random.Random(seed or sum(map(ord, i))); P_ = np.array(pts, float); d0 = P_[-1]-P_[-2]; d0 /= np.linalg.norm(d0); out = []
    def los(d, kat, faza):
        a = np.cross(d, (.3, .9, .31)); a /= np.linalg.norm(a); b = np.cross(d, a); q = d*math.cos(kat)+(a*math.cos(faza)+b*math.sin(faza))*math.sin(kat); return q/np.linalg.norm(q)
    def ok(q): return poza is None or poza(q)
    def rosnij(p, d, dl, rr, n, faza):
        for _ in range(7):
            k = p+d*dl
            if ok(k): break
            dl *= .74
        else: return
        z = los(d, .22, rnd.uniform(0, 6.28)); m1 = p+(d*.6+z*.4)*dl*.5; k = p+d*dl; out.append(([tuple(p-d*rr*.6), tuple(m1), tuple(k)], [rr, rr*.88, rr*.74], n))
        if n >= gl: return
        f = faza+math.pi/2+rnd.uniform(-.45, .45)
        for zn, kt, sk in ((1, rnd.uniform(.38, .55), .84), (-1, rnd.uniform(.5, .72), .74)): rosnij(k, los(d, kt, f+(0 if zn > 0 else math.pi)), dl*rnd.uniform(.70, .86), rr*sk*.86, n+1, f)
    f = rnd.uniform(0, 6.28); rr = r[-1]
    for zn in (1, -1): rosnij(P_[-1], los(d0, rnd.uniform(.34, .5), f+(0 if zn > 0 else math.pi)), 1.45*rnd.uniform(.9, 1.1), rr*.80, 1, f)
    c = os3(pts, 30)
    for u, kt in ((.42, .95), (.60, .9), (.80, .85)):       # gałązki boczne
        q = c[int(u*29)]; d = c[int(u*29)+1]-c[int(u*29)-1]; d /= np.linalg.norm(d); rosnij(q, los(d, kt, rnd.uniform(0, 6.28)), 1.15*rnd.uniform(.8, 1.1), rr*.62, 2, rnd.uniform(0, 6))
    return out

# ------------------------------------------------------------------ płuca w rzucie od przodu (x, głębokość od szczytu) i cała scena drzewa
PP = [(-5.6, 0), (-4.2, .7), (-3.2, 2.8), (-3.1, 5.6), (-3.7, 8.2), (-4.1, 10.4), (-3.9, 12.8), (-3.2, 15.2), (-2.9, 17.8), (-3.2, 19.7), (-5.2, 19.2), (-7.8, 19.3), (-10.2, 20.9), (-12.1, 23.6), (-12.9, 22.2), (-13.1, 17), (-12.6, 11), (-11.1, 6), (-8.8, 1.9), (-7.2, .3)]
PL = [(5.5, -.3), (4.2, .5), (3.4, 2.6), (3.4, 5.4), (4.0, 7.6), (4.5, 9.8), (4.7, 12.2), (5.5, 14.6), (6.4, 17.2), (6.8, 20.0), (8.4, 19.9), (10.3, 21.4), (11.8, 24.2), (12.6, 22.8), (12.8, 17.4), (12.3, 11), (10.9, 5.8), (8.7, 1.7), (7.1, 0)]
_PW = {s: gladko(Polygon(q), .3).buffer(-.75) for s, q in (('p', PP), ('l', PL))}
def w_plucu(s):
    from shapely.prepared import prep
    g = prep(_PW[s]); return lambda q: abs(q[2]) < 7.2-abs(abs(q[0])-7)*.25 and g.contains(Point(q[0], -q[1]))
def scena_drzewa(barwne=True, gl=4, chrz=True, tchawica=True, tylko=None):
    s = Scena()
    if tchawica:
        s.dodaj('o-tchawica', cewa(TCH, TCH_PR, 110, 72, otw=(1, 0)), SCI); s.dodaj('o-tchawica#c', podkowy(TCH, TCH_PR, .505, .34, gr=.07, do=10.5), SKRZ, fakt=.1)
        for z in (1, -1): s.dodaj('o-tchawica#o', rura([(z*x, y, w) for x, y, w in ((.76, -6.42, -.50), (.99, -6.55, .02), (.80, -6.80, .56), (.36, -7.08, .82), (.05, -7.26, .76))], [.13, .165, .175, .17, .15], 60, 20, .62), SKRZ, fakt=.1)
    for i, (p, r) in B.items():
        if tylko and not tylko(i): continue
        sg = i in SEG; gl_ = i.startswith('o-oskrzele-glowne'); n = nr(i) if sg else 0; pal = SEGP[n] if sg and barwne else SCI
        s.dodaj(i, cewa(p, r, 60, 40, pl=1. if gl_ else .15, otw=(0, 0)), pal)
        if chrz: s.dodaj(i+'#c', podkowy(p, r, *((.46, .32) if gl_ else (.40, .27) if not sg else (.36, .23)), gr=.055 if gl_ else .04, plytki=not gl_, seed=sum(map(ord, i)), od=.5 if gl_ else .25), SKRZ if not (sg and barwne) else (pal[1], pal[2], '#ffffff', pal[0]), plamy=.5)
        if sg and gl:
            l = [cewa(q, w, 14, 14, pl=0, otw=(0, 0)) for q, w, _ in drobne(i, gl, poza=w_plucu(i[-1]))]
            if l: s.dodaj(i+'#d', suma(l), pal)
    return s

def ujecie3(P, nazwa, scena, R, srodek, skala, kadr, cien_p=(6, 10, 8, .22), wygas=None, op=1., **k):
    """Jak ujecie_tablicy z O2, ale z przejrzystością całego ujęcia."""
    p = '%s/%s.npz' % (ROB, nazwa)
    if P.sucho: return Obraz.wczytaj(p)
    O = (scena() if callable(scena) else scena).maluj(R, srodek, skala, kadr, P.sk, 2, **k); wygas and O.wygas(**wygas); O.wklej(P, cien_p, op); O.zapisz(p); return O
