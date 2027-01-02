#!/usr/bin/env python3
"""Podkłady schematów połączeń: mózgowie od tyłu (półkule przecięte czołowo, przed nimi cały pień bez móżdżku) i sam pień od tyłu – z tego samego wolumenu co przekroje (Allen Human Reference Atlas – 3D, CC BY 4.0).
Rdzenia kręgowego w wolumenie nie ma: dolny koniec pnia jest przedłużony własnym kształtem. Układ mm: x od linii pośrodkowej, y do przodu, z w górę od spoidła przedniego – ten sam, w którym rdzen/kotwice.js podaje miejsca struktur.
  python3 malarz/drogi.py [mozgowie-od-tylu pien-od-tylu]"""
import io, json, sys, time
import numpy as np
from scipy import ndimage as nd
from z_wolumenu import TU, M, MT, malarz
from malarz import gauss, mieszaj, rgb
# id: okno [od lewej, z dołu, do prawej, do góry] w mm rzutu, mm na piksel, jednostek na mm; y – płaszczyzna cięcia półkul (99: bez półkul), wzg – wzgórza w całości, mozg – móżdżek ucięty na tej płaszczyźnie, dol – dolny koniec rdzenia
OBR = {'mozgowie-od-tylu': dict(okno=(-73, -112, 73, 89), mm=.19, sk=3.2, y=-12, wzg=0, dol=-108), 'pien-od-tylu': dict(okno=(-34, -90, 34, 28), mm=.098, sk=6, y=99, wzg=1, dol=-88),
       'mozgowie-od-tylu-mozdzek': dict(okno=(-73, -92, 73, 89), mm=.18, sk=3.2, y=-12, wzg=0, mozg=-57, dol=-89), 'mozdzek-od-tylu': dict(okno=(-58, -92, 58, 28), mm=.13, sk=5, y=99, wzg=1, mozg=-57, dol=-89),
       'polkula-od-tylu': dict(okno=(-70, -36, 24, 89), mm=.125, sk=5, y=-12, wzg=0, dol=-200, zanik=1), 'polkula-wzgorze': dict(okno=(-70, -36, 24, 89), mm=.125, sk=5, y=-22.5, wzg=0, dol=-200, zanik=1),
       'mozgowie-z-gory': dict(okno=(-66, -109, 66, 16), mm=.15, sk=4, os='z', z=2, y=13), 'polkula-z-boku': dict(okno=(-74, -64, 110, 88), mm=.19, sk=3.2, os='x')}
