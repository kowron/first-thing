#!/usr/bin/env python3
"""Składa nowy atlas z tablic (A/tablice) i silnika (A/silnik) do A/silnik/wyjscie:
  app_atlas2.js, app_atlas2.css – silnik + dane pomocnicze + osadzenie, do wstawienia w stronę Serduszkarum;
  atlas/<tablica>.json (tętnice), .zyly.json (żyły), .odd.json (układ oddechowy), .tlo-1000.webp, .tlo-2000.webp, .min.webp, .min-z.webp – pliki doczytywane na żądanie (site/atlas/);
  dane.json – to samo co dane w app_atlas2.js, dla app.html (próba bez strony).
Opcje: --tylko-dane (bez składania JS/CSS)   --strona  (dodatkowo próbne złożenie całej strony do A/proba_site)."""
import json, math, os, re, shutil, subprocess, sys
sys.dont_write_bytecode = True
TU = os.path.dirname(os.path.abspath(__file__)); A = os.path.dirname(TU); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum')
W = TU+'/wyjscie'; sys.path.insert(0, TU)
from PIL import Image, ImageDraw
from angielski import slownik
czyt = lambda p: json.load(open(p, encoding='utf8'))
zwarty = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))

KONC = {'t': '.json', 'z': '.zyly.json', 'o': '.odd.json'}; DRZEWA = {'t': 'mapa_tetnic', 'z': 'mapa_zyl', 'o': 'mapa_odd'}
def drzewo():
    """Trzy drzewa razem (id się nie powtarzają); n['ukl'] = 't' | 'z' | 'o'."""
    D = {}
    def w(n, p, u):
        gr = n.get('typ') == 'grupa'; D[n['id']] = dict(n, p=p, dz=[], gr=gr, ukl=u)
        a = p
        while a and D[a]['gr']: a = D[a]['p']
        D[n['id']]['rp'] = a
        if a and not gr and n.get('typ') != 'kolo': D[a]['dz'].append(n['id'])
        for c in n.get('c', []): w(c, n['id'], u)
    for u, f in DRZEWA.items(): w(czyt(R+'/data/%s.json' % f)['drzewo'], None, u)
    return D

def tablice():
    """Gotowe tablice w kolejności ze spisu: {tablica: {układ: dane}}; niedokończone warstwy (brak pliku, zły JSON, brak podkładu) są pomijane.
    ATLAS_POMIN=„reka.zyly nos” wyłącza wskazane warstwy (np. gdy jeszcze nie przeszły kontroli)."""
    sp = czyt(A+'/tablice/spis.json'); T = {}; pom = os.environ.get('ATLAS_POMIN', '').split()
    for t in sp['tablice']:
        p = A+'/tablice/'+t
        if t in pom: continue
        for u, k in KONC.items():
            if (t+k)[:-5] in pom: continue
            try:
                j = czyt(p+k); assert all(os.path.getsize(A+'/tablice/'+f) > 1000 for f in j['tlo']) and (j['nacz'] or j.get('obsz')); T.setdefault(t, {})[u] = j
            except (OSError, ValueError, AssertionError, KeyError): pass
    return sp, T

def punkt(o, s):
    l = 0.
    for i in range(2, len(o), 2):
        d = math.hypot(o[i]-o[i-2], o[i+1]-o[i-1])
        if l+d >= s: u = (s-l)/(d or 1); return o[i-2]+(o[i]-o[i-2])*u, o[i-1]+(o[i+1]-o[i-1])*u
        l += d
    return o[-2], o[-1]

