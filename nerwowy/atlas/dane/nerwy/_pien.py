"""Wspólne dla okolic pnia mózgu: bryły wnętrza, barwy działania, przekroje liczone z tych samych kształtów co bryły (pien_etykiety.npz z _pien_robocze/licz_jadra.py) i ich zdjęcia jak prawdziwa tkanka."""
from _wspolne import *
from nerwy import *
import nerwy as _N, io, functools, scipy.ndimage as nd
import mozgowie as M, mozgowie_tkanka as MT, _miedzymozgowie as W
X0 = -.65; K, OX, OY, OZ = .3, X0+(np.arange(78)+.5)*.3, np.arange(-102, -47, .3), np.arange(1461, 1550.5, .3); PXP = .045
RUCH, CZUC, AUTO = '#B0564F', '#6484AC', '#BC8A44'                       # działanie: ruchowe, czuciowe, autonomiczne – odcienie z silnika przygaszone do barwy tkanki
NERWY = ('nerw-okoruchowy', 'nerw-bloczkowy', 'nerw-trojdzielny', 'nerw-odwodzacy', 'nerw-twarzowy', 'nerw-przedsionkowo-slimakowy', 'nerw-jezykowo-gardlowy', 'nerw-bledny', 'nerw-dodatkowy', 'nerw-podjezykowy', 'nerw-oczny', 'nerw-szczekowy', 'nerw-zuchwowy', 'zwoj-troisty', 'droga-korowo-jadrowa', 'drogi-korowo-rdzeniowe')
KIKUTY = ('korzenie-nerwu-podjezykowego', 'korzenie-nerwu-ix', 'korzenie-nerwu-x', 'korzenie-nerwu-iii', 'korzen-nerwu-iv', 'korzenie-nerwu-vi', 'korzen-nerwu-vii', 'korzen-nerwu-viii', 'korzen-nerwu-v')
SCIECIA = ('sciecie-ruch', 'sciecie-czucie', 'sciecie-ruch-l', 'sciecie-czucie-p', 'dno-sciete', 'pien-od-srodka', 'srodmozgowie-bok', 'pien-bez-przodu')
def sc(id, v='pelny'): return {f'{id}-{q}': v for q in ('rdzen', 'most', 'srod') if id != 'srodmozgowie-bok' or q != 'rdzen'}
LUSTRA = ('jadro-pasma-samotnego', 'jadro-pasma-rdzeniowego-nerwu-trojdzielnego', 'jadro-czuciowe-glowne-nerwu-trojdzielnego', 'jadro-pasma-srodmozgowiowego-nerwu-trojdzielnego', 'jadro-przedsionkowe-przysrodkowe', 'jadro-przedsionkowe-dolne', 'jadro-przedsionkowe-boczne', 'jadro-przedsionkowe-gorne', 'jadro-slimakowe-brzuszne', 'jadro-slimakowe-grzbietowe')
# z kory zostaje zarys płata skroniowego i potylicznego; reszta zakrętów przy pniu i tak jest niewidoczna, a waży
KORA_ZARYS = dict.fromkeys(['k-'+q for q in ('zakret-przedsrodkowy', 'zakret-czolowy-gorny', 'zakret-czolowy-srodkowy', 'czesc-wieczkowa', 'czesc-trojkatna', 'czesc-oczodolowa', 'wieczko-czolowe', 'zakret-czolowy-przysrodkowy', 'biegun-czolowy', 'placik-okolosrodkowy', 'zakret-zasrodkowy', 'wieczko-ciemieniowe', 'placik-ciemieniowy-gorny', 'zakret-nadbrzezny', 'zakret-katowy', 'przedklinek', 'zakret-obreczy', 'zakrety-skroniowe-poprzeczne', 'wyspa', 'przekroj', 'klinek')], 'brak')
SCB = {**{k: 'brak' for q in SCIECIA for k in sc(q)}, **{k+'-lustro': 'brak' for k in LUSTRA}, 'konar-gorny-mozdzku-w-glebi': 'brak'}; TRZY = ['pień mózgu']
BEZ = {**SCB, **KORA_ZARYS, **dict.fromkeys((*NERWY, 'rdzen-kregowy'), 'brak'), 'kora': .05, 'mozdzek': 'brak'}
TLO = {**SCB, **KORA_ZARYS, **dict.fromkeys((*KIKUTY, *NERWY, 'rdzen-kregowy'), 'brak'), 'kora': .05, 'mozdzek': 'brak', 'pien': 'pelny', 'komory': 'brak', 'wodociag-mozgu': 'brak', 'pasmo-wzrokowe': 'brak', 'ciala-suteczkowate': 'brak', **dict.fromkeys(('wzgorze-wlasna', 'wzgorze-z-zewnatrz', 'poduszka-z-zewnatrz', 'poduszka-wzgorza', 'polowa-*', '*-w-bryle', 'komora-trzecia', 'komora-trzecia-odlew', 'przegroda-blaszka', 'cialo-modzelowate', 'sklepienie', 'tetnica-*', 'spoidlo-tylne', 'cialo-kolankowate-*'), 'brak')}
@functools.lru_cache(None)
def jadra(): return wczytaj_bryly('pien_jadra', pelne=True)
@functools.lru_cache(None)
def etykiety(): d = np.load(Path(__file__).with_name('_pien_robocze')/'pien_etykiety.npz'); return {k: d[k] for k in d.files}
def bryla(O, nz, mat='jadro', barwa=None, strona=None, pl=None, **kw):
    """bryła z pien_jadra pod swoją nazwą; leżąca pośrodku albo przechodząca na drugą stronę w całości jest wspólna"""
    b = jadra()[nz]; v = np.asarray(b['v'], float); sr = strona or ('S' if abs(v[:, 0].mean()-X0) < .25 else 'L+P'); return O.bryla(pl or nz, v, b['t'], n=b['n'], mat=mat, barwa=barwa, strona=sr, czesc=True, zr='wlasne', **kw)
