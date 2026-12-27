#!/usr/bin/env python3
"""Składa atlas tętnic 3D do T3/wyjscie:
  atlas3d/            – wszystko, co doczytuje się na żądanie (na stronie: site/atlas/3d/): app3d.js (schemat3d.js + app3d.js), app3d.css, atlas3d.js (silnik), dane3d.json, cialo/*.json
  app_atlas2.js/.css  – atlas 2D z A/silnik/wyjscie z doklejonym osadzeniem 3D (osadzenie3d.js) i łatką przełącznika „Tętnice”; zastępuje plik o tej nazwie w R/tools
Dane tętnic: T3/tetnice/*.json → lib/tetnice.py sklej → dane3d.json (gdy nie ma jeszcze regionów – dane próbne panelu).
Układy: dane3d_zyly.json i dane3d_odd.json w T3 (ten sam zapis co dane3d.json) włączają żyły i układ oddechowy na człowieku; bez nich przyciski otwierają atlas 2D.
Żyły: T3/zyly/*.json → lib/zyly.py sklej → dane3d_zyly.json → widoki.py. Gdy żyły są w 3D i mają plansze, na stronie zostają pliki 2D tylko układu oddechowego (limit 512 plików); wyjściem awaryjnym bez WebGL są wtedy Plansze.
Układ oddechowy: T3/odd/*.json + cialo/wyjscie/odd-*.json → lib/odd.py sklej → dane3d_odd.json; plansze: buduj_plansze.js --uklad o → plansze/o/. Gdy są, na stronie nie zostaje żaden plik atlasu 2D (U2 = []); bez nich zostaje 17 tablic oddechowych (przycisk „Rycina”).
Opcje: --bez-odd (układ oddechowy zostaje w atlasie 2D)   --bez-sklejania (weź gotowe T3/dane3d.json)   --strona (próbna cała strona w T3/proba_site; repozytorium nietknięte)   --probne (dane próbne zamiast prawdziwych)   --atrapa (atrapa zamiast silnika: szybkie testy osadzenia)   --czytelnie (app3d bez zmniejszania)   --bez-zyl   --niepelne (żyły także wtedy, gdy brakuje regionów)."""
import json, os, re, shutil, subprocess, sys
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from pakuj_dane import pakuj
TU = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(TU); A = os.path.join(os.path.dirname(T3), 'atlas56'); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum'); W = T3+'/wyjscie'; D3 = W+'/atlas3d'
czyt = lambda p: open(p, encoding='utf8').read()
pak = (lambda d: d) if '--atrapa' in sys.argv else pakuj      # atrapa silnika nie umie rozkodować danych
def zapisz(p, t): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf8').write(t)
kb = lambda p: os.path.getsize(p)/1024
def id_drzewa(plik='mapa_tetnic'):
    r = []
    def w(n):
        if n.get('typ') not in ('grupa', 'serce', 'kolo'): r.append(n['id'])
        for c in n.get('c', []): w(c)
    w(json.loads(czyt(R+'/data/'+plik+'.json'))['drzewo']); return r