def boki(D, T, gl):      # T: {tablica: dane jednej warstwy}
    """Dla każdej gałęzi: strona pnia, po której odchodzi na rycinie, i miejsce na pniu (0–1) – dla schematu."""
    B = {}
    for f, n in D.items():
        if not n['dz'] or n['ukl'] == 'o': continue
        for t in [gl.get(f)]+[x for x in T if x not in (gl.get(f), 'calosc')]:
            if t not in T: continue
            N = T[t]['nacz']; ile = 0; loc = {}
            for c in n['dz']:
                q = [x for x in N if x['id'] == c and 'od' in x and N[x['od'][0]]['id'] == f and x['L'] > 0]
                if not q: continue
                x = max(q, key=lambda x: (not x.get('t'), x['L'])); m = N[x['od'][0]]; s = x['od'][1]
                # część pnia bywa jedną z kilku – dodaj długość poprzednich odcinków
                przed = 0; y = m
                while 'od' in y and N[y['od'][0]]['id'] == f: y0 = N[y['od'][0]]; przed += y['od'][1]; y = y0
                cal = max(y['L'], przed+m['L'], 1); a = punkt(m['os'], max(0, s-14)); b = punkt(m['os'], s+14); p = punkt(m['os'], s); g = punkt(x['os'], min(x['L'], 46))
                tx, ty = b[0]-a[0], b[1]-a[1]; l = math.hypot(tx, ty) or 1; tx, ty = tx/l, ty/l; dx, dy = g[0]-p[0], g[1]-p[1]
                bok = dx if abs(ty) > .5 else dx*ty-dy*tx
                loc[c] = ['L' if bok < 0 else 'P', round(min(1, (przed+s)/cal), 3)]; ile += 1
            for c, v in loc.items(): B.setdefault(c, v)
            if ile: break
    return B

BARWY = {'a': ((92, 18, 26), (198, 50, 58), (231, 124, 112)), 'v': ((21, 44, 71), (59, 106, 155), (150, 188, 222)), 'o': ((109, 90, 60), (222, 197, 150), (250, 236, 205))}
def miniatura(j, plik, tet=None):
    """Miniatura warstwy j; tet – dane tętnic pokazane blado pod żyłami."""
    im = Image.open(A+'/tablice/'+j['tlo'][0]).convert('RGB'); s = 2; w = 236; h = round(w*im.height/im.width); im = im.resize((w*s, h*s), Image.LANCZOS); d = ImageDraw.Draw(im); k = w*s/1000
    os_ = lambda n, q=0: [(n['os'][i]*k-q, n['os'][i+1]*k-q) for i in range(0, len(n['os']), 2)]; dobre = lambda J: [n for n in J['nacz'] if n.get('p', 1) < 3 and not n.get('pl')]
    for n in dobre(tet) if tet else []: d.line(os_(n), fill=(226, 184, 172), width=max(1, round(2*max(n['r'][0]*k, .8))), joint='curve')
    N = dobre(j); gr = 1.25 if j.get('uklad') == 'z' else 1
    for z in sorted({n['z'] for n in N}):
        for w_ in (0, 1):
            for n in N:
                if n['z'] == z: r = max(n['r'][0]*k*gr, .8); d.line(os_(n), fill=BARWY[n.get('u', 'a')][w_], width=max(1, round(2*r+(0 if w_ else 1.6))), joint='curve')
        for n in N:                                   # światło na grubych pniach
            r = n['r'][0]*k
            if n['z'] == z and r > 2.4: d.line(os_(n, r*.3), fill=BARWY[n.get('u', 'a')][2], width=max(1, round(r*.5)), joint='curve')
    im.resize((w, h), Image.LANCZOS).save(plik, 'WEBP', quality=72, method=6)

def linie():
    """Poziomy orientacyjne schematu – tabela LMK starego atlasu (R/atlas/src/landmarks.js, źródła: notatka i opisy z Bochenka)."""
    z = TU+'/linie.json'; p = R+'/atlas/src/landmarks.js'      # kopia w silniku: po usunięciu starego atlasu z repozytorium źródła już nie ma
    if not os.path.exists(p): return czyt(z)
    s = open(p, encoding='utf8').read(); r = []
    for m in re.finditer(r"\{v:'([^']+)',at:'(prox|dist)',(?:before:'([^']+)',)?cap:'((?:[^'\\]|\\.)*)'", s):
        r.append([m[1], m[2][0], m[4].replace("\\'", "'")]+([m[3]] if m[3] else []))
    json.dump(r, open(z, 'w', encoding='utf8'), ensure_ascii=False, indent=0); return r

