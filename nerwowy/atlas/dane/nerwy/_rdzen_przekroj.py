"""Kształt przekroju rdzenia na każdej wysokości: obrys z bruzdami, istota szara (rogi i istota pośrednia), jądra, pola dróg i zdjęcie powierzchni cięcia.
Układ przekroju: U – w bok od linii pośrodkowej (ułamek połowy szerokości), V – ku tyłowi (ułamek połowy grubości). Kształty na poziomach według opisu (t. IV, s. 69–74); między poziomami przejście płynne, więc rogi są ciągłymi słupami."""
from _rdzen_osie import *; import _rdzen_osie as U_
import scipy.ndimage as nd
z_ = lambda p, k=.5: ZAK[p][0]*(1-k)+ZAK[p][1]*k
# ——— istota szara: połowa obrysu od linii pośrodkowej z przodu, dokoła, do linii pośrodkowej z tyłu; 17 punktów o stałym znaczeniu:
# 0 spoidło przednie · 1–2 ściana przyśrodkowa rogu przedniego · 3 kąt przednio-przyśrodkowy · 4 ściana przednia · 5 kąt przednio-boczny · 6–7 ściana boczna · 8 istota pośrednia boczna (róg boczny) · 9 szyjka · 10 głowa · 11 szczyt · 12 głowa od przyśrodka · 13 szyjka · 14 podstawa · 15–16 spoidło tylne
SZ = {
 'C1':  [(0,-.13),(.09,-.14),(.15,-.27),(.18,-.46),(.29,-.56),(.44,-.50),(.50,-.32),(.45,-.12),(.40,.01),(.34,.16),(.48,.36),(.56,.62),(.38,.46),(.24,.22),(.16,.09),(.09,.05),(0,.04)],
 'C3':  [(0,-.13),(.09,-.14),(.16,-.28),(.19,-.48),(.31,-.58),(.47,-.51),(.54,-.32),(.48,-.11),(.40,.02),(.33,.17),(.45,.39),(.53,.65),(.35,.47),(.23,.22),(.16,.09),(.09,.05),(0,.04)],
 'C6':  [(0,-.15),(.10,-.16),(.16,-.30),(.19,-.51),(.35,-.63),(.58,-.55),(.70,-.31),(.62,-.08),(.45,.03),(.34,.19),(.43,.42),(.50,.68),(.33,.49),(.22,.24),(.16,.10),(.09,.05),(0,.04)],
 'C8':  [(0,-.15),(.10,-.16),(.16,-.31),(.18,-.52),(.34,-.65),(.57,-.57),(.70,-.30),(.63,-.05),(.45,.05),(.33,.20),(.41,.43),(.47,.69),(.31,.50),(.20,.24),(.16,.11),(.09,.05),(0,.04)],
 'Th1': [(0,-.14),(.09,-.15),(.15,-.30),(.17,-.51),(.30,-.62),(.47,-.54),(.55,-.32),(.49,-.10),(.44,.02),(.29,.18),(.36,.42),(.42,.70),(.25,.48),(.17,.22),(.16,.10),(.08,.05),(0,.03)],
 'Th3': [(0,-.11),(.08,-.12),(.13,-.27),(.15,-.48),(.24,-.58),(.34,-.50),(.37,-.31),(.32,-.13),(.47,-.02),(.24,.12),(.30,.40),(.37,.71),(.19,.44),(.14,.19),(.14,.09),(.07,.04),(0,.03)],
 'Th6': [(0,-.10),(.08,-.11),(.12,-.26),(.14,-.47),(.22,-.57),(.31,-.49),(.33,-.30),(.28,-.13),(.47,-.02),(.22,.12),(.28,.39),(.35,.71),(.18,.42),(.13,.18),(.14,.08),(.07,.04),(0,.03)],
 'Th10':[(0,-.11),(.08,-.12),(.13,-.28),(.15,-.49),(.25,-.59),(.36,-.51),(.38,-.31),(.33,-.13),(.47,-.01),(.27,.13),(.33,.40),(.38,.71),(.20,.45),(.14,.22),(.17,.12),(.08,.05),(0,.04)],
 'Th12':[(0,-.14),(.09,-.15),(.14,-.31),(.16,-.53),(.29,-.64),(.45,-.56),(.51,-.33),(.45,-.11),(.47,.01),(.35,.16),(.41,.41),(.42,.72),(.22,.50),(.14,.29),(.18,.17),(.09,.08),(0,.07)],
 'L2':  [(0,-.17),(.10,-.18),(.15,-.35),(.17,-.58),(.34,-.70),(.56,-.60),(.67,-.33),(.60,-.07),(.50,.05),(.45,.19),(.52,.43),(.46,.73),(.23,.56),(.16,.33),(.17,.19),(.09,.11),(0,.09)],
 'L4':  [(0,-.20),(.10,-.21),(.15,-.40),(.17,-.65),(.38,-.78),(.64,-.66),(.76,-.35),(.69,-.05),(.58,.08),(.53,.22),(.60,.46),(.49,.77),(.24,.63),(.16,.40),(.15,.24),(.09,.15),(0,.13)],
 'S1':  [(0,-.24),(.11,-.25),(.16,-.42),(.18,-.66),(.40,-.79),(.66,-.67),(.79,-.36),(.73,-.05),(.64,.10),(.60,.24),(.65,.47),(.52,.77),(.26,.66),(.16,.45),(.14,.30),(.09,.21),(0,.18)],
 'S3':  [(0,-.31),(.13,-.32),(.19,-.46),(.22,-.64),(.40,-.75),(.62,-.66),(.75,-.38),(.74,-.07),(.71,.10),(.68,.26),(.68,.48),(.53,.76),(.29,.69),(.18,.52),(.14,.41),(.09,.33),(0,.30)],
 'S5':  [(0,-.42),(.16,-.43),(.24,-.52),(.30,-.63),(.44,-.70),(.60,-.62),(.72,-.40),(.75,-.12),(.75,.08),(.73,.26),(.69,.48),(.54,.72),(.34,.72),(.22,.62),(.16,.54),(.10,.48),(0,.46)],
 'Co':  [(0,-.52),(.18,-.53),(.28,-.57),(.36,-.62),(.47,-.63),(.59,-.55),(.69,-.38),(.74,-.14),(.75,.06),(.73,.26),(.67,.47),(.54,.66),(.38,.70),(.26,.66),(.18,.61),(.11,.58),(0,.57)]}
