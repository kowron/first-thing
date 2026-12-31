#!/usr/bin/env python3
"""Podkłady schematów połączeń: mózgowie od tyłu (półkule przecięte czołowo, przed nimi cały pień bez móżdżku) i sam pień od tyłu – z tego samego wolumenu co przekroje (Allen Human Reference Atlas – 3D, CC BY 4.0).
Rdzenia kręgowego w wolumenie nie ma: dolny koniec pnia jest przedłużony własnym kształtem. Układ mm: x od linii pośrodkowej, y do przodu, z w górę od spoidła przedniego – ten sam, w którym rdzen/kotwice.js podaje miejsca struktur.
  python3 malarz/drogi.py [mozgowie-od-tylu pien-od-tylu]"""
import io, json, sys, time
import numpy as np
from scipy import ndimage as nd
from z_wolumenu import TU, M, MT, malarz
from malarz import gauss, mieszaj, rgb
# id: okno [x, z dołu, z góry] mm, mm na piksel, jednostek na mm, płaszczyzna cięcia półkul (y), wzgórza w całości, dolny koniec rdzenia
OBR = {'mozgowie-od-tylu': dict(okno=(73, -112, 89), mm=.19, sk=3.2, y=-12, wzg=0, dol=-108), 'pien-od-tylu': dict(okno=(34, -90, 28), mm=.098, sk=6, y=99, wzg=1, dol=-88)}
PIEN = ['pretectal region', 'midbrain tegmentum', 'red nucleus', 'substantia nigra', 'superior colliculus', 'inferior colliculus', 'cerebral peduncle (crus cerebri)', 'superior cerebellar peduncle (brachium conjunctivum)', 'basilar part of pons', 'pontine tegmentum', 'pyramidal part of medulla oblongata', 'tegmentum of medulla oblongata', 'inferior olive', 'inferior cerebellar peduncle', 'middle cerebellar peduncle', 'central canal of medulla oblongata']
MOZDZEK = ['cerebellar vermis', 'cerebellar deep nuclei', 'white matter of hindbrain', 'paravermis of cerebellum', 'lateral hemisphere of cerebellum']
KOMORY = ['anterior horn of lateral ventricle', 'body of lateral ventricle', 'posterior horn of lateral ventricle', 'inferior horn of lateral ventricle', 'atrium of lateral ventricle', 'third ventricle', 'cerebral aqueduct', 'fourth ventricle']
WZG = ['thalamus', 'pulvinar of thalamus', 'lateral posterior nucleus of thalamus', 'mediodorsal nucleus of thalamus', 'lateral dorsal nucleus of thalamus', 'dorsal lateral geniculate nucleus', 'medial geniculate nuclei', 'habenular nuclei', 'pineal body', 'ventral posterior lateral nucleus', 'midline nuclear complex', 'centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus']
def zrob(id_):
    t0 = time.time(); o_ = OBR[id_]; X1, z0, z1 = o_['okno']; mm, sk = o_['mm'], o_['sk']; O = M.OCZKO; rng = np.random.default_rng(4); E = M._w()['E']; nr = lambda L: M.numery(*L)
    yc = int(round((o_['y']+M.AC[1]-M.POCZ[1])/O)); cz = np.zeros((1, 1), bool); pien = np.isin(E, nr(PIEN)); cale = (E > 0) & ~np.isin(E, nr(KOMORY)) & ~np.isin(E, nr(MOZDZEK)) & ~pien; cale[:, :min(yc, E.shape[1])] = False
    if o_['wzg']: cale |= np.isin(E, nr(WZG))
    f = nd.gaussian_filter((pien | cale)[::1].astype('f4'), (1., 1., 1.), mode=('reflect', 'constant', 'constant')); fp = nd.gaussian_filter(pien.astype('f4'), 1., mode=('reflect', 'constant', 'constant'))
    Wp, H = int(X1/mm), int((z1-z0)/mm); xx = (np.arange(Wp)+.5)*mm; zz = z1-(np.arange(H)+.5)*mm; IX, IZ = np.meshgrid((xx+M.AC[0]-M.POCZ[0])/O, (zz+M.AC[2]-M.POCZ[2])/O)
    # pierwsza powierzchnia idąc od tyłu do przodu
    gl = np.full((H, Wp), -1., 'f4'); pop = np.zeros((H, Wp), 'f4')
    for j in range(E.shape[1]):
        w = nd.map_coordinates(f[:, j], [IX, IZ], order=1, mode='constant')
        if j == yc: cz = (gl < 0) & (w > .5)                                 # to, co leży na płaszczyźnie cięcia
        n = (gl < 0) & (w > .5); gl[n] = (j-(w-.5)/np.maximum(w-pop, 1e-3))[n]; pop = w
        if (gl >= 0).all(): break
    a = gl >= 0; ciete = cz & (gl > yc-1.6) & a; Y = np.where(a, gl*O+M.POCZ[1]-M.AC[1], np.nan)
    ij = [np.clip(np.rint(IX).astype(int), 0, E.shape[0]-1), np.clip(np.rint(np.where(a, gl, 0)+np.where(ciete, 1.5, 2)).astype(int), 0, E.shape[1]-1), np.clip(np.rint(IZ).astype(int), 0, E.shape[2]-1)]; lab = E[tuple(ij)]; pus = a & (lab == 0); ix = nd.distance_transform_edt(~a | pus, return_indices=True)[1]; lab = lab[tuple(ix)]; jp = a & ~ciete & (nd.map_coordinates(fp, [IX, np.where(a, gl+1, 0), IZ], order=1) > .3)
    # rdzeń: dolny koniec pnia przedłużony łagodnie zwężającym się walcem
    zk = -62.; w0 = float((a & (np.abs(zz[:, None]-zk) < .3)).sum(1).max())*mm; yt = np.nanmedian(np.where((np.abs(zz[:, None]+57) < .5) & (xx[None] < 3), Y, np.nan)); r = np.interp(zz, [-120, -100, -86, -72, zk], [6.1, 6.3, 6.5, 6., w0]); rd = (zz[:, None] < zk+9) & (zz[:, None] > o_['dol']); q = xx[None]/r[:, None]; cyl = yt+4.6*(1-np.sqrt(np.clip(1-q*q, 0, 1)))+.9*np.exp(-(xx[None]/.8)**2); mr = rd & (q < 1); t = np.clip((zk+9-zz[:, None])/9, 0, 1); t = t*t*(3-2*t)
    Y = np.where(mr, np.where(a & ~np.isnan(Y), Y*(1-t)+cyl*t, cyl), np.where(zz[:, None] < zk, np.nan, Y)); a = np.where(zz[:, None] < zk, mr, a); mr &= a; jp |= mr; ciete &= ~mr
    lustro = lambda A: np.concatenate([A[:, ::-1], A], 1); a, ciete, jp, lab, Y = map(lustro, (a, ciete, jp, lab, Y)); W = 2*Wp; Y = np.where(a, Y, np.nanmax(Y)); d = np.where(a, Y-np.nanmin(np.where(jp, Y, np.inf)), 0)
    T = MT.tabela(); T0 = np.zeros((256, 3), 'f4')+rgb('#C3A18F')
    for k, (r_, b) in T.items(): T0[k] = b
    B = np.stack([gauss(T0[lab][..., i]*a, .5/mm) for i in range(3)], -1)/np.maximum(gauss(a.astype('f4'), .5/mm), .02)[..., None]; biala = np.isin(lab, [k for k, (r_, _) in T.items() if r_ in ('biala', 'zbita', 'mieszana')]) | jp; kora = np.isin(lab, M.numery('kora')) & ~jp
    pw = gauss((a & ~ciete).astype('f4'), .5/mm); B = mieszaj(B, np.where(jp[..., None], rgb('#DCC5B1'), np.where(kora[..., None], rgb('#CDA596'), B)), pw)
    sz = lambda w: (lambda q: (q-q.mean())/q.std())(gauss(rng.standard_normal((H, W)).astype('f4'), w/mm/2.2)); g = gauss(biala.astype('f4'), 3/mm); gy, gx = np.gradient(g); n = np.maximum(np.hypot(gx, gy), 1e-7); C, S = gauss((gx*gx-gy*gy)/n**2, 2/mm), gauss(2*gx*gy/n**2, 2/mm); kt = np.where(jp, np.pi/2, np.arctan2(S, C)/2+np.pi/2); wl = malarz._smugi(sz(.25), np.cos(kt).astype('f4'), np.sin(kt).astype('f4'), 26, 4/mm/26); wl = (wl-wl.mean())/wl.std()
    B = B*(1+.013*sz(3)+.012*sz(.3)+.024*wl*biala)[..., None]
    h = -gauss(np.where(a, d, d[a].max()), .5/mm); gy, gx = np.gradient(h/mm); L = np.array([-.42, -.62, .66]); L /= np.linalg.norm(L); nn = 1/np.sqrt(gx*gx+gy*gy+1); dif = (-gx*L[0]-gy*L[1]+L[2])*nn/L[2]; ao = sum(wa*np.clip((gauss(-h, s/mm)*-1-h)/(s*.55), -.4, 1.6) for s, wa in ((1.4, .35), (4, .4), (10, .25))); s_ = np.where(ciete, .25, 1.)
    B = B*np.clip(1+.62*s_*(np.clip(dif, .15, 1.5)-1), .2, 1.25)[..., None]*(1-.42*np.clip(ao, 0, 1.2)*np.where(ciete, .8, 1))[..., None]; gleb = np.clip((d-(o_['y']-np.nanmin(Y[jp]))-5)/16, 0, 1)*(~jp)*(o_['wzg'] == 0); B = B*(1-.45*gleb)[..., None]
    gr = gauss(ciete.astype('f4'), 1.2); B = mieszaj(B, rgb('#7E5044'), .4*np.exp(-((gr-.5)/.22)**2)*a*(1-np.clip(gauss(kora.astype('f4'), 1.5)*1.6, 0, .92)))
    pel = nd.binary_fill_holes(a); al = np.clip((gauss(pel.astype('f4'), 2.)-.5)*2.2+.5, 0, 1); B = mieszaj(B, rgb('#4A3431'), gauss((pel & ~a).astype('f4'), 1.)); al = al*np.clip((zz[:, None]-o_['dol'])/6, 0, 1)
    mar = 9/sk; z = dict(px=1/mm/sk, granice=[(-X1-mar)*sk, -(z1+mar)*sk, (X1+mar)*sk, -(z0-mar)*sk], cien=1, brzeg=.6, mokre=0, naczynka=0, okno=None); ob = malarz.Obraz(z); o = int(round(mar/mm)); sl = (slice(o, o+H), slice(o, o+W)); hh, ww = ob.a[sl].shape; ob.kol[sl] = B[:hh, :ww]; ob.a[sl] = al[:hh, :ww]
    I = ob.gotowe(z); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); g = [round(x, 1) for x in z['granice']]
    zapisz(id_, g, sk, b); print(f'  {id_}: {I.size}, {len(b.getvalue())/1024:.0f} KB, {time.time()-t0:.0f} s', flush=True)
