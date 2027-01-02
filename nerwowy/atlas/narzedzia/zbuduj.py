#!/usr/bin/env python3
"""Składa dane atlasu w paczki, które czyta przeglądarka, i całą próbną stronę.

AUTOR OKOLICY (pracuje u siebie, niczego wspólnego nie zmienia):
  python3 narzedzia/zbuduj.py okolica oczodol                  # jego plik + kontrola + strona do obejrzenia w S/nerw/atlas/okolice/oczodol/ (S – katalog roboczy)
  python3 narzedzia/zbuduj.py okolica oczodol --wyjscie KATALOG --z twarz_gleboka      # własny katalog; --z: razem z niescaloną jeszcze okolicą sąsiada

SCALAJĄCY PARTIĘ (tylko jedna osoba naraz; puszczać w tle z dziennikiem):
  python3 narzedzia/zbuduj.py scal                             # wszystkie okolice → paczki → strona → kontrola każdej okolicy → tabela: waga, trójkąty, polecenia rysowania

  python3 narzedzia/zbuduj.py wydanie                          # strona działu z atlasem w środku → S/nerw/atlas/wydanie/ i lista plików do wysłania; po wysłaniu: wydanie --wyslane

WYGLĄD, KOD, SCHEMATY:
  python3 narzedzia/zbuduj.py strona [--do KATALOG] [--schematy KATALOG]    # silnik i powłoka + gotowe paczki + schematy → strona (3 s); bez --do: wspólna próbna strona
  python3 narzedzia/zbuduj.py nerwy        # wspólne osie → paczki nerwów i spis        python3 narzedzia/zbuduj.py bryly [nazwa]  # bryły ciała → paczki (tylko po zmianie podziału brył)
"""
import argparse, base64, gzip, hashlib, json, os, re, shutil, struct, subprocess, sys, time
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
from cialo import ATLAS, REPO, ROB, SCRATCH, dlugosci, na_osi
from nerwy import GOTOWE, DANE, MOJE, lacina, odbicie, pliki_gotowe, skrot, slug, zapisz_plik

PACZKI = WSPOLNE = ATLAS/'silnik/paczki'; PROBA = SCRATCH/'nerw/atlas/proba'; WYJSCIE = ATLAS/'silnik/wyjscie'
PRZYCISK_POMIARU = False                                                   # „Pomiar płynności” na ekranie startowym: wydanie robocze. WERSJA KOŃCOWA: False (i zbudować od nowa)
KAT = None                                                                 # katalog autora okolicy; None = wspólne wyniki
def gotowe(): return pliki_gotowe(KAT)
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
    for f in gotowe().values():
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
ZRODLA = {'wlasne': dict(n='opracowanie własne na bryłach BodyParts3D', lic=None)}
def zrodla(): f = DANE/'zrodla.json'; return {**ZRODLA, **(json.loads(f.read_text()) if f.exists() else {})}


# okolice z rejestru zebrane w paczki pobierane razem (mało plików, mało czekania); nieznana okolica dostaje paczkę o swojej nazwie
ZBIOR = {'o-podstawa-czaszki': 'glowa', 'o-oczodol': 'glowa', 'o-twarz': 'glowa', 'o-twarz-gleboka': 'glowa', 'o-nos-i-podniebienie': 'glowa', 'o-kosc-skroniowa': 'glowa', 'o-szyja-splot-szyjny': 'szyja', 'o-szyja-gleboka': 'szyja', 'o-splot-ramienny': 'kg', 'o-ramie-i-przedramie': 'kg', 'o-reka': 'kg',
         'o-splot-ledzwiowo-krzyzowy': 'kd', 'o-udo': 'kd', 'o-podudzie': 'kd', 'o-stopa': 'kd', 'o-miednica-i-krocze': 'tulow', 'o-tulow': 'tulow', 'o-klatka-piersiowa': 'tulow', 'o-jama-brzuszna': 'tulow', 'o-uklad-autonomiczny': 'tulow'}
def rejestr(): from nerwy import rejestry; return rejestry()
def sceny(): from nerwy import sceny as s; return s()
def zbior(ok):
    """do której paczki należy okolica: głowa, szyja, tułów, kończyny, a dla pozostałych jedna paczka na rejestr (pien, kresomozgowie…) – dzięki temu plików jest mało"""
    return ZBIOR.get(ok) or sceny().get(ok, {}).get('rejestr') or ok.replace('_', '-').removeprefix('o-')


def widoki_scen():
    """id → widok z list `widoki` we wszystkich dane/sceny_*.json; ten sam widok w dwóch plikach: listy struktur się sumują.
    Wpisy `z_okolicy` są tylko dla spisów: całe ujęcie opisuje plik okolicy i budowanie niczego z nich nie bierze"""
    W = {}
    for f in sorted((ATLAS/'dane').glob('sceny_*.json')):
        for w in (w for w in json.loads(f.read_text()).get('widoki', []) if not w.get('z_okolicy')): a = W.setdefault(w['id'], {**w}); a['struktury'] = list(dict.fromkeys([*a.get('struktury', []), *w.get('struktury', [])]))
    return W
POLA = ('id', 'cz', 'pl', 'la', 'nazwa', 'skr', 'ozn', 'rodzaj', 'poziom', 'okolica', 'wlokna', 'seg', 'segr', 's', 'miesnie', 'mies', 'skora', 'bryly', 'widok', 'splot', 'bezNapisu', 'waga', 'tryb', 'karta')
ZMYSLY = {'oko', 'ucho', 'smak-wech', 'skora'}                              # rejestry zmysłów (gdy scena sama nie mówi, do którego trybu należy)
def tryb_sceny(sc): return sc.get('tryb') or ('zmysly' if sc.get('rejestr') in ZMYSLY else 'uklad')
def tryb_struktury(id):
    """'zmysly' tylko wtedy, gdy struktura nie występuje w żadnej okolicy układu nerwowego (np. nerw wzrokowy należy do obu, więc pokazuje się i tu, i tu)"""
    S = [sceny()[s] for s in (rejestr().get(id) or {}).get('sceny') or [] if s in sceny()]; return 'zmysly' if S and all(tryb_sceny(s) == 'zmysly' for s in S) or not S and (rejestr().get(id) or {}).get('rejestr') in ZMYSLY else 'uklad'
def miesnie_z_bochenka():
    """nerw → mięśnie według Bochenka (pole `miesnie` w scenach; przy kilku scenach najdłuższy spis)"""
    if not hasattr(miesnie_z_bochenka, 'w'):
        W = miesnie_z_bochenka.w = {}
        for f in sorted((ATLAS/'dane').glob('sceny_*.json')):
            for v in json.loads(f.read_text()).values():
                for q in v if isinstance(v, list) else []:
                    for k, L in (q.get('miesnie') or {}).items() if isinstance(q, dict) and isinstance(q.get('miesnie'), dict) else []:
                        if isinstance(L, list) and len(L) > len(W.get(k, [])): W[k] = L
    return miesnie_z_bochenka.w
def inne(id):
    """inne nazwy tej samej struktury z rejestru – do szukania"""
    q = rejestr().get(id) or {}; return [x for x in [*(q.get('inne_pl') or []), *(q.get('inne_la') or [])] if isinstance(x, str)]