_POZ = [(1480., 'C1')]+[(z_(p), p) for p in SZ]+[(1036., 'Co')]; _POZ = sorted(_POZ); _TAB = np.array([SZ[p] for _, p in _POZ]); _SZf = PC([z for z, _ in _POZ], _TAB, axis=0)
def szara(z): return _SZf(np.clip(z, 1036, 1480))                       # (…, 17, 2)
def splajn(P_, ile=6):
    """gładka krzywa przez punkty (dośrodkowa Catmulla–Roma), po ile punktów na odcinek – stały podział, więc przekroje dają się łączyć w bryłę"""
    P_ = np.asarray(P_, float); E = np.vstack([2*P_[0]-P_[1], P_, 2*P_[-1]-P_[-2]]); W = []
    for i in range(1, len(E)-2):
        a, b, c, d = E[i-1:i+3]; t1 = max(np.linalg.norm(b-a), 1e-6)**.5; t2 = t1+max(np.linalg.norm(c-b), 1e-6)**.5; t3 = t2+max(np.linalg.norm(d-c), 1e-6)**.5; t = np.linspace(t1, t2, ile+1)[:-1, None]
        A1 = (t1-t)/t1*a+t/t1*b; A2 = (t2-t)/(t2-t1)*b+(t-t1)/(t2-t1)*c; A3 = (t3-t)/(t3-t2)*c+(t-t2)/(t3-t2)*d; B1 = (t2-t)/t2*A1+t/t2*A2; B2 = (t3-t)/(t3-t1)*A2+(t-t1)/(t3-t1)*A3; W.append((t2-t)/(t2-t1)*B1+(t-t1)/(t2-t1)*B2)
    return np.vstack(W+[P_[-1:]])
def _lustro(P_): return np.vstack([[2*P_[0]*[0, 1]-P_[1]*[-1, 1]*[-1, -1]*[1, 1]], P_]) if False else P_
def obrys_szary(z, ile=6):
    """połowa obrysu istoty szarej w mm: (n, 2), od linii pośrodkowej z przodu do linii pośrodkowej z tyłu"""
    a, b = ab(z); W = szara(z); return splajn(W, ile)*[a, b]
