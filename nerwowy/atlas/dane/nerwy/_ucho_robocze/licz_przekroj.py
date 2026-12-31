"""Zdjęcie przekroju czołowego przez ucho (płaszczyzna y = Y0) i maski tkanek → ../bryly/ucho_przekroj.npz. Wszystko z tych samych pól co bryły: skóra, tkanka podskórna, chrząstka, kość; światło przewodu, jama bębenkowa i wykute miejsce błędnika zostają puste – widać przez nie bryły."""
import sys; from pathlib import Path; sys.path[:0] = [str(Path(__file__).resolve().parents[1]), str(Path(__file__).resolve().parents[3]/'oko/model')]
from _bryly_wspolne import *; import malzowina as Z, trimesh
from skimage.draw import polygon2mask
from scipy.spatial import cKDTree
ROB = Path('/tmp/claude-0/s/560123589124/scratchpad/nerw/atlas/zm'); Y0, PX = -86.4, .07; X_, Z_ = np.arange(3, 90, PX), np.arange(1470, 1552, PX); ks = (len(X_), len(Z_)); XX, ZZ = np.meshgrid(X_, Z_, indexing='ij'); P = np.stack([XX.ravel(), np.full(XX.size, Y0), ZZ.ravel()], 1); rng = np.random.default_rng(4); S4_ = szum2(ks, 5., PX, rng)
if '--pola' in sys.argv or not (ROB/'sek_pola.npz').exists():
    f = np.load(ROB/'pole2.npz'); S = Siec((Z.GX[0], Z.GX[-1]+1e-6), (Z.GY[0], Z.GY[-1]+1e-6), (Z.GZ[0], Z.GZ[-1]+1e-6), Z.K); L = Z.z_ciala(P); w = {k: S.nad(f[k].astype('f4'), L).reshape(ks) for k in f.files}; w['poza'] = (((L-S.p0) < 0) | ((L-S.p0)/Z.K > np.array(f['skora'].shape)-1)).any(1).reshape(ks)
    k = np.load(ROB/'kosc_pole.npz'); T = Siec((0, 1), (0, 1), (0, 1), float(k['k'])); T.p0 = k['p0']; w['kosc'] = T.nad(k['d'], P).reshape(ks); U = wczytaj_bryly('ucho', pelne=True); W = wczytaj_tk('ucho_tkanka')
    def przekroj(b, y=Y0):
        s = trimesh.Trimesh(b['v'], b['t'], process=True).section([0, 1, 0], [0, y, 0]); m = np.zeros(ks, bool)
        if s is not None: [m.__ixor__(polygon2mask(ks, np.c_[(q[:, 0]-X_[0])/PX, (q[:, 2]-Z_[0])/PX])) for q in s.discrete if len(q) > 3]
        return m
    for a, b in (('przewod', 'przewod-sluchowy-zewnetrzny'), ('jama', 'jama-bebenkowa'), ('szyjna', 'tetnica-szyjna-wewnetrzna'), ('blona', 'blona-bebenkowa'), ('opuszka', 'opuszka-gorna-zyly-szyjnej-wewnetrznej')): w[a] = przekroj(U[b])
    m = np.zeros(ks, bool)
    for q in [q for q in W if q.startswith(('blednik', 'nerw-v')) and q != 'blednik-dolek']:                                      # obrys błędnika i nerwów widzianych od przodu
        v, t = W[q]['v'], W[q]['t']
        for a in [a for a in v[t][:, :, [0, 2]] if a[:, 1].min() > 1503.5]: x0, z0 = np.floor((a.min(0)-[X_[0], Z_[0]])/PX).astype(int); m[max(0, x0):int((a[:, 0].max()-X_[0])/PX)+2, max(0, z0):int((a[:, 1].max()-Z_[0])/PX)+2] = 1
    w['sylwetka'] = m; w['nerw7'] = przekroj(dict(v=W['nerw-vii']['v'], t=W['nerw-vii']['t'])); np.savez(ROB/'sek_pola.npz', **w)