def lustro(O, nz, id, mat='jadro', barwa=None):
    b = jadra()[nz]; O.dolacz(nz, id, np.asarray(b['v'], float)*[-1, 1, 1]+[2*X0, 0, 0], np.asarray(b['t'])[:, ::-1], n=np.asarray(b['n'], float)*[-1, 1, 1], mat=mat, barwa=barwa, strona='S', czesc=True, zr='wlasne'); O.B[id]['n'] = nz
def _pr(A, P, rz=1):
    q = np.stack([(np.abs(P[:, 0]-X0))/K-.5, (P[:, 1]-OY[0])/K, (P[:, 2]-OZ[0])/K]); return nd.map_coordinates(A, q, order=rz, mode='nearest')
SMUGI = ('włókna poprzeczne mostu', 'ciało czworoboczne', 'skrzyżowanie wstęg', 'włókna łukowate wewnętrzne', 'skrzyżowanie konarów górnych móżdżku', 'włókna korzeniowe', 'konar środkowy')
def przekroj(O, id, n, z, pochyl=0., y=-76., pola=(), podpisy=None, blada=False, obrot=(9, -16), nazwy={}, akcent={}, szer=None, wys=None, tlo=None, **widok):
    """cięcie poprzeczne pnia: z – wysokość na osi (0, y), pochyl – o ile stopni tył płaszczyzny jest wyżej niż przód (tak, żeby ciąć w poprzek osi pnia). pola – nazwy, które da się dotknąć; blada – prawa połowa bez rysunku jąder (przekrój nie przypomina wtedy niczego poza pniem)"""
    D = etykiety(); r = np.radians(pochyl); p, u, v = np.array([X0, y, z]), np.array([1., 0, 0]), np.array([0, np.cos(r), np.sin(r)]); nn = np.cross(u, v); g = np.arange(-24, 24, PXP); U, V = np.meshgrid(g, g, indexing='ij'); P = p+U.reshape(-1, 1)*u+V.reshape(-1, 1)*v; ks = U.shape; S = .16/PXP
    F = _pr(_pola(), P).reshape(ks); ins = nd.binary_fill_holes(F > 0); Fc = np.minimum(_pr(_pola('ci'), P).reshape(ks), F); jama = ins & (Fc < 0); L = _pr(D['E'], P, 0).reshape(ks).astype(int)*ins; od = nd.gaussian_filter(_pr(D['od'].astype('f4'), P).reshape(ks), S) > .5; sr = _pr(D['sr'].astype('f4'), P).reshape(ks) > .5; NZ = list(D['n']); wzm = {k: nd.gaussian_filter((L == i+1).astype('f4'), S*1.5) for i, k in enumerate(NZ) if (L == i+1).sum()*PXP**2 > .3}
    if od.any(): wzm['odnogi mózgu'] = nd.gaussian_filter((od & (L == 0) & ins).astype('f4'), S)
    naj = np.max([*wzm.values(), np.full(ks, .5, 'f4')], 0); kto = {k: (w >= naj) & ins & ~jama for k, w in wzm.items()}
    # ——— zdjęcie ———
    stare = MT.PX; MT.PX = PXP; rng = np.random.default_rng(int(z*10)); d_out = nd.distance_transform_edt(ins)*PXP; drob, sred, duze = MT.szum(ks, .12, rng), MT.szum(ks, .9, rng), MT.szum(ks, 3.5, rng); poz = MT.smugi(MT.szum(ks, .13, rng), np.ones(ks, 'f4'), np.zeros(ks, 'f4')+.02, 1.7); kr = MT.szum(ks, .2, rng); siat = MT.smugi(MT.szum(ks, .16, rng), np.cos(1.3*sred), np.sin(1.3*sred), .5)
    bialo = np.clip(np.exp(-d_out/1.6)+.12*sred, 0, 1)[..., None]; kol = MT.rgb('#D3B6A4')*(1-bialo)+MT.rgb('#EBDAC8')*bialo; lum = 1+.035*siat+.018*sred+.022*duze+.012*drob; YY = P[:, 1].reshape(ks); ZZ = P[:, 2].reshape(ks); pod = np.clip((-82.5-YY)/2.2, 0, 1)*((ZZ > 1504.5) & (ZZ < 1530.5)); lum += pod*.05*poz; plam = np.clip(MT.szum(ks, 1.1, rng)-.55, 0, 1)*pod; kol = kol*(1-.4*pod[..., None])+MT.rgb('#EFE2D0')*.4*pod[..., None]; kol = kol*(1-.75*plam[..., None])+MT.rgb('#C2A08E')*.75*plam[..., None]; pr = (U < 0) if blada else np.zeros(ks, bool); suma = np.zeros(ks, 'f4')
    for k, w in wzm.items():
        T = MT.TKANKI.get(k); wl = k in ('odnogi mózgu', 'pęczki podłużne mostu') or any(q in k for q in MT.BIALE) or any(q in k for q in ('wstęga', 'pęcz', 'droga', 'włókna', 'skrzyż', 'ciało czwor', 'konar', 'pasmo rdz')); c = MT.rgb(T[1] if T else '#F7EEE0' if wl else '#BF9C8B'); a = np.clip((w-.28)/.44, 0, 1)*(1-.78*nd.gaussian_filter(pr.astype('f4'), .7/PXP)); suma += a*(not wl); kol = kol*(1-a[..., None])+c*a[..., None]; lum += a*(.07*poz if any(q in k for q in SMUGI) else .045*np.clip(kr, -1.5, 1.6) if wl else .024*drob+.018*sred)
        kraw = np.exp(-((w-.5)/.16)**2)*(1-pr*.8); lum -= (.045 if wl else .055)*kraw
    kol *= (1+(lum[..., None]-1)*np.array([.86, 1, 1.14])); kol *= (1-.16*np.exp(-d_out/.35))[..., None]
    pu = np.argwhere(ins & (d_out > .6) & ~jama); X_, Y_ = np.meshgrid(np.arange(-9, 10), np.arange(-9, 10), indexing='ij'); nacz = np.zeros(ks, 'f4')
    for a, b in pu[rng.integers(0, len(pu), int(len(pu)*PXP**2/9))]:
        if 9 < a < ks[0]-10 and 9 < b < ks[1]-10: rr = rng.lognormal(np.log(.07), .35)/PXP; s = (slice(a-9, a+10), slice(b-9, b+10)); nacz[s] = np.maximum(nacz[s], rng.uniform(.25, .7)*np.clip(1.5-np.hypot(X_, Y_*rng.uniform(.4, 1))/rr, 0, 1))
    kol = kol*(1-nacz[..., None])+MT.rgb('#84443A')*nacz[..., None]; op = (.5*np.exp(-((d_out-.06)/.09)**2))[..., None]; kol = kol*(1-op)+MT.rgb('#8E5A4E')*op
    dj = nd.distance_transform_edt(jama)*PXP; q = np.clip(dj/.5, 0, 1)[..., None]; kol = np.where(jama[..., None], MT.rgb('#8E6A5E')*(1-q)+MT.rgb('#3B2826')*q, kol); j = nd.distance_transform_edt(~ins, return_indices=True)[1]; kol = np.where(ins[..., None], kol, kol[tuple(j)]*.8); MT.PX = stare
    I = np.argwhere(ins); a0, a1 = I.min(0)-6, I.max(0)+7; from PIL import Image; b = io.BytesIO(); Image.fromarray((np.clip(kol[a0[0]:a1[0], a0[1]:a1[1]], 0, 1).transpose(1, 0, 2)[::-1]*255+.5).astype('u1')).save(b, 'WEBP', quality=88, method=6); rr = lambda x: [round(float(t), 4) for t in x]
    O.ZDJ[id] = dict(webp=b.getvalue(), p0=rr(p+g[a0[0]]*u+g[a0[1]]*v), u=rr(u), v=rr(v), szer=round((a1[0]-a0[0])*PXP, 3), wys=round((a1[1]-a0[1])*PXP, 3))
    # ——— pola do dotknięcia ———
    import shapely as sh
    f = lambda c: p+((c[:, :1]-1)*PXP+g[0])*u+((c[:, 1:2]-1)*PXP+g[0])*v; ile, WX = {}, []
    tloP = ins & ~jama; pola = [k for k in pola if k in wzm]; reszta = nazwy.get('tło', 'pień'); LISTA = [(reszta, np.where(tloP, 1., -1.))]+[(nazwy.get(k, k), np.where(kto[k], np.maximum(wzm[k]-.0, .02), -.5*(1-wzm[k]))) for k in pola]
    for nz, pol in LISTA:
        for st, war in (('L', U >= 0), ('P', U < 0)):
            if blada and st == 'P' and nz != reszta: continue
            cz = M._wielokaty(np.where(war, nd.gaussian_filter(pol, 1.2), -1.), PXP); vv, tt, pk, o = [], [], [], 0
            for q in sorted(cz, key=lambda q: -q.area):
                q = q.simplify(.9).buffer(0); q = max(q.geoms, key=lambda s: s.area) if q.geom_type != 'Polygon' else q; pk += M._wnetrze(q, PXP); h = q.buffer(.5); A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(h if h.geom_type == 'Polygon' and h.is_valid else q).geoms]); x, ix = np.unique(A.reshape(-1, 2).round(4), axis=0, return_inverse=True); vv.append(x); tt.append(ix.reshape(-1, 3)+o); o += len(x)
            if not cz: continue
            X = f(np.concatenate(vv)); tt = np.concatenate(tt); zn = np.einsum('ij,j->i', np.cross(X[tt[:, 1]]-X[tt[:, 0]], X[tt[:, 2]]-X[tt[:, 0]]), nn) < 0; tt[zn] = tt[zn][:, ::-1]; h = 0. if nz == reszta else .05; X = X+nn*h; bi = f"{O.scena[2:]}/{id}/{slug(nz)}"+('/p' if st == 'P' else ''); WX.append(X)
            O.B[bi] = dict(v=X.astype('f4'), t=tt.astype('u4'), mat='ciecie', strona=st, blad=0., n=nz, zr='wlasne', wid=id, cz=1, barwa=akcent.get(nz), pk=[[round(float(t), 1) for t in q_] for q_ in f(np.array(pk))+nn*h], wys=h, pole=float(sum(q.area for q in cz)*PXP**2)); O.PL[bi] = dict(n=np.tile(nn.astype('f4'), (len(X), 1))); ile.setdefault(nz, []).append(bi)
    O.przek = getattr(O, 'przek', {}); [O.przek.setdefault(slug(k), [k, []])[1].extend(L_) for k, L_ in ile.items()]; X = np.concatenate(WX); ub, vb = (X-p)@u, (X-p)@v; sr_ = p+v*(vb.min()+vb.max())/2; el = float(np.degrees(np.arcsin(nn[2]))); az = 0. if nn[1] <= 0 else 180.
    O.widok['widoki'].append({'id': id, 'n': n, 'ciecie': dict(n=[round(float(t), 4) for t in nn], d=round(float(-nn@p), 2)), 'plyta': 1, 'cel': [round(float(t), 1) for t in sr_], 'szer': szer or round(float(np.ptp(ub))*1.6, 0), 'wys': wys or round(float(np.ptp(vb))*1.18, 0), 'az': round(az+obrot[0], 1), 'el': round(min(86., el+obrot[1]), 1), 'gleb': False, 'tel': dict(cel=[round(float(q), 1) for q in sr_], szer=round(float(np.ptp(ub))*1.1, 0), wys=round(float(np.ptp(ub))*1.9, 0)), 'pion': dict(cel=[round(float(q), 1) for q in sr_], szer=round(float(np.ptp(ub))*1.5, 0), wys=round(float(np.ptp(ub))*1.8, 0)), 'tkanka': True, 'bok': None, 'prawa': None, 'tlo': {**TLO, 'kora': 'brak', 'pien': 'pelny', **(tlo or {})}, 'pod': [slug(x) for x in (podpisy or [nazwy.get(k, k) for k in pola])], **widok}); return ile