PIEN = ['pretectal region', 'midbrain tegmentum', 'red nucleus', 'substantia nigra', 'superior colliculus', 'inferior colliculus', 'cerebral peduncle (crus cerebri)', 'superior cerebellar peduncle (brachium conjunctivum)', 'basilar part of pons', 'pontine tegmentum', 'pyramidal part of medulla oblongata', 'tegmentum of medulla oblongata', 'inferior olive', 'inferior cerebellar peduncle', 'middle cerebellar peduncle', 'central canal of medulla oblongata']
MOZDZEK = ['cerebellar vermis', 'cerebellar deep nuclei', 'white matter of hindbrain', 'paravermis of cerebellum', 'lateral hemisphere of cerebellum']
KOMORY = ['anterior horn of lateral ventricle', 'body of lateral ventricle', 'posterior horn of lateral ventricle', 'inferior horn of lateral ventricle', 'atrium of lateral ventricle', 'third ventricle', 'cerebral aqueduct', 'fourth ventricle']
WZG = ['thalamus', 'pulvinar of thalamus', 'lateral posterior nucleus of thalamus', 'mediodorsal nucleus of thalamus', 'lateral dorsal nucleus of thalamus', 'dorsal lateral geniculate nucleus', 'medial geniculate nuclei', 'habenular nuclei', 'pineal body', 'ventral posterior lateral nucleus', 'midline nuclear complex', 'centromedian nucleus of thalamus', 'parafascicular nucleus of thalamus']
def zrob(id_):
    """pierwsza powierzchnia wolumenu widziana od tyłu, z góry (os='z') albo z lewego boku (os='x')"""
    t0 = time.time(); o_ = OBR[id_]; u0, z0, u1, z1 = o_['okno']; mm, sk, os = o_['mm'], o_['sk'], o_.get('os', 'y'); O = M.OCZKO; rng = np.random.default_rng(4); E = M._w()['E']; nr = lambda L: M.numery(*L); iy = lambda y: int(np.clip(round((y+M.AC[1]-M.POCZ[1])/O), 0, E.shape[1])); yc = iy(o_.get('y', 99)); lustro = os != 'x'; X1 = max(abs(u0), abs(u1)) if lustro else 0
    pien = np.isin(E, nr(PIEN)); moz = np.isin(E, nr(MOZDZEK)); cale = (E > 0) & ~np.isin(E, nr(KOMORY)) & ~moz & ~pien; kora_m = np.zeros_like(pien)
    if os == 'y':
        cale[:, :yc] = False
        if o_['wzg']: cale |= np.isin(E, nr(WZG))
        if o_.get('mozg'): m_ = moz.copy(); m_[:, :iy(o_['mozg'])] = False; gx_, _, gz_ = np.ogrid[:E.shape[0], :1, :E.shape[2]]; m_ &= gz_*O+M.POCZ[2]-M.AC[2] < -21+.32*(gx_*O); moz = m_; cale |= m_      # górna część robaka zdjęta, żeby było widać pokrywę i skrzyżowanie konarów górnych
    elif os == 'z': cale |= moz; iz = int(round((o_['z']+M.AC[2]-M.POCZ[2])/O)); cale[:, :, iz:] = False; pien = pien.copy(); pien[:, :, iz:] = False; cale[:, yc:] = False
    else: cale |= moz
    # wszystko w układzie: w poprzek rysunku, w głąb (od patrzącego), do góry
    P0 = M.POCZ-M.AC; uk = {'y': lambda A: A, 'z': lambda A: A[:, :, ::-1].transpose(0, 2, 1), 'x': lambda A: A[::-1, ::-1].transpose(1, 0, 2)}[os]; Eo, occ, po = uk(E), uk(pien | cale), uk(pien if os != 'x' else pien & False); hk, vk = {'y': (P0[0], P0[2]), 'z': (P0[0], P0[1]), 'x': (-(P0[1]+(E.shape[1]-1)*O), P0[2])}[os]
    dc = {'y': yc, 'z': E.shape[2]-(iz if os == 'z' else 0), 'x': 9999}[os]; md = ('reflect' if lustro else 'constant', 'constant', 'constant'); f = nd.gaussian_filter(occ.astype('f4'), 1., mode=md); fp = nd.gaussian_filter(po.astype('f4'), 1., mode=md)
    Wp, H = int((X1 if lustro else u1-u0)/mm), int((z1-z0)/mm); xx = (np.arange(Wp)+.5)*mm+(0 if lustro else u0); zz = z1-(np.arange(H)+.5)*mm; IX, IZ = np.meshgrid((xx-hk)/O, (zz-vk)/O)
    gl = np.full((H, Wp), -1., 'f4'); pop = np.zeros((H, Wp), 'f4'); cz = np.zeros((H, Wp), bool)
    for j in range(Eo.shape[1]):
        w = nd.map_coordinates(f[:, j], [IX, IZ], order=1, mode='constant')
        if j == dc: cz = (gl < 0) & (w > .5)                                 # to, co leży na płaszczyźnie cięcia
        n = (gl < 0) & (w > .5); gl[n] = (j-(w-.5)/np.maximum(w-pop, 1e-3))[n]; pop = w
        if (gl >= 0).all(): break
    a = gl >= 0; ciete = cz & (gl > dc-1.6) & a
    if o_.get('mozg'): dm = iy(o_['mozg']); ciete |= a & (np.abs(gl-dm) < 1.3) & (nd.map_coordinates(uk(moz).astype('f4'), [IX, np.full_like(IX, dm+2), IZ], order=0) > 0)
    Y = np.where(a, gl*O, np.nan)
    ij = [np.clip(np.rint(IX).astype(int), 0, Eo.shape[0]-1), np.clip(np.rint(np.where(a, gl, 0)+np.where(ciete, 1.5, 2)).astype(int), 0, Eo.shape[1]-1), np.clip(np.rint(IZ).astype(int), 0, Eo.shape[2]-1)]; lab = Eo[tuple(ij)]; pus = a & (lab == 0); ix = nd.distance_transform_edt(~a | pus, return_indices=True)[1]; lab = lab[tuple(ix)]; jp = a & ~ciete & (nd.map_coordinates(fp, [IX, np.where(a, gl+1, 0), IZ], order=1) > .3)
    # rdzeń: dolny koniec pnia przedłużony łagodnie zwężającym się walcem
    if os == 'y' and z0 < -66:
        zk = -62.; w0 = float((a & (np.abs(zz[:, None]-zk) < .3)).sum(1).max())*mm; yt = np.nanmedian(np.where((np.abs(zz[:, None]+57) < .5) & (xx[None] < 3), Y, np.nan)); r = np.interp(zz, [-120, -100, -86, -72, zk], [6.1, 6.3, 6.5, 6., w0]); rd = (zz[:, None] < zk+9) & (zz[:, None] > o_['dol']); q = xx[None]/r[:, None]; cyl = yt+4.6*(1-np.sqrt(np.clip(1-q*q, 0, 1)))+.9*np.exp(-(xx[None]/.8)**2); mr = rd & (q < 1); t = np.clip((zk+9-zz[:, None])/9, 0, 1); t = t*t*(3-2*t); pod = zz[:, None] < zk
        obcy = a & np.isin(lab, nr(MOZDZEK)); Y = np.where(mr & ~obcy, np.where(a & ~np.isnan(Y), Y*(1-t)+cyl*t, cyl), np.where(pod & ~obcy, np.nan, Y)); a = np.where(pod, mr | obcy, a); mr &= a & ~obcy; jp |= mr; jp &= ~obcy; ciete &= ~mr
    lu = (lambda A: np.concatenate([A[:, ::-1], A], 1)) if lustro else (lambda A: A); a, ciete, jp, lab, Y = map(lu, (a, ciete, jp, lab, Y))
    if lustro: k0, k1 = int(round((u0+X1)/mm)), int(round((u1+X1)/mm)); a, ciete, jp, lab, Y = (A[:, k0:k1] for A in (a, ciete, jp, lab, Y))
    H, W = a.shape; Y = np.where(a, Y, np.nanmax(Y)); d = np.where(a, Y-np.nanmin(np.where(a, Y, np.inf)), 0)
    T = MT.tabela(); T0 = np.zeros((256, 3), 'f4')+rgb('#C3A18F')
    for k, (r_, b) in T.items(): T0[k] = b
    B = np.stack([gauss(T0[lab][..., i]*a, .5/mm) for i in range(3)], -1)/np.maximum(gauss(a.astype('f4'), .5/mm), .02)[..., None]; biala = np.isin(lab, [k for k, (r_, _) in T.items() if r_ in ('biala', 'zbita', 'mieszana')]) & ciete | jp; kora = np.isin(lab, M.numery('kora')) & ~jp
    pw = gauss((a & ~ciete).astype('f4'), .5/mm); mz = np.isin(lab, nr(MOZDZEK)) & ~ciete; B = mieszaj(B, np.where(jp[..., None], rgb('#DCC5B1'), np.where(mz[..., None], rgb('#C99F8E'), np.where((kora | (os == 'x'))[..., None], rgb('#CDA596'), B))), pw)
    sz = lambda w: (lambda q: (q-q.mean())/q.std())(gauss(rng.standard_normal((H, W)).astype('f4'), w/mm/2.2)); g = gauss(biala.astype('f4'), 3/mm); gy, gx = np.gradient(g); n = np.maximum(np.hypot(gx, gy), 1e-7); C, S = gauss((gx*gx-gy*gy)/n**2, 2/mm), gauss(2*gx*gy/n**2, 2/mm); kt = np.where(jp, np.pi/2, np.arctan2(S, C)/2+np.pi/2); wl = malarz._smugi(sz(.25), np.cos(kt).astype('f4'), np.sin(kt).astype('f4'), 26, 4/mm/26); wl = (wl-wl.mean())/wl.std()
    B = B*(1+.013*sz(3)+.012*sz(.3)+.024*wl*biala)[..., None]
    h = -gauss(np.where(a, d, d[a].max()), .5/mm); gy, gx = np.gradient(h/mm); L = np.array([-.42, -.62, .66]); L /= np.linalg.norm(L); nn = 1/np.sqrt(gx*gx+gy*gy+1); dif = (-gx*L[0]-gy*L[1]+L[2])*nn/L[2]; ao = sum(wa*np.clip((gauss(-h, s/mm)*-1-h)/(s*.55), -.4, 1.6) for s, wa in ((1.4, .35), (4, .4), (10, .25))); s_ = np.where(ciete, .25, 1.)
    B = B*np.clip(1+.62*s_*(np.clip(dif, .15, 1.5)-1), .2, 1.25)[..., None]*(1-.42*np.clip(ao, 0, 1.2)*np.where(ciete, .8, 1))[..., None]
    if ciete.any(): dcz = float(np.median(d[ciete & ~mz])); gleb = np.clip((d-dcz-5)/16, 0, 1)*(~jp)*(os != 'y' or o_['wzg'] == 0)*(1 if os != 'z' else .8); B = B*(1-.45*gleb)[..., None]
    gr = gauss(ciete.astype('f4'), 1.2); B = mieszaj(B, rgb('#7E5044'), .4*np.exp(-((gr-.5)/.22)**2)*a*(1-np.clip(gauss(kora.astype('f4'), 1.5)*1.6, 0, .92)))
    pel = nd.binary_fill_holes(a); al = np.clip((gauss(pel.astype('f4'), 2.)-.5)*2.2+.5, 0, 1); B = mieszaj(B, rgb('#4A3431'), gauss((pel & ~a).astype('f4'), 1.))
    if os == 'y': al = al*np.clip((zz[:, None]-o_['dol'])/6, 0, 1)
    if o_.get('zanik'): uu = u0+(np.arange(W)+.5)*mm; al = al*np.clip((u1-uu)/7, 0, 1)[None]*np.clip((zz-z0)/7, 0, 1)[:, None]
    mar = 9/sk; z = dict(px=1/mm/sk, granice=[(u0-mar)*sk, -(z1+mar)*sk, (u1+mar)*sk, -(z0-mar)*sk], cien=0 if o_.get('zanik') else 1, brzeg=.6, mokre=0, naczynka=0, okno=None); ob = malarz.Obraz(z); o = int(round(mar/mm)); sl = (slice(o, o+H), slice(o, o+W)); hh, ww = ob.a[sl].shape; ob.kol[sl] = B[:hh, :ww]; ob.a[sl] = al[:hh, :ww]
    I = ob.gotowe(z); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); g = [round(x, 1) for x in z['granice']]; zapisz(id_, g, sk, b); print(f'  {id_}: {I.size}, {len(b.getvalue())/1024:.0f} KB, {time.time()-t0:.0f} s', flush=True)