def dane(rap):
    cel = D3+'/dane3d.json'; reg = [f for f in os.listdir(T3+'/tetnice') if f.endswith('.json') and not f.startswith('_')]
    if '--probne' in sys.argv or (not reg and not os.path.exists(T3+'/dane3d.json')): z = TU+'/proba/dane3d_panel.json'; rap.append('UWAGA: dane tętnic PRÓBNE')
    else:
        if '--bez-sklejania' not in sys.argv or not os.path.exists(T3+'/dane3d.json'):
            r = subprocess.run([sys.executable, T3+'/lib/tetnice.py', 'sklej'], capture_output=True, text=True, env=dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1'))
            if r.returncode: raise SystemExit('BŁĄD sklejania tętnic: '+r.stderr[-900:])
            uw = [l for l in r.stdout.splitlines() if l.startswith('UWAGA')]; rap.append('sklejone regiony: %s; uwag: %d%s' % (', '.join(sorted(f[:-5] for f in reg)), len(uw), ' (np. '+uw[0][6:]+')' if uw else ''))
        z = T3+'/dane3d.json'
        if '--bez-widokow' not in sys.argv:                       # najmniej zasłonięte kierunki patrzenia (embree, kilka sekund); podane przez regiony zostają
            r = subprocess.run([sys.executable, TU+'/widoki.py', z], capture_output=True, text=True, env=dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1'))
            rap.append('kierunki patrzenia: '+(r.stdout.strip().split(':')[-1].strip()+' policzonych' if not r.returncode else 'UWAGA – błąd widoki.py: '+r.stderr[-300:]))
    d = json.loads(czyt(z)); jest = {e['i'] for e in d['e']}; brak = [i for i in id_drzewa() if i not in jest]; zapisz(cel, json.dumps(pak(d), ensure_ascii=False, separators=(',', ':')))
    rap.append('dane3d.json: %d egzemplarzy, %d tętnic, %.0f KB; bez rysunku 3D: %d%s' % (len(d['e']), len(jest), kb(cel), len(brak), ' ('+', '.join(brak[:14])+('…' if len(brak) > 14 else '')+')' if brak else ''))
def uklady(rap):
    """Układy gotowe w 3D: tętnice zawsze; żyły i oddechowy, gdy w T3 leży dane3d_zyly.json / dane3d_odd.json (ten sam zapis co dane3d.json)."""
    L = ['t']
    for u, f in (('z', 'dane3d_zyly.json'), ('o', 'dane3d_odd.json')):
        if os.path.exists(D3+'/'+f): os.remove(D3+'/'+f)
        zrodlo = T3+'/cache/dane3d_zyly_proba.json' if u == 'z' and os.environ.get('PROBNE_Z') else T3+'/'+f      # PROBNE_Z=1: dane próbne żył (cache/ukl_proba.py) do testów całości
        if u == 'z' and zrodlo == T3+'/'+f and '--bez-sklejania' not in sys.argv and '--bez-zyl' not in sys.argv:                       # żyły sklejane z regionów tak samo jak tętnice
            reg = [x for x in sorted(os.listdir(T3+'/zyly')) if x.endswith('.json') and not x.startswith('_')] if os.path.isdir(T3+'/zyly') else []
            if reg:
                sr = dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1'); r = subprocess.run([sys.executable, T3+'/lib/zyly.py', 'sklej'], capture_output=True, text=True, env=sr)
                if r.returncode: raise SystemExit('BŁĄD sklejania żył: '+r.stderr[-900:])
                uw = [l for l in r.stdout.splitlines() if l.startswith('UWAGA')]; w = subprocess.run([sys.executable, TU+'/widoki.py', T3+'/'+f], capture_output=True, text=True, env=sr); rap.append('żyły z regionów: %s; uwag: %d%s%s' % (', '.join(x[:-5] for x in reg), len(uw), ' (np. '+uw[0][6:]+')' if uw else '', '' if not w.returncode else '; UWAGA – widoki.py: '+w.stderr[-200:]))
        if u == 'o' and '--bez-sklejania' not in sys.argv and '--bez-odd' not in sys.argv:                       # układ oddechowy: odd/<region>.json → lib/odd.py sklej
            reg = [x for x in sorted(os.listdir(T3+'/odd')) if x.endswith('.json') and not x.startswith('_')] if os.path.isdir(T3+'/odd') else []
            if reg:
                r = subprocess.run([sys.executable, T3+'/lib/odd.py', 'sklej'], capture_output=True, text=True, env=dict(os.environ, OPENBLAS_NUM_THREADS='1', OMP_NUM_THREADS='1'))
                if r.returncode: raise SystemExit('BŁĄD sklejania układu oddechowego: '+r.stderr[-900:])
                uw = [l for l in r.stdout.splitlines() if l.startswith('UWAGA')]; rap.append('oddechowy z regionów: %s; uwag: %d%s' % (', '.join(x[:-5] for x in reg), len(uw), ' (np. '+uw[0][6:]+')' if uw else ''))
        if u == 'o' and os.path.exists(zrodlo) and '--bez-odd' not in sys.argv:       # co widać z zewnątrz i w jakiej kolejności to podpisywać przy przybliżaniu (pole odk w dane3d_odd.json)
            if '"odk"' not in czyt(zrodlo) or os.path.getmtime(TU+'/odkryj.mjs') > os.path.getmtime(zrodlo):
                r = subprocess.run(['node', TU+'/odkryj.mjs', 'o'], capture_output=True, text=True); rap.append('odkrywanie (oddechowy): '+(r.stdout.strip().splitlines() or ['?'])[-1][:200] if not r.returncode else 'UWAGA – błąd odkryj.mjs o: '+r.stderr[-300:])
        if not os.path.exists(zrodlo) or (u == 'z' and '--bez-zyl' in sys.argv) or (u == 'o' and '--bez-odd' in sys.argv): continue
        d = json.loads(czyt(zrodlo)); jest = {e['i'] for e in d['e']+d.get('b', [])+d.get('pk', [])}; brak = [i for i in id_drzewa({'z': 'mapa_zyl', 'o': 'mapa_odd'}[u]) if i not in jest]; rap.append('%s: %d egzemplarzy, %d id; bez rysunku 3D: %d%s' % (f, len(d['e']), len(jest), len(brak), ' ('+', '.join(brak[:14])+('…' if len(brak) > 14 else '')+')' if brak else ''));
        if u == 'z' and len(brak) > 30 and '--niepelne' not in sys.argv: rap.append('UWAGA: żyły niepełne – pomijam ten układ (włącza go --niepelne)'); continue
        if u == 'o':
            zlep = [p for p in d.get('paczki', []) if not os.path.exists(T3+'/cialo/wyjscie/'+p+'.json')]
            if zlep: rap.append('UWAGA: brak paczek siatek układu oddechowego '+', '.join(zlep)+' – pomijam ten układ'); continue
        zapisz(D3+'/'+f, json.dumps(pak(d), ensure_ascii=False, separators=(',', ':'))); L.append(u); rap.append('%s: %d KB' % (f, kb(D3+'/'+f)))
    return L
def plansze(rap, U3):
    """Plansze: silnik/plansze3d.js + .css + katalog z obrazami (tętnice wprost, żyły w plansze/z/); zwraca listę układów z planszami dla window.ATLAS3D_PLANSZE."""
    for f in ('plansze3d.js', 'plansze3d.css'):
        if os.path.exists(D3+'/'+f): os.remove(D3+'/'+f)
    shutil.rmtree(D3+'/plansze', ignore_errors=True); js = TU+'/plansze3d.js'; ob = next((k for k in (TU+'/wyjscie/plansze', TU+'/plansze') if os.path.isdir(k) and os.listdir(k)), None)
    bud = TU+'/buduj_plansze.js'
    if os.path.exists(bud) and '--bez-plansz' not in sys.argv and '--bez-rysowania-plansz' not in sys.argv:      # po nowych osiach przerysowuje tylko zmienione ujęcia
        for u in ['t']+[x for x in 'zo' if x in U3]:
            r = subprocess.run(['node', bud]+(['--uklad', u] if u != 't' else []), capture_output=True, text=True); t = [l for l in r.stdout.splitlines() if l.strip()]; bp = next((l for l in t if l.startswith('BEZ PODPISU')), t[-1] if t else ''); rap.append('plansze %s: %s' % ({'t': 'tętnic', 'z': 'żył', 'o': 'układu oddechowego'}[u], bp[:300]) if not r.returncode else 'UWAGA – błąd buduj_plansze.js (%s): ' % u+r.stderr[-400:])
    if not os.path.exists(js) or not ob or '--bez-plansz' in sys.argv: rap.append('plansze: nie ma jeszcze plansze3d.js albo obrazów – przycisk ukryty'); return None
    zapisz(D3+'/plansze3d.js', mniej(czyt(js), 'js')); zapisz(D3+'/plansze3d.css', mniej(czyt(TU+'/plansze3d.css'), 'css')); shutil.copytree(ob, D3+'/plansze', ignore=lambda k, L: ['p'] if os.path.samefile(k, ob) else [])       # plansze układu pokarmowego (p) idą do Brzuszka: zloz_pok.py
    L = ['t']+[x for x in 'zo' if x in U3 and os.path.exists(ob+'/'+x+'/plansze.json')]; rap.append('plansze: %d plików, %.1f MB' % (sum(len(X) for _, _, X in os.walk(D3+'/plansze')), sum(os.path.getsize(os.path.join(a, x)) for a, _, X in os.walk(D3+'/plansze') for x in X)/1048576))
    for x in 'zo':
        if x not in L: shutil.rmtree(D3+'/plansze/'+x, ignore_errors=True)
    if '--bez-paczek' not in sys.argv: pakuj_plansze(D3+'/plansze', rap)
    return json.dumps(L)
ZWIASTUNY = {'mini-3-dzien.webp', 'mini-8-dzien.webp', 'z/mini-7-dzien.webp', 'o/mini-2-dzien.webp'}      # miniatury na karcie w notatkach (osadzenie3d.js: teaser)
def pakuj_plansze(kat, rap, zostaw=ZWIASTUNY):
    """limit hostingu 512 plików: obrazy planszy w jednym motywie w jednym pliku p<nr>-<motyw>.json (obraz główny pierwszy – pokazuje się, zanim dojdzie reszta), miniatury w mini-<motyw>.json; plansze.json dostaje pak:1"""
    import base64; ile = [0, 0]
    for pod in [''] + [x+'/' for x in 'zo' if os.path.isdir(kat+'/'+x)]:
        K = kat+'/'+pod; d = json.loads(czyt(K+'plansze.json')); b = lambda f: base64.b64encode(open(K+f, 'rb').read()).decode()
        for m in ('noc', 'dzien'):
            for p in d['pl']:
                U = sorted(p['uj'], key=lambda u: 0 if u.get('gl') else 1); O = {u['id']: b(f"{u['id']}-{m}.webp") for u in U if os.path.exists(f"{K}{u['id']}-{m}.webp")}
                if O: zapisz(f"{K}p{p['nr']}-{m}.json", json.dumps(O, separators=(',', ':')))
            M = {str(p['nr']): b(f"mini-{p['nr']}-{m}.webp") for p in d['pl'] if os.path.exists(f"{K}mini-{p['nr']}-{m}.webp")}; zapisz(f'{K}mini-{m}.json', json.dumps(M, separators=(',', ':')))
        for f in os.listdir(K):
            if f.endswith('.webp'): ile[0] += 1; (os.remove(K+f) if pod+f not in zostaw else None)
        d['pak'] = 1; zapisz(K+'plansze.json', json.dumps(d, ensure_ascii=False, separators=(',', ':')))
    n = sum(len(X) for _, _, X in os.walk(kat)); rap.append('plansze w paczkach: %d obrazów → %d plików, %.1f MB' % (ile[0], n, sum(os.path.getsize(os.path.join(a, x)) for a, _, X in os.walk(kat) for x in X)/1048576))
def mniej(t, jak):      # bez spacji i komentarzy (esbuild z T3/node_modules); gdy go nie ma – plik zostaje czytelny
    es = T3+'/node_modules/.bin/esbuild'
    if not os.path.exists(es) or '--czytelnie' in sys.argv: return t
    r = subprocess.run([es, '--minify', '--charset=utf8', '--loader='+jak, '--log-level=error']+(['--target=es2020'] if jak == 'js' else ['--target=chrome100,safari15.4']), input=t, capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD esbuild: '+r.stderr[-600:])
    return r.stdout
def cialo(rap, U3=()):
    z, d = T3+'/cialo/wyjscie', D3+'/cialo'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    if not os.path.exists(z+'/spis.json'): rap.append('UWAGA: brak ciała (cialo/wyjscie/spis.json)'); return
    sp = json.loads(czyt(z+'/spis.json')); zr = sp.get('paczki', sp); L = zr if isinstance(zr, list) else [dict(q, n=n) if isinstance(q, dict) else q for n, q in zr.items()]; pl = [p if isinstance(p, str) else p.get('plik') or (p.get('n') or p.get('id'))+'.json' for p in L]; pl = [p if p.endswith('.json') else p+'.json' for p in pl]; pl = [p for p in pl if not p.startswith(('odd-', 'pok-'))]+([p+'.json' for p in json.loads(czyt(T3+'/dane3d_odd.json')).get('paczki', [])] if 'o' in U3 else [])      # paczki układu oddechowego silnik doczytuje sam, po włączeniu układu
    for f in ['spis.json']+pl:
        if os.path.exists(z+'/'+f): shutil.copyfile(z+'/'+f, d+'/'+f)
        else: rap.append('UWAGA: brak paczki ciała '+f)
    rap.append('ciało: %d paczek, razem %.1f MB' % (len(pl), sum(kb(d+'/'+f) for f in os.listdir(d))/1024))
def kod(rap, U3, pl, U2):
    js = '/* ===== Atlas tętnic 3D – plik złożony przez zloz3d.py: schemat3d.js (schematy rozgałęzień) + app3d.js (panel) ===== */\n'+czyt(TU+'/schemat3d.js')+'\n'+czyt(TU+'/app3d.js'); css = czyt(TU+'/app3d.css')
    zapisz(D3+'/app3d.js', '/* Atlas 3D: schemat3d.js + app3d.js (zloz3d.py) */\nwindow.ATLAS3D_UKLADY='+json.dumps(U3)+';window.ATLAS3D_PLANSZE='+(pl or 'null')+';\n'+mniej(js, 'js')); zapisz(D3+'/app3d.css', mniej(css, 'css'))
    s = TU+'/wyjscie/atlas3d.js'
    if os.path.exists(s) and '--atrapa' not in sys.argv: shutil.copyfile(s, D3+'/atlas3d.js')
    else: zapisz(D3+'/atlas3d.js', czyt(TU+'/atrapa.js')); rap.append('UWAGA: zamiast silnika wstawiona ATRAPA')
    # atlas 2D + osadzenie
    j = czyt(A+'/silnik/wyjscie/app_atlas2.js'); k = "function uklad(id) {\n"; n = "function uklad(id) {\n    if (Atlas2App.na3D && Atlas2App.na3D(at && at.wybrane, ap, id)) return Promise.resolve(true);      // układy gotowe w 3D pokazuje duży człowiek (osadzenie3d.js)\n"
    if j.count(k) != 1: raise SystemExit('BŁĄD: łatka przełącznika układu nie pasuje do app_atlas2.js')
    j = j.replace(k, n); k = "get _t() { return app()._t; }};"
    if j.count(k) != 1: raise SystemExit('BŁĄD: łatka osadzenia nie pasuje do app_atlas2.js')
    j = j.replace(k, "get _t() { return app()._t; }, _ap: app};"); k = "adres: f => 'atlas/' + f"
    if j.count(k) != 1: raise SystemExit('BŁĄD: łatka adresów tablic nie pasuje do app_atlas2.js')
    j = j.replace(k, "adres: f => 'atlas/' + f.replace('.tlo-1000.', '.tlo-2000.')")      # hosting: najwyżej 512 plików w wersji, więc tła 2D tylko w większym rozmiarze
    if U2 != ['t', 'z', 'o']:      # atlas 2D już tylko dla układu oddechowego: bez „Wszystko”, bez dawnych rycin tętnic i żył, naczynia przy narządach otwierają człowieka 3D
        for a, b in (("dane: DANE2, adres", "dane: window.ATLAS2_DANE || DANE2, adres"), ("['o', 'Oddechowy'], ['all', 'Wszystko']]", "['o', 'Oddechowy']]"), ("UT = {a: 't', v: 'z', o: 'o', all: 'w', t: 't', z: 'z', w: 'w'}", "UT = {a: 't', v: 'z', o: 'o', all: 'o', t: 't', z: 'z', w: 'o'}"),
                     ("const idz = (id, op) => { if (ST.quiz", "const idz = (id, op) => { if (D[id] && D[id].ukl !== 'o' && Atlas2App.na3D && Atlas2App.na3D(id, ap, {t: 'a', z: 'v'}[D[id].ukl])) return; if (ST.quiz"), ("function wybierzId(id) { const n = D[id]; if (!n) return;", "function wybierzId(id) { const n = D[id]; if (!n) return; if (n.ukl !== 'o' && Atlas2App.na3D && Atlas2App.na3D(id, ap, {t: 'a', z: 'v'}[n.ukl])) return;"),
                     ("const ST = {u: 't', per: {}", "const ST = {u: 'o', per: {}")):
            if j.count(a) != 1: raise SystemExit('BŁĄD: łatka atlasu 2D nie pasuje: '+a[:60])
            j = j.replace(a, b)
    gl = czyt(TU+'/gladzik.js'); k = "'brzuszek:atlas:gladzik'"       # obsługa gładzika wspólna z Brzuszkiem (opis: osadz_pok.md); tu z kluczem zapisu tego działu
    if gl.count(k) != 1 or czyt(TU+'/osadzenie3d.js').count('/*GLADZIK*/') != 1: raise SystemExit('BŁĄD: gladzik.js albo znacznik /*GLADZIK*/ w osadzenie3d.js nie pasuje')
    gl = gl.replace(k, "'naczyniarum:mapa-tetnic:gladzik'")
    i = j.rstrip().rfind('})();'); przed = len(j.encode()); j = j[:i]+mniej(czyt(TU+'/osadzenie3d.js').replace('/*GLADZIK*/', gl).replace("/*UKLADY3*/['t']", json.dumps(U3)).replace("/*UKLADY2*/['t','z','o']", json.dumps(U2)), 'js')+'\n'+j[i:]
    if re.search(r'</(script|style)', j, re.I): raise SystemExit('BŁĄD: „</script” albo „</style” w kodzie')
    zapisz(W+'/app_atlas2.js', j); zapisz(W+'/app_atlas2.css', czyt(A+'/silnik/wyjscie/app_atlas2.css').rstrip()+'\n/* atlas 3D: przyciski „+” i „−”, podpowiedź o gładziku (gladzik.css, osadzenie3d.css) */\n'+mniej(czyt(TU+'/gladzik.css')+czyt(TU+'/osadzenie3d.css'), 'css'))
    for p, a in ((W+'/app_atlas2.js', "'APPD','NAPP','$','$$','esc','trI','I','RM','isF',"), (D3+'/app3d.js', ''), (D3+'/atlas3d.js', '')):
        r = subprocess.run(['node', '-e', "new Function(%srequire('fs').readFileSync(process.argv[1],'utf8'))" % a, p], capture_output=True, text=True)
        if r.returncode: raise SystemExit('BŁĄD składni %s: %s' % (p, r.stderr[-600:]))
    rap.append('strona działu cięższa o %.1f KB; na żądanie: app3d.js %.0f KB, app3d.css %.0f KB, atlas3d.js %.0f KB' % ((len(j.encode())-przed)/1024, kb(D3+'/app3d.js'), kb(D3+'/app3d.css'), kb(D3+'/atlas3d.js')))
def zbedne2d(kat, U2):
    """pliki atlasu 2D, których strona już nie potrzebuje: tła mniejsze i – gdy tętnice i żyły są w 3D z planszami – wszystko poza tablicami układu oddechowego; gdy i on ma plansze (U2 = []) – wszystkie"""
    P = [f for f in os.listdir(kat) if os.path.isfile(kat+'/'+f)]; odd = {f[:-9] for f in P if f.endswith('.odd.json')}
    return P if not U2 else [f for f in P if f.endswith('.tlo-1000.webp') or (U2 == ['o'] and not (f.endswith('.odd.json') or (f.split('.')[0] in odd and (f.endswith('.min.webp') or f.endswith('.tlo-2000.webp')))))]
def strona(rap, U2):
    """Cała strona działu na próbę: narzędzia R skopiowane do T3/proba_site/_narz (z łatkami atlasu 2D, jeśli jeszcze ich tam nie ma), repozytorium zostaje nietknięte."""
    sys.path.insert(0, A+'/silnik'); from latki import zmien
    P = T3+'/proba_site'; N = P+'/_narz'; shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
    for f in ('build_site.py', 'template.html'): zapisz(N+'/'+f, zmien('serduszkarum/tools/'+f, czyt(R+'/tools/'+f)))
    shutil.copyfile(R+'/tools/fonts.css', N+'/fonts.css')
    for f in ('app_atlas2.js', 'app_atlas2.css'): shutil.copyfile(W+'/'+f, N+'/'+f)
    r = subprocess.run([sys.executable, '-I', N+'/build_site.py', '--data', R+'/data', '--template', N+'/template.html', '--out', P], capture_output=True, text=True)
    if r.returncode: raise SystemExit('build_site.py: '+(r.stderr or r.stdout)[-900:])
    shutil.rmtree(P+'/atlas', ignore_errors=True); shutil.copytree(A+'/silnik/wyjscie/atlas', P+'/atlas'); [os.remove(P+'/atlas/'+f) for f in zbedne2d(P+'/atlas', U2)]; shutil.copytree(D3, P+'/atlas/3d'); shutil.rmtree(N); rap.append('próbna strona: %s/index.html (%.2f MB), plików atlasu: %d' % (P, kb(P+'/index.html')/1024, sum(len(X) for _, _, X in os.walk(P+'/atlas'))))
if __name__ == '__main__':
    rap = []; os.makedirs(D3, exist_ok=True); dane(rap); U3 = uklady(rap); cialo(rap, U3); pl = plansze(rap, U3); P3 = json.loads(pl) if pl else []; U2 = [] if 'z' in P3 and 'o' in P3 else ['o'] if 'z' in P3 else ['t', 'z', 'o']; kod(rap, U3, pl, U2); zapisz(W+'/uklady2d.json', json.dumps(U2))
    if '--strona' in sys.argv: strona(rap, U2)
    print('\n'.join(rap))
