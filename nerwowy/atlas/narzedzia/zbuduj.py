#!/usr/bin/env python3
"""Składa dane atlasu w paczki, które czyta przeglądarka.

  python3 narzedzia/zbuduj.py nerwy          # dane/nerwy/gotowe/*.json → paczki nerwów i spis (parę sekund)
  python3 narzedzia/zbuduj.py bryly [nazwa]  # bryły ciała → paczki (parę sekund; tylko po zmianie podziału brył)
  python3 narzedzia/zbuduj.py strona         # silnik + paczki + próbna strona w katalogu roboczym proba/
  python3 narzedzia/zbuduj.py wszystko       # okolice (*.py) → nerwy → strona
  python3 narzedzia/zbuduj.py proba KATALOG  # to samo co nerwy + strona, ale w całości we własnym katalogu: niczego w repozytorium nie zmienia (dla autorów okolic pracujących równolegle)
"""
import base64, gzip, hashlib, json, shutil, struct, subprocess, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cialo import ATLAS, REPO, ROB, SCRATCH, dlugosci, na_osi
from nerwy import GOTOWE, DANE, skrot, odbicie

PACZKI = ATLAS/'silnik/paczki'; PROBA = SCRATCH/'nerw/atlas/proba'; WYJSCIE = ATLAS/'silnik/wyjscie'
KROK, KROK_R = .05, .04                                                    # zapis: mm na jednostkę (oś, promień) – tak samo w silnik/src/dane.js


def cr(K, na=10):
    """krzywa Catmulla–Roma przez punkty K – ten sam wzór co w silnik/src/krzywe.js"""
    E = np.vstack([2*K[0]-K[1], K, 2*K[-1]-K[-2]]); W = []; U = np.linspace(0, 1, na+1)[:-1, None]
    for i in range(1, len(E)-2):
        a, b, c, d = E[i-1:i+3]; od = lambda p, q: max(1e-3, np.linalg.norm(p-q)**.5); t1 = od(a, b); t2 = t1+od(b, c); t3 = t2+od(c, d); t = t1+(t2-t1)*U
        A1 = ((t1-t)*a+t*b)/t1; A2 = ((t2-t)*b+(t-t1)*c)/(t2-t1); A3 = ((t3-t)*c+(t-t2)*d)/(t3-t2); B1 = ((t2-t)*A1+t*A2)/t2; B2 = ((t3-t)*A2+(t-t1)*A3)/(t3-t1); W.append(((t2-t)*B1+(t-t1)*B2)/(t2-t1))
    return np.vstack(W+[K[-1:]])


