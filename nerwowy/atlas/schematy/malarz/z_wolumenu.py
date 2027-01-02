#!/usr/bin/env python3
"""Podkłady półkul, międzymózgowia i móżdżku ze wspólnego wolumenu mózgowia (Allen Human Reference Atlas – 3D, CC BY 4.0): to samo cięcie i te same barwy co przekroje 3D (narzedzia/mozgowie_tkanka.py).
  python3 malarz/z_wolumenu.py polkule-suteczkowate …    (bez nazw – spis)
Zapisuje podklady/<id>.webp i plytki/wolumen/<id>.js: granice obrazu i pola z identyfikatorami z rejestru. Pola dopisane ręcznie (jądra, których wolumen nie ma) są w plytki/<id>.js. Jednostka rysunku = 1/SK mm, oś x od linii pośrodkowej, y w dół."""
import io, json, re, sys, time, unicodedata
from pathlib import Path
import numpy as np
from scipy import ndimage as nd
from PIL import Image, ImageDraw
import shapely as sh
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU.parent/'narzedzia'), str(TU/'malarz')]
import mozgowie as M, mozgowie_tkanka as MT, malarz

# id: (cięcie, okno [x0, z0, x1, z1] w mm od środka cięcia albo None – cały plaster, mm obrazu na piksel, jednostek na mm)
CIECIA = {
    'polkule-rogi-przednie': (dict(czolowy=17), None, .13, 1.7), 'polkule-skrzyzowanie': (dict(czolowy=1.5), None, .13, 1.7), 'polkule-suteczkowate': (dict(czolowy=-9), None, .13, 1.7), 'polkule-wzgorze': (dict(czolowy=-19), None, .13, 1.7), 'polkule-rog-tylny': (dict(czolowy=-62), None, .12, 1.7),
    'polkule-poziomy-jadra': (dict(poziomy=5), None, .15, 1.4), 'polkule-srodek-polowalny': (dict(poziomy=36), None, .15, 1.4),
    'miedzymozgowie-guz': (dict(czolowy=-4), [-38, -27, 38, 30], .07, 3.2), 'miedzymozgowie-suteczkowate': (dict(czolowy=-9), [-38, -27, 38, 30], .07, 3.2), 'miedzymozgowie-wzgorze': (dict(czolowy=-15), [-38, -27, 38, 30], .07, 3.2), 'miedzymozgowie-tyl': (dict(czolowy=-25), [-42, -27, 42, 32], .078, 2.9), 'miedzymozgowie-przod': (dict(czolowy=3), [-38, -27, 38, 30], .07, 3.2),
    'jadra-poziomo': (dict(poziomy=5), [-52, -38, 52, 42], .095, 2.3), 'hipokamp-przekroj': (dict(czolowy=-24), [-44, -30, -8, 0], .036, 6.6), 'cialo-migdalowate-przekroj': (dict(czolowy=-1), [-44, -36, -4, -2], .038, 6.), 'rog-przedni-przekroj': (dict(czolowy=17), [-36, -14, 36, 36], .066, 3.4), 'rog-tylny-przekroj': (dict(czolowy=-56), [-52, -16, 0, 24], .048, 4.6),
}
# części, których M.POLA nie rozdziela: identyfikator z rejestru → etykiety; pola do dotykania leżą na większych, a na zdjęciu różnią się odcieniem
CZESCI = {'jadra-przednie-wzgorza': ['anterior nuclear complex of thalamus'], 'jadro-przysrodkowe-wzgorza': ['mediodorsal nucleus of thalamus'], 'jadra-posrodkowe-wzgorza': ['midline nuclear complex', 'reuniens nucleus (medioventral nucleus) of thalamus'], 'jadro-brzuszne-przednie': ['ventral anterior nucleus of thalamus'], 'jadro-brzuszne-posrednie': ['ventral lateral nucleus of thalamus'], 'jadro-brzuszne-tylno-boczne': ['ventral posterior lateral nucleus'], 'jadro-brzuszne-tylno-przysrodkowe': ['ventral posterior medial nucleus'], 'poduszka-wzgorza': ['pulvinar of thalamus'], 'jadro-boczne-tylne': ['lateral posterior nucleus of thalamus'], 'jadro-boczne-grzbietowe': ['lateral dorsal nucleus of thalamus'], 'jadro-srodkowo-posrodkowe': ['centromedian nucleus of thalamus'], 'jadra-uzdeczki': ['habenular nuclei'],
    'czesc-guzowa-podwzgorza': ['tuberal region of HTH'], 'czesc-suteczkowa-podwzgorza': ['mammillary region of HTH'], 'czesc-wzrokowa-podwzgorza': ['supraoptic region of HTH', 'preoptic region of HTH'], 'warstwa-niepewna': ['zona incerta'], 'wzgorki-gorne': ['superior colliculus'], 'wzgorki-dolne': ['inferior colliculus'],
    'jadro-boczne-ciala-migdalowatego': ['lateral nucleus'], 'jadra-podstawne-ciala-migdalowatego': ['basolateral nucleus (basal nucleus)', 'basomedial nucleus (accessory basal nucleus)'], 'jadro-srodkowe-ciala-migdalowatego': ['central nuclear group'], 'jadro-korowe-ciala-migdalowatego': ['anterior cortical nucleus', 'posterior cortical nucleus'], 'jadro-przysrodkowe-ciala-migdalowatego': ['medial nucleus'], 'pole-migdalowate-przednie': ['anterior amygdaloid area'],
    'zakret-obreczy': ['cingulate gyrus, rostral (anterior) part', 'cingulate gyrus, caudal (posterior) part'], 'zakret-przyhipokampowy': ['anterior parahippocampal gyrus', 'posterior parahippocampal gyrus'], 'zakret-przedsrodkowy': ['precentral gyrus'], 'zakret-zasrodkowy': ['postcentral gyrus'], 'zakret-czolowy-gorny': ['superior frontal gyrus'], 'zakret-czolowy-srodkowy': ['middle frontal gyrus'], 'zakret-skroniowy-gorny': ['superior temporal gyrus'], 'zakret-skroniowy-srodkowy': ['middle temporal gyrus'], 'zakret-skroniowy-dolny': ['inferior temporal gyrus'], 'zakret-jezykowaty': ['lingual gyrus'], 'klinek': ['cuneus'], 'blaszka-przytwierdzona': ['blaszka przytwierdzona']}