def skr_rej(q): return None if q.get('nazwa') else (rejestr().get(q['id']) or {}).get('skr')                       # krótki napis na scenę podany w rejestrze
def opis(q):
    q.setdefault('mies', miesnie_z_bochenka().get(q['id'])); r_ = rejestr().get(q['id']) or {}
    if q.get('cz') is None and r_.get('segmenty') and r_['segmenty'] != q.get('seg'): q['segr'] = r_['segmenty']                 # na karcie segmenty z rejestru; `seg` z pliku okolicy decyduje tylko, które korzenie świecą
    d = {k: q[k] for k in POLA if q.get(k) not in (None, [], '')}; d.setdefault('skr', skr_rej(q) or skrot(q.get('nazwa') or q['pl'])); d['od'] = [z['id']+(f"#{z['cz']}" if z.get('cz') is not None else '') for z in q.get('od', [])]; return d


def zapisz(nazwa, meta, dane=b''):
    PACZKI.mkdir(parents=True, exist_ok=True); b = base64.b64encode(gzip.compress(dane, 9, mtime=0)).decode() if dane else ''; zr = meta.get('zr'); gl = f"/* {zrodla()[zr]['n']} · {zrodla()[zr]['lic']} */\n" if zr and zr != 'wlasne' else ''
    t = gl+'(self.ATLAS_P=self.ATLAS_P||[]).push(["%s",%s,"%s"]);\n' % (nazwa, json.dumps(meta, ensure_ascii=False, separators=(',', ':')), b); zapisz_plik(PACZKI/f'{nazwa}.js', t); return len(gzip.compress(t.encode(), 9))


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
    """kolejność budowania: kolejnosc.txt, a nowe pliki na końcu (sama się poprawia: okolica, której zabrakło rodzica, buduje się jeszcze raz po reszcie)"""
    k = [w.strip() for w in (DANE/'kolejnosc.txt').read_text().splitlines() if w.strip() and w[0] != '#']; return [f for f in k if (DANE/f'{f}.py').exists()]+sorted(f.stem for f in DANE.glob('[a-z]*.py') if f.stem not in k)
