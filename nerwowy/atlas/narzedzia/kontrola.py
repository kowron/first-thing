#!/usr/bin/env python3
"""Kontrola okolicy: co trzeba poprawić, zanim się ją odda (kilka sekund).

  python3 narzedzia/kontrola.py splot_ramienny          # jedna okolica: Twoje wyniki z S/nerw/atlas/okolice/splot_ramienny/ (gdy są nowsze niż wspólne)
  python3 narzedzia/kontrola.py                         # wszystkie, tylko wspólne wyniki (dla scalającego)
  python3 narzedzia/kontrola.py udo --miesnie           # dodatkowo: przez które mięśnie i narządy biegnie każdy nerw (dłużej)
Sprawdza: nerw nie wchodzi w kość (poza odcinkami w_kosci) · nie wychodzi poza skórę · gałąź zaczyna się na rodzicu, a cel jest tam, gdzie się kończy · bez załamań · grubość maleje ku obwodowi i nie przekracza rodzica ·
identyfikator i nazwa zgodne z rejestrem i lacina.json · strona Bochenka jest · nazwy mięśni i pól skóry istnieją · lista z rejestru: czego w tej okolicy jeszcze brakuje.
BŁĄD trzeba poprawić, UWAGĘ – obejrzeć i poprawić albo wyjaśnić w polu uw=. Kończy się kodem 1, gdy są błędy."""
import argparse, functools, json, re, sys
from pathlib import Path
import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parent))
import cialo as C
from cialo import ATLAS, bryla, dlugosci, na_osi, spis
from nerwy import DANE, Sasiedztwo, katalog_autora, kosci, lacina, najblizszy, odbicie, pliki_gotowe, poza_skora, rejestry, sceny, slug


KAT = None                                                                 # katalog autora; None = wspólne wyniki
def okolice(): return {n: json.loads(f.read_text()) for n, f in pliki_gotowe(KAT).items()}
def klucz(q): return q['id']+(f"#{q['cz']}" if q.get('cz') is not None else '')


def zakresy(m, u):
    """ciągłe odcinki True jako przedziały ułamków długości"""
    W, s = [], None
    for i, x in enumerate(m):
        if x and s is None: s = i
        if s is not None and (not x or i == len(m)-1): W.append((u[s], u[i if x else i-1])); s = None
    return W


@functools.lru_cache(None)
def wierz(m):
    from scipy.spatial import cKDTree
    return cKDTree(np.concatenate([C._jedna(i, s)[0] for (i, s) in spis() if i == m and s != 'P'] or [C._jedna(m, 'P')[0]]))
def galezie(id, cz, wszystko):
    """punkty lewej strony nerwu i wszystkich jego gałęzi"""
    if not hasattr(galezie, 'dz'):
        galezie.dz, galezie.po = {}, {}
        for d in wszystko.values():
            for q in d['struktury']:
                galezie.po.setdefault((q['id'], q.get('cz')), []).append(q)
                for z in q.get('od') or []: galezie.dz.setdefault((z['id'], z.get('cz')), []).append((q['id'], q.get('cz')))
    W, kol, byl = [], [(id, cz)], set()
    while kol:
        k = kol.pop()
        if k in byl: continue
        byl.add(k); W += [np.array(c['os'], float) for q in galezie.po.get(k, []) for c in q['krzywe'] if c.get('strona', q['strona']) != 'P'] or [np.array(c['os'], float)*[-1, 1, 1] for q in galezie.po.get(k, []) for c in q['krzywe']]; kol += galezie.dz.get(k, [])
    return np.concatenate(W) if W else None