def bok(id_='mozgowie-z-boku'):
    """mózgowie przecięte pośrodku (malarz/posrodkowy.py, z drzewem życia) z dorysowanym początkiem rdzenia: te same miejsca, co na rycinie od tyłu, widziane z boku"""
    from PIL import Image
    t0 = time.time(); J = json.loads((TU/'podklady/spis.json').read_text()); g = J['mozgowie-posrodkowe-drzewo']['g']; I = Image.open(TU/'podklady/mozgowie-posrodkowe-drzewo.webp').convert('RGBA'); px = I.width/(g[2]-g[0])*1.2; A = np.asarray(I, 'f4')/255; dol = -108; H = int((g[1]/-1.2-dol+3)*px); A = np.pad(A, ((0, max(0, H-A.shape[0])), (0, 0), (0, 0)))[:H]; H, W = A.shape[:2]; rng = np.random.default_rng(4)
    u, z = np.meshgrid(g[0]/1.2+(np.arange(W)+.5)/px, -g[1]/1.2-(np.arange(H)+.5)/px); zo = np.array([-120, -108, -92, -78, -66, -58]); uo = np.array([51.5, 51.6, 51.3, 50, 47.3, 44.6]); c = np.interp(z, zo, uo); c = gauss(c.astype('f4'), 3*px); r = np.interp(z, [-108, -80, -66], [4.9, 5., 5.]); q = (u-c)/r*np.cos(np.arctan(np.gradient(c, axis=0)*-1)); m = (z < -63) & (z > dol) & (np.abs(q) < 1); mk = np.clip((1-np.abs(q))*r*px/1.6, 0, 1)*np.clip((-63-z)/3, 0, 1)*np.clip((z-dol)/6, 0, 1)*(z < -63)
    n = lambda w: (lambda k: (k-k.mean())/k.std())(gauss(rng.standard_normal((H, W)).astype('f4'), w*px/2.2)); k = np.gradient(c, axis=0); wl = malarz._smugi(n(.25), (k/np.hypot(k, 1)).astype('f4'), (1/np.hypot(k, 1)).astype('f4'), 26, 4*px/26); wl = (wl-wl.mean())/wl.std()
    B = rgb('#D9CBB9')*(1+.03*wl+.012*n(2))[..., None]; B = mieszaj(B, rgb('#C9AC98'), .55*np.exp(-(q/.42)**4)); B = mieszaj(B, rgb('#7E5F55'), .75*np.exp(-((q-.03)/.05)**2)); B = mieszaj(B, rgb('#8D6E5E'), np.clip((np.abs(q)-.86)/.14, 0, 1)*.8)
    al = A[..., 3:]; k = mk[..., None]; a2 = k+al*(1-k); C = (B*k+A[..., :3]*al*(1-k))/np.maximum(a2, 1e-4); I = Image.fromarray((np.clip(np.concatenate([C, a2], -1), 0, 1)*255).astype('u1')); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); sk = 3.2; g = [round(x, 1) for x in (g[0]/1.2*sk, g[1]/1.2*sk, g[2]/1.2*sk, (g[1]/1.2+H/px)*sk)]; zapisz(id_, g, sk, b); print(f'  {id_}: {I.size}, {len(b.getvalue())/1024:.0f} KB, {time.time()-t0:.0f} s')
