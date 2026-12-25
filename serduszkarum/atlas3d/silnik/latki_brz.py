#!/usr/bin/env python3
"""Łatki repozytorium potrzebne, żeby Brzuszek miał atlas 3D (repozytorium tylko czytamy – nakłada je osoba składająca: bash silnik/wstaw_pok_do_B.sh).
  brzuszek/tools/build_site.py   – wstawia tools/app_atlas_pok.js/.css w miejsca /*@@APPJS@@*/ i /*@@APPCSS@@*/
  brzuszek/tools/template.html   – „W atlasie” przy tytułach podrozdziałów i części notatek (sam przycisk; treść, klucze postępu i dopisków bez zmian)
  anatomium/build_hub.py         – kopiuje brzuszek/site/atlas/ do anatomium/out/brzuszek/atlas/
python3 silnik/latki_brz.py [--sprawdz] KATALOG_REPO   – nakłada (albo tylko sprawdza); drugi raz nic nie zmienia."""
import os, sys, shutil, subprocess
TU = os.path.dirname(os.path.abspath(__file__)); T3 = os.path.dirname(TU); REPO = '/home/user/first-thing'
L = {
 'brzuszek/tools/build_site.py': [
  ("""        enm = build_enm(EN, bzd, ntd, gfx) if has_en else {}
""", """        # atlas 3D układu pokarmowego: samo osadzenie (zakładka „Atlas”, przyciski „W atlasie”); narządy i opisy są w site/atlas/, silnik i naczynia w ../serduszkarum/atlas/3d/ – pobierane po otwarciu
        for f, kind in (('app_atlas_pok.css', 'css'), ('app_atlas_pok.js', 'js')):
            p = os.path.join(HERE, f)
            if os.path.exists(p):
                txt = open(p, encoding='utf8').read()
                if re.search(r'</(script|style)', txt, re.I):
                    raise SrcError('%s: must not contain "</script" or "</style"' % f)
                if kind == 'css':
                    app_css = (app_css + '\\n' + txt).strip()
                else:
                    app_js = (app_js + '\\n' + txt).strip()
        enm = build_enm(EN, bzd, ntd, gfx) if has_en else {}
""")],
 'brzuszek/tools/template.html': [
  ("""function ntSec(c,s){""", """/* „W atlasie” przy tytule: NAPP['mapa-tetnic'].dlaNotatki('rozdział/podrozdział[/część]') → narząd albo naczynie (kliknięcie obsługuje osadzenie atlasu: data-atlas) */
function ntAtl(k){var a=NAPP['mapa-tetnic'],i=a&&a.dlaNotatki?a.dlaNotatki(k):null;return i?'<button type="button" class="ntatl" data-atlas="'+esc(i)+'" title="Pokaż w atlasie 3D"><span>W atlasie</span></button>':''}
function ntSec(c,s){"""),
  ("""h+='<h3 class="ntu-lab"><span class="ntu-t">'+trI(ntHs(u.h,u.s)[0])+'</span>'+(ntHs(u.h,u.s)[1]?'<span class="pgt">'+esc(ntHs(u.h,u.s)[1])+'</span>':'')+'</h3>';return}""", """h+='<h3 class="ntu-lab"><span class="ntu-t">'+trI(ntHs(u.h,u.s)[0])+'</span>'+(ntHs(u.h,u.s)[1]?'<span class="pgt">'+esc(ntHs(u.h,u.s)[1])+'</span>':'')+ntAtl(k+'/'+u.id)+'</h3>';return}"""),
  ("""+(u.h==null?'':'<h3 class="ntu-h"><span class="ntu-t">'+trI(ntHs(u.h,u.s)[0])+'</span>'+(ntHs(u.h,u.s)[1]?'<span class="pgt">'+esc(ntHs(u.h,u.s)[1])+'</span>':'')+'</h3>')""", """+(u.h==null?'':'<h3 class="ntu-h"><span class="ntu-t">'+trI(ntHs(u.h,u.s)[0])+'</span>'+(ntHs(u.h,u.s)[1]?'<span class="pgt">'+esc(ntHs(u.h,u.s)[1])+'</span>':'')+ntAtl(k+'/'+u.id)+'</h3>')"""),
  ("""(ntHs(s.t,s.s)[1]?'<span class="pgt">'+esc(ntHs(s.t,s.s)[1])+'</span>':'')+ntCk(k,st.all,'powtórzone','sm','ntc-'+s.id)+'</h2>'""", """(ntHs(s.t,s.s)[1]?'<span class="pgt">'+esc(ntHs(s.t,s.s)[1])+'</span>':'')+ntAtl(k)+ntCk(k,st.all,'powtórzone','sm','ntc-'+s.id)+'</h2>'""")],
 'anatomium/build_hub.py': [
  ("""shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka""", """# atlas 3D układu pokarmowego: narządy i opisy (silnik, ciało i naczynia bierze z serduszkarum/atlas/3d/)
shutil.rmtree(OUT + '/brzuszek/atlas', ignore_errors=True)
if os.path.isdir(S + '/brzuszek/site/atlas'):
    shutil.copytree(S + '/brzuszek/site/atlas', OUT + '/brzuszek/atlas')
    print('brzuszek/atlas: plików', len(os.listdir(OUT + '/brzuszek/atlas')))
shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka"""),
  # gra: katalog brzuszek/site/gra powstaje tylko przy Z_GRA=1 (wstaw_pok_do_B.sh); bez niego ta łatka nic nie robi
  ("""shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka""", """shutil.copy(H + '/index.html', OUT + '/index.html')      # strona główna Ciałka
shutil.rmtree(OUT + '/brzuszek/gra', ignore_errors=True)      # gra „Spacer po przewodzie pokarmowym”
if os.path.isdir(S + '/brzuszek/site/gra'):
    shutil.copytree(S + '/brzuszek/site/gra', OUT + '/brzuszek/gra')""")],
}
def zmien(rel, s):
    """treść pliku z łatkami; już nałożone zostają, niepasujące = błąd"""
    for a, b in L.get(rel, []):
        if b in s: continue
        if s.count(a) != 1: raise SystemExit(f'BŁĄD: łatka nie pasuje do {rel}: {a[:80]!r} (wystąpień {s.count(a)})')
        s = s.replace(a, b)
    return s