def bok(id_='mozgowie-z-boku'):
    """mózgowie przecięte pośrodku (malarz/posrodkowy.py, z drzewem życia) z dorysowanym początkiem rdzenia: te same miejsca, co na rycinie od tyłu, widziane z boku"""
    from PIL import Image
    t0 = time.time(); J = json.loads((TU/'podklady/spis.json').read_text()); g = J['mozgowie-posrodkowe-drzewo']['g']; I = Image.open(TU/'podklady/mozgowie-posrodkowe-drzewo.webp').convert('RGBA'); px = I.width/(g[2]-g[0])*1.2; A = np.asarray(I, 'f4')/255; dol = -108; H = int((g[1]/-1.2-dol+3)*px); A = np.pad(A, ((0, max(0, H-A.shape[0])), (0, 0), (0, 0)))[:H]; H, W = A.shape[:2]; rng = np.random.default_rng(4)
    u, z = np.meshgrid(g[0]/1.2+(np.arange(W)+.5)/px, -g[1]/1.2-(np.arange(H)+.5)/px); zo = np.array([-120, -108, -92, -78, -66, -58]); uo = np.array([51.5, 51.6, 51.3, 50, 47.3, 44.6]); c = np.interp(z, zo, uo); c = gauss(c.astype('f4'), 3*px); r = np.interp(z, [-108, -80, -66], [4.9, 5., 5.]); q = (u-c)/r*np.cos(np.arctan(np.gradient(c, axis=0)*-1)); m = (z < -63) & (z > dol) & (np.abs(q) < 1); mk = np.clip((1-np.abs(q))*r*px/1.6, 0, 1)*np.clip((-63-z)/3, 0, 1)*np.clip((z-dol)/6, 0, 1)*(z < -63)
    n = lambda w: (lambda k: (k-k.mean())/k.std())(gauss(rng.standard_normal((H, W)).astype('f4'), w*px/2.2)); k = np.gradient(c, axis=0); wl = malarz._smugi(n(.25), (k/np.hypot(k, 1)).astype('f4'), (1/np.hypot(k, 1)).astype('f4'), 26, 4*px/26); wl = (wl-wl.mean())/wl.std()
    B = rgb('#D9CBB9')*(1+.03*wl+.012*n(2))[..., None]; B = mieszaj(B, rgb('#C9AC98'), .55*np.exp(-(q/.42)**4)); B = mieszaj(B, rgb('#7E5F55'), .75*np.exp(-((q-.03)/.05)**2)); B = mieszaj(B, rgb('#8D6E5E'), np.clip((np.abs(q)-.86)/.14, 0, 1)*.8)
    al = A[..., 3:]; k = mk[..., None]; a2 = k+al*(1-k); C = (B*k+A[..., :3]*al*(1-k))/np.maximum(a2, 1e-4); I = Image.fromarray((np.clip(np.concatenate([C, a2], -1), 0, 1)*255).astype('u1')); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue()); sk = 3.2; g = [round(x, 1) for x in (g[0]/1.2*sk, g[1]/1.2*sk, g[2]/1.2*sk, (g[1]/1.2+H/px)*sk)]; zapisz(id_, g, sk, b); print(f'  {id_}: {I.size}, {len(b.getvalue())/1024:.0f} KB, {time.time()-t0:.0f} s')