def okolice(K=None, srodowisko=None):
    """buduje okolice z plików .py po kolei; zwraca {okolica: błąd} – w okolicy z błędem zostają poprzednie wyniki"""
    zle, K = {}, list(K or kolejnosc())
    for runda in range(3):
        jeszcze = []
        for f in K:
            r = subprocess.run([sys.executable, str(DANE/f'{f}.py')], capture_output=True, text=True, env={**os.environ, **(srodowisko or {})}); zle.pop(f, None)
            if r.returncode: zle[f] = (r.stderr.strip().splitlines() or ['?'])[-1]; jeszcze.append(f); continue
            brak = [w for w in r.stdout.splitlines() if ': brak rodzica' in w or ': brak celu' in w]
            if brak: jeszcze.append(f)
            if runda == 0 or brak: print(r.stdout.rstrip(), flush=True)
        if not jeszcze or len(jeszcze) == len(K): break
        K = jeszcze
    for f, b in zle.items(): print(f'  BŁĄD w pliku dane/nerwy/{f}.py: {b}  (zostają poprzednie wyniki)', flush=True)
    return zle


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
    ciecia, opB = {}, {}                                                        # pola przekrojów struktur z innych okolic i dodatkowe cechy brył
    for js in gotowe().values():
        d = json.loads(js.read_text()); x = js.with_suffix('.npz'); [ciecia.setdefault(i, [w[0], []])[1].extend(w[1]) for i, w in (d.get('ciecia') or {}).items()]
        if x.exists():
            for b, w in json.loads(str(np.load(x, allow_pickle=False)['opis'])).items(): opB[b] = {**w, 'ok': d['okolica']}
    ix_ = {q['id']: q for q in S if q.get('cz') is None}
    pola_gr = {}
    for i, (pl, L_) in ciecia.items():
        q = ix_.get(i)
        if q is None and rejestr().get(i, {}).get('grupa'): pola_gr[i] = L_; continue                                                             # nazwa zbiorcza (np. jądro ogoniaste): pole na przekroju należy do całości
        if q is None: w = rejestr().get(i, {}); q = dict(id=i, pl=pl, la=w.get('la'), rodzaj='bryla', poziom=w.get('poziom', 3), strona='L+P', okolica=w.get('okolica') or '', s=w.get('strona'), odc=[], k=i, od=[], plik='-', krzywe=[], bryly=[]); q = {k: v for k, v in q.items() if v is not None}; S.append(q); ix_[i] = q       # w bryłach jeszcze jej nie ma, ale na przekroju już tak
        q['bryly'] = [*(q.get('bryly') or []), *L_]
    # główna okolica struktury zmysłów bywa ze scen, ale bez własnej strony (jama bębenkowa jest w spacerze): wtedy szukanie otwiera tę, która ma jej bryłę
    OKO_ = {x[0] for x in json.loads((Path(__file__).resolve().parents[1]/'oko/dane/spis.json').read_text())['ok']}                                   # te okolice są osobnym ekranem (rozkładane oko)
    zm_ = {d['okolica']: d['widok'] for js in gotowe().values() if (d := json.loads(js.read_text())).get('widok')}; ZM_ = {o['id'] for f in sorted(Path(__file__).resolve().parents[1].joinpath('dane').glob('sceny_*.json')) for o in json.loads(f.read_text()).get('okolice3d', []) if o.get('tryb') == 'zmysly'}
    for q in S:
        if q.get('okolica') and q['okolica'] not in zm_ and q['okolica'] not in OKO_ and (o := min(((b != q['id'], opB[b]['ok']) for b in q.get('bryly') or [] if b in opB and not opB[b].get('wid') and opB[b]['ok'] in ZM_ & set(zm_)), default=None)): q['okolica'] = o[1]                    # pierwszeństwo ma okolica z bryłą o tej samej nazwie
    # całość nazwana na bryłach swoich części (gałka blada = boczna + przyśrodkowa) ma też ich pola na przekrojach
    pl_ = {b for b, w in opB.items() if w.get('wid')}; tr_ = {i: {b for b in q.get('bryly') or [] if b not in pl_} for i, q in enumerate(S)}
    for i, q in enumerate(S):
        if len(tr_[i]) > 1: q['bryly'] = [*q['bryly'], *dict.fromkeys(b for j, p in enumerate(S) if j != i and tr_[j] and tr_[j] < tr_[i] for b in p.get('bryly') or [] if b in pl_ and b not in q['bryly'])]
    st = []; juz = set()
    for i, q in enumerate(S):
        if tryb_struktury(q['id']) == 'zmysly': q.setdefault('tryb', 'zmysly')
        d = {k: q[k] for k in ('id', 'cz', 'pl', 'la', 'nazwa', 'ozn', 'poziom', 'okolica', 'rodzaj', 'tryb', 'bryly', 'p', 'prom', 'strN') if q.get(k) not in (None, [])}; d['skr'] = q.get('skr') or skr_rej(q) or skrot(q.get('nazwa') or q['pl'])
        if (q.get('cz') is None or q['id'] not in juz) and (x := inne(q['id'])): d['inne'] = x
        juz.add(q['id'])
        if q.get('p') or q.get('bryly') and not q['odc']: d.update(strona='S' if q['strona'] == 'S' else 'LP', s=q.get('s'), **{k: q[k] for k in ('widok', 'karta', 'wlokna', 'mies') if q.get(k)})
        if q['rodzaj'] in ('bryla', 'miejsce') and (r_ := (rejestr().get(q['id']) or {}).get('rodzic')) and (x := rejestr().get(r_)): d['nal'] = [r_, x['pl']]                    # karta: „Należy do” z rejestru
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
    gr = [dict(id=q['id'], pl=q['pl'], la=q.get('la'), skr=q.get('skr') or skrot(q['pl']), poziom=q['poziom'], okolica=q.get('okolica'), s=q.get('strona'), cz=sorted(c), **({'bryly': pola_gr[q['id']]} if q['id'] in pola_gr else {}), **({'nal': [r_, x['pl']]} if (r_ := q.get('rodzic')) and (x := RJ.get(r_)) else {}), **({'inne': x} if (x := inne(q['id'])) else {}), **({'mies': m} if (m := miesnie_z_bochenka().get(q['id'])) else {})) for q in RJ.values() if q['id'] not in mam and (q.get('gdzie') != 'schemat' or q['id'] in pola_gr) and (q.get('grupa') or '+'+q['id'] in mam or q['id'] in mam or q['rodzaj'].startswith(('część', 'odcinek'))) and (c := czesci(q['id']))]
    # okolice: kamera z pliku okolicy albo z okolice.json, lista struktur i kolejność podpisów z dane/sceny_*.json
    ok = czyt('okolice.json'); skora = {}; laciny = {q['pl']: q['la'] for q in RJ.values() if q.get('la')}
    for z in ok.get('o-cala-postac', {}).get('nazwy', []):                  # nazwy na całej postaci: łacina z rejestru, dla przełącznika „Nazwy łacińskie”
        if z[0] in laciny: z += [None]*(5-len(z)) + [laciny[z[0]]]
    for f in gotowe().values():
        d = json.loads(f.read_text())
        if d.get('widok') and d['okolica'] not in ok: ok[d['okolica']] = d['widok']
        elif d.get('widok') and d['okolica'] == 'o-cala-postac': ok[d['okolica']].update({k: d['widok'][k] for k in ('widoki', 'takze') if d['widok'].get(k)}, n=d['nazwa'])                # mapy skóry całej postaci: widoki z cala_postac.py, kamera i nazwy z okolice.json
        skora.update(d.get('pola') or {})
    for k, sc in SC.items():
        if k not in ok: continue
        idx = sorted({i for s_ in [*sc.get('struktury', []), *(ok[k].pop('takze', None) or [])] for i in mam.get(s_, [])} | {i for i, q in enumerate(S) if q['okolica'] == k}); ok[k] = {'n': sc['tytul'], **ok[k], 'st': idx, 'pod': [s_ for s_ in sc.get('podpisy', []) if s_ in mam or any(g_['id'] == s_ for g_ in gr)], 'rej': sc['rejestr'], **({'gr': x} if (x := [s_ for s_ in sc.get('struktury', []) if any(g_['id'] == s_ for g_ in gr)]) and ok[k].get('podstawa') else {}), **({'sch': x} if (x := list(dict.fromkeys([*(sc.get('schematy') or []), *(sc.get('schematy_z_innych_plikow') or [])]))) else {}), **({'tryb': 'zmysly'} if tryb_sceny(sc) == 'zmysly' else {}), **({'la': la_} if 'la' not in ok[k] and (la_ := lacina().get((ok[k].get('kr') or sc['tytul'].split(' – ')[0]).lower(), (None,))[0]) else {})}
        # tylko tędy przechodzą i nie są w podpisach: w tej okolicy to porcelanowe nici w tle, nie temat
        tlo_ = {x for s_ in sc.get('przechodzace', []) if s_ not in sc.get('podpisy', []) for x in mam.get(s_, [])} - {x for s_ in [*sc.get('wlasne', []), *sc.get('podpisy', [])] for x in [*mam.get(s_, []), *next((g_['cz'] for g_ in gr if g_['id'] == s_), [])]}; ok[k].update({'tl': sorted(tlo_)} if tlo_ and k != 'o-cala-postac' else {})
    # widoki okolicy: ujęcie z pliku okolicy + struktury i podpisy z listy `widoki` w plikach scen; pierwszy to zwykłe spojrzenie okolicy
    WI = widoki_scen(); jest_ = lambda L: [s_ for s_ in L if s_ in mam or any(g_['id'] == s_ for g_ in gr)]
    for k, q in ok.items():
        if 'widoki' not in q and q.get('naturalne'): q['widoki'] = []                    # okolica z jednym ujęciem, ale z prawdziwej tkanki albo z cięciem
        if 'widoki' not in q: continue
        W_ = []; pt_ = {b for b, w in opB.items() if w.get('wid') and w['ok'] == k}; zp_ = {i for i, p in enumerate(S) if pt_ & set(p.get('bryly') or [])}-set(q.get('st', [])); q['st'] = sorted({*q.get('st', []), *zp_}); q['gr'] = list(dict.fromkeys([*q.get('gr', []), *(g_['id'] for g_ in gr if pt_ & set(g_.get('bryly') or []))]))          # struktura, która ma pole na przekroju, należy do okolicy
        for w in q.pop('widoki'):
            sc = WI.get(w['id'], {}); w = {k_: v for k_, v in w.items() if k_ != 'podpisy'} | {'n': w.get('n') or sc.get('tytul', w['id']).split(' – ')[0].lower(), 'pod': jest_([slug(x) for x in w.get('podpisy') or w.get('pod') or sc.get('podpisy') or q.get('pod', [])])}
            if q.get('podstawa') and sc.get('styl') in ('powierzchnia', 'pola'): w['tlo'] = {'kora': 'pelny', 'mozdzek': 'pelny', 'pien': 'pelny', **(w.get('tlo') or {})}          # styl ze sceny: powierzchnia i pola na niej są pełne
            q['gr'] = list(dict.fromkeys([*q.get('gr', []), *(s_ for s_ in [*sc.get('struktury', []), *w['pod']] if any(g_['id'] == s_ for g_ in gr))])); q['st'] = sorted({*q.get('st', []), *(i for s_ in [*sc.get('struktury', []), *w['pod']] for i in mam.get(s_, []))}); W_.append(w)
        # bryły z cudzych plików i ze wspólnej podstawy: te, których scena nie ma wśród własnych ani w podpisach, są cieniem w tle (tb); te, które mają tu samo pole na przekroju, w bryłach się nie pokazują (tn). Zmienia to wpis w tlo okolicy albo widoku
        obce_ = lambda I: sorted(i for i in I if S[i]['plik'] != k[2:].replace('-', '_') and S[i].get('bryly'))
        if q.get('podstawa'): sc_ = SC.get(k, {}); wsz_ = {i for w in WI.values() if w.get('okolica') == k for s_ in w.get('struktury', []) for i in mam.get(s_, [])}; wl_ = {i for s_ in [*sc_.get('wlasne', []), *sc_.get('podpisy', [])] for i in [*mam.get(s_, []), *next((g_['cz'] for g_ in gr if g_['id'] == s_), [])]}; tn_ = zp_-wsz_-wl_; q.update({x: L for x, L in (('tb', obce_(set(q['st'])-wl_-tn_)), ('tn', obce_(tn_))) if L})
        if W_ or q.get('naturalne'): q['widoki'] = [{'id': 'calosc', 'n': q.get('nazwa') or 'całość', 'pod': jest_([slug(x) for x in pp_]) if (pp_ := q.get('podpisy')) else q.get('pod', []), **{x: q.pop(x) for x in ('kadry', 'ciecie', 'plyta', 'barwy', 'naturalne', 'gleb', 'napisow', 'miejsca', 'nic') if q.get(x) not in (None, [], {})}}, *W_]; q.pop('podpisy', None)
        q.pop('nazwa', None)
        for g_ in q.get('glebokosc') or []:
            if g_.get('podpisy'): g_['pod'] = jest_([slug(x) for x in g_.pop('podpisy')])
    for f in gotowe().values():                                            # okolica, której nie ma jeszcze w plikach scen: wszystko, co jest w jej pliku
        d = json.loads(f.read_text()); k = d['okolica']; moje = [i for i, q in enumerate(S) if q['okolica'] == k]
        if k in ok and k not in SC and moje: ok[k] = {'n': d['nazwa'], **ok[k], 'st': moje, 'pod': list(dict.fromkeys(S[i]['id'] for i in moje))}
    for k, q in ok.items():                                                # okolica, w której prawie nic nie ma poziomu 1–2 (np. jądra wzgórza), pokazuje poziom 3 od razu
        if 'poziom' not in q and k != 'o-cala-postac' and sum(S[i]['poziom'] <= 2 for i in q.get('st', [])) < 4 and q.get('st'): q['poziom'] = 3
    dom_ = {b: w['ok'] for b, w in opB.items() if w.get('dom')}; nazw_ = {b: {q['id'] for q in S if b in (q.get('bryly') or [])} | {g_['id'] for g_ in gr if b in (g_.get('bryly') or [])} for b in dom_}
    ixB_ = {b: {i for i, q in enumerate(S) if b in (q.get('bryly') or [])} for b in dom_}; nazwy_ = {b: nazw_[b] | {g_['id'] for g_ in gr if ixB_[b] & set(g_['cz'])} for b in dom_}     # tak jak nazwyBryly w silniku: także nazwy zbiorcze, do których należy struktura
    for k, q in ok.items():                                                # bryła z polem dom= (czyste cięcie, preparat włókien) istnieje tylko w swojej okolicy: tam, gdzie jej nazwa coś zapala u innych, dostaje „brak”
        nowa = bool(q.get('podstawa') or q.get('tryb') == 'zmysly' or any(w.get('naturalne') for w in (q.get('widoki') or [])[:1])); obce = [b for b, o_ in dom_.items() if o_ != k and (opB[b]['dom'] in (2, 3) or nowa and k not in {w['ok'] for w in opB.values() if w.get('dom') == 1})]                    # okolice z własnymi preparatami mogą się nimi wymieniać; kawałki cięć i osobne obrazy (dom=2 i 3) nigdy, także w okolicach dawnego typu (bez pola podstawa) – pokazuje je tylko ten, kto poda ich nazwę wprost
        if k == 'o-cala-postac' or not obce: continue
        q['tlo'] = q.get('tlo') or {}; id_ = {S[i]['id'] for i in q.get('st', [])} | set(q.get('gr', []))
        T_ = [(w, [(re.compile('^'+x.replace('*', '.*')+'$'), w[x]) for x in w if '*' in x]) for w in [q['tlo'], *[w['tlo'] for w in q.get('widoki') or [] if w.get('tlo')], *[g_['tlo'] for g_ in q.get('glebokosc') or [] if g_.get('tlo')]]]
        def trafia(b, w, wz_): return [w[n_] for n_ in (b, *nazwy_[b], opB[b].get('gr')) if n_ in w]+[v for x, v in wz_ if any(x.match(n_) for n_ in (b, *nazwy_[b]))]
        zapal = {b for b in obce if any(v != 'brak' for t_ in T_ for v in trafia(b, *t_))}                                                     # w tej okolicy coś tę bryłę zapala: „brak” musi stać w każdym zestawie, w którym pada jej nazwa
        for w, wz_ in T_: w.update({b: 'brak' for b in obce if b not in w and (b in zapal and trafia(b, w, wz_) or w is q['tlo'] and nazw_[b] & id_ and (b in zapal or not any(n_ in w for n_ in nazwy_[b])))})      # niczym nie zapalona i tak jest ukryta – wpis tylko tam, gdzie bez niego wczytałaby się jej paczka (spis wczytuje się na wejściu, więc ma być krótki)
    ok = {**{k: ok[k] for k in SC if k in ok}, **ok}; import cialo as Z; uz = {m for q in S for m in q.get('miesnie') or []}; nb = {i: o['n'] for (i, s_), (p_, o) in Z.spis().items() if i in uz}
    wej = [n for n, p in pacz.items() if p.get('wejscie')]
    def czyje(p):                                                              # nerw, którego jest pole skóry: ten, który ma najmniej innych pól, a z równych – ważniejszy (nerw przed swoją gałęzią)
        L = [q for q in S if p in (q.get('skora') or [])]; q = min(L, key=lambda q: (len(q['skora']), q['poziom'], not q['id'].startswith('nerw')), default=None); return q and q['k']
    zd_ = {(p['ok'], p['wid']): n for n, p in pacz.items() if p.get('typ') == 'zdjecie'}; tk_ = {k for k, q in ok.items() if q.get('podstawa')} | {'o-mozgowie-podstawa'}; import mozgowie_tkanka as MT; from barwy_bryl import barwa_bryly
    for k, q in ok.items(): [w.update(zdj=zd_[k, w['id']]) for w in q.get('widoki') or [] if (k, w['id']) in zd_]; q.update({'obraz': zd_[k, '_obraz']} if (k, '_obraz') in zd_ else {})
    barwy = {b: q['barwa'] for q in S if q.get('barwa') for b in q.get('bryly') or [] if b not in opB or not opB[b].get('wid')} | {b: w['barwa'] for b, w in opB.items() if w.get('barwa')}
    tkanki = {b: barwa_bryly(w.get('n'), w.get('gr'), w['mat'], barwy.get(b)) for b, w in opB.items() if not w.get('wid') and (w['mat'] in ('tkanka', 'pole', 'miesien-tk') or (w['ok'] in tk_ or str(w.get('n') or '').startswith('#')) and w['mat'] in MT.MATERIALY)}                              # naturalne barwy brył w widokach i okolicach z tkanka=True
    bw = {b: x for b, w in opB.items() if (x := {**({'gr': w['gr']} if w.get('gr') else {}), **({'cichy': 1} if w.get('cichy') else {}), **({'cale': 1} if w.get('cale') else {}), **({'dom': 1} if w.get('dom') == 3 else {}), **({'tw': [w['ok'], w['tylko']]} if w.get('tylko') else {}), **({'nm': w['nm']} if w.get('nm') else {}), **({'obr': 1} if w.get('obr') else {}), **({'mk': w['mk']} if w.get('mk') is not None else {}), **({'wid': [w['ok'], w['wid']], 'pk': w['pk'], 'pow': round(w.get('pole', 0))} if w.get('wid') else {})})}
    zapisz('rejestr', dict(typ='rejestr', r={i: [q['pl'], q.get('la'), q.get('skr') or skrot(q['pl']), q.get('segmenty'), ', '.join(q.get('wlokna') or []) or None, q.get('strona'), q.get('rodzic'), inne(i) or None] for i, q in RJ.items()}))
    w = zapisz('spis', dict(typ='spis', st=st, gr=gr, nazwyB=nb, paczki=pacz, okolice=ok, **({'tkanki': tkanki} if tkanki else {}), **({'tkanki2': x} if (x := {b: w['barwa2'] for b, w in opB.items() if w.get('barwa2')}) else {}), skora={k: {'k': v['k'], 'obok': v['obok'], 'n': czyje(k)} for k, v in skora.items()}, barwy=barwy, **({'prazki': x} if (x := sorted({b for q in S if q.get('prz') for b in q.get('bryly') or []} | {b for b, w in opB.items() if w.get('prz')})) else {}), **({'bw': bw} if bw else {}), rejestr=1, zrodla=zrodla(), wejscie=wej)); print(f'  spis: {len(st)} struktur i {len(gr)} nazw zbiorczych, {len(ok)} okolic, {w/1024:.1f} KB; wejście: {", ".join(wej)}')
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
        v, t = e['v'], e['t']; ln = np.median(np.linalg.norm(v[t[:, 0]]-v[t[:, 1]], axis=1)); krok = .02 if e.get('krata') else float(f'{float(np.clip(ln/40, .02, .3)):.2g}');          # krata=1: sąsiednie bryły leżą na wspólnej kracie punktów, więc na styku nie ma szczelin
        A = e['A'] if e['wl'] is None else np.concatenate([e['A'], e['wl']], 1); ob.append(dict(id=e['id'], n=e['n'], la=e['la'], g=e['g'], mat=e['mat'], gleb=e['gleb'], str=e['str'], nv=len(v), nt=len(t), krok=krok, p=daj(v.astype('<f4')), nn=daj(e['nn'].astype('<f4')), t=daj(t.astype('<u4')), a=daj(A.astype('u1')), w=int(e['wl'] is not None), l=e['l'], d={'kt': e['kt']} if e.get('kt') else None, **({'krata': 1} if e.get('krata') else {})))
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
GRUPA_MAT = {'pole': 'mozg', 'miesien-tk': 'miesien', 'biala': 'mozg', 'tkanka': 'mozg', 'ciecie': 'mozg', 'rdzen': 'rdzen', 'mozg': 'mozg', 'jadro': 'mozg', 'wlokna': 'mozg', 'plyn': 'mozg', 'opona': 'mozg', 'oko': 'oko', 'narzad': 'narzad', 'kosc': 'kosc', 'chrzastka': 'chrzastka', 'miesien': 'miesien', 'naczynie': 'naczynie', 'zyla': 'zyla'}
def wlasne():
    """bryły z plików okolic (O.bryla → gotowe/<okolica>.npz): po jednej paczce na zbiór okolic; te z poziomem 1 trafiają do wejścia. W katalogu autora przelicza się tylko paczki, w których są jego bryły – reszta jest kopią wspólnych"""
    f = PACZKI/'bryly.json'; J = json.loads(f.read_text()); P = J['paczki']; RJ = rejestr(); O, gr = [], {}
    for n, js in gotowe().items():                                          # najpierw same opisy: co do której paczki
        x = js.with_suffix('.npz')
        if not x.exists(): continue
        z = np.load(x, allow_pickle=False); d = json.loads(js.read_text()); po = {b_: q for q in d['struktury'] for b_ in q.get('bryly') or []}
        for i, b in json.loads(str(z['opis'])).items():
            q_ = po.get(i) or dict(id=i, poziom=2); sid = q_['id']; ok = o if (o := RJ.get(sid, {}).get('okolica') or '').startswith('o-') else d['okolica']; pz = 2 if b.get('paczka') or b.get('wid') else RJ.get(sid, {}).get('poziom', q_['poziom']); po.setdefault(i, q_)
            g = 'bryly-'+b['paczka'] if b.get('paczka') else 'bryly-ciecia-'+d['okolica'].removeprefix('o-') if b.get('wid') else 'bryly-wlasne' if pz == 1 else 'bryly-'+zbior(ok); zr = b.get('zr', 'wlasne'); O.append((g+('' if zr == 'wlasne' else '-'+zr), zr, pz == 1, z, i, b, ok, po[i], KAT is not None and js.is_relative_to(KAT)))
    licz = {g for g, *_, moje in O if moje or KAT is None}; zostaw = {}
    if KAT is not None:                                                     # wspólne paczki, których autor nie rusza (rozpoznane po identyfikatorach brył)
        ruszane = {i for g, zr, w, z, i, *_ in O if g in licz}; wsp = json.loads((WSPOLNE/'bryly.json').read_text())['paczki']; zostaw = {n: p for n, p in wsp.items() if n.startswith('bryly-') and not ruszane & set(p['id'])}
    for g, zr, wej, z, i, b, ok, q, _ in O:
        if g not in licz: continue
        v, t = z[f'{i}|v'].astype('f4'), z[f'{i}|t'].astype('u4'); a, bb, c = v[t[:, 0]], v[t[:, 1]], v[t[:, 2]]; fn = np.cross(bb-a, c-a); n = np.zeros_like(v); [np.add.at(n, t[:, k], fn) for k in range(3)]; n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]; n = z[f'{i}|n'].astype('f4') if f'{i}|n' in z.files else n
        s_, ile = np.zeros_like(v), np.zeros(len(v)); [(np.add.at(s_, t[:, k], v[t[:, (k+1) % 3]]), np.add.at(ile, t[:, k], 1)) for k in range(3)]; de = s_/np.maximum(ile, 1)[:, None]-v; wk = np.einsum('ij,ij->i', de, n)/np.maximum(np.linalg.norm(de, axis=1)+.35*np.median(np.linalg.norm(bb-a, axis=1)), 1e-6); ao = np.clip(1-1.1*np.clip(wk, 0, 1), .25, 1); ao = z[f'{i}|a'] if f'{i}|a' in z.files else np.ones(len(v)) if b.get('wid') else ao; wk = wk*0 if b.get('wid') else wk; A = np.stack([ao*255, z[f'{i}|w'].clip(0, 1)*255 if f'{i}|w' in z.files else np.full(len(v), 255), np.clip(128-wk*110, 0, 255)], 1).astype('u1'); lp = b['strona'] == 'L+P'
        e = dict(id=i, n=b['n'], la=q.get('la'), g=GRUPA_MAT.get(b['mat'], 'narzad'), mat=b['mat'], gleb=0, str='L' if lp else b['strona'], l=(-1.3 if b.get('os') is None else b['os']) if lp else None, v=v, nn=n, t=t, A=A, wl=z[f'{i}|wl'].astype('u1') if f'{i}|wl' in z.files else np.rint(np.clip(z[f'{i}|u'], 0, 1)*65535).astype('>u2').view('u1').reshape(len(v), 4) if f'{i}|u' in z.files else None, ok=ok, kt=b.get('kt'), krata=b.get('krata')); gr.setdefault((g, zr, wej), []).extend(uprosc([e], b['blad']) if b.get('blad') else [e])
    # duża paczka (np. całe kresomózgowie) dzieli się na okolice: najcięższe dostają własny plik, reszta zostaje razem
    for k in [k for k in gr if not k[2] and sum(len(e['t']) for e in gr[k]) > 60000]:
        g, zr, _ = k; wg = {}
        for e in gr.pop(k): wg.setdefault(e['ok'], []).append(e)
        for ok, L in wg.items(): gr.setdefault((g+'-'+ok.removeprefix('o-') if sum(len(e['t']) for e in L) > 15000 else g, zr, False), []).extend(L)
    for n in [n for n in P if n.startswith('bryly-')]: del P[n]; (PACZKI/f'{n}.js').unlink(missing_ok=True)
    for n, p in zostaw.items(): P[n] = p; shutil.copy(WSPOLNE/f'{n}.js', PACZKI)
    for (g, zr, wej), L in gr.items():
        lus = all(e['l'] is not None for e in L); P[g] = koduj(g, L, dict(war=sorted({{'rdzen': 'mozg', 'chrzastka': 'kosc', 'zyla': 'naczynie'}.get(e['g'], e['g']) for e in L}), zr=zr, wlasne=1, **({'wejscie': 1} if wej else {'od': 1.5}), **({'lustro': 1} if lus else {})))
    for n, js in gotowe().items():                                          # zdjęcia powierzchni cięcia (narzedzia/mozgowie_tkanka.py): jedna mała paczka na przekrój
        x = js.with_suffix('.npz'); z = np.load(x, allow_pickle=False) if x.exists() else None
        if z is None or 'zdjecia' not in z.files: continue
        okol_ = json.loads(js.read_text())['okolica']; op_ = json.loads(str(z['opis']))
        for wid, m in json.loads(str(z['zdjecia'])).items():
            if wid == '_obraz':                                             # obraz kładziony na bryły tej okolicy (O.obraz): malowane powierzchnie cięcia preparatu
                g = f"bryly-obraz-{okol_.removeprefix('o-')}"
                if g in P: continue
                d = z['zdjecie|_obraz'].tobytes(); zapisz_plik(PACZKI/f'{g}.js', '(self.ATLAS_P=self.ATLAS_P||[]).push(["%s",%s,"%s"]);\n' % (g, json.dumps(dict(typ='zdjecie', zr='wlasne', **m), separators=(',', ':')), base64.b64encode(d).decode())); P[g] = dict(typ='zdjecie', kB=round(len(d)/1024, 1), zr='wlasne', ok=okol_, wid=wid, id=[b for b, w in op_.items() if w.get('obr')]); print(f'  {g:52} {len(d)/1024:7.1f} KB', flush=True); continue
            g = f"bryly-zdjecie-{okol_.removeprefix('o-')}-{wid}-allen"
            if g in P: continue
            d = z[f'zdjecie|{wid}'].tobytes(); t = f"/* {zrodla()['allen']['n']} · {zrodla()['allen']['lic']} */\n"+'(self.ATLAS_P=self.ATLAS_P||[]).push(["%s",%s,"%s"]);\n' % (g, json.dumps(dict(typ='zdjecie', zr='allen', **m), separators=(',', ':')), base64.b64encode(d).decode()); zapisz_plik(PACZKI/f'{g}.js', t); P[g] = dict(typ='zdjecie', kB=round(len(d)/1024, 1), zr='allen', ok=okol_, wid=wid, id=[next(b for b, w in op_.items() if w.get('wid') == wid)]); print(f'  {g:52} {len(d)/1024:7.1f} KB', flush=True)
    zapisz_plik(f, json.dumps(J, ensure_ascii=False, separators=(',', ':')))