@functools.lru_cache(None)
def _pola(k='c'): return np.load(Path(__file__).with_name('_pien_robocze')/'pien_pola.npz')[k].astype('f4')/20
def sciecia():
    """połówki pnia ścięte miękką powierzchnią, która przechodzi przez środki jąder: 'ruch', 'czucie', 'dno' – od tyłu, 'bok', 'srod' – od strony przyśrodkowej; jądra leżą w tkance i do połowy z niej wystają"""
    return wczytaj_bryly('pien_sciecia', pelne=True)
def tkanka(O, id, k, strona='L+P', lus=False):
    """ścięta połówka w trzech częściach; wszystkie pod nazwą „pień mózgu”, bo tej struktury nie ma na listach innych okolic"""
    v, t, n = (np.asarray(sciecia()[k][q]) for q in 'vtn')
    if lus: v, t, n = v*[-1, 1, 1]+[2*X0, 0, 0], t[:, ::-1], n*[-1, 1, 1]
    g1 = v[:, 2]-1503.9-.09*(v[:, 1]+84); g2 = v[:, 2]-1531.6+.11*(v[:, 1]+92)
    for q, pl, f in (('rdzen', 'pień mózgu', -g1), ('most', 'pień mózgu', np.minimum(g1, -g2)), ('srod', 'pień mózgu', g2)):
        if (f > 0).sum() < 9: continue
        a = W.przytnij(v, t, f, n, 0.); O.dolacz(pl, f'{id}-{q}', *a[:2], n=a[2], mat='mozg', strona=strona, czesc=True, zr='bp3d'); O.B[f'{id}-{q}']['n'] = 'most'
