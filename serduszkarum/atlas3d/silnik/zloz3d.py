#!/usr/bin/env python3
"""Składa atlas tętnic 3D do T3/wyjscie:
  atlas3d/            – wszystko, co doczytuje się na żądanie (na stronie: site/atlas/3d/): app3d.js (schemat3d.js + app3d.js), app3d.css, atlas3d.js (silnik), dane3d.json, cialo/*.json
  app_atlas2.js/.css  – atlas 2D z A/silnik/wyjscie z doklejonym osadzeniem 3D (osadzenie3d.js) i łatką przełącznika „Tętnice”; zastępuje plik o tej nazwie w R/tools
Dane tętnic: T3/tetnice/*.json → lib/tetnice.py sklej → dane3d.json (gdy nie ma jeszcze regionów – dane próbne panelu).
Układy: dane3d_zyly.json i dane3d_odd.json w T3 (ten sam zapis co dane3d.json) włączają żyły i układ oddechowy na człowieku; bez nich przyciski otwierają atlas 2D.
Opcje: --bez-sklejania (weź gotowe T3/dane3d.json)   --strona (próbna cała strona w T3/proba_site; repozytorium nietknięte)   --probne (dane próbne zamiast prawdziwych)   --atrapa (atrapa zamiast silnika: szybkie testy osadzenia)   --czytelnie (app3d bez zmniejszania)."""
import json, os, re, shutil, subprocess, sys
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from pakuj_dane import pakuj
TU = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(TU); A = os.path.join(os.path.dirname(T3), 'atlas56'); R = os.environ.get('SERDUSZKARUM', '/home/user/first-thing/serduszkarum'); W = T3+'/wyjscie'; D3 = W+'/atlas3d'
czyt = lambda p: open(p, encoding='utf8').read()
def zapisz(p, t): os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf8').write(t)
kb = lambda p: os.path.getsize(p)/1024
def id_drzewa():
    r = []
    def w(n):
        if n.get('typ') not in ('grupa', 'serce', 'kolo'): r.append(n['id'])
        for c in n.get('c', []): w(c)
    w(json.loads(czyt(R+'/data/mapa_tetnic.json'))['drzewo']); return r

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
    d = json.loads(czyt(z)); jest = {e['i'] for e in d['e']}; brak = [i for i in id_drzewa() if i not in jest]; zapisz(cel, json.dumps(pakuj(d), ensure_ascii=False, separators=(',', ':')))
    rap.append('dane3d.json: %d egzemplarzy, %d tętnic, %.0f KB; bez rysunku 3D: %d%s' % (len(d['e']), len(jest), kb(cel), len(brak), ' ('+', '.join(brak[:14])+('…' if len(brak) > 14 else '')+')' if brak else ''))
def uklady(rap):
    """Układy gotowe w 3D: tętnice zawsze; żyły i oddechowy, gdy w T3 leży dane3d_zyly.json / dane3d_odd.json (ten sam zapis co dane3d.json)."""
    L = ['t']
    for u, f in (('z', 'dane3d_zyly.json'), ('o', 'dane3d_odd.json')):
        if os.path.exists(D3+'/'+f): os.remove(D3+'/'+f)
        if not os.path.exists(T3+'/'+f): continue
        d = json.loads(czyt(T3+'/'+f)); zapisz(D3+'/'+f, json.dumps(pakuj(d), ensure_ascii=False, separators=(',', ':'))); L.append(u); rap.append('%s: %d KB' % (f, kb(D3+'/'+f)))
    return L
def plansze(rap):
    """Plansze (zlecenie PLANSZE): silnik/plansze3d.js + .css + katalog z obrazami; zwraca napis JS dla window.ATLAS3D_PLANSZE."""
    for f in ('plansze3d.js', 'plansze3d.css'):
        if os.path.exists(D3+'/'+f): os.remove(D3+'/'+f)
    shutil.rmtree(D3+'/plansze', ignore_errors=True); js = TU+'/plansze3d.js'; ob = next((k for k in (TU+'/wyjscie/plansze', TU+'/plansze') if os.path.isdir(k) and os.listdir(k)), None)
    bud = TU+'/buduj_plansze.js'
    if os.path.exists(bud) and '--bez-plansz' not in sys.argv and '--bez-rysowania-plansz' not in sys.argv:      # po nowych osiach przerysowuje tylko zmienione ujęcia
        r = subprocess.run(['node', bud], capture_output=True, text=True); t = [l for l in r.stdout.splitlines() if l.strip()]; rap.append('buduj_plansze: '+(t[-1] if t else '')[:200] if not r.returncode else 'UWAGA – błąd buduj_plansze.js: '+r.stderr[-400:])
    if not os.path.exists(js) or not ob or '--bez-plansz' in sys.argv: rap.append('plansze: nie ma jeszcze plansze3d.js albo obrazów – przycisk ukryty'); return None
    zapisz(D3+'/plansze3d.js', mniej(czyt(js), 'js')); zapisz(D3+'/plansze3d.css', mniej(czyt(TU+'/plansze3d.css'), 'css')); shutil.copytree(ob, D3+'/plansze'); rap.append('plansze: %d plików, %.1f MB' % (len(os.listdir(D3+'/plansze')), sum(os.path.getsize(os.path.join(a, x)) for a, _, X in os.walk(D3+'/plansze') for x in X)/1048576)); return 'true'