def naloz(repo, sprawdz=False):
    for rel in L:
        p = f'{repo}/{rel}'; s = open(p, encoding='utf8').read(); n = zmien(rel, s); print(rel, 'bez zmian' if n == s else 'do zmiany' if sprawdz else 'zmieniony')
        if n != s and not sprawdz: open(p, 'w', encoding='utf8').write(n)
def proba(rap):
    """cała strona na próbę: T3/proba_brz/brzuszek i /serduszkarum obok siebie (jak na serwerze); repozytorium nietknięte"""
    W = os.environ.get('WYJSCIE_POK', T3+'/wyjscie_pok'); P = os.environ.get('PROBA_BRZ', T3+'/proba_brz'); N = P+'/_narz'; shutil.rmtree(P, ignore_errors=True); os.makedirs(N)
    for f in os.listdir(REPO+'/brzuszek/tools'):
        if os.path.isfile(f'{REPO}/brzuszek/tools/{f}') and f.endswith(('.py', '.html', '.css')): s = open(f'{REPO}/brzuszek/tools/{f}', encoding='utf8').read(); open(N+'/'+f, 'w', encoding='utf8').write(zmien('brzuszek/tools/'+f, s))
    for f in ('app_atlas_pok.js', 'app_atlas_pok.css'): shutil.copyfile(f'{W}/{f}', f'{N}/{f}')
    r = subprocess.run([sys.executable, '-I', N+'/build_site.py', '--data', REPO+'/brzuszek/data', '--template', N+'/template.html', '--out', P+'/brzuszek'], capture_output=True, text=True)
    if r.returncode: raise SystemExit('build_site.py (Brzuszek): '+(r.stderr or r.stdout)[-900:])
    # w Ciałku build_hub.py zmienia nazwy kluczy zapisu – tak samo tutaj, żeby sprawdzić przestrzeń nazw
    f = P+'/brzuszek/index.html'; s = open(f, encoding='utf8').read().replace("'naczyniarum:lang'", "'cialko:lang'").replace('naczyniarum', 'brzuszek'); open(f, 'w', encoding='utf8').write(s)
    if '--gra' in sys.argv: shutil.copytree(W+'/gra', P+'/brzuszek/gra')
    shutil.copytree(W+'/atlas', P+'/brzuszek/atlas'); os.makedirs(P+'/serduszkarum/atlas'); D = P+'/serduszkarum/atlas/3d'; os.makedirs(D+'/cialo')
    z = T3+'/wyjscie/atlas3d'
    for a, _, F in os.walk(z):
        for g in F: c = os.path.join(D, os.path.relpath(a, z)); os.makedirs(c, exist_ok=True); os.link(os.path.join(a, g), c+'/'+g) if not os.path.exists(c+'/'+g) else None
    os.makedirs(P+'/oryginal'); [shutil.copyfile(f'{REPO}/brzuszek/site/{g}', f'{P}/oryginal/{g}') for g in ('index.html', 'fonts.css') if os.path.exists(f'{REPO}/brzuszek/site/{g}')]; shutil.copytree(REPO+'/brzuszek/site/ryciny', P+'/oryginal/ryciny', dirs_exist_ok=True) if os.path.isdir(REPO+'/brzuszek/site/ryciny') else None      # strona bez atlasu: testy porównują z nią treść notatek
    shutil.rmtree(N); rap.append('próbna strona: %s/brzuszek/index.html (%.2f MB); node silnik/serwer3d.js → /proba_brz/brzuszek/index.html' % (P, os.path.getsize(f)/1048576))
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]; naloz(a[0] if a else REPO, '--sprawdz' in sys.argv or not a)