# ——— obrys rdzenia ———
_ks = lambda *q: (lambda A: lambda z: np.interp(z, A[:, 0], A[:, 1]))(np.array(sorted(q), float))
KWADR = _ks((1036, 2.), (1060, 2.15), (1075, 2.5), (1088, 2.35), (1105, 2.15), (1140, 2.05), (1250, 2.), (1360, 2.08), (1405, 2.18), (1470, 2.1))         # wykładnik nadelipsy: w części krzyżowej przekrój jest trochę czworoboczny
GLEB_P = _ks((1034, 0), (1042, .15), (1052, .5), (1066, 1.4), (1080, 2.1), (1100, 2.5), (1150, 2.2), (1250, 2.1), (1350, 2.5), (1405, 3.1), (1440, 2.9), (1470, 2.5))     # głębokość szczeliny pośrodkowej przedniej (2–4 mm, na końcu płytsza)
GLEB_T = _ks((1036, 0), (1060, .16), (1090, .34), (1130, .24), (1250, .16), (1350, .24), (1400, .42), (1470, .42))                     # bruzda pośrodkowa tylna – płytka, w piersiowej najpłytsza
UB = _ks((1036, .8), (1055, 1.4), (1075, 2.3), (1100, 2.65), (1150, 2.35), (1250, 2.2), (1350, 2.45), (1405, 3.05), (1440, 2.95), (1470, 2.8))      # bruzda boczna tylna: mm od linii pośrodkowej
UK = _ks((1036, .55), (1055, 1.), (1075, 1.8), (1100, 2.3), (1150, 1.95), (1250, 1.85), (1350, 2.1), (1405, 2.65), (1470, 2.45))                     # środek pola korzeniowego przedniego: 2–3 mm od szczeliny
POSR = _ks((1270, 0), (1300, .10), (1330, .20), (1405, .30), (1470, .30))                                                              # bruzda pośrednia tylna: tylko szyja i góra klatki
def brzeg(z, th):
    """powierzchnia rdzenia bez szczeliny przedniej: kąt th 0 = przód, π = tył → (u, v) w mm. Bruzdy tylne wycięte, przy polu korzeniowym przednim tylko ślad"""
    a, b = ab(z); n = KWADR(z); s, c = np.sin(th), -np.cos(th); r = (np.abs(s)**n+np.abs(c)**n)**(-1/n); u, v = a*s*r, b*c*r; d = 0.
    tyl = v > 0; wc = lambda x, x_, sz: np.exp(-((x-x_)/sz)**2); m = min(1., a/4)
    d = d+tyl*(GLEB_T(z)*wc(u, 0, .34*m)+.55*GLEB_T(z)*wc(u, 0, .9*m)+.34*m*wc(np.abs(u), UB(z), .30*m)+.16*m*wc(np.abs(u), UB(z), .8*m)+POSR(z)*wc(np.abs(u), UB(z)*.47, .24)); d = d+(~tyl)*(.10*m*wc(np.abs(u), UK(z), .5*m)+.30*m*wc(u, 0, .42*m))
    w = np.hypot(u/a, v/b); return u-(u/np.maximum(np.hypot(u, v), 1e-6))*d, v-(v/np.maximum(np.hypot(u, v), 1e-6))*d
def szczelina(z, n=7, sz=.16):
    """lewa ściana szczeliny pośrodkowej przedniej od wargi do dna: (n, 2) w mm"""
    a, b = ab(z); g = GLEB_P(z); t = np.linspace(0, 1, n); u = np.where(t < .999, sz*(1-.55*t)*min(1, a/4)+.42*min(1, a/4)*np.exp(-t*g/.28), 0); return np.c_[u, -b+.24*min(1, a/4)*np.exp(-t*g/.22)*0+.05+t*g]
def obrys(z, ile=40, n=7):
    """połowa obrysu rdzenia: dno szczeliny → warga → bok → bruzda pośrodkowa tylna; (n+ile, 2) mm, stały podział"""
    a, b = ab(z); s = szczelina(z, n)[::-1]; u0 = s[-1, 0]+.12*min(1, a/4); th0 = np.arcsin(np.clip(u0/a, 0, .9)); t = np.linspace(0, 1, ile); th = th0+(np.pi-th0)*t; u, v = brzeg(z, th); return np.r_[s, np.c_[u, v]]