MATERIALY = {'pole', 'miesien-tk', 'tkanka', 'biala', 'pasmo', 'ciecie', 'mozg', 'rdzen', 'jadro', 'wlokna', 'plyn', 'opona', 'oko', 'narzad', 'kosc', 'chrzastka', 'miesien', 'naczynie', 'zyla'}
def sprawdz_bryly(plik):
    """własne bryły okolicy (O.bryla): zamknięte, zwrócone na zewnątrz, wewnątrz ciała, rozsądnej wielkości"""
    f = pliki_gotowe(KAT)[plik].with_suffix('.npz'); B, U = [], []
    if not f.exists(): return B, U
    z = np.load(f, allow_pickle=False)
    for i, b in json.loads(str(z['opis'])).items():
        k = f'bryła {i}'; v, t = z[f'{i}|v'].astype(float), z[f'{i}|t'].astype(np.int64); w, m = np.unique(v.round(3), axis=0, return_inverse=True); q = m.ravel()[t]; q = q[(q[:, 0] != q[:, 1]) & (q[:, 1] != q[:, 2]) & (q[:, 0] != q[:, 2])]; e = np.concatenate([q[:, [0, 1]], q[:, [1, 2]], q[:, [2, 0]]]); N = len(w); tam, zp = e[:, 0]*N+e[:, 1], e[:, 1]*N+e[:, 0]
        ot = int((~np.isin(tam, zp)).sum()); podw = len(tam)-len(np.unique(tam)); obj = np.einsum('ij,ij->i', w[q[:, 0]], np.cross(w[q[:, 1]], w[q[:, 2]])).sum()/6000
        if not np.isfinite(v).all() or not len(q): B.append(f'{k}: pusta albo zepsuta siatka'); continue
        if ot and not b.get('cz'): (B if ot > .01*len(e) else U).append(f'{k}: siatka nie jest zamknięta ({ot} wolnych krawędzi) – przekrój będzie dziurawy')
        if podw and not b.get('cz'): U.append(f'{k}: {podw} krawędzi ma więcej niż dwa trójkąty')
        if obj < 0 and not b.get('cz'): B.append(f'{k}: trójkąty są zwrócone do środka – odwróć kolejność wierzchołków (t[:, ::-1])')
        if b['mat'] not in MATERIALY: B.append(f"{k}: nieznany materiał „{b['mat']}”")
        if len(t) > 25000 and not b.get('blad'): U.append(f'{k}: {len(t)} trójkątów – podaj blad=.1–.4 (mm), żeby siatka się uprościła')
        if b.get('wid') or b.get('zewn'): continue                                    # zewn=1: bryła z założenia leży na zewnątrz skóry postaci (małżowina, klocek skóry)
        zle = poza_skora(w[::max(1, N//400)], Sasiedztwo(('skora',), 2.)(w[::max(1, N//400)])[0])
        if zle.any(): B.append(f'{k}: {zle.mean():.0%} bryły leży poza skórą')
        if b['strona'] == 'L+P' and (w[:, 0]+.65 < -1.5).any(): U.append(f'{k}: część bryły leży po prawej stronie, a prawa i tak powstaje z odbicia')
    return B, U


POLA_WIDOKU = {'widokWyb', 'blizej', 'niski', 'obok', 'kartaGora', 'ciasno', 'wyborTu', 'cel', 'szer', 'wys', 'az', 'el', 'poziom', 'strona', 'tel', 'pion', 'tlo', 'glebokosc', 'rozsun', 'rozsunNazwy', 'rozsunStart', 'okno', 'zmysl', 'kr', 'la', 'bok', 'podstawa', 'prawa', 'widoki', 'nazwa', 'tkanka', 'takze', 'strumien', 'zostan', 'kadry', 'podpisy', 'moje', 'dookola', 'mrok', 'pow', 'ciecie', 'plyta', 'barwy', 'naturalne', 'gleb', 'napisow', 'miejsca', 'nic', 'rozplyw', 'katy', 'scisle', 'trwaly', 'wybSzklo', 'stoj'}; POLA_SPOJRZENIA = {'blizej', 'niski', 'tyt', 'trwaly', 'scisle', 'rozplyw', 'katy', 'stoj', 'miejsca', 'miesnieN', 'wybInne', 'naturalne', 'nazwyBryl', 'cykl', 'nerwyB', 'przez', 'nic', 'napisow', 'strumien', 'zostan', 'tkanka', 'zdj', 'id', 'n', 'az', 'el', 'cel', 'szer', 'wys', 'strona', 'tel', 'pion', 'tlo', 'gleb', 'podpisy', 'pod', 'poziom', 'prawa', 'rozsun', 'ciecie', 'plyta', 'bok', 'barwy', 'kadry'}; GRUPY = {'kora', 'mozdzek', 'pien', 'komory', 'istota-biala'}; WARSTWY = {'kosc', 'czaszka', 'twarz', 'klatka', 'kregoslup', 'lopatka', 'obojczyk', 'kosci_reki', 'kosci_nogi', 'miesien', 'narzad', 'naczynie', 'mozg', 'oko', 'skora'}
def sprawdz_widok(D):
    """literówki w widoku i tle okolicy: silnik nieznaną nazwę po prostu pominie, więc trzeba je złapać tutaj"""
    w = D.get('widok'); W = []; bry = {i for (i, _) in spis(True)} | {q['id'] for q in D['struktury']} | {b for q in D['struktury'] for b in q.get('bryly') or []} | set(nazwy_brył()) | GRUPY
    if not w: return W
    W += [f'widok: nieznane pole „{k}”' for k in set(w)-POLA_WIDOKU]
    for gdzie, tlo in [('tlo', w.get('tlo') or {})]+[(f"glebokosc/{g.get('id')}", g.get('tlo') or {}) for g in w.get('glebokosc') or []]+[(f"widok {g.get('id')}", g.get('tlo') or {}) for g in w.get('widoki') or []]:
        for k, v in tlo.items():
            if '*' not in k and k not in WARSTWY and k.removeprefix('=') not in bry: W.append(f'{gdzie}: nie ma warstwy, bryły ani struktury „{k}”')
            if '*' in k and k != '*' and w.get('podstawa') and not any(re.match('^'+k.replace('*', '.*')+'$', x) for x in bry): W.append(f'{gdzie}: wzór „{k}” do niczego nie pasuje')
            if not (v in ('pelny', 'duch', 'brak') or isinstance(v, (int, float)) and 0 <= v <= 2): W.append(f'{gdzie}: „{k}”: {v!r} – dozwolone: pelny, liczba 0–1, brak')
    from zbuduj import widoki_scen; WI = widoki_scen(); R = rejestry(); znane = {slug(q['pl']) for q in R.values()} | set(R)
    for g in w.get('widoki') or []:
        W += [f"widok {g['id']}: nieznane pole „{k}”" for k in set(g)-POLA_SPOJRZENIA]; n = g.get('n') or WI.get(g['id'], {}).get('tytul', g['id']).split(' – ')[0]
        if g['id'].startswith('s-') and g['id'] not in WI: W.append(f"widok {g['id']}: nie ma go na liście widoki w plikach scen")
        if len(n) > 24: W.append(f"widok {g['id']}: nazwa „{n}” ma {len(n)} znaków, na przełączniku mieszczą się 24")
        W += [f"widok {g['id']}: podpis „{x}” – nie ma takiej nazwy w rejestrze" for x in g.get('podpisy') or g.get('pod') or [] if slug(x) not in znane]
    return W
def widoki_do_zrobienia(D):
    """widoki tej okolicy z plików scen, których plik okolicy jeszcze nie ustawia"""
    from zbuduj import widoki_scen; mam = {g['id'] for g in (D.get('widok') or {}).get('widoki') or []}; return [w for w in widoki_scen().values() if w.get('okolica') == D['okolica'] and w['id'] not in mam]
@functools.lru_cache(None)
def nazwy_brył():
    """identyfikatory własnych brył i struktur ze wszystkich okolic (do sprawdzania tlo=)"""
    W = set()
    for f in pliki_gotowe(KAT).values():
        d = json.loads(f.read_text()); W |= {q['id'] for q in d['struktury']} | {b for q in d['struktury'] for b in q.get('bryly') or []}; x = f.with_suffix('.npz')
        if x.exists(): op = json.loads(str(np.load(x, allow_pickle=False)['opis'])); W |= set(op) | {b['gr'] for b in op.values() if b.get('gr')}
    return W


def sprawdz(plik, wszystko, miesnie=False):
    D = wszystko[plik]; B, U, I = [], [], []; R = rejestry(); po = {}; nazwy_bryl = {i for (i, s) in spis(True)}; pola = {n for d in wszystko.values() for n in d.get('pola') or {}}
    for o, d in wszystko.items():
        for q in d['struktury']: po.setdefault(klucz(q), []).append((o, q))
    skora = Sasiedztwo(('skora',), 2.); wid = set()
    for q in D['struktury']:
        k = klucz(q); L = po[k]
        if len(L) > 1 and k not in wid: B.append(f'{k}: ta sama struktura jest też w: '+', '.join(o for o, _ in L if o != plik or sum(x == plik for x, _ in L) > 1))
        wid.add(k); w = R.get(q['id'])
        if R and w is None and not q.get('uw'): U.append(f"{k}: nie ma takiego identyfikatora w rejestrze (dane/rejestr_*.json) – literówka w nazwie albo struktura spoza rejestru (wtedy dopisz uw=)")
        if not q.get('la'): U.append(f'{k}: brak nazwy łacińskiej')
        if not q.get('s'): U.append(f'{k}: brak strony Bochenka (s_=)')
        for m in q.get('miesnie') or []:
            if m not in nazwy_bryl: B.append(f'{k}: nie ma mięśnia „{m}” wśród brył (python3 narzedzia/punkt.py szukaj …)')
        for m in q.get('miesnie') or []:
            g_ = next((o['g'] for (i, _), (_p, o) in spis(True).items() if i == m), None)
            if g_ in ('kosc', 'chrzastka', 'skora', 'zyla', 'naczynie'): B.append(f'{k}: „{m}” to nie mięsień ({g_})')
        for m in q.get('miesnie') or []:                                  # mięsień musi leżeć przy nerwie albo przy którejś z jego gałęzi (łapie np. pomyłkę ręka–stopa)
            if m in nazwy_bryl and (P_ := galezie(q['id'], q.get('cz'), wszystko)) is not None and (o_ := float(wierz(m).query(P_)[0].min())) > 25: (B if o_ > 70 else U).append(f'{k}: mięsień „{m}” leży {o_:.0f} mm od nerwu i jego gałęzi – czy to na pewno ten?')
        for m in q.get('skora') or []:
            if m not in pola: U.append(f'{k}: pole skóry „{m}” nie jest opisane (O.pole)')
        if q.get('p') is not None and not q['krzywe']: continue
        for n, c in enumerate(q['krzywe']):
            kk = k+(f' (odnoga {n})' if n else ''); P = np.array(c['os'], float); d = dlugosci(P); u = d/max(d[-1], 1e-6); r = np.interp(u, np.linspace(0, 1, len(c['r'])), c['r']); strona = c.get('strona', q['strona'])
            wolno = np.ones(len(P), bool)
            for a, b in c.get('kosc', []): wolno &= ~((u >= a-.01) & (u <= b+.01))
            dk, _, nk = kosci()(P); zle = wolno & (dk < -.8)
            for a, b in zakresy(zle, u):
                m = (u >= a) & (u <= b); g = float(-dk[m].min()); wpis = f"{kk}: oś wchodzi w kość {nk[m][int(np.argmin(dk[m]))].split('|')[0]} na {(b-a)*d[-1]:.0f} mm, do {g:.1f} mm głęboko, u={a:.2f}–{b:.2f}, przy {tuple(P[m][int(np.argmin(dk[m]))].round(0).astype(int).tolist())}"; (B if g > 1.8 or (b-a)*d[-1] > 8 else U).append(wpis)
            ds = skora(P)[0]; zle = poza_skora(P, ds)
            for a, b in zakresy(zle, u): m = (u >= a) & (u <= b); B.append(f"{kk}: wychodzi poza skórę do {ds[m].max():.1f} mm, u={a:.2f}–{b:.2f}, przy {tuple(P[m][int(np.argmax(ds[m]))].round(0).astype(int).tolist())}")
            for co, konc in (('od', 0), ('do', -1)):
                for z in c.get(co, []):
                    kz = z['id']+(f"#{z['cz']}" if z.get('cz') is not None else ''); X = po.get(kz)
                    if not X: B.append(f'{kk}: {"rodzica" if co == "od" else "celu"} {kz} nie ma w żadnej okolicy'); continue
                    if z.get('k', 0) >= len(X[0][1]['krzywe']): B.append(f'{kk}: {kz} nie ma już krzywej {z["k"]} – zbuduj okolicę jeszcze raz'); continue
                    cz_ = X[0][1]['krzywe'][z.get('k', 0)]; Q = np.array(cz_['os'], float); sQ = cz_.get('strona', X[0][1]['strona']); Q = odbicie(Q) if strona == 'P' and sQ == 'L+P' else Q; uu, _, od = najblizszy(Q, P[konc]); rQ = float(np.interp(uu, np.linspace(0, 1, len(cz_['r'])), cz_['r']))
                    if od > max(1.2, rQ*1.3): B.append(f"{kk}: {'początek' if co == 'od' else 'koniec'} jest {od:.1f} mm od osi {kz} – rodzic się zmienił? zbuduj okolicę jeszcze raz")
                    if co == 'od' and len(c['od']) == 1 and r[min(4, len(r)-1)] > rQ*1.12+.05 and q['rodzaj'] != 'zwoj': U.append(f'{kk}: na początku grubszy (r={r[0]:.2f}) niż rodzic {kz} w tym miejscu (r={rQ:.2f})')
            if not c.get('od') and q['rodzaj'] not in ('korzen', 'zwoj') and n == 0 and not re.match(r'nerw-(wechow|wzrok|okoruch|bloczk|trojdz|odwodz|twarz|przedsion|jezykowo|bledn|dodatk|podjez)|nerwy-wechowe|pien-wspol|splot|nerwy-podbrzuszne', q['id']): U.append(f'{kk}: nie ma rodzica (od=)')
            kr = max(1, int(3/max(d[-1]/(len(P)-1), .1))); T = P[kr:]-P[:-kr]; T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; kat = np.degrees(np.arccos(np.clip(np.einsum('ij,ij->i', T[kr:], T[:-kr]), -1, 1))) if len(T) > kr else np.zeros(1)
            if len(T) > kr: s_ = d[kr:kr+len(kat)]; kat = np.where((s_ < 6) & bool(c.get('od')) | (s_ > d[-1]-6) & bool(c.get('do')), np.maximum(0, kat-48), kat)          # tuż przy odejściu od rodzica skręt jest naturalny
            if kat.max() > 62 and q['rodzaj'] != 'zwoj': j = int(kat.argmax()); U.append(f'{kk}: ostre załamanie {kat.max():.0f}° przy u={u[min(j+kr, len(u)-1)]:.2f}, {tuple(P[min(j+kr, len(P)-1)].round(0).astype(int).tolist())}')
            if q['rodzaj'] != 'zwoj' and r[-1] > r[0]*1.15: U.append(f'{kk}: grubieje ku końcowi ({r[0]:.2f} → {r[-1]:.2f})')
            if r.max() > 5.5 or r.min() < .22: U.append(f'{kk}: nietypowa grubość r={r.min():.2f}–{r.max():.2f} mm')
            if miesnie: I += w_miesniach(kk, P, u, d[-1])
    for x in sprawdz_widok(D): B.append(x)
    for a, b in zip((B, U), sprawdz_bryly(plik)): a += b
    mam = {q['id'] for d in wszystko.values() for q in d['struktury']}; br = [w for w in R.values() if w.get('okolica') == D['okolica'] and w['id'] not in mam and w.get('gdzie') != 'schemat' and not w.get('grupa')]
    return B, U, I, br


def w_miesniach(kk, P, u, dl):
    W = []
    for (i, s), (p, o) in spis().items():
        if s == 'P' or o['g'] not in ('miesien', 'narzad', 'mozg'): continue
        v = C._jedna(i, s)[0]; m = np.all((P > v.min(0)-1) & (P < v.max(0)+1), axis=1)
        if m.sum() < 3: continue
        w = np.zeros(len(P), bool); w[m] = bryla(i).wewnatrz(P[m])
        if w.sum()*dl/len(P) > 4: W.append((w.mean()*dl, o['n'], [f'{a:.2f}–{b:.2f}' for a, b in zakresy(w, u)]))
    return [f"{kk}: w bryle „{n}” {x:.0f} mm (u={', '.join(z)})" for x, n, z in sorted(W, reverse=True)]


if __name__ == '__main__':
    A = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); A.add_argument('okolice', nargs='*'); A.add_argument('--miesnie', action='store_true'); A.add_argument('--krotko', action='store_true', help='tylko liczby'); A.add_argument('--wyjscie', help='katalog autora, jeśli inny niż zwykły'); a = A.parse_args(); a.okolice = [o.removeprefix('o-').replace('-', '_') for o in a.okolice]; KAT = Path(a.wyjscie) if a.wyjscie else katalog_autora(a.okolice[0]) if len(a.okolice) == 1 else None; W = okolice(); lb = 0
    for o in a.okolice or W:
        if o not in W and (ok := 'o-'+o.replace('_', '-')) in sceny():
            mam = {q['id'] for d in W.values() for q in d['struktury']}; br = [w for w in rejestry().values() if w.get('okolica') == ok and w['id'] not in mam and w.get('gdzie') != 'schemat' and not w.get('grupa')]; print(f'—— {o}: „{sceny()[ok]["tytul"]}” – jeszcze bez pliku dane/nerwy/{o}.py · z rejestru do zrobienia {len(br)}: '+', '.join(f"{w['pl']} (p{w['poziom']}{', miejsce' if w.get('model') == 'nie dotyczy' else ''})" for w in sorted(br, key=lambda w: w['poziom']))); continue
        if o not in W: print(f'nie ma okolicy {o}; są: '+', '.join(W)); sys.exit(2)
        B, U, I, br = sprawdz(o, W, a.miesnie); lb += len(B); wl = pliki_gotowe(KAT)[o].parent != pliki_gotowe()[o].parent if o in pliki_gotowe() else True; print(f"—— {o}{' (Twoje wyniki)' if wl else ' (wspólne wyniki)' if len(a.okolice) == 1 else ''}: {len(W[o]['struktury'])} struktur · błędy {len(B)} · uwagi {len(U)} · z rejestru brakuje {len(br)}")
        if a.krotko: continue
        for x in B: print('  BŁĄD  ', x)
        for x in U: print('  UWAGA ', x)
        for x in I: print('  przez ', x)
        if (wd := widoki_do_zrobienia(W[o])): print('  widoki ze scen bez ujęcia (O.dodaj_widok): '+', '.join(f"{w['id']} „{w['tytul']}”" for w in wd))
        if br: print('  brakuje z rejestru: '+', '.join(f"{w['pl']} (p{w['poziom']}{', miejsce' if w.get('model') == 'nie dotyczy' else ''})" for w in sorted(br, key=lambda w: w['poziom'])))
    sys.exit(1 if lb else 0)