WYCINKI = {'pien-z-boku': ([-37, -71, 73, 43], .105, 6), 'limbiczny-z-boku': ([-52, -62, 66, 60], .115, 6), 'mozdzek-z-boku': ([6, -80, 100, 20], .098, 6)}
def pien_bok(id_='pien-z-boku'):
    """zbliżenie: pień i międzymózgowie na przekroju pośrodkowym (wycinek tej samej ryciny, malowany osobno, żeby był ostry)"""
    import posrodkowy as P
    P.OBR[id_] = WYCINKI[id_]; P.zrob(id_); J = json.loads((TU/'podklady/spis.json').read_text()); g = J[id_]['g']; zapisz(id_, g, 6, io.BytesIO((TU/'podklady'/f'{id_}.webp').read_bytes()))
def kotwice():
    """środki (mm) i obrysy rzutów (od tyłu: x, z; z boku: y, z) struktur, które są w wolumenie – plytki/wolumen/kotwice.js; resztę podaje ręcznie rdzen/plansze.js"""
    from skimage import measure; import shapely as sh; from z_wolumenu import POLA, CZESCI, REJ, ident
    # od tyłu półkule widać na płaszczyźnie cięcia, więc to, co przez nią przechodzi, ma obrys z cienkiego plastra, a reszta – z rzutu całości
    E = M._w()['E']; O = M.OCZKO; ys = lambda y: int(round((y+M.AC[1]-M.POCZ[1])/O)); slab = slice(ys(-15), ys(-8)); spis = {ident(k): M.numery(*v) for k, v in POLA.items() if ident(k)}; spis.update({k: M.numery(*e) for k, e in CZESCI.items() if k in REJ and all(x in M._numery() for x in e)}); spis.update({k: M.numery(*e) for k, e in {'prazkowie': ['head of caudate', 'body of caudate', 'putamen'], 'skorupa': ['putamen'], 'jadro-czerwienne': ['red nucleus'], 'istota-czarna': ['substantia nigra'], 'jadro-oliwki': ['inferior olive'], 'jadra-mozdzku': ['cerebellar deep nuclei'], 'galka-blada': ['external segment of globus pallidus', 'internal segment of globus pallidus'], 'odnogi-mozgu': ['cerebral peduncle (crus cerebri)'], 'jadra-uzdeczki': ['habenular nuclei'], 'wzgorze': WZG[:1]+[x for x in WZG if x not in WZG[:1]+['pineal body', 'dorsal lateral geniculate nucleus', 'medial geniculate nuclei', 'habenular nuclei']]+['anterior nuclear complex of thalamus', 'ventral anterior nucleus of thalamus', 'ventral lateral nucleus of thalamus', 'ventral posterior medial nucleus'], 'podwzgorze': ['hypothalamus', 'preoptic region of HTH', 'supraoptic region of HTH', 'tuberal region of HTH', 'mammillary region of HTH']}.items()}); W = {}
    RZ = {'t': (1, (0, 2), slice(ys(-15), ys(-8))), 'w': (1, (0, 2), slice(ys(-26), ys(-19))), 'b': (0, (1, 2), None), 'g': (2, (0, 1), slice(int((0+M.AC[2]-M.POCZ[2])/O), int((5+M.AC[2]-M.POCZ[2])/O)))}
    def obrys(m, rz, tol=.5):
        os, (a, b), pl = RZ[rz]; s = m if pl is None else m[tuple(pl if i == os else slice(None) for i in range(3))]; r = (s if s.sum() > 60 else m).any(os).astype('f4'); d = 0
        if a == 0: r = np.concatenate([np.zeros((6, r.shape[1]), 'f4'), r]); d = 6
        r = nd.gaussian_filter(np.pad(r, 4), 1.2); c = [x for x in measure.find_contours(r, .5) if len(x) > 8]
        if not c: return []
        P = sh.Polygon([((x-4-d)*O+M.POCZ[a]-M.AC[a], (y-4)*O+M.POCZ[b]-M.AC[b]) for x, y in max(c, key=len)]).buffer(0); return zpisz(P, tol)
    def zpisz(P, tol=.5): P = max(getattr(P, 'geoms', [P]), key=lambda g: g.area).simplify(tol); return [[round(x, 1), round(y, 1)] for x, y in P.exterior.coords[:-1]]
    for k, L in sorted(spis.items()):
        if k not in REJ or not L or k.startswith(('komora-', 'czesc-nad', 'czesc-pod', 'czesc-za', 'torebka-', 'pasma-', 'blaszka-', 'klinek', 'cialo-modz', 'rdzen-przed', 'most', 'srodmozgowie', 'przegroda-pr')): continue
        m = np.isin(E, L); n = m.sum()*O**3
        if n < 15 or n > 14000: continue
        q = np.argwhere(m)*O+M.POCZ-M.AC; s = q.mean(0); W[k] = {'s': [round(float(x), 1) for x in s], 't': obrys(m, 't'), 'b': obrys(m, 'b')}
        if s[2] > -22: W[k]['g'] = obrys(m, 'g', .6)
        if k in ('wzgorze', 'galka-blada', 'skorupa', 'jadro-ogoniaste') or k.startswith(('jadr', 'podusz', 'cialo-kol')) and 'ciala-migdal' not in k: W[k]['w'] = obrys(m, 'w')
    # zakręty na płaszczyźnie cięcia (t, w) i na powierzchni półkuli z boku (l) oraz przyśrodkowej (b)
    siat = lambda a, b: np.meshgrid(np.arange(E.shape[a])*O+M.POCZ[a]-M.AC[a], np.arange(E.shape[b])*O+M.POCZ[b]-M.AC[b], indexing='ij')
    def plat(s, a, b, tol=.5):
        c = measure.find_contours(nd.gaussian_filter(np.pad(s.astype('f4'), 4), 1.4), .5)
        return zpisz(sh.Polygon([((x-4)*O+M.POCZ[a]-M.AC[a], (y-4)*O+M.POCZ[b]-M.AC[b]) for x, y in max(c, key=len)]).buffer(0), tol) if c else []
    pw = np.zeros(E.shape[1:], E.dtype)
    for i in range(E.shape[0]-1, -1, -1): pw = np.where(pw == 0, E[i], pw)       # to, co widać z boku
    for k, L in KORA.items():
        W.setdefault(k, {'s': [0, 0, 0]})
        for rz, (l, u_, v_, ro) in L.items():
            nr_ = M.numery(*l.split(' + '))
            if rz in 'tw': y_ = -12 if rz == 't' else -22.5; xx, zz = siat(0, 2); W[k][rz] = plat(np.isin(E[:, ys(y_)], nr_) & (np.hypot(xx-u_, zz-v_) < ro), 0, 2); W[k]['s'+rz] = [u_, y_, v_]
            elif rz == 'g': xx, yy = siat(0, 1); W[k]['g'] = plat(np.isin(E[:, :, int((2+M.AC[2]-M.POCZ[2])/O)], nr_) & (np.hypot(xx-u_, yy-v_) < ro), 0, 1); W[k]['sg'] = [u_, v_, 2]
            else: yy, zz = siat(1, 2); W[k][rz] = plat(np.isin(pw if rz == 'l' else E[3], nr_) & (np.hypot(yy-u_, zz-v_) < ro), 1, 2, .8); W[k]['s'+rz] = [52 if rz == 'l' else 5, u_, v_]
    (TU/'plytki/wolumen/kotwice.js').write_text(NAGL+'// identyfikator: s – środek [x, y, z]; obrysy: t – od tyłu na płaszczyźnie y = −12 [[x, z]…], w – na y = −22 (wzgórze), b – z boku (przyśrodkowo) [[y, z]…], l – na bocznej powierzchni półkuli, g – z góry [[x, y]…]; mm od spoidła przedniego, y rośnie do przodu; st, sw, sb, sl, sg – środek zakrętu w tym rzucie\nexport default {\n'+''.join(f'  {json.dumps(k)}: {json.dumps(v, separators=(",", ":"))},\n' for k, v in W.items())+'};\n'); print(f'  kotwice: {len(W)}: {" ".join(W)}')
