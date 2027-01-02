#!/usr/bin/env python3
"""Przekroje naszej postaci 3D na dowolnej płaszczyźnie (BodyParts3D, CC BY 4.0, i nerwy z dane/nerwy/gotowe): kończyny, oczodół, tułów. Daje kształty, a tkankę maluje malarz jak na każdym podkładzie.
  python3 malarz/z_ciala.py ramie-przekroj …      (bez nazw – spis)
Zapisuje plytki/wolumen/<id>.js: pola mięśni, kości, naczyń i nerwów (nerwy z identyfikatorami z rejestru)."""
import json, re, sys
from pathlib import Path
import numpy as np, shapely as sh, trimesh
TU = Path(__file__).resolve().parent.parent; sys.path[:0] = [str(TU.parent/'narzedzia')]
import cialo
from shapely.ops import unary_union, polygonize
# id: oś płaszczyzny ('z' – poprzeczna, widziana od dołu jak na rycinach: przód u góry; 'y' – czołowa, widziana od przodu), położenie mm, okno [a0, b0, a1, b1] mm, jednostek na mm
CIECIA = {'ramie-przekroj': ('z', 1075, [140, -150, 275, 20], 2.3), 'przedramie-przekroj': ('z', 955, [150, -190, 330, 0], 2.9), 'udo-przekroj': ('z', 610, [10, -190, 200, 40], 1.35), 'podudzie-przekroj': ('z', 250, [10, -170, 190, 40], 1.9), 'oczodol-czolowy': ('y', -147, [0, 1486, 66, 1562], 3.1), 'oczodol-gleboki': ('y', -134, [0, 1486, 66, 1562], 3.1), 'tulow-przekroj': ('z', 1165, [-175, -240, 175, 60], .72)}
REJ = {}
for f in sorted((TU.parent/'dane').glob('rejestr_*.json')):
    for q in json.loads(f.read_text()).get('struktury', []): REJ.setdefault(q['id'], q)
OZ = {'z': (0, 1, 2), 'y': (0, 2, 1)}
def przetnij(v, t, os, p):
    """trójkąty przecięte płaszczyzną → wielokąty"""
    a, b, c = OZ[os]; d = v[:, c]-p; d[np.abs(d) < 1e-6] = 1e-6; s = d[t] > 0; k = s.any(1) & ~s.all(1); S = []
    for q in t[k]:
        P = [v[q[i]]+(v[q[j]]-v[q[i]])*(d[q[i]]/(d[q[i]]-d[q[j]])) for i, j in ((0, 1), (1, 2), (2, 0)) if (d[q[i]] > 0) != (d[q[j]] > 0)]
        if len(P) == 2: S.append(((round(P[0][a], 2), round(P[0][b], 2)), (round(P[1][a], 2), round(P[1][b], 2))))
    if not S: return None
    L = sh.line_merge(sh.union_all([sh.LineString(x) for x in S if x[0] != x[1]])); L = [L] if L.geom_type == 'LineString' else list(L.geoms); W = []
    for l in L:
        c_ = np.asarray(l.coords)
        if len(c_) > 3 and np.hypot(*(c_[0]-c_[-1])) < 6: g = sh.Polygon(c_).buffer(0); W.append(g)
    if not W: return None
    W.sort(key=lambda g: -g.area); r = W[0]
    for g in W[1:]: r = r.difference(g) if r.contains(g.representative_point()) else r.union(g)
    return r
def gladko(g, ile=2):
    """ścięcie narożników siatki: łagodne brzegi zamiast wielokąta"""
    def r_(r):
        c = np.asarray(r.coords)[:-1]
        for _ in range(ile): n = np.roll(c, -1, 0); c = np.stack([c*.75+n*.25, c*.25+n*.75], 1).reshape(-1, 2)
        return sh.LinearRing(c).simplify(.08)
    return unary_union([sh.Polygon(r_(q.exterior), [r_(i) for i in q.interiors if i.length > 2]).buffer(0) for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > .3])