# kolejność brył w paczce: jedna warstwa obok drugiej, wtedy cała warstwa rysuje się jednym poleceniem
KOLEJ_WARSTW = [r'^(kosc-(czolowa|ciemieniowa|potyliczna|skroniowa|klinowa|sitowa|lzowa|podniebienna)$|malzowina-dolna|lemiesz)', r'^(szczeka|zuchwa|zeby-|kosc-(jarzmowa|nosowa)$|malzowina-uszna|chrzastki-nosa)', r'^(kreg-|krazki-|kosc-(krzyzowa|guziczna)$)', r'^(zebro-|chrzastka-zebrowa|chrzastki-zebrowe|rekojesc-mostka|trzon-mostka|mostek|wyrostek-mieczykowaty)', r'^lopatka', r'^obojczyk', r'^(kosc-(ramienna|promieniowa|lokciowa|lodeczkowata|ksiezycowata|trojgraniasta|grochowata|czworoboczna|glowkowata|haczykowata|srodrecza)|paliczek-reki)', r'^(kosc-(udowa|skokowa|pietowa|lodkowata|klinowata|szescienna|srodstopia)|piszczel|strzalka|rzepka|paliczek-stopy|trzeszczki)']      # te same warstwy co KOSCI w silnik/src/atlas.js
def wg_warstw(L): return sorted(L, key=lambda e: (e['g'] == 'skora', e['g'] == 'mozg', next((k for k, r in enumerate(KOLEJ_WARSTW) if re.match(r, e['id'])), len(KOLEJ_WARSTW)), e['l'] is None))
def bryly(ktore=None):
    f = PACZKI/'bryly.json'; J = json.loads(f.read_text()) if f.exists() else dict(paczki={}); P = J['paczki']
    if not ktore: [P.pop(k) for k in list(P) if not k.startswith('bryly-')]                                        # własne bryły okolic zostają
    def rob(n, L, meta):
        if ktore and n not in ktore: return
        P[n] = koduj(n, wg_warstw(L() if callable(L) else L), meta)
    kosci = lambda ok: _obiekty(['podstawa'], lambda o: o['g'] in KO and (ok is None or okol_kosci(o['id']) == ok))
    rob('cialo', lambda: uprosc(_obiekty(['podstawa'], lambda o: o['g'] in KO), lambda e: 1.45 if len(e['v']) > 300 else .7, waga=.12)+uprosc(_obiekty(['podstawa'], lambda o: o['g'] == 'skora'), .9, waga=.15)+uprosc(_obiekty(['mozg'], lambda o: o['g'] == 'mozg' and (o['id'].startswith('zakret') or o['id'] in MOZG_Z)), 1.05, waga=.12), dict(war=['kosc', 'skora', 'mozg'], wejscie=1))
    for ok, nz in (('glowa', 'kosci-glowa'), ('kg', 'kosci-kg'), ('kd', 'kosci-kd'), ('tulow', 'kosci-tulow')): rob(nz, lambda ok=ok: kosci(ok), dict(war=['kosc'], lod=1))
    rob('miesnie', lambda: uprosc(_obiekty(['miesnie-kg', 'miesnie-kd', 'miesnie-tulow', 'miesnie-glowa'], lambda o: o['g'] in ('miesien', 'sciegno')), 1.1), dict(war=['miesien']))
    for nz in ('kg', 'kd', 'tulow', 'glowa'): rob('miesnie-'+nz, lambda nz=nz: _obiekty(['miesnie-'+nz], lambda o: o['g'] in ('miesien', 'sciegno')), dict(war=['miesien'], lod=1))
    rob('narzady', lambda: uprosc(_obiekty(['podstawa'], lambda o: o['g'] == 'narzad')+_obiekty(['narzady'], lambda o: o['g'] == 'narzad')+_obiekty(['miesnie-glowa'], lambda o: o['g'] in ('narzad', 'chrzastka')), .7), dict(war=['narzad']))
    rob('mozg', lambda: _obiekty(['mozg'], lambda o: o['g'] in ('mozg', 'oko') and o['id'] != 'rdzen-kregowy'), dict(war=['mozg', 'oko'], lod=1))
    f.write_text(json.dumps(J, ensure_ascii=False, separators=(',', ':')))