BARWY = {'jadro-brzuszne-przednie': '#B9937F', 'jadro-brzuszne-posrednie': '#CDAA96', 'jadro-brzuszne-tylno-boczne': '#BF9784', 'jadro-brzuszne-tylno-przysrodkowe': '#B0897A', 'jadro-boczne-tylne': '#D2B09D', 'jadro-boczne-ciala-migdalowatego': '#B78F81', 'jadra-podstawne-ciala-migdalowatego': '#C49E8F', 'jadro-srodkowe-ciala-migdalowatego': '#CBA99A', 'jadro-korowe-ciala-migdalowatego': '#BB9588', 'jadro-przysrodkowe-ciala-migdalowatego': '#C7A596', 'czesc-guzowa-podwzgorza': '#C9A797', 'czesc-suteczkowa-podwzgorza': '#BF9A89', 'czesc-wzrokowa-podwzgorza': '#C3A090'}
MT.TKANKI = {**{'_'+k: ('szara', b, CZESCI[k]) for k, b in BARWY.items()}, **MT.TKANKI}
POLA = {k: list(v[0]) for k, v in M.POLA.items()}
slug = lambda t: re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', t.lower().replace('ł', 'l')).encode('ascii', 'ignore').decode()).strip('-')
REJ = {}
for f in sorted((TU.parent/'dane').glob('rejestr_*.json')):
    d = json.loads(f.read_text())
    for q in d.get('struktury', []): REJ.setdefault(q['id'], q)
INNE = {'kora': 'kora-mozgu', 'istota-biala': 'istota-biala-polkul', 'odnoga-przednia': 'odnoga-przednia-torebki-wewnetrznej', 'kolano': 'kolano-torebki-wewnetrznej', 'odnoga-tylna': 'odnoga-tylna-torebki-wewnetrznej', 'odnogi-mozgu': 'odnogi-mozgu', 'pasmo-wzrokowe': 'pasmo-wzrokowe', 'jadra-mozdzku': 'jadra-mozdzku', 'mozdzek': 'kora-mozdzku'}
def ident(n):
    s = slug(n); s = INNE.get(s, s)
    if s in REJ: return s
    for r in (s+'-torebki-wewnetrznej', s+'a', s+'-mozgu'):
        if r in REJ: return r
    return None