def zrob(id_):
    os, p, (a0, b0, a1, b1), sk = CIECIA[id_]; okno = sh.box(a0, b0, a1, b1); pion = -1 if os == 'z' else 1; c0, d0 = (a0+a1)/2, (b0+b1)/2; G = {}; B = {}
    for (i, s), (pk, o) in cialo.spis().items():
        if s == 'P' and os == 'z' and a0 >= 0 or s == 'P' and os == 'y' or i.startswith(('p-', 'us-', 'swiatlo')) or (i.startswith('o-') and id_[:3] != 'ocz'): continue
        try: v, t = cialo.siatka(i, s)
        except Exception: continue
        v = np.asarray(v, 'f8'); k = OZ[os][2]
        if not (v[:, k].min() < p < v[:, k].max()) or v[:, OZ[os][0]].max() < a0 or v[:, OZ[os][0]].min() > a1: continue
        g = przetnij(v, t, os, p)
        if g is None: continue
        g = g.intersection(okno)
        if g.is_empty or g.area < .8: continue
        G.setdefault(o['g'], {})[i+('' if s != 'P' else '#P')] = (o['n'], gladko(g.buffer(.25).buffer(-.25).simplify(.12)))
    sk_ = G.pop('skora', {}) if id_[:3] != 'ocz' else {}; oczy = G.pop('oko', {}) if id_[:3] == 'ocz' else {}; TK = {'twardowka': 'twardowka', 'naczyniowka': 'naczyniowka', 'nerw-wzrokowy': 'nerwp', 'gruczol-lzowy': 'gruczol', 'soczewka': 'soczewka', 'rogowka': 'rogowka', 'teczowka': 'teczowka'}; skora = unary_union([g for _, g in sk_.values()]) if sk_ else okno
    ko0 = max((g for k, (_, g) in G.get('kosc', {}).items() if not k.startswith('zebro')), key=lambda g: g.area, default=None)
    if hasattr(skora, 'geoms'): skora = next((g for g in skora.geoms if ko0 is not None and g.buffer(1).contains(ko0.centroid)), max(skora.geoms, key=lambda g: g.area))
    skora = gladko(sh.Polygon(skora.exterior), 3) if sk_ else okno; W = []; P = lambda g: ''.join('M'+'L'.join(f'{(x-c0)*sk:.1f} {(y-d0)*sk*-pion*(-1 if os == "z" else 1)*(-1 if os == "z" else 1):.1f}' for x, y in r.coords[:-1])+'Z' for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > .3 for r in (q.exterior, *q.interiors))
    def dodaj(cel, b, g, **a):
        g = g.intersection(skora) if sk_ else g; d = P(g)
        if d: L = np.array([[float(x) for x in q.split()] for q in re.findall(r'-?[\d.]+ -?[\d.]+', d)]); w = sh.maximum_inscribed_circle(max(getattr(g, 'geoms', [g]), key=lambda q: q.area)).coords[0]; W.append(dict(cel=cel, b=b, w=[round((w[0]-c0)*sk, 1), round((w[1]-d0)*sk*-pion, 1)], k=dict(g=[float(x) for x in (*L.min(0).round(), *L.max(0).round())], s=[round((w[0]-c0)*sk, 1), round((w[1]-d0)*sk*-pion, 1)], d=d), **a))
    P = lambda g: ''.join('M'+'L'.join(f'{(x-c0)*sk:.1f} {(y-d0)*sk*-pion:.1f}' for x, y in r.coords[:-1])+'Z' for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > .3 for r in (q.exterior, *q.interiors))
    if sk_: dodaj('skora', 'skora', skora); dodaj('tkanka-podskorna', 'tluszcz', skora.buffer(-1.8), peczki=.5)
    mm = {k: v for g in ('miesien', 'oko', 'sciegno') if g in G for k, v in G.get(g, {}).items()}; ko = {**G.get('kosc', {}), **G.get('chrzastka', {})}; wszy = unary_union([g for _, g in mm.values()]+[g for _, g in ko.values()]) if mm or ko else sh.Polygon()
    if sk_: pow_ = wszy.buffer(7).buffer(-5.4).intersection(skora.buffer(-2.4)); dodaj('', 'powiez', pow_, kol='#DCC0B0'); srod = pow_.buffer(-.9)
    else: srod = okno
    if not sk_:
        dodaj('', 'laczna', okno, kol='#DDBFAF', sila=.6); mo = [g for k, (n, g) in G.get('mozg', {}).items() if not k.startswith(('zyl', 'nerw', 'namiot', 'dzwig', 'zatok'))]
        if mo: dodaj('', 'plyn', unary_union(mo).buffer(3.2).buffer(-.6))
        if oczy: dodaj('cialo-tluszczowe-oczodolu', 'tluszcz', unary_union([g for _, g in oczy.values()]).convex_hull.buffer(4.5).difference(unary_union(mo)) if mo else unary_union([g for _, g in oczy.values()]).convex_hull.buffer(4.5), peczki=.42)
        for k, (n, g) in G.get('mozg', {}).items():
            if not k.startswith(('zyl', 'nerw', 'namiot', 'dzwig', 'zatok')): dodaj('', 'kora', g.buffer(.8), nazwa=n)
    zaj = unary_union([g for _, g in ko.values()]) if ko else sh.Polygon()
    for k, (n, g) in sorted(mm.items(), key=lambda q: -q[1][1].area):
        g = g.buffer(1.1).intersection(srod).difference(zaj.buffer(.5)) if sk_ else g; dodaj(k if k in REJ else '', 'miesienp', g, nazwa=n, **({} if k in REJ else {})); zaj = zaj.union(g)
    for k, (n, g) in ko.items():
        gr = max(1.6, min(4.5, (g.area/np.pi)**.5*.32)); dodaj(k if k in REJ else '', 'kosc', g, nazwa=n); s = g.buffer(-gr)
        if s.area > 6: dodaj('', 'gabczasta' if id_[:3] in ('ocz', 'tul') else 'tluszcz', s, **({'kol': '#E6C489', 'peczki': .5} if id_[:3] not in ('ocz', 'tul') else {'peczki': .5}))
    for k, (n, g) in sorted(oczy.items(), key=lambda q: -q[1][1].area):
        if k == 'twardowka': dodaj('cialo-szkliste' if 'cialo-szkliste' in REJ else '', 'szkliste', unary_union([sh.Polygon(q.exterior) for q in getattr(g, 'geoms', [g])]))
        if k in ('siatkowka',): continue
        mi = 'miesien-dzwigacz-powieki-gornej' if k == 'dzwigacz-powieki' else 'miesien-'+k.removesuffix('-oka'); dodaj(k if k in REJ else mi if mi in REJ else '', TK.get(k, 'miesienp'), g, nazwa=n, **({'peczki': .4} if k == 'nerw-wzrokowy' else {}))
    # naczynia i nerwy: przebicia osi
    def przebicia(os_, r):
        X = np.asarray(os_, float); d = X[:, OZ[os][2]]-p; R = np.broadcast_to(np.asarray(r, float).reshape(-1), (len(X),)) if np.size(r) in (1, len(X)) else np.full(len(X), float(np.mean(r)))
        for j in np.nonzero(d[:-1]*d[1:] <= 0)[0]: u = d[j]/(d[j]-d[j+1]) if d[j] != d[j+1] else 0; q = X[j]+(X[j+1]-X[j])*u; yield q[OZ[os][0]], q[OZ[os][1]], float(R[j])
    for i, L in cialo._naczynia().items():
        for c in L:
            if c['s'] == 'P': continue
            for x, y, r in przebicia(c['P'], c['r']):
                g = sh.Point(x, y).buffer(max(.7, r))
                if okno.contains(g) and (not sk_ or skora.buffer(-2).contains(sh.Point(x, y))): z = i.startswith(('z-', 'zyl', 'v')); dodaj(i if i in REJ else '', 'scianaz' if z else 'scianat', g, nazwa=i); dodaj('', 'krewz' if z else 'krew', g.buffer(-max(.25, r*.28)))
    for f in sorted((TU.parent/'dane/nerwy/gotowe').glob('*.json')):
        for s in json.loads(f.read_text()).get('struktury', []):
            if s.get('rodzaj') not in ('nerw', 'gałąź', 'gałęzie', 'grupa nerwów', 'korzeń', 'pień', 'pęczek', 'splot') and not str(s['id']).startswith(('nerw', 'galaz')) or s['id'] not in REJ: continue
            for k in s.get('krzywe') or []:
                if k.get('str') == 'P' or not k.get('os'): continue
                for x, y, r in przebicia(k['os'], k.get('r', 1.)):
                    g = sh.Point(x, y).buffer(max(.9, min(r, 6)*1.15))
                    if okno.contains(sh.Point(x, y)) and not any(q['cel'] == s['id'] and np.hypot(q['w'][0]-(x-c0)*sk, q['w'][1]-(y-d0)*sk*-pion) < 3*sk for q in W): dodaj(s['id'], 'nerwp', g, peczki=.32, wys=1.2)
    g = skora.bounds if sk_ else (a0, b0, a1, b1); (TU/'plytki/wolumen'/f'{id_}.js').write_text(f'// Zrobione przez malarz/z_ciala.py – nie poprawiać ręcznie. Przekrój naszej postaci 3D (BodyParts3D, CC BY 4.0).\nexport default {{ id: {json.dumps(id_)}, bezOdbicia: 1, {"" if sk_ else "pole: "+json.dumps([round((a0-c0)*sk, 1), round(-(b1-d0)*sk, 1), round((a1-c0)*sk, 1), round(-(b0-d0)*sk, 1)])+", malarz: { okno: 6 }, "}drogi: {{}}, pola: [\n'+''.join('  '+json.dumps({k: v for k, v in q.items() if v not in ('', None)}, ensure_ascii=False)+',\n' for q in W)+'] };\n')
    print(f'  {id_}: pól {len(W)}; nerwy: {", ".join(dict.fromkeys(q["cel"] for q in W if q["b"] == "nerwp"))}; mięśnie i kości: {", ".join(q["nazwa"] for q in W if q["b"] in ("miesienp", "kosc"))}', flush=True)
if __name__ == '__main__':
    for x in sys.argv[1:] or print('\n'.join(CIECIA)) or []: zrob(x)