def pien_bok(id_='pien-z-boku'):
    """zbliżenie: pień i międzymózgowie na przekroju pośrodkowym (wycinek tej samej ryciny, malowany osobno, żeby był ostry)"""
    import posrodkowy as P
    P.OBR[id_] = ([-37, -71, 73, 43], .105, 6); P.zrob(id_); J = json.loads((TU/'podklady/spis.json').read_text()); g = J[id_]['g']; zapisz(id_, g, 6, io.BytesIO((TU/'podklady'/f'{id_}.webp').read_bytes()))
def kotwice():
    """środki (mm) i obrysy rzutów (od tyłu: x, z; z boku: y, z) struktur, które są w wolumenie – plytki/wolumen/kotwice.js; resztę podaje ręcznie rdzen/plansze.js"""
    from skimage import measure; import shapely as sh; from z_wolumenu import POLA, CZESCI, REJ, ident
    # od tyłu półkule widać na płaszczyźnie cięcia, więc to, co przez nią przechodzi, ma obrys z cienkiego plastra, a reszta – z rzutu całości
    E = M._w()['E']; O = M.OCZKO; ys = lambda y: int(round((y+M.AC[1]-M.POCZ[1])/O)); slab = slice(ys(-15), ys(-8)); spis = {ident(k): M.numery(*v) for k, v in POLA.items() if ident(k)}; spis.update({k: M.numery(*e) for k, e in CZESCI.items() if k in REJ and all(x in M._numery() for x in e)}); spis.update({k: M.numery(*e) for k, e in {'prazkowie': ['head of caudate', 'body of caudate', 'putamen'], 'skorupa': ['putamen'], 'jadro-czerwienne': ['red nucleus'], 'istota-czarna': ['substantia nigra'], 'jadro-oliwki': ['inferior olive'], 'jadra-mozdzku': ['cerebellar deep nuclei'], 'galka-blada': ['external segment of globus pallidus', 'internal segment of globus pallidus'], 'odnogi-mozgu': ['cerebral peduncle (crus cerebri)'], 'jadra-uzdeczki': ['habenular nuclei'], 'wzgorze': WZG[:1]+[x for x in WZG if x not in WZG[:1]+['pineal body', 'dorsal lateral geniculate nucleus', 'medial geniculate nuclei', 'habenular nuclei']]+['anterior nuclear complex of thalamus', 'ventral anterior nucleus of thalamus', 'ventral lateral nucleus of thalamus', 'ventral posterior medial nucleus'], 'podwzgorze': ['hypothalamus', 'preoptic region of HTH', 'supraoptic region of HTH', 'tuberal region of HTH', 'mammillary region of HTH']}.items()}); W = {}
    for k, L in sorted(spis.items()):
        if k not in REJ or not L or k.startswith(('komora-', 'czesc-nad', 'czesc-pod', 'czesc-za', 'torebka-', 'pasma-', 'blaszka-', 'klinek', 'cialo-modz', 'rdzen-przed', 'most', 'srodmozgowie', 'przegroda-pr')): continue
        m = np.isin(E, L); n = m.sum()*O**3
        if n < 15 or n > 14000: continue
        q = np.argwhere(m)*O+M.POCZ-M.AC; s = q.mean(0); W[k] = [[round(float(x), 1) for x in s]]
        for os, (a, b) in ((1, (0, 2)), (0, (1, 2))):
            r = (m[:, slab] if os == 1 and m[:, slab].sum() > 60 else m).any(os).astype('f4'); r = np.concatenate([r[1:7][::-1]*0, r]) if os == 1 else r; r = nd.gaussian_filter(np.pad(r, 4), 1.2); c = [x for x in measure.find_contours(r, .5) if len(x) > 8]; c = max(c, key=len); d = 6 if os == 1 else 0; P = sh.Polygon([((x-4-d)*O+M.POCZ[a]-M.AC[a], (y-4)*O+M.POCZ[b]-M.AC[b]) for x, y in c]).buffer(0); P = max(getattr(P, 'geoms', [P]), key=lambda g: g.area).simplify(.5); W[k].append([[round(x, 1), round(y, 1)] for x, y in P.exterior.coords[:-1]])
    for k, (l, x0, z0, ro) in KORA.items():
        s = np.isin(E[:, ys(-12)], M.numery(l)).astype('f4'); xx, zz = np.meshgrid(np.arange(s.shape[0])*O+M.POCZ[0]-M.AC[0], np.arange(s.shape[1])*O+M.POCZ[2]-M.AC[2], indexing='ij'); s *= np.hypot(xx-x0, zz-z0) < ro; c = max(measure.find_contours(nd.gaussian_filter(np.pad(s, 4), 1.3), .5), key=len); P = sh.Polygon([((x-4)*O+M.POCZ[0]-M.AC[0], (y-4)*O+M.POCZ[2]-M.AC[2]) for x, y in c]).buffer(0); P = max(getattr(P, 'geoms', [P]), key=lambda g: g.area).simplify(.35); W[k] = [[x0, -12, z0], [[round(x, 1), round(y, 1)] for x, y in P.exterior.coords[:-1]], []]
    (TU/'plytki/wolumen/kotwice.js').write_text(NAGL+'// identyfikator: [środek [x, y, z], obrys od tyłu [[x, z]…], obrys z boku [[y, z]…]] w mm od spoidła przedniego; y rośnie do przodu\nexport default {\n'+''.join(f'  {json.dumps(k)}: {json.dumps(v, separators=(",", ":"))},\n' for k, v in W.items())+'};\n'); print(f'  kotwice: {len(W)}: {" ".join(W)}')
