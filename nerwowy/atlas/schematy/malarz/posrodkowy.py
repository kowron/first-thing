#!/usr/bin/env python3
"""Mózgowie przecięte pośrodku: cięcie (ciało modzelowate, międzymózgowie, pień, robak) i widziana za nim przyśrodkowa powierzchnia półkuli – z tego samego wolumenu co przekroje (malarz/z_wolumenu.py). Drzewo życia w móżdżku domalowuje plytki/mozgowie-posrodkowe.js.
  python3 malarz/posrodkowy.py"""
import io, json, re, sys, time
import numpy as np
from scipy import ndimage as nd
from z_wolumenu import TU, M, MT, CZESCI, REJ, ident, POLA, malarz, sh
from malarz import gauss, mieszaj, rgb
OBR = {'mozgowie-posrodkowe': ([-80, -80, 112, 90], .175, 1.2), 'miedzymozgowie-posrodkowe': ([-24, -34, 46, 26], .066, 3.2)}      # okno: [przód (−y), dół, tył, góra] w mm od spoidła przedniego; mm na piksel; jednostek na mm
def zrob(id_):
    t0 = time.time(); (a0, z0, a1, z1), mm, sk = OBR[id_]; E = M._w()['E']; O = M.OCZKO; W, H = int((a1-a0)/mm), int((z1-z0)/mm); rng = np.random.default_rng(4)
    # pierwsza struktura za płaszczyzną pośrodkową: wygładzona zajętość, więc powierzchnia nie ma schodków
    zaj = E[:100] > 0; kom = np.isin(E[:100], M.numery('komora boczna', 'third ventricle', 'cerebral aqueduct', 'fourth ventricle')); zaj = zaj & ~kom; f = nd.gaussian_filter(np.concatenate([zaj[6:0:-1], zaj]).astype('f4'), (1., 1.1, 1.1))[6:]
    Y = (np.arange(W)*mm+a0); Z = (z1-np.arange(H)*mm); iy = ((-Y+M.AC[1])-M.POCZ[1])/O; iz = ((Z+M.AC[2])-M.POCZ[2])/O; IY, IZ = np.meshgrid(iy, iz); gl = np.full((H, W), 99., 'f4'); pop = nd.map_coordinates(f[1], [IZ*0+IY, IZ], order=1)
    for x in range(1, 100):
        w = nd.map_coordinates(f[x], [IY, IZ], order=1); n = (gl > 98) & (w > .5); gl[n] = np.clip(x-np.where(x > 1, (w-.5)/np.maximum(w-pop, 1e-3), 1), 0, 99)[n]; pop = w
    a = gl < 98; d = np.where(a, gl*O, 0); ciete = d < .9; xi = np.clip(np.rint(gl+1.2), 0, 99).astype(int); lab = E[np.where(a, xi, 0), np.clip(np.rint(IY).astype(int), 0, E.shape[1]-1), np.clip(np.rint(IZ).astype(int), 0, E.shape[2]-1)]; pus = a & (lab == 0); ix = nd.distance_transform_edt(~a | pus, return_indices=True)[1]; lab = lab[tuple(ix)]
    # barwy: etykieta → tkanka, miękkie przejścia 0,45 mm
    T = MT.tabela(); T0 = np.zeros((256, 3), 'f4')+rgb('#C3A18F')
    for k, (r, b) in T.items(): T0[k] = b
    B = np.stack([gauss(T0[lab][..., i]*a, .5/mm) for i in range(3)], -1)/np.maximum(gauss(a.astype('f4'), .5/mm), .02)[..., None]; biala = np.isin(lab, [k for k, (r, _) in T.items() if r in ('biala', 'zbita', 'mieszana')]); kora = np.isin(lab, M.numery('kora'))
    pow_ = np.clip((d-.8)/1.2, 0, 1)*a; B = mieszaj(B, np.where(kora[..., None], rgb('#CDA596'), B*1.02), pow_)
    sz = lambda w: (lambda q: (q-q.mean())/q.std())(gauss(rng.standard_normal((H, W)).astype('f4'), w/mm/2.2)); dx, dy = np.ones((H, W), 'f4'), np.zeros((H, W), 'f4'); g = gauss(biala.astype('f4'), 3/mm); gy, gx = np.gradient(g); n = np.maximum(np.hypot(gx, gy), 1e-7); C, S = gauss((gx*gx-gy*gy)/n**2, 2/mm), gauss(2*gx*gy/n**2, 2/mm); kt = np.arctan2(S, C)/2+np.pi/2; wl = malarz._smugi(sz(.25), np.cos(kt).astype('f4'), np.sin(kt).astype('f4'), 26, 4/mm/26); wl = (wl-wl.mean())/wl.std()
    B = B*(1+.013*sz(3)+.012*sz(.3)+.022*wl*biala*(1-pow_))[..., None]
    # światło na powierzchni i cień w bruzdach
    h = -gauss(np.where(a, d, d[a].max()), .35/mm); gy, gx = np.gradient(h/mm); nn = 1/np.sqrt(gx*gx+gy*gy+1); L = np.array([-.42, -.62, .66]); L /= np.linalg.norm(L); dif = (-gx*L[0]-gy*L[1]+L[2])*nn/L[2]; dif = 1+(dif-1)*np.clip(d/1.2, .15, 1); ao = sum(wa*np.clip((gauss(-h, s/mm)*-1-h)/(s*.55), -.4, 1.6) for s, wa in ((1.4, .35), (4, .4), (10, .25)))
    B = B*np.clip(1+.62*(np.clip(dif, .15, 1.5)-1), .2, 1.25)[..., None]*(1-.42*np.clip(ao, 0, 1.2)[..., None]); gleb = np.clip((d-9)/16, 0, 1); B = B*(1-.45*gleb)[..., None]; Hv = L+[0, 0, 1]; Hv /= np.linalg.norm(Hv); zy, zx = np.gradient(gauss(rng.standard_normal((H, W)).astype('f4'), 1.)); sp = np.clip(((-gx+zx)*Hv[0]+(-gy+zy)*Hv[1]+Hv[2])/np.sqrt((gx-zx)**2+(gy-zy)**2+1), 0, 1)**40; B = B+.10*(sp*pow_)[..., None]
    # brzeg cięcia: cienka ciemniejsza linia tam, gdzie płaszczyzna cięcia przechodzi w powierzchnię w głębi
    gr = gauss((ciete & a).astype('f4'), 1.2); lin = np.exp(-((gr-.5)/.22)**2)*a*(1-np.clip(gauss(kora.astype('f4'), 1.5)*1.6, 0, .92)); B = mieszaj(B, rgb('#7E5044'), .42*lin)
    al = np.clip((gauss(nd.binary_fill_holes(a).astype('f4'), 2.)-.5)*2.2+.5, 0, 1); dz = nd.binary_fill_holes(a) & ~a; B = mieszaj(B, rgb('#3B2826'), gauss(dz.astype('f4'), 1.))
    mar = 9/sk; z = dict(px=1/mm/sk, granice=[(a0-mar)*sk, -(z1+mar)*sk, (a1+mar)*sk, -(z0-mar-4/sk)*sk], cien=1, brzeg=.6, mokre=0, naczynka=0, okno=None); ob = malarz.Obraz(z); o = int(round(mar/mm)); sl = (slice(o, o+H), slice(o, o+W)); hh, ww = ob.a[sl].shape
    if id_ != 'mozgowie-posrodkowe': z['okno'], z['brzeg'] = 6, 0
    ob.kol[sl] = B[:hh, :ww]; ob.a[sl] = al[:hh, :ww]; I = ob.gotowe(z); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue())
    from skimage import measure; P = {}; spis = {ident(k): M.numery(*v) for k, v in POLA.items() if ident(k)}; spis.update({k: M.numery(*e) for k, e in CZESCI.items() if k in REJ and all(x in M._numery() for x in e)}); spis['mozdzek'] = M.numery('móżdżek', 'white matter of hindbrain'); spis['robak-mozdzku'] = M.numery('cerebellar vermis'); spis['splot-naczyniowkowy-komory-trzeciej'] = []
    for k, L_ in spis.items():
        m = np.isin(lab, L_) & a
        if k not in REJ or m.sum()*mm*mm < 2.5: continue
        K = [sh.Polygon([(a0+(x-1)*mm, z1-(y-1)*mm) for y, x in c]).buffer(0).simplify(.35) for c in measure.find_contours(np.pad(gauss(m.astype('f4'), .5/mm), 1), .5) if len(c) > 10]; K = sorted((y for x in K for y in getattr(x, 'geoms', [x]) if y.area > 2), key=lambda x: -x.area)
        if K: w = sh.maximum_inscribed_circle(K[0]).coords[0]; P[k] = (''.join('M'+'L'.join(f'{round(x*sk)} {round(-y*sk)}' for x, y in q.exterior.coords[:-1])+'Z' for q in K), [round(w[0]*sk), round(-w[1]*sk)])
    g = [round(x, 1) for x in z['granice']]; gran = lambda d: (lambda L: [int(L[:, 0].min()), int(L[:, 1].min()), int(L[:, 0].max()), int(L[:, 1].max())])(np.array([[float(t) for t in q.split()] for q in re.findall(r'-?\d+ -?\d+', d)]))
    (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/posrodkowy.py – nie poprawiać ręcznie (Allen Human Reference Atlas – 3D, CC BY 4.0).\nexport default {{ id: {json.dumps(id_)}, zdjecie: {{ g: {json.dumps(g)} }}, bezOdbicia: 1, pole: {json.dumps([g[0]+9, g[1]+9, g[2]-9, g[3]-13])}, drogi: {{}}, pola: [\n'+''.join(f"  {{ cel: {json.dumps(k)}, w: {json.dumps(w)}, k: {{ g: {json.dumps(gran(d_))}, s: {json.dumps(w)}, d: {json.dumps(d_)} }} }},\n" for k, (d_, w) in P.items())+'] };\n')
    S_ = TU/'podklady/spis.json'; J = json.loads(S_.read_text()); J[id_] = dict(skrot='wolumen', g=g, kb=round(len(b.getvalue())/1024, 1)); S_.write_text('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(J[k], separators=(',', ':'), ensure_ascii=False) for k in sorted(J))+'\n}\n'); print(f'  {id_}: {I.size}, {len(b.getvalue())/1024:.0f} KB, pól {len(P)}: {" ".join(P)}, {time.time()-t0:.0f} s', flush=True)
if __name__ == '__main__':
    for x in sys.argv[1:] or OBR: zrob(x)