w = dict(np.load(ROB/'sek_pola.npz')); edt = nd.distance_transform_edt; gl = lambda m, mm: nd.gaussian_filter(m.astype('f4'), mm/PX)
skora, tl, ch, wn, dk = w['skora'] < 0, w['tl'] < 0, w['ch'] < 0, w['wn'], w['dk']; skora &= ~w['poza']; tl &= ~w['poza'] & ~skora; ch &= (wn > .5)
# miejsce wykute wokół błędnika: obrys z zapasem 1,2 mm, zaokrąglony; tętnica szyjna leży przed nim, więc zostaje
dol = gl(edt(~w['sylwetka'])*PX < 1.25, .7) > .5; dol &= edt(~w['szyjna'])*PX > .9; dol &= (w['kosc'] < -.7) | ((edt(~w['sylwetka'])*PX < .12) & (w['kosc'] < 0)); dol = gl(nd.binary_opening(dol, iterations=7), .3) > .5
swiatlo = w['przewod'] | w['jama']; swiatlo = gl(swiatlo, .08) > .5; kan = (dk < 0) & (XX > 55.5); swiatlo |= kan; dsw = edt(~swiatlo)*PX
kosc = (w['kosc'] < 0) & ~swiatlo & (w['szyjna'] == 0) & (XX < 63); kosc |= (dsw < 1.6) & (XX < 53) & ~swiatlo & (edt(~kosc)*PX < 1.2)                                                               # cienka ściana kostna tam, gdzie model kości nie sięga światła
wys = (dsw < .55+.45*np.clip((XX-46)/8, 0, 1)) & ~swiatlo & w['przewod'].any() & (XX > 32.5) & (edt(~(w['przewod'] | kan))*PX < 1.1); sluz = (edt(~(w['jama'] > 0))*PX < .28) & ~swiatlo          # skóra przewodu, błona śluzowa jamy
opona = (~kosc) & (edt(~kosc)*PX < .55) & (ZZ > 1508) & (XX < 58); opona &= gl(kosc, 2.5) > .12
sciana = (edt(~(w['szyjna'] > 0))*PX < .7) & ~(w['szyjna'] > 0); krew = w['szyjna'] > 0
# między kością a skórą: mięsień skroniowy (u góry), ślinianka przyuszna i tkanka (na dole)
pr = w['pr'] if 'pr' in w else None; wnetrze = (wn > 0) & ~w['poza']; kb = np.where(kosc, XX, 0).max(0); kb = np.where((kb > 45) & (Z_ > 1508), kb, np.nan); ok_ = np.isfinite(kb); kb = np.interp(Z_, Z_[ok_], kb[ok_]); kb = np.where(Z_ > Z_[ok_].max(), kb[ok_][-1]+(Z_-Z_[ok_].max())*.10, kb); bok = XX > kb[None]-.1
miedzy = wnetrze & ~skora & ~tl & ~kosc & ~swiatlo & ~ch & (w['pr'] < 0) & (((ZZ > 1508) & bok) | ((ZZ < 1500) & (XX > 47.5+np.clip(1497-ZZ, 0, 40)*.22+1.2*S4_)) | ((ZZ <= 1510) & (ZZ >= 1498) & (XX > 52))); miedzy |= (edt(~(w['przewod'] | kan))*PX < 3.2) & (XX > 42) & (XX < 63) & ~kosc & ~swiatlo & ~ch & ~skora & ~tl & ~wys; miesien = miedzy & (ZZ > 1511); gruczol = miedzy & (ZZ < 1496.5) & (XX > 50); wloknista = miedzy & ~miesien & ~gruczol
kol = np.zeros((*ks, 3), 'f4'); maski = {}
S1, S2, S3, S4 = szum2(ks, .12, PX, rng), szum2(ks, .5, PX, rng), szum2(ks, 1.6, PX, rng), szum2(ks, 5., PX, rng)
def maluj(m, b, lum=0.): kol[m] = (b if isinstance(b, np.ndarray) and b.ndim == 3 else np.broadcast_to(b, kol.shape))[m]*(1+(np.broadcast_to(lum, ks)[m][:, None]))
mies = lambda a, b, t: rgb(a)*(1-t[..., None])+rgb(b)*t[..., None]
# kość: zbita na brzegach, gąbczasta i komórki powietrzne w środku
d = edt(kosc)*PX; grub = np.clip((d-(1.1+.35*S4))/.5, 0, 1); kosc_wn = grub; beleczki = np.abs(szum2(ks, .85, PX, rng))+.55*np.abs(szum2(ks, .5, PX, rng)); komorki = np.clip((.62-beleczki)*3.2, 0, 1); od_bl = np.clip((edt(~(dol | swiatlo))*PX-1.3)/.8, 0, 1); gabka = kosc_wn*od_bl; b = mies('#EFE4CC', '#E3D2B2', np.clip(gabka*.8+.15*S3, 0, 1)); j = 1-gabka*komorki; b = b*j[..., None]+(mies('#A8674E', '#7C4335', np.clip(.5+.4*S2, 0, 1)))*(1-j[..., None]); maluj(kosc, b, .02*S1+.03*S2*(1-gabka)+.02*S3-.10*np.exp(-d/.12))
maluj(miesien, mies('#A8544A', '#8A3E38', np.clip(.5+.5*szum2(ks, .35, PX, rng), 0, 1)), .05*nd.gaussian_filter1d(rng.normal(size=ks).astype('f4'), 9, axis=1)*6); maluj(miesien & (np.abs(szum2(ks, 1.5, PX, rng)) < .08), rgb('#DDB9A0'))
zr = np.abs(szum2(ks, 1.3, PX, rng)); maluj(gruczol, mies('#D9AE8E', '#C48F70', np.clip(S2*.4+.4, 0, 1)), .03*S1); maluj(gruczol & (zr < .13), rgb('#EED9B8')); maluj(wloknista, mies('#E6CDB2', '#D2A98E', np.clip(.5+.4*S2, 0, 1)), .03*S1)
# tkanka podskórna: zraziki tłuszczu z cienkimi przegrodami
from scipy.spatial import cKDTree as KD; pk = rng.uniform([X_[0], Z_[0]], [X_[-1], Z_[-1]], (int(np.ptp(X_)*np.ptp(Z_)/1.5), 2)); pp = np.argwhere(tl); dd, ii = KD(pk).query(np.c_[X_[pp[:, 0]], Z_[pp[:, 1]]], k=2); sz = np.zeros(ks, 'f4'); sz[pp[:, 0], pp[:, 1]] = np.exp(-((dd[:, 1]-dd[:, 0])/.10)**2); od = np.zeros(ks, 'f4'); od[pp[:, 0], pp[:, 1]] = (np.sin(ii[:, 0]*12.9898)*43758.5453) % 1; maluj(tl, mies('#EFD9A0', '#E2BE78', np.clip(od*.8, 0, 1)), .02*S1); q = tl & (sz > .35); maluj(q, rgb('#F1E0BE'), -.02)
# skóra: naskórek, skóra właściwa z ciemniejszymi gruczołami i mieszkami
gs = np.clip(wn, 0, 9); maluj(skora, mies('#E6BDA8', '#EBCDBA', np.clip(gs/1.4+.15*S2, 0, 1)), .02*S1); maluj(skora & (gs < .13), rgb('#C99478')); g_ = skora & (gs > .5) & (szum2(ks, .22, PX, rng) > 1.9); maluj(nd.binary_dilation(g_, iterations=1) & skora & (gs > .4), rgb('#C98F78')); maluj(wys, mies('#E2B5A0', '#D9A08C', np.clip(.5+.4*S2, 0, 1)), .02*S1)
ch |= False; dc = edt(ch)*PX; maluj(ch, mies('#BFC4C4', '#DFE1DE', np.clip(dc/.55, 0, 1)), .02*S1+.02*S2); maluj(ch & (dc < .1), rgb('#E9D9C6')); maluj(opona, rgb('#D8CFC4'), .03*S2); maluj(sluz, rgb('#C98678'), .04*S2)
maluj(sciana, rgb('#C9897A'), .05*S2); ds = edt(krew)*PX; maluj(krew, mies('#7E2A26', '#5E1C1B', np.clip(ds/2.2, 0, 1)), .03*S3)
maluj(w['opuszka'] > 0, rgb('#4E4C74'), .04*S3)
czyje = {'kość skroniowa': kosc | opona, 'tkanka podskórna': tl | gruczol | wloknista | miesien, 'skóra': skora & (XX > 57) & (dk > 1.2), 'chrząstka małżowiny usznej': ch & ((XX > 64.5) | (dk > 4)), 'chrząstka przewodu słuchowego': ch & ~((XX > 64.5) | (dk > 4)), 'przewód słuchowy zewnętrzny chrzęstny': (skora | wys) & ~((XX > 57) & (dk > 1.2)) & (XX > 50.6), 'przewód słuchowy zewnętrzny kostny': wys & (XX <= 50.6), 'jama bębenkowa': sluz, 'tętnica szyjna wewnętrzna': krew | sciana}
bez = dol | swiatlo; zajete = np.zeros(ks, bool)
for q in ('tętnica szyjna wewnętrzna', 'chrząstka przewodu słuchowego', 'chrząstka małżowiny usznej', 'przewód słuchowy zewnętrzny kostny', 'przewód słuchowy zewnętrzny chrzęstny', 'jama bębenkowa', 'skóra', 'kość skroniowa', 'tkanka podskórna'): m = czyje[q] & ~zajete & ~bez; m = nd.binary_opening(m, iterations=1); zajete |= m; maski[q] = m
# cień na krawędzi wykutego miejsca i światła
db = edt(~bez)*PX; kol *= (1-.22*np.exp(-db/.35))[..., None]; I = np.argwhere(zajete); a0, a1 = np.maximum(I.min(0)-4, 0), I.max(0)+5; j = edt(~zajete, return_distances=False, return_indices=True); kol = kol[tuple(j)]; W = (slice(a0[0], a1[0]), slice(a0[1], a1[1])); from PIL import Image
# dno wykutego miejsca: miseczka w kości za błędnikiem; nigdzie nie przebija tylnej powierzchni kości
B = wczytaj_tk('ucho_tkanka'); KD_ = 6; sd = (edt(dol)-edt(~dol))[::KD_, ::KD_]*PX; mm = sd > -1.2; de = np.clip(sd, 0, 99); ij = np.argwhere(mm); x_, z_ = X_[0]+ij[:, 0]*PX*KD_, Z_[0]+ij[:, 1]*PX*KD_
from trimesh.ray.ray_pyembree import RayMeshIntersector as RMI
ks_m = trimesh.Trimesh(B['kosc-skroniowa']['v'], B['kosc-skroniowa']['t'], process=False); loc, ir, _ = RMI(ks_m).intersects_location(np.c_[x_, np.full(len(x_), -40.), z_], np.tile([0, -1., 0], (len(x_), 1)), multiple_hits=False); tylna = np.full(len(x_), Y0+1.); tylna[ir] = loc[:, 1]; tyl = np.full(mm.shape, 99.); tyl[mm] = tylna; tyl = nd.gaussian_filter(np.where(mm, tyl, tylna.mean()), 1.5)
gleb = np.minimum(9.5*(1-np.exp(-(de/1.5)**1.5)), np.maximum(tyl-Y0-1.0, .2)*(1-np.exp(-(de/.8)**1.5)))+.30*szum2(mm.shape, 1.2, PX*KD_, rng)*np.clip(de, 0, 1); ix = -np.ones(mm.shape, int); ix[mm] = np.arange(mm.sum()); v = np.stack([x_, Y0+.03+gleb[mm], z_], 1); T = []
for a, b in ij:
    if a+1 < mm.shape[0] and b+1 < mm.shape[1]:
        q = [ix[a, b], ix[a+1, b], ix[a+1, b+1], ix[a, b+1]]
        if min(q) >= 0: T += [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]
