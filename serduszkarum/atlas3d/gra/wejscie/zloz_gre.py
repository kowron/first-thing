#!/usr/bin/env python3
"""Paczka gry na stronę Brzuszka: T3/wyjscie_pok/gra/ → brzuszek/gra/ (najwyżej 40 plików).
  wejscie.js, wejscie.css, ludzik.webp – maskotka w rogu atlasu i przejście (źródła: silnik/wejscie_gry.*, gra/wejscie/)
  gra.js                              – cała gra (gra/podglad/gra.out.js; z --buduj najpierw node gra/narzedzia/buduj_gre.mjs)
  preparaty/*.webp                    – zdjęcia do kart
python3 gra/wejscie/zloz_gre.py [--buduj] [--wersja2] [--gra PLIK.js] (--wersja2: gra z rozdziałami 15 i 16 – calosc2.out.js, osie2.json z narządami, bez „wkrótce”); woła je też silnik/zloz_pok.py --gra"""
import json, os, re, shutil, subprocess, sys, time
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.dirname(D); T3 = os.path.dirname(G); W = os.environ.get('WYJSCIE_POK', T3+'/wyjscie_pok')+'/gra'; MAKS = 40
czyt = lambda p: open(p, encoding='utf8').read()
def mniej(t, jak):
    r = subprocess.run([T3+'/node_modules/.bin/esbuild', '--minify', '--charset=utf8', '--loader='+jak, '--log-level=error']+(['--target=es2021'] if jak == 'js' else ['--target=chrome111,safari16.2']), input=t, capture_output=True, text=True)
    if r.returncode: raise SystemExit('BŁĄD esbuild: '+r.stderr[-600:])
    return r.stdout
def zloz(rap, arg=()):
    if '--wkrotce' in arg:       # tylko zapowiedź: maskotka w rogu z napisem „Gra w trakcie robienia”, bez pliku gry
        N = W+'_nowa_%d' % os.getpid(); shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
        open(N+'/wejscie.js', 'w', encoding='utf8').write(mniej(czyt(T3+'/silnik/wejscie_wkrotce.js'), 'js')); open(N+'/wejscie.css', 'w', encoding='utf8').write(mniej(czyt(T3+'/silnik/wejscie_gry.css')+czyt(T3+'/silnik/wejscie_wkrotce.css'), 'css')); shutil.copyfile(D+'/ludzik.webp', N+'/ludzik.webp')
        shutil.rmtree(W, ignore_errors=True); os.rename(N, W); rap.append('gra: tylko zapowiedź (3 pliki, bez gry)'); return
    W2 = '--wersja2' in arg
    N = W+'_nowa_%d' % os.getpid(); shutil.rmtree(N, ignore_errors=True); os.makedirs(N)
    if '--buduj' in arg:
        r = subprocess.run(['node', G+'/narzedzia/'+('buduj_gre2.mjs' if W2 else 'buduj_calosc.mjs' if os.path.exists(G+'/narzedzia/buduj_calosc.mjs') else 'buduj_gre.mjs')], capture_output=True, text=True)
        if r.returncode: raise SystemExit('BŁĄD buduj_gre.mjs: '+r.stderr[-900:])
    if W2: subprocess.run([sys.executable, '-I', D+'/osie2.py'], check=True, capture_output=True)
    if not os.path.exists(D+'/osie.json'): subprocess.run([sys.executable, '-I', D+'/osie.py'], check=True)
    j = czyt(T3+'/silnik/wejscie_gry.js'); zn = '/*OSIE*/[]'
    if j.count(zn) != 1: raise SystemExit('BŁĄD: brak znacznika '+zn)
    if W2:       # uchwyty narządów rozdziału 16 (dopóki nie ma ich na stałe w wejscie_gry.js)
        for a, b in json.loads(czyt(G+'/narzedzia/w2_wejscie_latki.json')):
            if a.startswith('@'): j = j.replace(a[1:], b); continue       # @ = wszystkie wystąpienia
            if b in j: continue
            if j.count(a) != 1: raise SystemExit('BŁĄD: łatka wejścia nie pasuje: '+a[:80])
            j = j.replace(a, b)
    open(N+'/wejscie.js', 'w', encoding='utf8').write(mniej(j.replace(zn, czyt(D+('/osie2.json' if W2 else '/osie.json'))), 'js')); open(N+'/wejscie.css', 'w', encoding='utf8').write(mniej(czyt(T3+'/silnik/wejscie_gry.css'), 'css')); shutil.copyfile(D+'/ludzik.webp', N+'/ludzik.webp')
    g = arg[arg.index('--gra')+1] if '--gra' in arg and arg.index('--gra')+1 < len(arg) and arg[arg.index('--gra')+1].endswith('.js') else G+'/podglad/calosc2.out.js' if W2 else max((f for f in (G+'/podglad/gra.out.js', G+'/podglad/calosc.out.js') if os.path.exists(f)), key=os.path.getmtime, default=G+'/podglad/gra.out.js')
    if not os.path.exists(g): raise SystemExit('BŁĄD: brak '+g+' (node gra/narzedzia/buduj_gre.mjs)')
    for _ in range(5):       # ktoś może właśnie budować grę
        shutil.copyfile(g, N+'/gra.js'); r = subprocess.run(['node', '--check', N+'/gra.js'], capture_output=True, text=True)
        if not r.returncode: break
        time.sleep(2)
    if r.returncode or 'window.GRA=' not in czyt(N+'/gra.js'): raise SystemExit('BŁĄD: '+g+' jest niepełny (ktoś go właśnie buduje?) – spróbuj jeszcze raz')
    P = [f for f in sorted(os.listdir(G+'/preparaty')) if f.endswith('.webp')] if os.path.isdir(G+'/preparaty') else []
    if P: os.makedirs(N+'/preparaty'); [shutil.copyfile(G+'/preparaty/'+f, N+'/preparaty/'+f) for f in P]
    n = sum(len(F) for _, _, F in os.walk(N))
    if n > MAKS: raise SystemExit(f'BŁĄD: gra ma {n} plików (najwyżej {MAKS})')
    if re.search(r'</(script|style)', czyt(N+'/wejscie.js')+czyt(N+'/wejscie.css'), re.I): raise SystemExit('BŁĄD: znacznik zamykający w plikach wejścia')
    shutil.rmtree(W, ignore_errors=True); os.rename(N, W); kb = lambda f: os.path.getsize(W+'/'+f)/1024
    rap.append(f"gra: {n} plików; wejscie.js {kb('wejscie.js'):.0f} KB, ludzik.webp {kb('ludzik.webp'):.0f} KB (przy otwarciu atlasu), gra.js {kb('gra.js'):.0f} KB (dopiero przy złapaniu maskotki)")
if __name__ == '__main__': rap = []; zloz(rap, sys.argv[1:]); print('\n'.join(rap))