def czapka(O, id, pl='odnogi mózgu'):
    """zamknięcie pnia na płaszczyźnie widoku-przekroju mózgowia: pień w atlasie jest pusty w środku, więc bez tego w miejscu cięcia widać dziurę. Leży tuż za zdjęciem przekroju i pokazuje się tylko tam, gdzie zdjęcia nie ma"""
    import shapely as sh
    w = next(q for q in O.widok['widoki'] if q['id'] == id); nn = np.array(w['ciecie']['n'], float); nn /= np.linalg.norm(nn); d = w['ciecie']['d']; u = np.cross([0, 0, 1.], nn); u = u/np.linalg.norm(u) if np.linalg.norm(u) > .1 else np.array([1., 0, 0]); v = np.cross(nn, u); p = np.array([X0, -76, 1510.]); p = p-nn*(nn@p+d); g = np.arange(-60, 60, .25); U, V = np.meshgrid(g, g, indexing='ij'); P = p+U.reshape(-1, 1)*u+V.reshape(-1, 1)*v; F = _pr(_pola(), P).reshape(U.shape); ok = (P[:, 2] > OZ[0]+.5) & (P[:, 2] < OZ[-1]-.5) & (P[:, 1] > OY[0]) & (P[:, 1] < OY[-1]); F = np.where(ok.reshape(U.shape), F, -1); vv, tt, o = [], [], 0
    for q in M._wielokaty(nd.gaussian_filter(F, .8), .25): A = np.array([np.asarray(x.exterior.coords)[:3] for x in sh.constrained_delaunay_triangles(q.simplify(.4)).geoms]); x, ix = np.unique(A.reshape(-1, 2).round(4), axis=0, return_inverse=True); vv.append(x); tt.append(ix.reshape(-1, 3)+o); o += len(x)
    if not vv: return
    c = np.concatenate(vv); t = np.concatenate(tt); X = p+((c[:, :1]-1)*.25+g[0])*u+((c[:, 1:2]-1)*.25+g[0])*v-nn*.45; zn = np.einsum('ij,j->i', np.cross(X[t[:, 1]]-X[t[:, 0]], X[t[:, 2]]-X[t[:, 0]]), nn) < 0; t[zn] = t[zn][:, ::-1]; b = f'pien-czapka-{id}'; O.dolacz(pl, b, X, t, n=np.tile(nn, (len(X), 1)), mat='mozg', strona='S', czesc=True, zr='bp3d'); O.B[b]['n'] = '#E3CDBA'; O.widok.setdefault('tlo', {})[b] = 'brak'; w['tlo'][b] = 'pelny'; w['pod'] = [*w['pod'], *([slug(pl)] if slug(pl) not in w['pod'] else [])]
