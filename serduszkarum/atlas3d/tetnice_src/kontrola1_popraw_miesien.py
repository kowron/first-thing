"""Łatka modeli w cialo/ (KONTROLA-1):
(1) m. skroniowy wystawał ok. 4 mm PRZED skórę i zasłaniał t. skroniową powierzchowną, a po prawej (lustro lewego na szerszej czaszce) częściowo wsiąkał w kość. Teraz każda strona liczona jest na własnych kościach,
    a powierzchnia zewnętrzna leży ≥ 3,6 mm pod skórą i ≥ 1,2 mm nad kością; (2) płat tarczycy zachodził za t. szyjną wspólną – teraz kończy się przyśrodkowo od niej.
python3 tetnice_src/kontrola1_popraw_miesien.py <katalog cialo>; potem: OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1 python3 <cialo>/buduj.py miesnie-glowa   (ok. 20 s; zmienia modele.py, obiekty.py, buduj.py)"""
import sys
K = sys.argv[1].rstrip('/'); f = K+'/modele.py'; s = open(f).read()
if '_pod_skora' in s: sys.exit('łatka już jest')
def zamien(t, a, b): assert t.count(a) == 1, (t.count(a), a[:70]); return t.replace(a, b)
a = s.index('def skroniowy(s):'); b = s.index('\ndef ', a+5); r = s[a:b]
r = zamien(r, "cz = _sc(*CZ, bez=LUK);", "p = s == 'P'; cz = _sc_lustro(*[x.replace('Left', 'Right') for x in CZ], bez=LUK) if p else _sc(*CZ, bez=LUK);")
r = zamien(r, '    return plat_miesnia(', '    w = _pod_skora(plat_miesnia(').rstrip()+''', cz, p)
    return (w[0]*[-1, 1, 1], w[1][:, ::-1], *w[2:]) if p else w'''
pom = '''def _sc_lustro(*x, bez=None):
    """scena kości prawej strony odbitych na lewą (model liczony zawsze po lewej)"""
    v, t = wczytaj([f for y in x for f in pliki(y)]); v = v*[-1, 1, 1]; t = t[:, ::-1]
    if bez is not None: t = t[~bez(v[t].mean(1))]
    return scena(v, np.ascontiguousarray(t))
def _pod_skora(w, kosc, prawa=False, pod=3.6, nad_=1.2):
    """dosuwa mięsień leżący tuż pod skórą: wierzch co najmniej `pod` mm w głąb od powierzchni skóry, ale nie płycej niż `nad_` mm nad kością (wzdłuż osi x)"""
    v, t, *x = w; v = v.copy(); q, u = _obj('FJ2810'); q, u = zgrzej(q, u.astype('i8')); sk = scena(q, u); O = np.c_[np.full(len(v), 120.), v[:, 1:]].astype('f4'); D = np.tile(np.array([-1, 0, 0], 'f4'), (len(v), 1))
    hs = sk.run(O*np.array([-1, 1, 1], 'f4'), -D, query='DISTANCE') if prawa else sk.run(O, D, query='DISTANCE'); hk = kosc.run(O, D, query='DISTANCE'); gora = np.clip((v[:, 2]-1508)/10, 0, 1); d = np.where(hs < 1e4, np.maximum(v[:, 0]-(120-hs-pod), 0), 0)*gora
    n = len(v)//2; W, S_ = np.arange(n), np.arange(n, 2*n)
    if v[W, 0].mean() < v[S_, 0].mean(): W, S_ = S_, W                                # W = wierzch (bocznie), S_ = spód
    nad_ += .5*prawa; x0 = v[W, 0]-d[W]; dno = np.where(hk[W] < 1e4, 120-hk[W]+nad_, -99);      # wyświetlana prawa kość ciemieniowa jest do ok. 1 mm szersza niż w bazie
    x0 = np.where(d[W] > 0, np.maximum(x0, np.minimum(dno, v[W, 0])), x0)
    if prawa: x0 = np.where((v[W, 2] > 1518) & (hk[W] < 1e4), np.maximum(x0, dno-.2), x0)
    v[W, 0] = x0; v[S_, 0] = np.minimum(v[S_, 0], x0-.6); return (v, t, *x)
'''
s = s[:a]+pom+r+s[b:]
z = "(22.5*z, -101, 1421)], float), 1.), 4.6, 4.6).reshape(S.k))"
s = zamien(s, z, z+"\n    for z, dx, dy in [(q, *w) for q in (1, -1) for w in ((2.5, 5), (5, 1), (6, 7))]: t_ = np.minimum(t_, _wzdluz(P, krzywa(np.array([((19+dx)*z, -110+dy, 1340), ((19.3+dx)*z, -108.4+dy, 1374), ((20.5+dx)*z, -106+dy, 1398), ((22.5+dx)*z, -101+dy, 1421)], float), 1.), 4.8, 4.8).reshape(S.k))      # nic z tyłu i z boku od t. szyjnej wspólnej")
o = open(K+'/obiekty.py').read(); z = "D_(GL, 'policzkowy',"; o = zamien(o, z, "next(q for q in SPIS if q['id'] == 'skroniowy').update(odbij=None, lustro=False)      # każda strona na własnej połowie czaszki\n"+z)
u = open(K+'/buduj.py').read(); z = "*(['oko3'] if o.get('na_oku') else [])"; u = zamien(u, z, z+", *([s] if o.get('f') and not o.get('lustro', True) else [])")
open(f, 'w').write(s); open(K+'/obiekty.py', 'w').write(o); open(K+'/buduj.py', 'w').write(u); print('podmienione', K)
