#!/usr/bin/env python3
"""Składa nowy atlas z tablic (A/tablice) i silnika (A/silnik) do A/silnik/wyjscie:
  app_atlas2.js, app_atlas2.css – silnik + dane pomocnicze + osadzenie, do wstawienia w stronę Serduszkarum;
  atlas/<tablica>.json, .tlo-1000.webp, .tlo-2000.webp, .min.webp – pliki doczytywane na żądanie (site/atlas/);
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

def drzewo():
    d = czyt(R+'/data/mapa_tetnic.json'); D = {}
    def w(n, p):
        gr = n.get('typ') == 'grupa'; D[n['id']] = dict(n, p=p, dz=[], gr=gr)
        a = p
        while a and D[a]['gr']: a = D[a]['p']
        D[n['id']]['rp'] = a
        if a and not gr and n.get('typ') != 'kolo': D[a]['dz'].append(n['id'])
        for c in n.get('c', []): w(c, n['id'])
    w(d['drzewo'], None); return D

def tablice():
    """Gotowe tablice w kolejności ze spisu; niedokończone (brak pliku, zły JSON) są pomijane."""
    sp = czyt(A+'/tablice/spis.json'); T = {}
    for t in sp['tablice']:
        p = A+'/tablice/'+t
        try:
            j = czyt(p+'.json'); assert all(os.path.getsize(A+'/tablice/'+f) > 1000 for f in j['tlo']); T[t] = j
        except (OSError, ValueError, AssertionError, KeyError): pass
    return sp, T

def punkt(o, s):
    l = 0.
    for i in range(2, len(o), 2):
        d = math.hypot(o[i]-o[i-2], o[i+1]-o[i-1])
        if l+d >= s: u = (s-l)/(d or 1); return o[i-2]+(o[i]-o[i-2])*u, o[i-1]+(o[i+1]-o[i-1])*u
        l += d
    return o[-2], o[-1]

def boki(D, T, gl):
    """Dla każdej gałęzi: strona pnia, po której odchodzi na rycinie, i miejsce na pniu (0–1) – dla schematu."""
    B = {}
    for f, n in D.items():
        if not n['dz']: continue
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

def miniatura(j, plik):
    im = Image.open(A+'/tablice/'+j['tlo'][0]).convert('RGB'); s = 2; w = 236; h = round(w*im.height/im.width); im = im.resize((w*s, h*s), Image.LANCZOS); d = ImageDraw.Draw(im); k = w*s/1000
    for z in sorted({n['z'] for n in j['nacz']}):
        for kol, dr in (((92, 18, 26), 1.6), ((198, 50, 58), 0)):
            for n in j['nacz']:
                if n['z'] != z or n.get('p', 1) > 2: continue
                r = max(n['r'][0]*k, .8); P = [(n['os'][i]*k, n['os'][i+1]*k) for i in range(0, len(n['os']), 2)]; d.line(P, fill=kol, width=max(1, round(2*r+dr)), joint='curve')
        for n in j['nacz']:                                   # światło na grubych pniach
            r = n['r'][0]*k
            if n['z'] == z and r > 2.4: d.line([(n['os'][i]*k-r*.3, n['os'][i+1]*k-r*.3) for i in range(0, len(n['os']), 2)], fill=(231, 124, 112), width=max(1, round(r*.5)), joint='curve')
    im.resize((w, h), Image.LANCZOS).save(plik, 'WEBP', quality=72, method=6)

def linie():
    """Poziomy orientacyjne schematu – tabela LMK starego atlasu (R/atlas/src/landmarks.js, źródła: notatka i opisy z Bochenka)."""
    s = open(R+'/atlas/src/landmarks.js', encoding='utf8').read(); r = []
    for m in re.finditer(r"\{v:'([^']+)',at:'(prox|dist)',(?:before:'([^']+)',)?cap:'((?:[^'\\]|\\.)*)'", s):
        r.append([m[1], m[2][0], m[4].replace("\\'", "'")]+([m[3]] if m[3] else []))
    return r

def main():
    os.makedirs(W+'/atlas', exist_ok=True); D = drzewo(); sp, T = tablice(); ang = slownik(R, TU); rap = []
    gl = sp['id']; ix = {}
    for t, j in T.items():
        for i in {n['id'] for n in j['nacz'] if not n.get('t')}: ix.setdefault(i, []).append(t)
    for i in ix: ix[i].sort(key=lambda t: (t != gl.get(i), t == 'calosc'))
    en = {}; brak = []
    for i, n in D.items():
        if n.get('la'):
            e = ang(n['la'], i)
            if e: en[i] = e
            else: brak.append(i)
    tl = {}
    for j in T.values():
        for q in j['tlop']:
            if q.get('la'):
                e = ang(q['la']) or ''
                if e: tl[q['la']] = e
    pol = {i: [x for x in L if x in T] for i, L in sp.get('okolice', {}).items()}
    dane = dict(v=1, tablice={t: dict(n=j.get('n') or sp['tablice'][t]['n'], o=sp['tablice'][t]['okolica'], h=j['h'], w=len(j['widoki']), s=j.get('skad', '')) for t, j in T.items()},
                plan={t: v['n'] for t, v in sp['tablice'].items() if t not in T}, id={i: t for i, t in gl.items()}, indeks=ix, boki=boki(D, T, gl), linie=[q for q in linie() if q[0] in D], en=en, enT=tl)
    # pliki tablic
    ma = set()
    for t, j in T.items():
        for f in j['tlo']+[t+'.json']:
            z, d = A+'/tablice/'+f, W+'/atlas/'+f; ma.add(f)
            if not os.path.exists(d) or os.path.getmtime(z) > os.path.getmtime(d): shutil.copyfile(z, d)
        m = t+'.min.webp'; ma.add(m); d = W+'/atlas/'+m
        if not os.path.exists(d) or max(os.path.getmtime(A+'/tablice/'+f) for f in (j['tlo'][0], t+'.json')) > os.path.getmtime(d): miniatura(j, d)
    for f in os.listdir(W+'/atlas'):
        if f not in ma: os.remove(W+'/atlas/'+f)
    open(W+'/dane.json', 'w', encoding='utf8').write(zwarty(dane))
    rap.append('tablice: %d gotowych (%s); brak: %s' % (len(T), ', '.join(T), ', '.join(dane['plan'])))
    rap.append('pliki atlas/: %d, razem %.1f MB; dane pomocnicze %.0f KB' % (len(ma), sum(os.path.getsize(W+'/atlas/'+f) for f in ma)/1048576, len(zwarty(dane).encode())/1024))
    rap.append('angielski: %d nazw, brak: %s; napisy tła bez angielskiego: %d' % (len(en), brak or 'żadnej', len({q['la'] for j in T.values() for q in j['tlop'] if q.get('la')}-set(tl))))
    nz = [i for i, n in D.items() if not n['gr'] and n.get('typ') not in ('serce', 'kolo') and i not in ix]
    rap.append('naczynia bez rysunku na gotowych tablicach: %d' % len(nz))
    if '--tylko-dane' not in sys.argv: rap += zloz_js(dane)
    print('\n'.join(rap))
    if '--strona' in sys.argv: strona()

def zloz_js(dane):
    cz = [open(TU+'/'+f, encoding='utf8').read() for f in ('atlas.js', 'app.js', 'osadzenie.js')]
    js = '/* ===== Atlas 2 (tętnice) – plik złożony przez zloz_atlas.py: atlas.js (rdzeń) + app.js (aplikacja) + dane + osadzenie.js ===== */\n(function(){\nvar DANE2='+zwarty(dane).replace('</', '<\\/')+';\n'+'\n'.join(cz)+'\n})();\n'
    css = ''.join(open(TU+'/'+f, encoding='utf8').read() for f in ('atlas.css', 'app.css'))
    if re.search(r'</(script|style)', js+css, re.I): raise SystemExit('BŁĄD: „</script” albo „</style” w kodzie')
    open(W+'/app_atlas2.js', 'w', encoding='utf8').write(js); open(W+'/app_atlas2.css', 'w', encoding='utf8').write(css)
    r = subprocess.run(['node', '-e', "new Function('APPD','NAPP','$','$$','esc','trI','I','RM','isF',require('fs').readFileSync(process.argv[1],'utf8'))", W+'/app_atlas2.js'], capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD składni: '+r.stderr[-600:])
    return ['app_atlas2.js %.0f KB, app_atlas2.css %.0f KB' % (len(js.encode())/1024, len(css.encode())/1024)]

def strona():
    """Próbne złożenie całej strony: kopia narzędzi R do A/proba_site/_narz (R zostaje nietknięte), nowy atlas dopisany za starym."""
    P = A+'/proba_site'; N = P+'/_narz'; shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
    from latki import zmien
    for f in ('build_site.py', 'template.html'): open(N+'/'+f, 'w', encoding='utf8').write(zmien('serduszkarum/tools/'+f, open(R+'/tools/'+f, encoding='utf8').read()))
    for f in ('fonts.css', 'app_mapa_tetnic.js', 'app_mapa_tetnic.css'): shutil.copyfile(R+'/tools/'+f, N+'/'+f)
    for f in ('app_atlas2.js', 'app_atlas2.css'): shutil.copyfile(W+'/'+f, N+'/'+f)
    r = subprocess.run([sys.executable, '-I', N+'/build_site.py', '--data', R+'/data', '--template', N+'/template.html', '--out', P], capture_output=True, text=True)
    print('build_site.py:', 'OK' if not r.returncode else 'BŁĄD', '|', (r.stderr or r.stdout).strip().splitlines()[-1])
    if r.returncode: raise SystemExit(1)
    shutil.rmtree(P+'/atlas', ignore_errors=True); shutil.copytree(W+'/atlas', P+'/atlas'); shutil.rmtree(N)
if __name__ == '__main__': main()