def strona(kompiluj=True, schematy=None, z_indeksem=True):
    """strona atlasu: index.html + atlas.js + atlas.css + grafika/ + paczki/ + schematy/ – działa z dysku i po wstawieniu na serwer. kompiluj=False: silnik i powłoka ze wspólnego silnik/wyjscie"""
    PROBA.mkdir(parents=True, exist_ok=True)
    if kompiluj or not (WYJSCIE/'atlas.js').exists(): subprocess.run(['node', str(ATLAS/'silnik/zbuduj.mjs'), '--do', str(WYJSCIE)], check=True, env={**os.environ, 'ATLAS_POMIAR': '1' if PRZYCISK_POMIARU else '0'})
    if PACZKI != PROBA/'paczki':
        shutil.rmtree(PROBA/'paczki', ignore_errors=True); (PROBA/'paczki').mkdir()
        for f in PACZKI.glob('*.js'): shutil.copy(f, PROBA/'paczki')
    if WYJSCIE != PROBA:
        for f in ('atlas.js', 'atlas.css'): shutil.copy(WYJSCIE/f, PROBA)
        for f in ('pomiar.js', 'pomiar.css'): (PROBA/f).unlink(missing_ok=True); (WYJSCIE/f).exists() and shutil.copy(WYJSCIE/f, PROBA)
        shutil.copytree(WYJSCIE/'grafika', PROBA/'grafika', dirs_exist_ok=True)
    sch = Path(schematy) if schematy else ATLAS/'schematy/wyjscie'; shutil.rmtree(PROBA/'schematy', ignore_errors=True); (PROBA/'schematy').mkdir()      # umowa: UMOWA_SCHEMATY.md, p. 1
    if (sch/'spis.js').exists(): shutil.copytree(sch, PROBA/'schematy', dirs_exist_ok=True)
    else: (PROBA/'schematy/spis.js').write_text('self.ATLAS_SCHEMATY=[];\n')
    subprocess.run(['node', str(ATLAS/'spacer/buduj.mjs'), '--do', str(PROBA/'spacer')], check=True)                                                        # spacer po uchu: trzy pliki, atlas wczytuje je po dotknięciu
    subprocess.run(['node', str(ATLAS/'oko/buduj.mjs'), '--do', str(PROBA/'oko')], check=True)                                                             # rozkładana gałka oczna: dwa pliki, jw.
    w = hashlib.sha1(b''.join(f.read_bytes() for f in sorted([*PROBA.rglob('*.js'), *PROBA.rglob('*.css')]) if f.name != 'wersja.js')).hexdigest()[:8]; gz = lambda f: len(gzip.compress(f.read_bytes(), 9)); (PROBA/'wersja.js').write_text(f"self.WERSJA_ATLASU='{w}';\n"); (PROBA/'wersja.txt').unlink(missing_ok=True)      # wersja.js czyta strona działu
    if z_indeksem:
        t = (ATLAS/'silnik/proba.html').read_text().replace('{{WERSJA}}', w); kr = REPO/'nerwowy/robocza/final/src/kroje'
        for n in ('Atkinson-latin.woff2', 'Atkinson-latin-ext.woff2', 'Ysabeau-latin.woff2', 'Ysabeau-latin-ext.woff2', 'Ysabeau-pochyly.woff2'): t = t.replace('{{'+n+'}}', 'data:font/woff2;base64,'+base64.b64encode((kr/n).read_bytes()).decode())
        (PROBA/'index.html').write_text(t)
    pl = [f for f in PROBA.rglob('*.*') if f.is_file()]; print(f'strona: {PROBA} · wersja {w} · {len(pl)} plików, razem {sum(f.stat().st_size for f in pl)/1024:.0f} KB na dysku')
    sp = json.loads((PROBA/'paczki/spis.js').read_text().split('.push(', 1)[1].rsplit(')', 1)[0])[1]; cz = {'silnik i powłoka': gz(PROBA/'atlas.js')+gz(PROBA/'atlas.css'), 'spis i nerwy': gz(PROBA/'paczki/spis.js')+sum(gz(PROBA/f'paczki/{n}.js') for n in sp['wejscie'] if n.startswith('nerwy')), 'ciało': sum(gz(PROBA/f'paczki/{n}.js') for n in sp['wejscie'] if not n.startswith('nerwy'))}; print(f'wejście do atlasu po spakowaniu: {sum(cz.values())/1024:.0f} KB ('+', '.join(f'{k} {v/1024:.0f}' for k, v in cz.items())+')'); return w