def mniej(t, jak):      # bez spacji i komentarzy (esbuild z T3/node_modules); gdy go nie ma – plik zostaje czytelny
    es = T3+'/node_modules/.bin/esbuild'
    if not os.path.exists(es) or '--czytelnie' in sys.argv: return t
    r = subprocess.run([es, '--minify', '--charset=utf8', '--loader='+jak, '--log-level=error']+(['--target=es2020'] if jak == 'js' else ['--target=chrome100,safari15.4']), input=t, capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD esbuild: '+r.stderr[-600:])
    return r.stdout
def cialo(rap):
    z, d = T3+'/cialo/wyjscie', D3+'/cialo'; shutil.rmtree(d, ignore_errors=True); os.makedirs(d)
    if not os.path.exists(z+'/spis.json'): rap.append('UWAGA: brak ciała (cialo/wyjscie/spis.json)'); return
    sp = json.loads(czyt(z+'/spis.json')); zr = sp.get('paczki', sp); L = zr if isinstance(zr, list) else [dict(q, n=n) if isinstance(q, dict) else q for n, q in zr.items()]; pl = [p if isinstance(p, str) else p.get('plik') or (p.get('n') or p.get('id'))+'.json' for p in L]; pl = [p if p.endswith('.json') else p+'.json' for p in pl]
    for f in ['spis.json']+pl:
        if os.path.exists(z+'/'+f): shutil.copyfile(z+'/'+f, d+'/'+f)
        else: rap.append('UWAGA: brak paczki ciała '+f)
    rap.append('ciało: %d paczek, razem %.1f MB' % (len(pl), sum(kb(d+'/'+f) for f in os.listdir(d))/1024))
def kod(rap, U3, pl):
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
    i = j.rstrip().rfind('})();'); przed = len(j.encode()); j = j[:i]+mniej(czyt(TU+'/osadzenie3d.js').replace("/*UKLADY3*/['t']", json.dumps(U3)), 'js')+'\n'+j[i:]
    if re.search(r'</(script|style)', j, re.I): raise SystemExit('BŁĄD: „</script” albo „</style” w kodzie')
    zapisz(W+'/app_atlas2.js', j); shutil.copyfile(A+'/silnik/wyjscie/app_atlas2.css', W+'/app_atlas2.css')
    for p, a in ((W+'/app_atlas2.js', "'APPD','NAPP','$','$$','esc','trI','I','RM','isF',"), (D3+'/app3d.js', ''), (D3+'/atlas3d.js', '')):
        r = subprocess.run(['node', '-e', "new Function(%srequire('fs').readFileSync(process.argv[1],'utf8'))" % a, p], capture_output=True, text=True)
        if r.returncode: raise SystemExit('BŁĄD składni %s: %s' % (p, r.stderr[-600:]))
    rap.append('strona działu cięższa o %.1f KB; na żądanie: app3d.js %.0f KB, app3d.css %.0f KB, atlas3d.js %.0f KB' % ((len(j.encode())-przed)/1024, kb(D3+'/app3d.js'), kb(D3+'/app3d.css'), kb(D3+'/atlas3d.js')))
def strona(rap):
    """Cała strona działu na próbę: narzędzia R skopiowane do T3/proba_site/_narz (z łatkami atlasu 2D, jeśli jeszcze ich tam nie ma), repozytorium zostaje nietknięte."""
    sys.path.insert(0, A+'/silnik'); from latki import zmien
    P = T3+'/proba_site'; N = P+'/_narz'; shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
    for f in ('build_site.py', 'template.html'): zapisz(N+'/'+f, zmien('serduszkarum/tools/'+f, czyt(R+'/tools/'+f)))
    shutil.copyfile(R+'/tools/fonts.css', N+'/fonts.css')
    for f in ('app_atlas2.js', 'app_atlas2.css'): shutil.copyfile(W+'/'+f, N+'/'+f)
    r = subprocess.run([sys.executable, '-I', N+'/build_site.py', '--data', R+'/data', '--template', N+'/template.html', '--out', P], capture_output=True, text=True)
    if r.returncode: raise SystemExit('build_site.py: '+(r.stderr or r.stdout)[-900:])
    shutil.rmtree(P+'/atlas', ignore_errors=True); shutil.copytree(A+'/silnik/wyjscie/atlas', P+'/atlas'); shutil.copytree(D3, P+'/atlas/3d'); shutil.rmtree(N); rap.append('próbna strona: %s/index.html (%.2f MB)' % (P, kb(P+'/index.html')/1024))
if __name__ == '__main__':
    rap = []; os.makedirs(D3, exist_ok=True); dane(rap); U3 = uklady(rap); cialo(rap); pl = plansze(rap); kod(rap, U3, pl)
    if '--strona' in sys.argv: strona(rap)
    print('\n'.join(rap))