KORA = {'pierwotna-kora-ruchowa': ('precentral gyrus', 38, 66, 15), 'zakret-przedsrodkowy': ('precentral gyrus', 38, 66, 15), 'kora-mozgu': ('superior frontal gyrus', 20, 73, 13), 'plat-czolowy': ('superior frontal gyrus', 20, 73, 13), 'kora-przedruchowa': ('superior frontal gyrus', 24, 72, 11)}      # zakręt na płaszczyźnie cięcia: środek x, z i promień wycinka (mm)
NAGL = '// Zrobione przez malarz/drogi.py – nie poprawiać ręcznie (Allen Human Reference Atlas – 3D, CC BY 4.0).\n'
def sylwetka(b, g, sk):
    """zarys ryciny w mm (u, z) – poza nim najchętniej stają nazwy"""
    from PIL import Image; from skimage import measure; import shapely as sh
    a = np.asarray(Image.open(io.BytesIO(b.getvalue())).convert('RGBA'), 'f4')[..., 3]/255; k = 4; a = np.pad((a[::k, ::k] > .7).astype('f4'), 2); s = (g[2]-g[0])/((a.shape[1]-4))/sk; W = []
    for c in measure.find_contours(gauss(a, 2), .5):
        P = sh.Polygon([(g[0]/sk+(x-2)*s, -g[1]/sk-(y-2)*s) for y, x in c]).buffer(0).simplify(1.) if len(c) > 20 else None
        for q in getattr(P, 'geoms', [P]) if P else []:
            if q.area > 60: W.append([[round(x), round(y)] for x, y in q.exterior.coords[:-1]])
    return W
def zapisz(id_, g, sk, b):
    (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/drogi.py – nie poprawiać ręcznie (Allen Human Reference Atlas – 3D, CC BY 4.0; rdzeń kręgowy dorysowany).\nexport default {{ id: {json.dumps(id_)}, zdjecie: {{ g: {json.dumps(g)} }}, bezOdbicia: 1, mm: {sk}, sylw: {json.dumps(sylwetka(b, g, sk), separators=(",", ":"))}, pole: {json.dumps(g)}, drogi: {{}}, pola: [] }};\n')
    S_ = TU/'podklady/spis.json'; J = json.loads(S_.read_text()); J[id_] = dict(skrot='wolumen', g=g, kb=round(len(b.getvalue())/1024, 1)); S_.write_text('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(J[k], separators=(',', ':'), ensure_ascii=False) for k in sorted(J))+'\n}\n')
INNE = {'mozgowie-z-boku': bok, 'pien-z-boku': pien_bok, 'kotwice': kotwice}
if __name__ == '__main__':
    for x in sys.argv[1:] or [*OBR, *INNE]: INNE[x]() if x in INNE else zrob(x)