def main():
    os.makedirs(W+'/atlas', exist_ok=True); D = drzewo(); sp, T = tablice(); ang = slownik(R, TU); rap = []
    gl = sp['id']; ix = {}; ZE = {}
    war = [(t, u, j) for t, W_ in T.items() for u, j in W_.items()]
    for t, u, j in war:
        ma = {n['id'] for n in j['nacz'] if not n.get('t')} | {n['id'] for k in ('obsz', 'lin', 'pkt') for n in j.get(k, [])}
        for i in ma: ix.setdefault(i, []).append(t)
        for i, L in j.get('zest', {}).items():
            if i not in ma: ZE.setdefault(i, []).append(t)
    def czesci(i): return {t for c in D[i].get('c', []) for t in (ix.get(c['id']) or czesci(c['id']))}
    suma = {i: sorted(set(ZE.get(i, [])) | czesci(i)) for i, n in D.items() if n['ukl'] == 'o' and i not in ix}      # rodzic bez własnego kształtu = suma części
    for i, L in suma.items():
        L = [t for t in L if t == gl[i]] or L
        if L: ix[i] = L
    for i in ix: ix[i] = sorted(set(ix[i]), key=lambda t: (t != gl.get(i), t in ('calosc', 'odd-calosc'), list(T).index(t)))
    en = {}; brak = []
    for i, n in D.items():
        if n.get('la'):
            e = ang(n['la'], i)
            if e: en[i] = e
            else: brak.append(i)
    tl = {}
    for t, u, j in war:
        for q in j['tlop']:
            if q.get('la'):
                e = ang(q['la']) or ''
                if e: tl[q['la']] = e
    B = {}
    for u in 'tz': B.update(boki({i: n for i, n in D.items() if n['ukl'] == u}, {t: W_[u] for t, W_ in T.items() if u in W_}, gl))
    def opisT(t):
        W_ = T[t]; j = next(iter(W_.values())); q = sp['tablice'][t]
        return dict(n=q['n'], o=q['okolica'], h=j['h'], w=len(j['widoki']), s=j.get('skad', ''), u=''.join(W_), **({'nz': q['nz']} if 'nz' in q and 'z' in W_ else {}))
    dane = dict(v=2, tablice={t: opisT(t) for t in T}, plan={t: v['n'] for t, v in sp['tablice'].items() if t not in T}, id=dict(gl), indeks=ix, boki=B, linie=[q for q in linie() if q[0] in D], en=en, enT=tl)
    # pliki tablic
    ma = set(); nowszy = lambda d, *z: not os.path.exists(d) or max(os.path.getmtime(x) for x in z) > os.path.getmtime(d)
    for t, W_ in T.items():
        j0 = next(iter(W_.values()))
        for f in j0['tlo']+[t+KONC[u] for u in W_]:
            z, d = A+'/tablice/'+f, W+'/atlas/'+f; ma.add(f)
            if nowszy(d, z): shutil.copyfile(z, d)
        for u, j in W_.items():
            if u == 'z' and 't' in W_: m, zr = t+'.min-z.webp', [t+KONC['z'], t+KONC['t']]
            elif u == next(iter(W_)): m, zr = t+'.min.webp', [t+KONC[u]]
            else: continue
            ma.add(m); d = W+'/atlas/'+m
            if nowszy(d, TU+'/zloz_atlas.py', *(A+'/tablice/'+f for f in [j['tlo'][0]]+zr)): miniatura(j, d, W_.get('t') if u == 'z' else None)
    for f in os.listdir(W+'/atlas'):
        if f not in ma: os.remove(W+'/atlas/'+f)
    open(W+'/dane.json', 'w', encoding='utf8').write(zwarty(dane))
    ile = lambda u: sum(u in W_ for W_ in T.values())
    rap.append('tablice: %d gotowych (tętnice %d, żyły %d, oddechowy %d); brak podkładu: %s' % (len(T), ile('t'), ile('z'), ile('o'), ', '.join(dane['plan']) or 'żadnej'))
    rap.append('warstwy zaplanowane, których nie ma: %s' % (', '.join(t+KONC[u][:-5] for t, q in sp['tablice'].items() for u in q.get('u', 't') if u not in T.get(t, {})) or 'żadne'))
    rap.append('pliki atlas/: %d, razem %.1f MB; dane pomocnicze %.0f KB' % (len(ma), sum(os.path.getsize(W+'/atlas/'+f) for f in ma)/1048576, len(zwarty(dane).encode())/1024))
    rap.append('angielski: %d nazw, brak: %s; napisy tła bez angielskiego: %s' % (len(en), brak or 'żadnej', '; '.join(sorted({q['la'] for t, u, j in war for q in j['tlop'] if q.get('la')}-set(tl))) or 'żadne'))
    for u, nn in (('t', 'tętnice'), ('z', 'żyły'), ('o', 'oddechowy')):
        nz = [i for i, n in D.items() if n['ukl'] == u and not n['gr'] and n.get('typ') not in ('serce', 'kolo') and i not in ix and i not in sp['grupy']]
        rap.append('%s bez rysunku: %d%s' % (nn, len(nz), ' ('+', '.join(nz[:12])+('…' if len(nz) > 12 else '')+')' if nz else ''))
    if '--tylko-dane' not in sys.argv: rap += zloz_js(dane)
    print('\n'.join(rap))
    if '--strona' in sys.argv: strona()