t = np.array(T); n = normalne(v, t); n *= -1 if n[:, 1].mean() > 0 else 1; q = przytnij(v, t, sd[mm]+.12, n, 0.); v, t, n = (np.asarray(x) for x in q); zas = [(B[q]['v'], B[q]['t']) for q in B if q.startswith(('blednik', 'nerw-v')) and q != 'blednik-dolek']; a = cien(v, n, zas+[(v, t)], 6, 40, 1.)*np.clip(1.02-(v[:, 1]-Y0)/22, .5, 1); B['blednik-dolek'] = dict(v=v, t=zwrot(v, t, n), n=n, a=a, w=np.clip(.2+.12*rng.normal(size=len(v)), 0, .6)); zapisz_tk('ucho_tkanka', B)
np.savez_compressed(Path(__file__).resolve().parents[1]/'bryly/ucho_przekroj.npz', zdj=np.frombuffer((lambda b: (Image.fromarray((np.clip(kol[W], 0, 1)*255+.5).astype('u1')).save(b, 'WEBP', quality=93, method=6), b.getvalue())[1])(__import__('io').BytesIO()), 'u1'), p0=[X_[0]+a0[0]*PX, Y0, Z_[0]+a0[1]*PX], px=PX, nazwy=np.array(list(maski)), **{f'm{i}': np.packbits(m[W]) for i, m in enumerate(maski.values())}, ks=kol[W].shape[:2])
im = np.where(zajete[..., None], kol, .85); Image.fromarray((np.clip(im, 0, 1).transpose(1, 0, 2)[::-1]*255).astype('u1')).save(ROB/'sek.png'); print({k: int(m.sum()*PX*PX) for k, m in maski.items()})
