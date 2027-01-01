"""Wspólne dla trzech okolic rdzenia kręgowego: gotowe kształty z bryly/rdzen_*.npz, barwy tkanek, zdjęcia przekrojów, dodawanie brył pod nazwami z rejestru.
Kolejność liczenia (`_rdzen_robocze/`): licz_kosci.py → licz_rdzen.py → licz_odcinek.py → licz_strzalkowy.py → licz_przekroje.py → licz_slupy.py → licz_odcinki.py → licz_opony.py → licz_naczynia.py."""
from _wspolne import *
from nerwy import *
from _rdzen_osie import *
from _bryly_wspolne import wczytaj_tk, tk, plaster
import io; from PIL import Image
BIEL, BIEL2, KOR, KOR2, ZWOJ, ZWOJ2, KOSC, GABKA, KRAZ, KRAZ2, NIC1 = '#F5ECDF', '#E0CCB8', '#F0E5CF', '#DCC8A8', '#D9B48C', '#B98A63', '#DECDAC', '#BD8A72', '#DAD6CA', '#C6BFB0', '#E3E2DD'
TETNICA, ZYLA = '#C4232B', '#3C5AA6'
bez, tak = lambda *L: dict.fromkeys(L, 'brak'), lambda *L: dict.fromkeys(L, 'pelny')
def odbij(b): return {**b, 'v': np.asarray(b['v'], float)*[-1, 1, 1]+[-1.3, 0, 0], 'n': np.asarray(b['n'], float)*[-1, 1, 1], 't': np.asarray(b['t'])[:, ::-1]}
def zlacz(*L):
    """kilka brył jako jedna, razem z zacienieniem i drugą barwą"""
    o = np.cumsum([0]+[len(b['v']) for b in L]); d = lambda b, k, x: np.asarray(b[k], float) if k in b else np.full(len(b['v']), x); return dict(v=np.concatenate([b['v'] for b in L]), t=np.concatenate([np.asarray(b['t'], int)+o[i] for i, b in enumerate(L)]), n=np.concatenate([b['n'] for b in L]), a=np.concatenate([d(b, 'a', 1.) for b in L]), w=np.concatenate([d(b, 'w', 0.) for b in L]))
def na_linii(b):
    """dolny koniec tułowia: linia pośrodkowa modelu przechodzi z x = −0,65 do x = 0, a odbicie w silniku jest stałe – małe przesunięcie boków, żeby obie strony się spotkały"""
    return b
def przestaw(b, dx, kat=0., os_=(-.65, -50.), dz=0.):
    """ta sama bryła obrócona o kat stopni wokół pionowej osi i odsunięta w bok – drugi egzemplarz na planszy porównawczej"""
    c, s = np.cos(np.radians(kat)), np.sin(np.radians(kat)); M_ = np.array([[c, s, 0], [-s, c, 0], [0, 0, 1.]]); o = np.array([*os_, 0]); return {**b, 'v': (np.asarray(b['v'], float)-o)@M_+o+[dx, 0, dz], 'n': np.asarray(b['n'], float)@M_}
class Zbior:
    """zbiera bryły okolicy i ich nazwy"""
    def __init__(s, O): s.O, s.N = O, {}
    def bryla(s, pl, id, b, barwa, barwa2=None, strona='L+P', zr='wlasne', cicho=False, **kw):
        tk(s.O, pl, id, b, barwa, barwa2, strona, zr=zr, nowa=False); s.O.B[id].update(barwa=barwa, **({'cichy': 1} if cicho else {}), **kw); s.O.B[id].pop('nazwa', None); s.N.setdefault(pl, []).append(id); return id
    def nazwij(s, pl, *ids, **kw):
        """nowa struktura na gotowych bryłach; pole pola_ciecia (dodatkowy obraz) już niepotrzebne"""
        q = s.O._nazwa(pl, ids or s.N.get(pl, []), **kw); (getattr(s.O, 'pola_ciecia', {})).pop(slug(pl), None) if not ids or set(ids) >= set(s.N.get(pl, [])) else None; return q