def okolica(id, wyjscie=None, sasiedzi=(), bez_kontroli=False):
    """tylko własna okolica autora, we własnym katalogu. Cudze pliki .py nie są uruchamiane: reszta ciała pochodzi z ostatnich wspólnych wyników, więc chwilowy błąd sąsiada niczego tu nie psuje"""
    global KAT, PACZKI, PROBA, WYJSCIE; id = id.removeprefix('o-').replace('-', '_').removesuffix('.py'); t0 = time.time(); KAT = PROBA = Path(wyjscie).resolve() if wyjscie else MOJE/id
    if not (DANE/f'{id}.py').exists(): raise SystemExit(f'nie ma pliku dane/nerwy/{id}.py (nazwa = identyfikator okolicy z dane/sceny_*.json bez „o-”, z podkreśleniami)')
    (KAT/'gotowe').mkdir(parents=True, exist_ok=True); zle = okolice([*sasiedzi, id], {'ATLAS_WYJSCIE': str(KAT)})
    if id in zle: raise SystemExit(1)
    PACZKI = KAT/'paczki'; PACZKI.mkdir(exist_ok=True); shutil.copy(WSPOLNE/'bryly.json', PACZKI)
    for f in WSPOLNE.glob('*.js'):
        if not f.name.startswith(('nerwy', 'spis', 'rejestr', 'bryly-')): shutil.copy(f, PACZKI)
    wlasne(); nerwy(); strona(kompiluj=False); kod = 0
    if not bez_kontroli: kod = subprocess.run([sys.executable, str(Path(__file__).parent/'kontrola.py'), id, '--wyjscie', str(KAT)]).returncode
    print(f"\ngotowe w {time.time()-t0:.0f} s. Zrzuty (tablet, pion, telefon, komputer, noc): node narzedzia/zrzuty.mjs --okolica {id}"+(f' --strona {KAT}' if wyjscie else '')+f"\nstrona do obejrzenia: {PROBA}/index.html?okolica=o-{id.replace('_', '-')}"); return kod


