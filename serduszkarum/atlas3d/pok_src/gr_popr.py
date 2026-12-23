"""Wspólne narzędzia regionu grube po kontroli: łatki z próbkowania gładkiej siatki (bez ząbków i migotania), obrysy wybranych warstw, porządek scen (nic nie ma podpisu w pustym miejscu)."""
from gr_cewa import *; PI = np.pi
def sciany_(n, m): I = np.arange(n*m).reshape(n, m); x, y, z, w = I[:-1, :-1].ravel(), I[:-1, 1:].ravel(), I[1:, 1:].ravel(), I[1:, :-1].ravel(); return np.concatenate([np.c_[x, y, z], np.c_[x, z, w]])
def siatka_g(G): return G.reshape(-1, 3).copy(), sciany_(*G.shape[:2])
class PowG:
    """powierzchnia z siatki G[s, kąt]: f(s, kąt) → punkty (kąty w wierszu rosną liniowo)"""
    def __init__(o, G, s, K): o.G, o.s, o.K = G, s, K
    def __call__(o, sq, kq):
        sq, kq = np.broadcast_arrays(np.asarray(sq, float), np.asarray(kq, float)); n, m = o.K.shape; a = np.clip(np.interp(sq, o.s, np.arange(n)), 0, n-1.0001); i = a.astype(int); u = (a-i)[..., None]
        def w(r): c = np.clip((kq-o.K[r, 0])/(o.K[r, -1]-o.K[r, 0])*(m-1), 0, m-1.0001); j = c.astype(int); v = (c-j)[..., None]; return o.G[r, j]*(1-v)+o.G[r, j+1]*v
        return w(i)*(1-u)+w(np.minimum(i+1, n-1))*u
def ku_srodkowi(v, t, C):
    """zwrot ścian ku osi C (powierzchnia widziana ze światła)"""
    k = C[cKDTree(C).query(v)[1]]-v; return (v, t) if np.einsum('ij,ij->', normalne(v, t), k) > 0 else (v, t[:, ::-1])
def od_osi(v, t, C): v, t = ku_srodkowi(v, t, C); return v, t[:, ::-1]
def lata_p(f, S, K, od, C):
    """łatka f(S, K) podniesiona o od ku osi C; S, K – siatki tej samej wielkości"""
    G = f(S, K); v, t = siatka_g(G); v, t = ku_srodkowi(v, t, C); return v+normalne(v, t)*od, t
def soczewka(ks, w, c=0., ile=5, mn=.12):
    """siatka (S, K) łatki-soczewki: środek c(k), półszerokość w(k) malejąca ku końcom"""
    u = np.linspace(-1, 1, ile); q = np.linspace(0, 1, len(ks)); pr = np.maximum(np.sin(PI*q), 0)**.45; pr = np.maximum(pr, mn); S = np.asarray(c)*np.ones(len(ks)) + (u[:, None]*(np.asarray(w)*pr)[None]); return S, np.broadcast_to(ks, S.shape)
def przekroj_wzdluz(P, prof, up):
    """bryła z przekroju prof [(a, b)] prowadzonego po osi P; up – kierunek osi b"""
    P = np.asarray(P, float); T = norma(np.gradient(P, axis=0)); U = norma(np.broadcast_to(up, P.shape)-T*np.einsum('ij,ij->i', np.broadcast_to(up, P.shape), T)[:, None]); B = np.cross(T, U); pr = np.asarray(prof, float); pr = pr if pr.ndim == 3 else np.broadcast_to(pr, (len(P),)+pr.shape); return zamknij(P[:, None]+pr[..., :1]*B[:, None]+pr[..., 1:]*U[:, None], True)
def owalny(a, b, m=14, p=2.6): x = np.linspace(0, 2*PI, m, endpoint=False); return np.c_[a*np.sign(np.cos(x))*np.abs(np.cos(x))**(2/p), b*np.sign(np.sin(x))*np.abs(np.sin(x))**(2/p)]
def pas_z_osi(P, szer, gr, up, p=3.): return przekroj_wzdluz(P, np.stack([owalny(a/2, b/2, 12, p) for a, b in zip(np.broadcast_to(szer, len(P)), np.broadcast_to(gr, len(P)))]), up)
# ——— porządek scen
def porzadek(R, drzewo, WOLNE):
    """sceny pozycji do jednego słownika; w każdej ukryte wszystko, czego w niej nie widać (łatki, linie i części innych modeli) – inaczej podpisy wskazują puste miejsca. Klucz widac:[id] zostawia pozycję z podpisem"""
    OD = {}; 
    def idz(n, od=None): OD[n['id']] = od; [idz(c, n['id']) for c in n.get('c', [])]
    [idz(n) for n in drzewo]; OB = {}; ZW = set()
    for q in R.P:
        for L in (q.b, q.e, q.pk):
            for c in L:
                sc = c.pop('sc', None); ZW.add(c['i'])
                if sc and c['i'] not in R.sc: R.sc[c['i']] = dict(sc)
        for c in q.b: OB.setdefault(c['i'], set()).add(c['ob'])
    def przodkowie(i):
        L = []
        while OD.get(i): i = OD[i]; L.append(i)
        return L
    for i, sc in list(R.sc.items()):
        sc = R.sc[i] = dict(sc); po = set(sc.get('pokaz', [])); wid = set(sc.pop('widac', []))|set(sc.get('podpisz', [])); uk = list(sc.get('ukryj', []))
        for w in WOLNE:
            if w == i or w in uk or w in wid or OB.get(w, set()) & po or w in przodkowie(i): continue
            if i not in ZW and i in przodkowie(w): continue      # pozycja zbiorcza: jej części widać
            uk.append(w)
        sc['ukryj'] = [u for u in uk if u not in wid or u in sc.get('ukryj', [])]