def zdjecie(O, wid, plik, nz, nazwy={}, px=None, normalna=None, tlo=(), bez_pol=(), **kw):
    """powierzchnia cięcia widoku z gotowego zdjęcia bryly/<plik>.npz; nazwy – {pole w pliku: nazwa w atlasie}; bez_pol – pola, których tu nie widać (stoją za bryłami), więc nie mają w tym widoku karty"""
    Q = np.load(Path(__file__).parent/f'bryly/{plik}.npz'); g = lambda k: Q[f'{nz}|{k}' if nz else k]; ks = tuple(int(x) for x in g('ks')); N = [str(x) for x in g('nazwy')]; pola = {n: np.unpackbits(g(f'm{i}'))[:ks[0]*ks[1]].reshape(ks).astype(bool) for i, n in enumerate(N) if n not in bez_pol}; plaster(O, wid, g('p0'), g('u') if nz else kw.pop('u'), g('v') if nz else kw.pop('v'), np.asarray(Image.open(io.BytesIO(g('zdj').tobytes())), 'f4')/255, pola, float(g('px')), normalna=normalna, nazwy=nazwy, spod=True, **kw); return N
def ciecie(z): t, _ = rama(z); return dict(n=[round(float(x), 5) for x in t[0]], d=round(float(-t[0]@P(z, 0, 0)), 3), droga=30)
def napis(tekst, p0, u, v, wys, srodek=True, gr=.06, gruby=False):
    """płaski napis na powierzchni (numery kręgów i segmentów): siatka liter o wysokości wys mm w punkcie p0, wzdłuż u, z górą liter w kierunku v"""
    from PIL import ImageDraw, ImageFont; from skimage import measure; import shapely as sh
    f = ImageFont.truetype(next(q for q in (*(['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'] if gruby else []), '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf') if Path(q).exists()), 72); w, h = f.getbbox(tekst)[2:]; im = Image.new('L', (w+12, h+12)); ImageDraw.Draw(im).text((6, 6), tekst, font=f, fill=255); a = np.asarray(im).astype('f4')/255; wh = f.getbbox('H'); hh = wh[3]-wh[1]; k = wys/hh; L = [sh.Polygon(c[:, ::-1]) for c in measure.find_contours(a, .5) if len(c) > 8]; g = None
    for q in sorted(L, key=lambda q: -q.area): g = q if g is None else g.difference(q) if g.contains(q.representative_point()) else g.union(q)
    g = g.simplify(.45); T = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(g).geoms]).reshape(-1, 2); xy = np.c_[T[:, 0]-(w+12)/2 if srodek else T[:, 0]-6, 6+wh[1]+hh/2-T[:, 1]]*k; u, v = np.asarray(u, float), np.asarray(v, float); n = np.cross(u, v); n /= np.linalg.norm(n); X = np.asarray(p0, float)+xy[:, :1]*u+xy[:, 1:]*v+n*gr; t = np.arange(len(X)).reshape(-1, 3); z_ = np.einsum('ij,j->i', np.cross(X[t[:, 1]]-X[t[:, 0]], X[t[:, 2]]-X[t[:, 0]]), n) < 0; t[z_] = t[z_][:, ::-1]; return dict(v=X, t=t, n=np.tile(n, (len(X), 1)))
POJ = {'peczek-przegrodowo-brzezny', 'opona-twarda-rdzenia-kregowego'}                 # w rejestrze nazwy zbiorcze, ale ich części są tylko na schematach – w 3D dostają zwykły wpis z kartą
def zapisz_r(O, dom=1):
    for i, (pl, L) in getattr(O, 'przek', {}).items():                          # struktura, którą tu widać tylko jako pole na przekroju (spoidło białe, przegroda), też dostaje wpis
        w = rejestry().get(i) or {}
        if w.get('okolica') == O.scena and (not w.get('grupa') or i in POJ) and i not in getattr(O, 'pola_ciecia', {}) and O._znajdz(i) is None: O._nazwa(pl, [], poziom=w.get('poziom', 3))
    for i, (pl, L) in list(getattr(O, 'pola_ciecia', {}).items()):            # struktury, które należą do tej okolicy, dostają zwykły wpis
        w = rejestry().get(i) or {}
        if w.get('okolica') == O.scena and (not w.get('grupa') or i in POJ) and O._znajdz(i) is None: O._nazwa(pl, L, poziom=w.get('poziom', 3)); O.pola_ciecia.pop(i)
    for b, w in O.B.items():
        if not w.get('wid'): w['dom'] = 3                                       # widać je tylko tu i tam, gdzie inna okolica wymieni je po nazwie w tlo
    O.zapisz()
STAN = ['rdzen-kregowy-wlasna', 'nic-koncowa', 'korzen-brzuszny', 'korzen-grzbietowy', 'zwoj-rdzeniowy', 'pien-nerwu-rdzeniowego']                                                       # dawne, uproszczone obrazy z całej postaci