# ——— jądra: położenie w przekroju zależne od kształtu rogu na tej wysokości (między punktami obrysu), zasięg w segmentach (t. IV, s. 76–80; jądra ruchowe na C5, C8, Th6, L4 i S1 zgodnie z ryc. 60, s. 77) ———
def _miedzy(z, i, j, t, k=None, s=0.): W = szara(z); q = W[i]*(1-t)+W[j]*t; return q if k is None else q*(1-s)+W[k]*s
RUCH = '#A4685C'; CZUC = '#8E8296'; AUT = '#5E8F76'; PRZ = '#C98A4B'                     # barwa komórek: ruchowe, czuciowe, współczulne, przywspółczulne
JADRA = {                                                                 # nazwa: (położenie (U, V) na wysokości z, półosie w mm przy a = 6, zasięgi [(od, do)], barwa)
 'jądro przednio-przyśrodkowe rdzenia kręgowego': (lambda z: _miedzy(z, 3, 4, .30, 7, .16), (.42, .42), [('C1', 'L3'), ('S2', 'S4')], RUCH),
 'jądro tylno-przyśrodkowe rdzenia kręgowego': (lambda z: _miedzy(z, 2, 3, .15, 7, .20), (.34, .36), [('C1', 'C2'), ('Th1', 'L4')], RUCH),
 'jądro przednio-boczne rdzenia kręgowego': (lambda z: _miedzy(z, 5, 6, .18, 2, .18), (.52, .46), [('C5', 'C7'), ('L2', 'S2')], RUCH),
 'jądro tylno-boczne rdzenia kręgowego': (lambda z: _miedzy(z, 6, 7, .35, 2, .20), (.50, .46), [('C5', 'Th1'), ('L2', 'S3')], RUCH),
 'jądro zatylno-boczne': (lambda z: _miedzy(z, 7, 8, .45, 14, .22), (.40, .36), [('C8', 'Th1'), ('S1', 'S3')], RUCH),
 'jądro środkowe rogu przedniego': (lambda z: _miedzy(z, 4, 14, .46, 7, .24), (.40, .42), [('C3', 'C5'), ('L3', 'S2')], RUCH),
 'jądro części rdzeniowej nerwu dodatkowego': (lambda z: _miedzy(z, 5, 7, .42, 2, .16), (.38, .40), [('C1', 'C5')], RUCH),
 'jądro własne rogu tylnego': (lambda z: _miedzy(z, 10, 12, .5, 11, .10), (.52, .50), [('C1', 'S5')], CZUC),
 'jądro piersiowe': (lambda z: _miedzy(z, 13, 14, .6, 9, .20), (.34, .34), [('C8', 'L2')], CZUC),
 'jądro pośrednio-przyśrodkowe': (lambda z: _miedzy(z, 1, 15, .5, 8, .32), (.30, .34), [('C2', 'S3')], CZUC),
 'jądro pośrednio-boczne': (lambda z: _miedzy(z, 8, 14, .16), (.32, .26), [('C8', 'L2')], AUT),
 'jądro krzyżowe przywspółczulne': (lambda z: _miedzy(z, 2, 8, .52, 13, .10), (.50, .40), [('S2', 'S4')], PRZ)}
def zasieg(L): return [(ZAK[a][0], ZAK[b][1]) for a, b in L]
def jest(nz, z): return any(d <= z <= g for g, d in zasieg(JADRA[nz][2]))
def grub_jadra(nz, z):
    """półosie jądra (mm): jądro piersiowe najgrubsze w dole piersiowego i w L1–L2, ruchowe w zgrubieniach"""
    a, b = ab(z); r = np.array(JADRA[nz][1])*(a/6.); m = 1.
    if nz == 'jądro piersiowe': m = np.interp(z, [ZAK['L2'][1], ZS['L1'], ZS['Th11'], ZS['Th8'], ZS['Th2'], ZAK['C8'][0]], [1.0, 1.55, 1.5, 1.0, .72, .7])
    if nz.startswith('jądro przednio-przy') or nz.startswith('jądro tylno-przy'): m = np.interp(z, [1040, 1090, 1130, 1160, 1350, 1390, 1470], [.6, .9, .85, .72, .72, .95, .9])
    if nz == 'jądro własne rogu tylnego': m = np.interp(z, [1052, 1080, 1100, 1160, 1340, 1405, 1470], [1.1, 1.35, 1.25, .62, .62, .92, .95])
    return r*m
# ——— pola dróg w istocie białej: φ – kąt wokół istoty szarej (0 przód, 180 tył), ρ – jaką część drogi od istoty szarej do powierzchni; barwy te same co w okolicy długich dróg i na schematach ———
DROGI = {                                                                 # nazwa: (φ od, φ do, ρ od, ρ do, barwa, czy wstępująca)
 'droga rdzeniowo-móżdżkowa tylna': (100, 141, .73, 1.01, '#3B73C6', 1), 'droga rdzeniowo-móżdżkowa przednia': (62, 100, .73, 1.01, '#86B2EA', 1), 'droga rdzeniowo-wzgórzowa boczna': (58, 100, .32, .73, '#3B73C6', 1), 'droga rdzeniowo-wzgórzowa przednia': (24, 54, .40, .92, '#6FA6D8', 1),
 'droga korowo-rdzeniowa boczna': (104, 142, .20, .74, '#C5304F', 0), 'droga czerwienno-rdzeniowa': (87, 104, .20, .74, '#D0566C', 0), 'droga siatkowo-rdzeniowa boczna': (60, 87, .20, .72, '#E58497', 0), 'droga oliwkowo-rdzeniowa': (42, 62, .60, 1.01, '#C5304F', 0), 'droga siatkowo-rdzeniowa przyśrodkowa': (17, 40, .22, .62, '#C5304F', 0), 'droga przedsionkowo-rdzeniowa': (14, 40, .64, 1.01, '#E58497', 0)}