def wydanie(do=None, wyslane=False):
    """komplet plików na stronę działu: index.html (robocza/final) i atlas/ obok niego. Wypisuje, co się zmieniło od ostatniego wysłania; po wysłaniu: wydanie --wyslane"""
    global PROBA; do = Path(do).resolve() if do else ROB.parent/'wydanie'; sp = do.parent/(do.name + '.wyslane.json'); skrot = lambda: {str(f.relative_to(do)): hashlib.sha1(f.read_bytes()).hexdigest() for f in sorted(do.rglob('*')) if f.is_file()}
    if wyslane: sp.write_text(json.dumps(skrot(), indent=0)); print(f'zapamiętane jako wysłane: {len(skrot())} plików'); return
    dz = REPO/'nerwowy/robocza/final'; subprocess.run([sys.executable, str(dz/'zbuduj.py')], check=True); PROBA = do/'atlas'; shutil.rmtree(PROBA, ignore_errors=True); do.mkdir(parents=True, exist_ok=True); shutil.copy(dz/'index.html', do); shutil.rmtree(do/'notatki', ignore_errors=True); (dz/'notatki').exists() and shutil.copytree(dz/'notatki', do/'notatki'); strona(z_indeksem=False)
    N = skrot(); S_ = json.loads(sp.read_text()) if sp.exists() else {}; zm = [f for f in N if S_.get(f) != N[f]]; us = [f for f in S_ if f not in N]; print(f'\nkatalog: {do}\ndo wysłania {len(zm)} z {len(N)} plików ({sum((do/f).stat().st_size for f in zm)/1048576:.1f} MB):'); [print('  ' + f) for f in zm]
    if us: print('do usunięcia:'); [print('  ' + f) for f in us]