_F, _P, _O = 'superior frontal gyrus + middle frontal gyrus', 'supraparietal lobule + supramarginal gyrus + angular gyrus', 'cuneus + lingual gyrus + occipital pole'
KORA = {'pierwotna-kora-ruchowa': {'t': ('precentral gyrus', 38, 66, 15), 'l': ('precentral gyrus', -12, 52, 17), 'w': ('precentral gyrus', 28, 76, 14)}, 'kora-przedruchowa': {'t': ('superior frontal gyrus', 24, 72, 11), 'l': (_F, 8, 58, 14)}, 'plat-czolowy': {'t': ('superior frontal gyrus', 20, 73, 13), 'l': (_F, 38, 38, 15), 'b': ('superior frontal gyrus + paracingulate gyrus', 40, 40, 14)},
        'kora-czuciowa': {'w': ('postcentral gyrus', 48, 58, 16), 'l': ('postcentral gyrus', -30, 52, 17), 't': ('postcentral gyrus', 58, 36, 14)}, 'kora-sluchowa': {'w': ("transverse temporal gyrus (Heschl's gyrus) + superior temporal gyrus", 50, 12, 13), 'l': ('superior temporal gyrus', -24, 6, 11), 'g': ("transverse temporal gyrus (Heschl's gyrus) + superior temporal gyrus", 52, -24, 13), 't': ("transverse temporal gyrus (Heschl's gyrus) + superior temporal gyrus", 55, 6, 12)},
        'kora-wzrokowa': {'g': (_O, 8, -88, 16), 'l': ('occipital pole + superior occipital gyrus + inferior occipital gyrus', -98, 6, 13), 'b': (_O, -84, 8, 16)}, 'plat-ciemieniowy': {'l': (_P, -60, 46, 15)}, 'zakret-obreczy': {'b': ('cingulate gyrus, rostral (anterior) part + cingulate gyrus, caudal (posterior) part', 0, 20, 90)}, 'plat-skroniowy': {'l': ('middle temporal gyrus + superior temporal gyrus', 2, -16, 14), 't': ('middle temporal gyrus + inferior temporal gyrus', 58, -20, 13)}, 'plat-potyliczny': {'l': ('superior occipital gyrus + inferior occipital gyrus', -88, 22, 13)},
        'kora-mozgu': {'t': ('superior frontal gyrus', 20, 73, 13), 'l': (_F, 24, 50, 15), 'b': ('superior frontal gyrus', 34, 60, 13), 'w': ('superior frontal gyrus + precentral gyrus', 20, 76, 13)}}
KORA['zakret-przedsrodkowy'] = KORA['kora-ruchowa'] = KORA['pierwotna-kora-ruchowa']; KORA['zakret-zasrodkowy'] = KORA['kora-czuciowa']; KORA['pole-prazkowe'] = KORA['kora-wzrokowa']      # zakręt w rzucie: etykiety wolumenu, środek i promień wycinka (mm)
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
INNE = {'mozgowie-z-boku': bok, **{k: (lambda k=k: pien_bok(k)) for k in WYCINKI}, 'kotwice': kotwice}
if __name__ == '__main__':
    for x in sys.argv[1:] or [*OBR, *INNE]: INNE[x]() if x in INNE else zrob(x)