def zrob(id_):
    c, okno, mmpx, sk = CIECIA[id_]; t = time.time(); pl = M.plaszczyzna(**c); W = M.przekroj(pl, {k: list(v) for k, v in POLA.items()}); p, u, v = (np.asarray(pl[k], float) for k in 'puv'); poz = 'poziomy' in c
    rz = lambda X: np.stack([(np.asarray(X)-p)@u, (np.asarray(X)-p)@v], 1); odw = lambda P: p+P[:, :1]*u+P[:, 1:2]*v
    os = rz(np.array([p]))[0][0]; sr = 0.
    P2 = {}                                                                 # pola w 2D (mm), nazwa+strona → wielokąt
    for w in W:
        g = None
        for o in w['obrys']: q = sh.Polygon(rz(o)); q = q if q.is_valid else q.buffer(0); g = q if g is None else g.symmetric_difference(q)
        if okno: g = g.intersection(sh.box(okno[0]-3, okno[1]-3, okno[2]+3, okno[3]+3))
        if g.is_empty: continue
        P2[(w['nazwa'], w['str'])] = g
    W2 = []
    for (n, s), g in P2.items():
        for q in (g.geoms if hasattr(g, 'geoms') else [g]):
            if q.geom_type == 'Polygon' and q.area > .02: W2.append(dict(nazwa=n, str=s, obrys=[odw(np.asarray(r.coords)) for r in (q.exterior, *q.interiors)]))
    MT.PX = mmpx; z = MT.obraz(pl, W2, jakosc=95); im = np.asarray(z['im'].convert('RGB'), 'f4')/255; H, Wd = im.shape[:2]; p0 = rz(np.array([z['p0']]))[0]             # piksel (0, dół) leży w p0
    # przezroczystość: cały plaster z wąskimi bruzdami; szerokie bruzdy zostają otwarte
    a = np.zeros((H, Wd), bool)
    for g in P2.values():
        for q in (g.geoms if hasattr(g, 'geoms') else [g]):
            if q.geom_type != 'Polygon': continue
            i = Image.new('1', (Wd, H)); d = ImageDraw.Draw(i); f = lambda r: [((x-p0[0])/mmpx, H-(y-p0[1])/mmpx) for x, y in r.coords]; d.polygon(f(q.exterior), fill=1); [d.polygon(f(r), fill=0) for r in q.interiors]; a |= np.asarray(i)
    r = max(1, int(1.9/mmpx/3)); m3 = nd.zoom(a.astype('f4'), 1/3, order=1) > .5; m3 = np.pad(m3, 40); m3 = nd.binary_closing(m3, np.hypot(*np.ogrid[-r:r+1, -r:r+1]) <= r); m3 = nd.binary_fill_holes(m3)[40:-40, 40:-40]; big = nd.zoom(malarz.gauss(m3.astype('f4'), 1.2), (H/m3.shape[0], Wd/m3.shape[1]), order=1)[:H, :Wd] > .5; a = nd.binary_fill_holes(a | big); a = np.clip((malarz.gauss(a.astype('f4'), 2.)-.5)*2.2+.5, 0, 1)
    mar, gr = 9/sk, 0 if okno else 4/sk; dol = mar+8/sk; x0, x1 = p0[0]-mar, p0[0]+Wd*mmpx+mar; y1, y0 = p0[1]+H*mmpx+mar, p0[1]-dol
    # malarz dokłada tylko grubość plastra, cień i brzeg
    z2 = dict(px=1/mmpx/sk, granice=[x0*sk, -y1*sk, x1*sk, -y0*sk], cien=1, brzeg=.6, mokre=.6, naczynka=0, jakosc=82); ob = malarz.Obraz(z2); oy, ox = int(round(mar/mmpx)), int(round(mar/mmpx)); sl = (slice(oy, oy+H), slice(ox, ox+Wd)); hh, ww = ob.a[sl].shape
    if okno:                                                                # wycinek: miękko zanikający brzeg okna zamiast twardego cięcia
        yy, xx = np.mgrid[:hh, :ww]; rog = 5/mmpx; qx, qy = np.maximum(np.maximum(3/mmpx+rog-xx, xx-(ww-1-3/mmpx-rog)), 0), np.maximum(np.maximum(3/mmpx+rog-yy, yy-(hh-1-3/mmpx-rog)), 0); b = np.clip((rog-np.hypot(qx, qy))/(1.6/mmpx)+.5, 0, 1); a[:hh, :ww] *= b*b*(3-2*b); z2['brzeg'] = 0; z2['cien'] = 0
    if gr: ob.bok(a[:hh, :ww], sl, 4., '#B9998A')
    A = a[:hh, :ww]; ob.kol[sl] = im[:hh, :ww]*A[..., None]+ob.kol[sl]*(1-A[..., None]); ob.a[sl] = np.maximum(ob.a[sl], A); ob.g[sl] = .5*A
    if not okno: q = np.zeros_like(ob.a); q[sl] = A; ob.krawedz = q
    I = ob.gotowe(z2); b = io.BytesIO(); I.save(b, 'WEBP', quality=80, alpha_quality=92, method=6); (TU/'podklady').mkdir(exist_ok=True); (TU/'podklady'/f'{id_}.webp').write_bytes(b.getvalue())
    pola, brak = {}, []
    for (n, s), g in P2.items():
        i = ident(n)
        if not i: brak.append(n); continue
        g = g.simplify(.28); K = []
        for q in (g.geoms if hasattr(g, 'geoms') else [g]):
            if q.geom_type != 'Polygon' or q.area < .8: continue
            K.append([[[round(x*sk), round(-y*sk)] for x, y in r.coords[:-1]] for r in (q.exterior, *[r for r in q.interiors if sh.Polygon(r).area > 1.5])])
        if K: K.sort(key=lambda k: -abs(sh.Polygon(k[0]).area)); pt = sh.maximum_inscribed_circle(sh.Polygon(K[0][0], K[0][1:])).coords[0]; e = pola.setdefault(i, dict(d='', w=None, p=0)); e['d'] += ''.join('M'+'L'.join(f'{x} {y}' for x, y in r)+'Z' for k in K for r in k); pw = abs(sh.Polygon(K[0][0]).area)
        if K and (e['w'] is None or (pt[0] > 0) > (e['w'][0] > 0)): e['w'] = [round(pt[0]), round(pt[1])]
    nr = {k: [a for a in (M.numery(*e) if all(x in M._numery() for x in e) else [])] for k, e in CZESCI.items() if k in REJ}; L_, _b = MT._etykiety_na_plaszczyznie(pl, np.array(p0), (Wd, H)); from skimage import measure
    for k, L in nr.items():
        m = np.isin(L_, L)
        if m.sum()*mmpx**2 < 1.5: continue
        q = gmf = malarz.gauss(np.pad(m, 1).astype('f4'), .45/mmpx); K = [sh.Polygon([(p0[0]+(a-1)*mmpx, p0[1]+(b-1)*mmpx) for a, b in c]).buffer(0).simplify(.28) for c in measure.find_contours(q, .5) if len(c) > 8]; K = [x for x in sorted((y for x in K for y in getattr(x, 'geoms', [x])), key=lambda x: -x.area) if x.area > 1.2]
        if not K: continue
        w_ = [sh.maximum_inscribed_circle(x).coords[0] for x in K]; w_ = max(w_, key=lambda c: c[0] > 0); pola[k] = dict(d=''.join('M'+'L'.join(f'{round(x*sk)} {round(-y*sk)}' for x, y in g_.exterior.coords[:-1])+'Z' for g_ in K), w=[round(w_[0]*sk), round(-w_[1]*sk)], p=0)
    Path(TU/'plytki/wolumen').mkdir(exist_ok=True); g = [round(t_, 1) for t_ in z2['granice']]; X = {k: q for k, q in pola.items()}
    def gran(d): L = np.array([[float(t_) for t_ in q.split()] for q in re.findall(r'-?\d+ -?\d+', d)]); return [int(L[:, 0].min()), int(L[:, 1].min()), int(L[:, 0].max()), int(L[:, 1].max())]
    (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/z_wolumenu.py – nie poprawiać ręcznie. Pola przekroju z wolumenu mózgowia (Allen Human Reference Atlas – 3D, CC BY 4.0).\nexport default {{ id: {json.dumps(id_)}, zdjecie: {{ g: {json.dumps(g)} }}, bezOdbicia: 1, pole: {json.dumps([g[0]+9, g[1]+9, g[2]-9, g[3]-13])}, drogi: {{}}, pola: [\n'+''.join(f"  {{ cel: {json.dumps(k)}, w: {json.dumps(q['w'])}, k: {{ g: {json.dumps(gran(q['d']))}, s: {json.dumps(q['w'])}, d: {json.dumps(q['d'])} }} }},\n" for k, q in X.items())+'] };\n')
    S = TU/'podklady/spis.json'; D = json.loads(S.read_text()) if S.exists() else {}; D[id_] = dict(skrot='wolumen', g=g, kb=round(len(b.getvalue())/1024, 1)); S.write_text('{\n'+',\n'.join(json.dumps(k)+': '+json.dumps(D[k], separators=(',', ':'), ensure_ascii=False) for k in sorted(D))+'\n}\n')
    print(f'  {id_}: {I.size[0]} × {I.size[1]} px, {len(b.getvalue())/1024:.0f} KB, pól {len(X)}, {time.time()-t:.0f} s; bez wpisu w rejestrze: {sorted(set(brak))}', flush=True)

if __name__ == '__main__':
    L = sys.argv[1:]
    if not L: print('\n'.join(CIECIA)); sys.exit()
    for x in L: zrob(x)