def scal(bez_okolic=False, bez_pomiaru=False):
    """dla osoby scalającej partię: buduje wszystko do wspólnych katalogów, sprawdza każdą okolicę i wypisuje tabelę"""
    t0 = time.time(); zle = {} if bez_okolic else okolice(None, {'ATLAS_SCALANIE': '1'}); wlasne(); uw = nerwy(); w = strona(); sys.path.insert(0, str(Path(__file__).parent)); import kontrola as KO; W = KO.okolice(); SC = sceny(); wyn = {}; print(f'zbudowane w {time.time()-t0:.0f} s; kontrola…', flush=True)
    for o in W: B, U, _, br = KO.sprawdz(o, W); wyn[o] = dict(okolica=W[o]['okolica'], struktur=len(W[o]['struktury']), bledy=len(B), uwagi=len(U), brakuje=len(br)); [print(f'  BŁĄD {o}: {x}', flush=True) for x in B]
    po = ROB/'rob/pomiar.json'; po.parent.mkdir(parents=True, exist_ok=True); po.unlink(missing_ok=True)
    if not bez_pomiaru: subprocess.run(['node', str(Path(__file__).parent/'pomiar.mjs'), str(PROBA), str(po)])
    P = json.loads(po.read_text()) if po.exists() else {}; sp = json.loads((PROBA/'paczki/spis.js').read_text().split('.push(', 1)[1].rsplit(')', 1)[0])[1]
    print(f"\n{'okolica':34}{'struktur':>9}{'brakuje':>9}{'błędy':>7}{'uwagi':>7}  {'tablet: trójkąty':>17}{'polecenia':>10}{'napisy':>7}  {'telefon: trójkąty':>18}{'polecenia':>10}")
    for k, q in sp['okolice'].items():
        r = [v for v in wyn.values() if v['okolica'] == k]; a, b = (P.get(e, {}).get(k) or {} for e in ('tablet', 'telefon')); print(f"{k:34}{sum(v['struktur'] for v in r) or '':>9}{sum(v['brakuje'] for v in r) or '':>9}{sum(v['bledy'] for v in r) or '':>7}{sum(v['uwagi'] for v in r) or '':>7}  {a.get('tr', 0)//1000 or '':>13} tys.{a.get('wyw', ''):>10}{a.get('nap', ''):>7}  {b.get('tr', 0)//1000 or '':>14} tys.{b.get('wyw', ''):>10}")
    lb = sum(v['bledy'] for v in wyn.values()); print(f"\nrazem {time.time()-t0:.0f} s · okolic z błędem w pliku: {len(zle)} · błędów kontroli: {lb} · uwag składania: {len(uw)} · błędów w przeglądarce: {len(P.get('bledy', []))} · wersja {w}"); [print('  przeglądarka:', x) for x in P.get('bledy', [])]
    print('Do zapisania w repozytorium przez scalającego: dane/nerwy/gotowe/, silnik/paczki/. Na stronę działu: zbuduj.py wydanie'); [print(f'  ciężka okolica: {k} – {v["tr"]//1000} tys. trójkątów, {v["wyw"]} poleceń na tablecie (cel: do 450 tys. i 90)') for k, v in P.get("tablet", {}).items() if isinstance(v, dict) and (v.get("tr", 0) > 450000 or v.get("wyw", 0) > 90)]; return 1 if zle or lb or P.get('bledy') else 0


if __name__ == '__main__':
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); A.add_argument('co', choices=['okolica', 'scal', 'wydanie', 'strona', 'nerwy', 'bryly', 'okolice', 'wszystko', 'proba']); A.add_argument('nazwy', nargs='*'); A.add_argument('--wyjscie', help='okolica: własny katalog'); A.add_argument('--z', default='', help='okolica: razem z tymi niescalonymi okolicami (po przecinku)'); A.add_argument('--bez-kontroli', action='store_true'); A.add_argument('--do', help='strona, wydanie: katalog wynikowy'); A.add_argument('--wyslane', action='store_true', help='wydanie: zapamiętaj, że te pliki są już na stronie'); A.add_argument('--schematy', help='strona: katalog zbudowanych schematów zamiast schematy/wyjscie'); A.add_argument('--bez-indeksu', action='store_true', help='strona: same pliki atlasu, bez index.html (do osadzenia na stronie działu)'); A.add_argument('--bez-okolic', action='store_true', help='scal: nie uruchamiaj plików .py'); A.add_argument('--bez-pomiaru', action='store_true'); a = A.parse_args()
    if a.co == 'okolica':
        if len(a.nazwy) != 1: raise SystemExit('podaj jedną okolicę, np. zbuduj.py okolica oczodol')
        sys.exit(okolica(a.nazwy[0], a.wyjscie, [x.strip().removeprefix('o-').replace('-', '_') for x in a.z.split(',') if x.strip()], a.bez_kontroli))
    if a.co in ('scal', 'wszystko'): sys.exit(scal(a.bez_okolic, a.bez_pomiaru or a.co == 'wszystko'))
    if a.co == 'wydanie': wydanie(a.do, a.wyslane)
    if a.co == 'strona':
        if a.do: PROBA = WYJSCIE = Path(a.do).resolve()
        strona(schematy=a.schematy, z_indeksem=not a.bez_indeksu)
    if a.co == 'proba':                                                     # cała strona we własnym katalogu, ze wspólnych osi; niczego w repozytorium nie zmienia
        PROBA = WYJSCIE = Path(a.nazwy[0]).resolve(); PACZKI = PROBA/'paczki'; PACZKI.mkdir(parents=True, exist_ok=True); shutil.copy(WSPOLNE/'bryly.json', PACZKI)
        for f in WSPOLNE.glob('*.js'):
            if not f.name.startswith(('nerwy', 'spis', 'rejestr', 'bryly-')): shutil.copy(f, PACZKI)
        wlasne(); nerwy(); strona(schematy=a.schematy)
    if a.co == 'bryly': bryly(set(a.nazwy) or None)
    if a.co == 'okolice': sys.exit(1 if okolice(a.nazwy or None, {'ATLAS_SCALANIE': '1'}) else 0)
    if a.co == 'nerwy': wlasne(); nerwy()