def wezly(P, r, tol):
    """najmniej punktów, przez które krzywa odtwarza oś z dokładnością tol i promień z dokładnością ok. 5%"""
    n = len(P); W = sorted({0, n//2, n-1} if n > 4 else {0, n-1}) if n > 2 else [0, n-1]
    for _ in range(80):
        K = P[W]; Q = cr(K, 8); nowe = set()
        for j in range(len(W)-1):
            a, b = W[j], W[j+1]
            if b-a < 2: continue
            q = Q[8*j:8*j+9]; A, B = q[:-1], q[1:]; X = P[a+1:b]; D = np.full(len(X), 1e9)
            for k in range(8): v = B[k]-A[k]; t = np.clip(((X-A[k])@v)/max(v@v, 1e-9), 0, 1); D = np.minimum(D, np.linalg.norm(X-A[k]-t[:, None]*v, axis=1))
            dr = np.abs(r[a+1:b]-np.interp(np.arange(a+1, b), [a, b], [r[a], r[b]])); e = np.maximum(D/tol, dr/(.06*r[a+1:b]+.03))
            if e.max() > 1: nowe.add(a+1+int(np.argmax(e)) if b-a < 14 else (a+b)//2 if D.max()/tol > 3 else a+1+int(np.argmax(e)))
        if not nowe: break
        W = sorted(set(W) | nowe)
    return W


class C:                                                                   # odcinek w trakcie składania
    pass


def zloz(druk=True):
    """wszystkie okolice → odcinki z ustalonymi połączeniami"""
    S, L, uw = [], [], []; ix = {}; RJ = rejestr()
    for f in sorted(GOTOWE.glob('*.json')):
        d = json.loads(f.read_text())
        for q in d['struktury']:
            wr = RJ.get(q['id'], {}); q['plik'] = f.stem; q['okolica'] = q.get('okolica') or (d['okolica'] if q['id'] == 'galaz-brzuszna-nerwu-rdzeniowego' else wr.get('okolica') or d['okolica']); q['poziom'] = wr.get('poziom', q['poziom']) if not q.get('poziom_wlasny') else q['poziom']; k = q['id']+(f"#{q['cz']}" if q.get('cz') is not None else '')
            if k in ix: uw.append(f'{k}: ta sama struktura w dwóch okolicach ({S[ix[k]]["okolica"]}, {q["okolica"]})'); continue
            ix[k] = len(S); q['k'] = k; q['odc'] = []; S.append(q)
    kl = lambda z: z['id']+(f"#{z['cz']}" if z.get('cz') is not None else '')
    for si, q in enumerate(S):
        for k, c in enumerate(q['krzywe']):
            o = C(); o.si, o.k, o.P = si, k, np.array(c['os'], float); d = dlugosci(o.P); rr = np.array(c['r'], float); o.r = np.interp(d/d[-1], np.linspace(0, 1, len(rr)), rr); o.przes = 0.; o.L0 = d[-1]; sr = c.get('strona', q['strona']); o.str = {'L+P': 'LP'}.get(sr, sr); o.para = None; o.kpara = c.get('para'); o.pocz = o.kon = 0; o.odC = o.doC = None; o.zlanie = False; o.odS = o.doS = 0.
            o.od = [(kl(z), z.get('k', 0), z['u']) for z in c.get('od', [])]; o.do = [(kl(z), z.get('k', 0), z['u']) for z in c.get('do', [])]; o.zwoj = q['rodzaj'] == 'zwoj'; o.poziom = c.get('poziom', q['poziom']); o.zr = c.get('zr', q.get('zr', 'wlasne')); L.append(o); q['odc'].append(o)
    for q in S:
        for o in q['odc']:
            if o.kpara is not None: q['odc'][o.kpara].para = o; o.para = q['odc'][o.kpara]
    def cel(z, co):
        if z[0] not in ix: uw.append(f'{S[co.si]["k"]}: brak w danych {z[0]}'); return None
        A = S[ix[z[0]]]['odc']; p = A[min(z[1], len(A)-1)] if A else None; return p.para if p is not None and co.str == 'P' and p.str == 'L' and p.para is not None else p
    kier0 = lambda P: (lambda v: v/max(np.linalg.norm(v), 1e-9))(P[min(4, len(P)-1)]-P[0]); kierK = lambda P: (lambda v: v/max(np.linalg.norm(v), 1e-9))(P[-1]-P[max(0, len(P)-4)])
    def przedluz(o, p, wstecz=False):
        """o jest dalszym ciągiem p: początek o przechodzi stycznie w koniec p, grubość zmienia się płynnie, a krótka zakładka chowa się wewnątrz p (o włos cieńsza – nie ma szpary, szwu ani migotania dwóch powierzchni). wstecz: o wychodzi z początku p w przeciwną stronę (np. nerw szyjno-tętniczy z górnego końca pnia współczulnego)"""
        pP, pr = (p.P[::-1], p.r[::-1]) if wstecz else (p.P, p.r); rp, Lp, X, T = pr[-1], dlugosci(pP)[-1], pP[-1], kierK(pP); P = o.P; d = dlugosci(P); L = d[-1]; s1 = min(5.5*rp, .4*L); Q = na_osi(P, s1/L); T1 = na_osi(P, min(1, (s1+.5)/L))-na_osi(P, max(0, (s1-.5)/L)); T1 /= max(np.linalg.norm(T1), 1e-9); h = np.linalg.norm(Q-X); n = max(4, int(s1/.7)); x = np.linspace(0, 1, n+1)[:-1, None]
        N = np.vstack([(2*x**3-3*x**2+1)*X+(x**3-2*x**2+x)*h*T+(3*x**2-2*x**3)*Q+(x**3-x**2)*h*T1, Q[None], P[d > s1+.3]]); e = dlugosci(N); rr = np.interp(e/e[-1], d/L, o.r); rd = .985*rp; o.r = rr+(rd-rr[0])*np.exp(-e/(2.6*max(rp, rr[0]))); z = min(.7*rp, .3*Lp)
        o.P = np.vstack([na_osi(pP, np.array([Lp-z, Lp-z/2])/Lp), N]); o.r = np.r_[rd, rd, o.r]; o.przes += z; o.pocz, o.odC, o.odS = 1, p, (z if wstecz else Lp-z)-p.przes
        if wstecz: p.pocz = 3                                                # początek p jest zajęty, więc się nie domyka
        else: p.kon = 1
    # 1. kilka początków = zlanie: jeden rodzic (najgrubszy i najbardziej na wprost) przechodzi w dziecko bez szwu, pozostali wchodzą w nie z boku
    for o in L:
        if len(o.od) > 1:
            R = [(p, z) for z in o.od if (p := cel(z, o)) is not None]; T = kier0(o.P); rc = float(np.interp(4, dlugosci(o.P), o.r)); g = None
            for p, z in R:
                if z[2] < .97: uw.append(f'{S[o.si]["k"]}: zlanie z {z[0]} w środku długości (u={z[2]})')
            R = [p for p, z in R if z[2] >= .97]; M = [p for p in R if kierK(p.P)@T > .45 and p.kon == 0 and np.linalg.norm(p.P[-1]-o.P[0]) < 3]
            if M: g = max(M, key=lambda p: kierK(p.P)@T+.5*p.r[-1]/max(q.r[-1] for q in R)); przedluz(o, g); o.zlanie = True
            else: d = dlugosci(o.P); o.r = o.r*(1-.22*np.exp(-d/(1.3*rc)))
            d = dlugosci(o.P); s0 = o.przes if g is not None else 0.
            for p in R:
                if p is g: continue
                p.zlane = True; dp = dlugosci(p.P); rp = p.r[-1]; m = max(3, int(np.searchsorted(dp, dp[-1]-min(3.4*rp, .3*dp[-1])))); sc = [s0+1.3*rc, s0+3.8*rc]; X = [na_osi(o.P, min(1, s/d[-1])) for s in sc]; b = p.P[m-1]-X[0]; b -= T*(b@T); lb = np.linalg.norm(b); b = b/lb if lb > .05 else b*0
                from nerwy import krzywa; ogon = krzywa(np.vstack([p.P[max(0, m-4)], p.P[m-1], X[0]+b*.5*rc, X[1]+b*.08*rc]), .8); j = int(np.argmin(np.linalg.norm(ogon-p.P[m-1], axis=1))); ogon = ogon[j+1:]; x = np.linspace(0, 1, len(ogon)+1)[1:]
                kr = min(.52*rc, .8*rp); p.P = np.vstack([p.P[:m], ogon]); p.r = np.r_[p.r[:m], p.r[m-1]+(kr-p.r[m-1])*x*x*(3-2*x)]; p.kon, p.doC, p.doS = 2, o, sc[1]-s0                  # czubek w całości wewnątrz dziecka
    # 2. jeden początek: przy końcu rodzica – przedłużenie albo rozwidlenie; po drodze – zwykła gałąź
    konc = {}
    for o in L:
        if len(o.od) == 1:
            p = cel(o.od[0], o)
            if p is None: continue
            if o.zwoj: o.pocz = 0; o.odC, o.odS = p, o.od[0][2]*p.L0; continue
            if o.od[0][2] > .985 and not getattr(p, 'zlane', False): konc.setdefault(id(p), (p, []))[1].append(o)
            elif o.od[0][2] < .012 and p.pocz == 0 and not p.od and kier0(o.P)@kier0(p.P) < -.45 and np.linalg.norm(o.P[0]-p.P[0]) < 2.5: przedluz(o, p, True)
            else: o.pocz, o.odC, o.odS = 2, p, o.od[0][2]*p.L0
    for p, D in konc.values():
        D.sort(key=lambda o: -o.r[0]); rp, Lp = p.r[-1], dlugosci(p.P)[-1]; kier = lambda P: (lambda v: v/max(np.linalg.norm(v), 1e-9))(P[min(4, len(P)-1)]-P[0]); Tp = p.P[-1]-p.P[-3]; Tp /= np.linalg.norm(Tp)
        g = max([o for o in D if o.r[0] > .72*D[0].r[0]], key=lambda o: kier(o.P)@Tp+.6*o.r[0]/D[0].r[0]); prosto = kier(g.P)@Tp
        dalej = g.r[0] > .4*rp and kier(g.P)@Tp > (.15 if len(D) == 1 else .75) and (len(D) == 1 or prosto > .9 or g.r[0] > 1.35*max(o.r[0] for o in D if o is not g)) and np.linalg.norm(g.P[0]-p.P[-1]) < 1
        if not dalej:                                                      # rozwidlenie: koniec rodzica zwęża się łagodnie między odnogami (kształt w danych, więc odnogi stykają się z prawdziwą powierzchnią)
            d = dlugosci(p.P); z = 1.6*rp; x = np.clip((d-(Lp-z))/z, 0, 1); p.r = p.r*np.sqrt(np.maximum(.03, 1-x**2)); p.kon = 1
        for o in D:
            if dalej and o is g: przedluz(o, p); continue
            cof = min(2.2*rp, .45*Lp); s = np.linspace(Lp-cof, Lp, 4)[:-1]; pre = na_osi(p.P, s/Lp); styk = np.linalg.norm(o.P[0]-p.P[-1]) < 1.5; o.r = np.r_[np.repeat(o.r[0], len(pre)), o.r[1:] if styk else o.r]; o.P = np.vstack([pre, o.P[1:] if styk else o.P]); o.przes += cof; o.pocz, o.odC, o.odS = 2, p, Lp-cof-p.przes
    for o in L:
        if o.do and o.kon == 0:
            p = cel(o.do[0], o)
            if p is not None: o.kon, o.doC, o.doS = 2, p, o.do[0][2]*p.L0
    # 2b. końce, które dotykają innego nerwu, choć nikt nie wpisał połączenia (typowe w splotach autonomicznych): spajamy je, żeby nie było przerw
    from nerwy import najblizszy
    auto = lambda q: bool(q.get('wlokna')) and not set(q['wlokna']) & set('rc') or q['id'].startswith(('splot-', 'nerwy-podbrzuszne', 'nerw-trzewny', 'nerwy-trzewne', 'pien-wspolczulny')) and q['id'] not in ('splot-szyjny', 'splot-ramienny', 'splot-ledzwiowy', 'splot-krzyzowy')
    pudla = [(o, o.P.min(0)-4, o.P.max(0)+4) for o in L]
    def boczny(o, c, k):                                                   # koniec o wchodzi w c z boku tuż za jego początkiem
        d = dlugosci(c.P); rc = float(np.interp(4, d, c.r)); s0 = c.przes; X = [na_osi(c.P, min(1, (s0+f*rc)/d[-1])) for f in (1.3, 3.8)]; m = max(3, len(o.P)-4) if len(o.P) > 6 else len(o.P)-1; n = len(X); o.P = np.vstack([o.P[:m], *X]); o.r = np.r_[o.r[:m], np.linspace(o.r[m-1], min(.52*rc, .8*o.r[-1]), n)]; o.kon, o.doC, o.doS = 2, c, 3.8*rc
    for o in L:
        q = S[o.si]
        if q['rodzaj'] in ('zwoj', 'korzen') or q['id'] in ('nic-koncowa', 'pien-nerwu-rdzeniowego'): continue
        for k in (0, -1):
            if (o.pocz or o.od) if k == 0 else (o.kon or o.do): continue
            X = o.P[k]; T = kier0(o.P) if k == 0 else -kierK(o.P); W = []           # T – od końca w głąb o
            for p, lo, hi in pudla:
                s = S[p.si]
                if p is o or s['rodzaj'] == 'korzen' or (X < lo).any() or (X > hi).any() or not (p.str == o.str or 'S' in (p.str, o.str)): continue
                u, Q, d = najblizszy(p.P, X); rp = float(np.interp(u, np.linspace(0, 1, len(p.r)), p.r)); kraj = u < .02 or u > .98; styk = d < .7 and kraj
                if d-rp > .25 or not (styk or s['rodzaj'] == 'zwoj' or s['id'] == q['id'] or auto(s) and auto(q)): continue
                W.append(((0 if s['rodzaj'] == 'zwoj' else 1 if styk else 2), -(kierK(p.P) if u > .5 else -kier0(p.P))@T, d, p, u))
            if not W: continue
            _, _, d, p, u = min(W, key=lambda w: w[:3]); s = S[p.si]; dl = dlugosci(p.P)[-1]
            if s['rodzaj'] == 'zwoj':                                       # do środka zwoju, bo sam zwój zwęża się ku końcom
                if u < .15 or u > .85: G = na_osi(p.P, np.array([.5, .28 if u < .5 else .72])); o.P, o.r = (np.vstack([G, o.P]), np.r_[o.r[0], o.r[0], o.r]) if k == 0 else (np.vstack([o.P, G[::-1]]), np.r_[o.r, o.r[-1], o.r[-1]]); o.przes += np.linalg.norm(G[1]-o.P[2])+np.linalg.norm(G[0]-G[1]) if k == 0 else 0
            elif k == 0 and u > .98 and p.kon == 0 and kierK(p.P)@T > -.2: przedluz(o, p)
            elif k == 0 and u < .02 and p.pocz == 0 and not p.od and -kier0(p.P)@T > -.2: przedluz(o, p, True)
            elif k == -1 and u > .98 and p.kon == 0 and not p.do:           # dwa końce naprzeciw siebie (pętla): zakładka wewnątrz p
                z = min(.8*p.r[-1], .3*dl); o.P = np.vstack([o.P, na_osi(p.P, np.array([dl-z/2, dl-z])/dl)]); o.r = np.r_[o.r[:-1], .95*p.r[-1], .95*p.r[-1], .95*p.r[-1]]; o.kon = p.kon = 1
            elif k == -1 and u < .02 and p.pocz == 0 and not p.od and kier0(p.P)@-T > -.2: przedluz(p, o)
            elif k == -1 and (u > .98 and p.kon == 1 or u < .02 and p.pocz == 1):
                c = next((c for c in L if c.odC is p and c.pocz == 1), None) if u > .98 else p
                if c is not None and c is not o: boczny(o, c, k)
            elif k == 0: o.pocz, o.odC, o.odS = 2, p, min(max(u*dl, .6), dl-.6)-p.przes
            else: o.kon, o.doC, o.doS = 2, p, min(max(u*dl, .6), dl-.6)-p.przes
    # poziom odcinka: droga głównego nerwu do kanału kręgowego (pnie, pęczki, gałęzie brzuszne) jest widoczna razem z nim, choć sama ma poziom głębszy
    wpad = {}
    for o in L:
        if o.doC is not None: wpad.setdefault(id(o.doC), []).append(o)
    def wyzej(o, p, gl=0):
        for q in ([o.odC] if o.odC is not None else [])+wpad.get(id(o), []):
            s = S[q.si]
            if gl < 12 and q.poziom > p and s['rodzaj'] not in ('zwoj', 'korzen') and s['id'] != 'pien-nerwu-rdzeniowego': q.poziom = p; wyzej(q, p, gl+1)
    for o in list(L):
        if o.poziom == 1: wyzej(o, 1)
    # 3. numery i ułamki po zmianach długości
    nr = 0
    for o in L: o.nr = nr; nr += 2 if o.str == 'LP' else 1; o.L = dlugosci(o.P)[-1]
    ul = lambda p, s: round(float(np.clip((s+p.przes)/p.L, 0, 1)), 4)
    for o in L: o.odU = ul(o.odC, o.odS) if o.odC is not None else 0; o.doU = ul(o.doC, o.doS) if o.doC is not None else 0; W = wezly(o.P, o.r, .13 if o.r.mean() > 1 else .09); o.K, o.kr = o.P[W], o.r[W]
    if druk:
        for u in uw: print('  UWAGA', u)
    return S, L, uw


# źródła modeli: każda paczka zawiera dane z jednego źródła i niesie jego podpis i licencję
ZRODLA = {'wlasne': dict(n='opracowanie własne według Bochenka na bryłach BodyParts3D', lic=None)}
def zrodla(): f = DANE/'zrodla.json'; return {**ZRODLA, **(json.loads(f.read_text()) if f.exists() else {})}


# okolice z rejestru zebrane w paczki pobierane razem (mało plików, mało czekania); nieznana okolica dostaje paczkę o swojej nazwie
ZBIOR = {'o-podstawa-czaszki': 'glowa', 'o-oczodol': 'glowa', 'o-twarz': 'glowa', 'o-twarz-gleboka': 'glowa', 'o-nos-i-podniebienie': 'glowa', 'o-kosc-skroniowa': 'glowa', 'o-szyja-splot-szyjny': 'szyja', 'o-szyja-gleboka': 'szyja', 'o-splot-ramienny': 'kg', 'o-ramie-i-przedramie': 'kg', 'o-reka': 'kg',
         'o-splot-ledzwiowo-krzyzowy': 'kd', 'o-udo': 'kd', 'o-podudzie': 'kd', 'o-stopa': 'kd', 'o-miednica-i-krocze': 'tulow', 'o-tulow': 'tulow', 'o-klatka-piersiowa': 'tulow', 'o-jama-brzuszna': 'tulow', 'o-uklad-autonomiczny': 'tulow'}
def rejestr(): from nerwy import rejestry; return rejestry()
def sceny(): from nerwy import sceny as s; return s()
def zbior(ok):
    """do której paczki należy okolica: głowa, szyja, tułów, kończyny, a dla pozostałych jedna paczka na rejestr (pien, kresomozgowie…) – dzięki temu plików jest mało"""
    return ZBIOR.get(ok) or sceny().get(ok, {}).get('rejestr') or ok.replace('_', '-').removeprefix('o-')


POLA = ('id', 'cz', 'pl', 'la', 'nazwa', 'skr', 'ozn', 'rodzaj', 'poziom', 'okolica', 'wlokna', 'seg', 's', 'miesnie', 'skora', 'bryly', 'widok', 'splot', 'bezNapisu', 'waga', 'tryb')
def skr_rej(q): return None if q.get('nazwa') else (rejestr().get(q['id']) or {}).get('skr')                       # krótki napis na scenę podany w rejestrze
def opis(q): d = {k: q[k] for k in POLA if q.get(k) not in (None, [], '')}; d.setdefault('skr', skr_rej(q) or skrot(q.get('nazwa') or q['pl'])); d['od'] = [z['id']+(f"#{z['cz']}" if z.get('cz') is not None else '') for z in q.get('od', [])]; return d


def zapisz(nazwa, meta, dane=b''):
    PACZKI.mkdir(parents=True, exist_ok=True); b = base64.b64encode(gzip.compress(dane, 9, mtime=0)).decode() if dane else ''; zr = meta.get('zr'); gl = f"/* {zrodla()[zr]['n']} · {zrodla()[zr]['lic']} */\n" if zr and zr != 'wlasne' else ''
    t = gl+'(self.ATLAS_P=self.ATLAS_P||[]).push(["%s",%s,"%s"]);\n' % (nazwa, json.dumps(meta, ensure_ascii=False, separators=(',', ':')), b); (PACZKI/f'{nazwa}.js').write_text(t); return len(gzip.compress(t.encode(), 9))


def nr_dla(o, p):
    """numer rodzica albo celu po tej samej stronie ciała: struktura rysowana obustronnie ma numery nr (lewa) i nr+1 (prawa)"""
    return -1 if p is None else p.nr+(1 if o.str == 'P' and p.str == 'LP' else 0)
def prawy(o):
    """gałąź rysowana po obu stronach, której rodzic ma osobny przebieg po prawej: numer i ułamek na prawym rodzicu"""
    if o.str != 'LP': return None
    from nerwy import najblizszy; W = []
    for p, konc, s in ((o.odC, 0, o.odS), (o.doC, -1, o.doS)): W += [p.para.nr, round(float(najblizszy(p.para.P, odbicie(o.P[konc]))[0]), 4)] if p is not None and p.str == 'L' and p.para is not None else [-1, 0]
    return W if W[0] >= 0 or W[2] >= 0 else None


def kolejnosc():
    k = [w.strip() for w in (DANE/'kolejnosc.txt').read_text().splitlines() if w.strip() and w[0] != '#']; return [f for f in k if (DANE/f'{f}.py').exists()]+sorted(f.stem for f in DANE.glob('[a-z]*.py') if f.stem not in k)
def okolice(od=None):
    """buduje wszystkie okolice po kolei (z podaną: tylko ją i te, które stoją po niej)"""
    K = kolejnosc(); K = K[K.index(od):] if od else K
    for f in K:
        r = subprocess.run([sys.executable, str(DANE/f'{f}.py')])
        if r.returncode: raise SystemExit(f'okolica {f}: błąd')


def nerwy():
    S, L, uw = zloz(); grupy = {}
    for f in PACZKI.glob('nerwy*.js'): f.unlink()
    for o in L: q = S[o.si]; g = 'nerwy' if o.poziom <= 2 else 'nerwy-'+zbior(q['okolica']); grupy.setdefault(g+('' if o.zr == 'wlasne' else '-'+o.zr), []).append(o)
    pacz = {}; ile = {}
    for g, O in grupy.items():
        idx = {}; st = []; od = []; dane = bytearray(); wej = O[0].poziom <= 2
        for o in O:
            if o.si not in idx: idx[o.si] = len(st); st.append(opis(S[o.si]))
            od.append([o.nr, idx[o.si], o.str, len(o.K), o.pocz, nr_dla(o, o.odC), o.odU, o.kon, nr_dla(o, o.doC), o.doU, o.poziom, (1 if o.odC is not None and o.odC.str == 'LP' else 0)+(2 if o.doC is not None and o.doC.str == 'LP' else 0)+(4 if o.zlanie else 0)]+(po if (po := prawy(o)) else [])); q = np.round(o.K/KROK).astype(int); d = np.diff(np.vstack([[0, 0, 0], q]), axis=0); rr = np.clip(np.round(o.kr/KROK_R), 2, 255).astype(int)
            for (x, y, z), r in zip(d, rr): dane += struct.pack('<hhhB', x, y, z, r)
        w = zapisz(g, dict(typ='nerwy', zr=O[0].zr, st=st, od=od), bytes(dane)); P = np.concatenate([o.K for o in O]); c = (P.min(0)+P.max(0))/2; lus = all(o.str == 'LP' for o in O)
        pacz[g] = dict(typ='nerwy', kB=round(w/1024, 1), ile=len(O), **({'zr': O[0].zr} if O[0].zr != 'wlasne' else {}), **({'wejscie': 1} if wej else {})); ile[g] = (len(O), sum(len(o.K) for o in O), w)
        if not wej: pacz[g].update(od=1.35, b=[round(float(v), 1) for v in (*c, np.linalg.norm(P-c, axis=1).max())], **({'lustro': 1} if lus and c[0] > 40 else {}))
    for g, (n, k, w) in sorted(ile.items()): print(f'  {g:26} {n:4} odcinków {k:6} punktów {w/1024:7.1f} KB')
    gdzie = {}
    for g, O in grupy.items():
        for o in O: gdzie.setdefault(o.si, set()).add(g)
    bry = json.loads((PACZKI/'bryly.json').read_text()) if (PACZKI/'bryly.json').exists() else {}; pacz.update(bry.get('paczki', {}))
    st = []
    for i, q in enumerate(S):
        d = {k: q[k] for k in ('id', 'cz', 'pl', 'la', 'nazwa', 'ozn', 'poziom', 'okolica', 'rodzaj', 'tryb', 'bryly', 'p', 'prom') if q.get(k) not in (None, [])}; d['skr'] = q.get('skr') or skr_rej(q) or skrot(q.get('nazwa') or q['pl'])
        if q.get('p'): d.update(strona='S' if q['strona'] == 'S' else 'LP', s=q.get('s'), **({'widok': q['widok']} if q.get('widok') else {}))
        d['od'] = [z['id']+(f"#{z['cz']}" if z.get('cz') is not None else '') for z in q.get('od', [])]; g = sorted(gdzie.get(i, ())); d['pak'] = g[-1] if g else None; st.append(d)
    czyt = lambda n: json.loads((DANE/n).read_text()) if (DANE/n).exists() else {}
    RJ, SC = rejestr(), sceny(); mam = {}
    for i, q in enumerate(S): mam.setdefault(q['id'], []).append(i)
    # nazwy zbiorcze (sploty jako całość, „nerwy czaszkowe” itp.): z jakich gotowych struktur się składają
    dz = {}
    for q in RJ.values(): dz.setdefault(q.get('rodzic'), []).append(q['id'])
    for i, q in enumerate(S):
        if q.get('splot') and (q['rodzaj'] in ('korzen', 'pien', 'peczek', 'czesc', 'petla', 'splot') or q['id'] == 'galaz-brzuszna-nerwu-rdzeniowego'): mam.setdefault('+'+q['splot'], []).append(i)
    mam['korzenie-splotu-ramiennego'] = [i for i, q in enumerate(S) if q['id'] == 'galaz-brzuszna-nerwu-rdzeniowego' and q.get('splot') == 'splot-ramienny']; mam.setdefault('+splot-ledzwiowo-krzyzowy', mam.get('+splot-ledzwiowy', [])+mam.get('+splot-krzyzowy', []))
    def czesci(i, gl=0):
        if i in mam: return set(mam[i])
        if '+'+i in mam: return set(mam['+'+i])
        q = RJ.get(i, {}); W = set()
        if gl < 8:
            for c in q.get('czesci') or dz.get(i, []): W |= czesci(c, gl+1)
        return W
    gr = [dict(id=q['id'], pl=q['pl'], la=q.get('la'), skr=q.get('skr') or skrot(q['pl']), poziom=q['poziom'], okolica=q.get('okolica'), s=q.get('strona'), cz=sorted(c)) for q in RJ.values() if q['id'] not in {s_['id'] for s_ in S} and q.get('gdzie') != 'schemat' and (q.get('grupa') or '+'+q['id'] in mam or q['id'] in mam or q['rodzaj'].startswith(('część', 'odcinek'))) and (c := czesci(q['id']))]
    # okolice: kamera z pliku okolicy albo z okolice.json, lista struktur i kolejność podpisów z dane/sceny_*.json
    ok = czyt('okolice.json'); skora = {}
    for f in sorted(GOTOWE.glob('*.json')):
        d = json.loads(f.read_text())
        if d.get('widok') and d['okolica'] not in ok: ok[d['okolica']] = d['widok']
        skora.update(d.get('pola') or {})
    for k, sc in SC.items():
        if k not in ok: continue
        idx = sorted({i for s_ in sc.get('struktury', []) for i in mam.get(s_, [])} | {i for i, q in enumerate(S) if q['okolica'] == k}); ok[k] = {'n': sc['tytul'], **ok[k], 'st': idx, 'pod': [s_ for s_ in sc.get('podpisy', []) if s_ in mam or any(g_['id'] == s_ for g_ in gr)]}
    for k, q in ok.items():                                                # okolica, w której prawie nic nie ma poziomu 1–2 (np. jądra wzgórza), pokazuje poziom 3 od razu
        if 'poziom' not in q and k != 'o-cala-postac' and sum(S[i]['poziom'] <= 2 for i in q.get('st', [])) < 4 and q.get('st'): q['poziom'] = 3
    ok = {**{k: ok[k] for k in SC if k in ok}, **ok}; import cialo as Z; uz = {m for q in S for m in q.get('miesnie') or []}; nb = {i: o['n'] for (i, s_), (p_, o) in Z.spis().items() if i in uz}
    wej = [n for n, p in pacz.items() if p.get('wejscie')]; w = zapisz('spis', dict(typ='spis', st=st, gr=gr, nazwyB=nb, paczki=pacz, okolice=ok, skora={k: {'k': v['k'], 'obok': v['obok']} for k, v in skora.items()}, zrodla=zrodla(), wejscie=wej)); print(f'  spis: {len(st)} struktur i {len(gr)} nazw zbiorczych, {len(ok)} okolic, {w/1024:.1f} KB; wejście: {", ".join(wej)}')
    return uw


# ——— bryły ———
def _obiekty(paczki, warunek=lambda o: True):
    import cialo as Z; W = []
    for p in paczki:
        q = Z.paczka(p); D = {}
        for o in q['obiekty']:
            if warunek(o): D.setdefault((o['id'], o['str'] if not o.get('lustro') else 'L', o['g']), []).append(o)
        for (i, s, g), L in D.items():
            o = next((x for x in L if not x.get('lustro')), L[0]); v0, nv = o['w']; t0, nt = o['t']; e = dict(id=i, n=o['n'], la=o.get('la'), g=o['g'], mat=o['mat'], gleb=o.get('gleb', 0), str=o['str'], l=None, paczka=p)
            m = next((x for x in L if x.get('lustro')), None)
            if m: e['l'] = float(np.median(q['poz'][v0:v0+nv, 0]+q['poz'][m['w'][0]:m['w'][0]+nv, 0]))
            e.update(v=np.array(q['poz'][v0:v0+nv], 'f4'), nn=np.array(q['nor'][v0:v0+nv], 'f4'), t=np.array(q['idx'].reshape(-1)[t0:t0+nt].reshape(-1, 3).astype('i8')-v0, 'u4'), A=np.stack([q['ao'][v0:v0+nv], q['go'][v0:v0+nv], q['kr'][v0:v0+nv]], 1), wl=np.array(q['wl'][v0:v0+nv]) if q['wl'] is not None and o['g'] in ('miesien', 'sciegno') else None)
            if i in Z.ZAMIENIONE and m: e['v'][:, 0] = e['l']-e['v'][:, 0]; e['nn'][:, 0] *= -1; e['t'] = e['t'][:, ::-1].copy()
            if i in Z.OBIE_STRONY: tt = e['t'][(e['v'][:, 0][e['t']] > -.65).all(1)]; uz = np.unique(tt); mm = np.zeros(len(e['v']), 'u4'); mm[uz] = np.arange(len(uz)); e.update(v=e['v'][uz], nn=e['nn'][uz], t=mm[tt].astype('u4'), A=e['A'][uz], wl=None if e['wl'] is None else e['wl'][uz], l=-1.3 if abs(float(e['v'][uz][:, 0].mean())) < 90 else 0.)
            W.append(e)
    return W


def uprosc(L, blad, udzial=.02, waga=.35):
    """uproszczenie do podanego błędu w mm z zachowaniem cieniowania (meshoptimizer)"""
    p = ROB/'rob/uprosc'; p.parent.mkdir(parents=True, exist_ok=True); b = bytearray(); op = []
    for e in L: v = e['v'].astype('<f4').tobytes()+e['nn'].astype('<f4').tobytes(); o = len(b); b += v; t = e['t'].astype('<u4').tobytes(); q = len(b); b += t; op.append(dict(v=[o, len(e['v'])], t=[q, len(e['t'])], bl=blad(e) if callable(blad) else blad, w=waga, min=udzial))
    Path(str(p)+'.bin').write_bytes(b); Path(str(p)+'.json').write_text(json.dumps(op)); subprocess.run(['node', str(Path(__file__).parent/'uprosc.mjs'), str(p)], check=True, cwd=ROB); r = np.frombuffer(Path(str(p)+'.wyj.bin').read_bytes(), '<u4'); op = json.loads(Path(str(p)+'.wyj.json').read_text()); W = []
    for e, (o, n) in zip(L, op):
        t = r[o//4:o//4+n].reshape(-1, 3); uz = np.unique(t)
        if len(t) < 4: W.append(e); continue
        m = np.zeros(len(e['v']), 'u4'); m[uz] = np.arange(len(uz)); W.append({**e, 'v': e['v'][uz], 'nn': e['nn'][uz], 't': m[t], 'A': e['A'][uz], 'wl': None if e['wl'] is None else e['wl'][uz]})
    return W


def koduj(nazwa, L, meta):
    """siatki → paczka .js w formacie silnik/src/dekoder.js"""
    ob, b = [], bytearray()
    def daj(a): a = np.ascontiguousarray(a); o = len(b); b.extend(a.tobytes()); return o
    for e in L:
        v, t = e['v'], e['t']; ln = np.median(np.linalg.norm(v[t[:, 0]]-v[t[:, 1]], axis=1)); krok = float(f'{float(np.clip(ln/40, .02, .3)):.2g}'); A = e['A'] if e['wl'] is None else np.concatenate([e['A'], e['wl']], 1); ob.append(dict(id=e['id'], n=e['n'], la=e['la'], g=e['g'], mat=e['mat'], gleb=e['gleb'], str=e['str'], nv=len(v), nt=len(t), krok=krok, p=daj(v.astype('<f4')), nn=daj(e['nn'].astype('<f4')), t=daj(t.astype('<u4')), a=daj(A.astype('u1')), w=int(e['wl'] is not None), l=e['l'], d=None))
        while len(b) % 4: b.append(0)
    p = ROB/f'rob/k_{nazwa}'; Path(str(p)+'.bin').write_bytes(b); Path(str(p)+'.json').write_text(json.dumps(dict(pak=nazwa, ob=ob), ensure_ascii=False)); r = subprocess.run(['node', '--max-old-space-size=3000', str(Path(__file__).parent/'koder.mjs'), str(p), str(ROB/f'rob/{nazwa}.json')], capture_output=True, text=True)
    if r.returncode: print(r.stdout[-600:], r.stderr[-2500:]); raise SystemExit(1)
    J = json.loads((ROB/f'rob/{nazwa}.json').read_text()); w = zapisz(nazwa, {**J, 'typ': 'bryly', 'lod': meta.get('lod', 0), 'zr': meta.get('zr', 'bp3d')}); V = np.concatenate([np.concatenate([e['v'], e['v']*[-1, 1, 1]]) if e['l'] is not None and meta.get('obie', True) else e['v'] for e in L]); c = (V.min(0)+V.max(0))/2; nt = sum(len(e['t'])*(2 if e['l'] is not None else 1) for e in L)
    for x in ('.bin', '.json'): Path(str(p)+x).unlink()
    print(f'  {nazwa:22} {len(L):4} brył {nt:7} trójkątów {w/1024:7.1f} KB', flush=True); return dict(typ='bryly', kB=round(w/1024, 1), trojkaty=nt, id=sorted({e['id'] for e in L}), b=[round(float(x), 1) for x in (*c, np.linalg.norm(V-c, axis=1).max())], **meta)


# podział brył na paczki: nazwa → (skąd, warunek, błąd uproszczenia mm, opis)
GLOWA = {'kosc-czolowa', 'kosc-ciemieniowa', 'kosc-potyliczna', 'kosc-skroniowa', 'kosc-klinowa', 'kosc-sitowa', 'malzowina-dolna', 'kosc-lzowa', 'kosc-nosowa', 'lemiesz', 'szczeka', 'kosc-podniebienna', 'kosc-jarzmowa', 'zuchwa', 'kosc-gnykowa', 'zeby-gorne', 'zeby-dolne'}
def okol_kosci(i):
    if i in GLOWA or i.startswith('kreg-c'): return 'glowa'
    if any(x in i for x in ('ramienna', 'promieniowa', 'lokciowa', 'reki', 'srodrecza', 'lodeczkowata', 'ksiezyc', 'trojgran', 'groch', 'czworoboczna', 'glowkow', 'haczyk')): return 'kg'
    if any(x in i for x in ('udowa', 'rzepka', 'piszczel', 'strzalka', 'skokowa', 'pietowa', 'lodkowata', 'klinowata', 'szescienna', 'stopy', 'srodstopia', 'trzeszczki')): return 'kd'
    return 'tulow'
MOZG_Z = {'mozdzek', 'most', 'rdzen-przedluzony', 'srodmozgowie', 'plat-potyliczny', 'placik-ciemieniowy-gorny', 'wyspa'}
KO = ('kosc', 'chrzastka')
def wlasne():
    """bryły z plików okolic (O.bryla → gotowe/<okolica>.npz): po jednej paczce na zbiór okolic; te z poziomem 1 trafiają do wejścia"""
    f = PACZKI/'bryly.json'; J = json.loads(f.read_text()); P = J['paczki']; gr = {}
    for x in GOTOWE.glob('*.npz'):
        z = np.load(x, allow_pickle=False); op = json.loads(str(z['opis'])); d = json.loads((GOTOWE/f'{x.stem}.json').read_text()); po = {q['id']: q for q in d['struktury'] if q.get('bryly')}; RJ = rejestr()
        for i, b in op.items():
            v, t = z[f'{i}|v'].astype('f4'), z[f'{i}|t'].astype('u4'); a, bb, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(bb-a, c-a); n = np.zeros_like(v); [np.add.at(n, t[:, k], fn) for k in range(3)]; n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
            s_, ile = np.zeros_like(v), np.zeros(len(v)); [(np.add.at(s_, t[:, k], v[t[:, (k+1) % 3]]), np.add.at(ile, t[:, k], 1)) for k in range(3)]; de = s_/np.maximum(ile, 1)[:, None]-v; wk = np.einsum('ij,ij->i', de, n)/np.maximum(np.linalg.norm(de, axis=1)+.35*np.median(np.linalg.norm(bb-a, axis=1)), 1e-6); ao = np.clip(1-1.1*np.clip(wk, 0, 1), .25, 1); A = np.stack([ao*255, np.full(len(v), 255), np.clip(128-wk*110, 0, 255)], 1).astype('u1')
            lp = b['strona'] == 'L+P'; pz = RJ.get(i, {}).get('poziom', po[i]['poziom']); g = 'bryly-wlasne' if pz == 1 else 'bryly-'+zbior(ok_ if (ok_ := RJ.get(i, {}).get('okolica') or '').startswith('o-') else d['okolica']); g += '' if b.get('zr', 'wlasne') == 'wlasne' else '-'+b['zr']
            e = dict(id=i, n=b['n'], la=po[i].get('la'), g={'rdzen': 'rdzen', 'mozg': 'mozg', 'oko': 'oko', 'narzad': 'narzad', 'kosc': 'kosc', 'chrzastka': 'chrzastka', 'miesien': 'miesien', 'naczynie': 'naczynie', 'zyla': 'zyla'}.get(b['mat'], 'narzad'), mat=b['mat'], gleb=0, str='L' if lp else 'S', l=-1.3 if lp else None, v=v, nn=n, t=t, A=A, wl=None, ok=(RJ.get(i, {}).get('okolica') if (RJ.get(i, {}).get('okolica') or '').startswith('o-') else d['okolica'])); gr.setdefault((g, b.get('zr', 'wlasne'), pz == 1), []).extend(uprosc([e], b['blad']) if b.get('blad') else [e])
    # duża paczka (np. całe kresomózgowie) dzieli się na okolice: najcięższe dostają własny plik, reszta zostaje razem
    for k in [k for k in gr if not k[2] and sum(len(e['t']) for e in gr[k]) > 60000]:
        g, zr, _ = k; wg = {}
        for e in gr.pop(k): wg.setdefault(e['ok'], []).append(e)
        for ok, L in wg.items(): gr.setdefault((g+'-'+ok.removeprefix('o-') if sum(len(e['t']) for e in L) > 15000 else g, zr, False), []).extend(L)
    for n in [n for n in P if n.startswith('bryly-')]: del P[n]; (PACZKI/f'{n}.js').unlink(missing_ok=True)
    for (g, zr, wej), L in gr.items():
        lus = all(e['l'] is not None for e in L); P[g] = koduj(g, L, dict(war=sorted({{'rdzen': 'mozg', 'chrzastka': 'kosc', 'zyla': 'naczynie'}.get(e['g'], e['g']) for e in L}), zr=zr, wlasne=1, **({'wejscie': 1} if wej else {'od': 1.5}), **({'lustro': 1} if lus else {})))
    f.write_text(json.dumps(J, ensure_ascii=False, separators=(',', ':')))


def bryly(ktore=None):
    f = PACZKI/'bryly.json'; J = json.loads(f.read_text()) if f.exists() else dict(paczki={}); P = J['paczki']
    if not ktore: [P.pop(k) for k in list(P) if not k.startswith('bryly-')]                                        # własne bryły okolic zostają
    def rob(n, L, meta):
        if ktore and n not in ktore: return
        P[n] = koduj(n, L() if callable(L) else L, meta)
    kosci = lambda ok: _obiekty(['podstawa'], lambda o: o['g'] in KO and (ok is None or okol_kosci(o['id']) == ok))
    rob('cialo', lambda: uprosc(_obiekty(['podstawa'], lambda o: o['g'] in KO), lambda e: 1.45 if len(e['v']) > 300 else .7, waga=.12)+uprosc(_obiekty(['podstawa'], lambda o: o['g'] == 'skora'), .9, waga=.15)+uprosc(_obiekty(['mozg'], lambda o: o['g'] == 'mozg' and (o['id'].startswith('zakret') or o['id'] in MOZG_Z)), 1.05, waga=.12), dict(war=['kosc', 'skora', 'mozg'], wejscie=1))
    for ok, nz in (('glowa', 'kosci-glowa'), ('kg', 'kosci-kg'), ('kd', 'kosci-kd'), ('tulow', 'kosci-tulow')): rob(nz, lambda ok=ok: kosci(ok), dict(war=['kosc'], lod=1))
    rob('miesnie', lambda: uprosc(_obiekty(['miesnie-kg', 'miesnie-kd', 'miesnie-tulow', 'miesnie-glowa'], lambda o: o['g'] in ('miesien', 'sciegno')), 1.1), dict(war=['miesien']))
    for nz in ('kg', 'kd', 'tulow', 'glowa'): rob('miesnie-'+nz, lambda nz=nz: _obiekty(['miesnie-'+nz], lambda o: o['g'] in ('miesien', 'sciegno')), dict(war=['miesien'], lod=1))
    rob('narzady', lambda: uprosc(_obiekty(['podstawa'], lambda o: o['g'] == 'narzad')+_obiekty(['narzady'], lambda o: o['g'] == 'narzad')+_obiekty(['miesnie-glowa'], lambda o: o['g'] in ('narzad', 'chrzastka')), .7), dict(war=['narzad']))
    rob('mozg', lambda: _obiekty(['mozg'], lambda o: o['g'] in ('mozg', 'oko') and o['id'] != 'rdzen-kregowy'), dict(war=['mozg', 'oko'], lod=1))
    f.write_text(json.dumps(J, ensure_ascii=False, separators=(',', ':')))


def strona():
    """próbna strona: index.html + atlas.js + atlas.css + paczki/ – działa z dysku i po wstawieniu na serwer"""
    PROBA.mkdir(parents=True, exist_ok=True); subprocess.run(['node', str(ATLAS/'silnik/zbuduj.mjs'), '--do', str(WYJSCIE)], check=True)
    if PACZKI != PROBA/'paczki':
        shutil.rmtree(PROBA/'paczki', ignore_errors=True); (PROBA/'paczki').mkdir()
        for f in PACZKI.glob('*.js'): shutil.copy(f, PROBA/'paczki')
    if WYJSCIE != PROBA:
        for f in ('atlas.js', 'atlas.css'): shutil.copy(WYJSCIE/f, PROBA)
    w = hashlib.sha1(b''.join(f.read_bytes() for f in sorted(PROBA.rglob('*.js')))).hexdigest()[:8]; t = (ATLAS/'silnik/proba.html').read_text().replace('{{WERSJA}}', w); kr = REPO/'nerwowy/robocza/final/src/kroje'
    for n in ('Atkinson-latin.woff2', 'Atkinson-latin-ext.woff2', 'Ysabeau-latin.woff2', 'Ysabeau-latin-ext.woff2', 'Ysabeau-pochyly.woff2'): t = t.replace('{{'+n+'}}', 'data:font/woff2;base64,'+base64.b64encode((kr/n).read_bytes()).decode())
    (PROBA/'index.html').write_text(t); pl = [f for f in PROBA.rglob('*.*') if f.is_file()]; print(f'próbna strona: {PROBA}/index.html · {len(pl)} plików, razem {sum(f.stat().st_size for f in pl)/1024:.0f} KB na dysku')
    sp = json.loads((PACZKI/'spis.js').read_text().split('.push(', 1)[1].rsplit(')', 1)[0])[1]; gz = lambda f: len(gzip.compress(f.read_bytes(), 9)); wej = gz(PROBA/'index.html')+gz(PROBA/'atlas.js')+gz(PROBA/'atlas.css')+gz(PROBA/'paczki/spis.js')+sum(gz(PROBA/f'paczki/{n}.js') for n in sp['wejscie']); print(f'wejście do atlasu po spakowaniu: {wej/1024:.0f} KB')


if __name__ == '__main__':
    co = sys.argv[1] if len(sys.argv) > 1 else 'wszystko'
    if co == 'proba':
        PROBA = Path(sys.argv[2]).resolve(); WYJSCIE = PROBA; stare, PACZKI = PACZKI, PROBA/'paczki'; PACZKI.mkdir(parents=True, exist_ok=True); (PACZKI/'bryly.json').write_text((stare/'bryly.json').read_text())
        for f in stare.glob('*.js'):
            if not f.name.startswith(('nerwy', 'spis', 'bryly-')): shutil.copy(f, PACZKI)
        wlasne(); nerwy(); strona()
    if co == 'bryly': bryly(set(sys.argv[2:]) or None)
    if co == 'wszystko':
        okolice()
    if co == 'okolice': okolice(sys.argv[2] if len(sys.argv) > 2 else None)
    if co in ('nerwy', 'wszystko'): wlasne(); nerwy()
    if co in ('strona', 'wszystko'): strona()