def zloz_js(dane):
    cz = [open(TU+'/'+f, encoding='utf8').read() for f in ('atlas.js', 'app.js', 'osadzenie.js')]
    js = '/* ===== Atlas 2 (tętnice, żyły, układ oddechowy) – plik złożony przez zloz_atlas.py: atlas.js (rdzeń) + app.js (aplikacja) + dane + osadzenie.js ===== */\n(function(){\nvar DANE2='+zwarty(dane).replace('</', '<\\/')+';\nvar DRZEWA2='+zwarty({u: {k: v for k, v in czyt(R+'/data/%s.json' % DRZEWA[u]).items() if k in ('regiony', 'drzewo', 'zrodlo')} for u in 'zo'}).replace('</', '<\\/')+';\n'+'\n'.join(cz)+'\n})();\n'
    css = ''.join(open(TU+'/'+f, encoding='utf8').read() for f in ('atlas.css', 'app.css'))
    if re.search(r'</(script|style)', js+css, re.I): raise SystemExit('BŁĄD: „</script” albo „</style” w kodzie')
    open(W+'/app_atlas2.js', 'w', encoding='utf8').write(js); open(W+'/app_atlas2.css', 'w', encoding='utf8').write(css)
    r = subprocess.run(['node', '-e', "new Function('APPD','NAPP','$','$$','esc','trI','I','RM','isF',require('fs').readFileSync(process.argv[1],'utf8'))", W+'/app_atlas2.js'], capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD składni: '+r.stderr[-600:])
    return ['app_atlas2.js %.0f KB, app_atlas2.css %.0f KB' % (len(js.encode())/1024, len(css.encode())/1024)]

def strona():
    """Próbne złożenie całej strony: kopia narzędzi R do A/proba_site/_narz (R zostaje nietknięte), stary atlas wypada z budowy (latki.py)."""
    P = A+'/proba_site'; N = P+'/_narz'; shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
    from latki import zmien
    for f in ('build_site.py', 'template.html'): open(N+'/'+f, 'w', encoding='utf8').write(zmien('serduszkarum/tools/'+f, open(R+'/tools/'+f, encoding='utf8').read()))
    for f in ('fonts.css',): shutil.copyfile(R+'/tools/'+f, N+'/'+f)
    for f in ('app_atlas2.js', 'app_atlas2.css'): shutil.copyfile(W+'/'+f, N+'/'+f)
    r = subprocess.run([sys.executable, '-I', N+'/build_site.py', '--data', R+'/data', '--template', N+'/template.html', '--out', P], capture_output=True, text=True)
    print('build_site.py:', 'OK' if not r.returncode else 'BŁĄD', '|', (r.stderr or r.stdout).strip().splitlines()[-1])
    if r.returncode: raise SystemExit(1)
    shutil.rmtree(P+'/atlas', ignore_errors=True); shutil.copytree(W+'/atlas', P+'/atlas'); shutil.rmtree(N)
if __name__ == '__main__': main()
