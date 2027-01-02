#!/usr/bin/env python3
"""Zmiany potrzebne w repozytorium, żeby nowy atlas (tętnice, żyły, układ oddechowy) całkiem zastąpił stary. Pary „było → ma być” kolejno na tekście pliku; stan po etapie tętnic
(nowy atlas za starym) i stan sprzed niego dają ten sam wynik. zloz_atlas.py --strona stosuje je na KOPII narzędzi, a `python3 latki.py` zapisuje gotowe łatki
do A/silnik/latki/*.patch (git apply w katalogu głównym repozytorium)."""
import difflib, os, sys
TU = os.path.dirname(os.path.abspath(__file__)); REPO = os.environ.get('REPO', '/home/user/first-thing')
USUN = ['serduszkarum/tools/app_mapa_tetnic.js', 'serduszkarum/tools/app_mapa_tetnic.css', 'serduszkarum/tools/app_mapa_tetnic_layout.js', 'serduszkarum/tools/app_mapa_zyl_layout.js', 'serduszkarum/tools/app_mapa_odd_layout.js', 'serduszkarum/atlas']      # stary atlas: po wstawieniu nowego nie jest do niczego potrzebny
L = {
'serduszkarum/tools/build_site.py': [
 ("'js': 'app_mapa_tetnic.js', 'css': 'app_mapa_tetnic.css', 'check': 'check_mapa'}}\n", "'js': 'app_atlas2.js', 'css': 'app_atlas2.css', 'check': 'check_mapa'}}\n"),
 ("'js': ['app_mapa_tetnic.js', 'app_atlas2.js'], 'css': ['app_mapa_tetnic.css', 'app_atlas2.css'], 'check': 'check_mapa'}}   # Atlas 2 (tętnice) stoi za starym atlasem, który zostaje dla żył i układu oddechowego", "'js': 'app_atlas2.js', 'css': 'app_atlas2.css', 'check': 'check_mapa'}}"),
 ("app code: tools/app_mapa_tetnic.js + .css, injected", "app code: tools/app_atlas2.js + .css (z zloz_atlas.py), injected"),
 ("""        for kind, acc in (('css', css), ('js', js)):
            path = os.path.join(HERE, A[kind])
            try:
                txt = open(path, encoding='utf8').read()
            except FileNotFoundError:
                raise SrcError('app "%s": %s not found next to build_site.py' % (aid, A[kind]))
            if re.search(r'</(script|style)', txt, re.I):
                raise SrcError('%s: must not contain "</script" or "</style"' % A[kind])
            acc.append(txt)
""", """        for kind, acc in (('css', css), ('js', js)):
            for fn in (A[kind] if isinstance(A[kind], list) else [A[kind]]):
                path = os.path.join(HERE, fn)
                try:
                    txt = open(path, encoding='utf8').read()
                except FileNotFoundError:
                    raise SrcError('app "%s": %s not found next to build_site.py' % (aid, fn))
                if re.search(r'</(script|style)', txt, re.I):
                    raise SrcError('%s: must not contain "</script" or "</style"' % fn)
                acc.append(txt)
"""),
],
'serduszkarum/tools/template.html': [
 ("/* „W atlasie” przy tytule o tętnicy: NAPP['mapa-tetnic'].zNazwy(tytuł) → naczynie albo tablica (", "/* „W atlasie” przy tytule o naczyniu albo narządzie: NAPP['mapa-tetnic'].zNazwy(tytuł) → struktura albo tablica ("),
 ("function ntSec(c,s){", "/* „W atlasie” przy tytule o naczyniu albo narządzie: NAPP['mapa-tetnic'].zNazwy(tytuł) → struktura albo tablica (kliknięcie obsługuje osadzenie atlasu: data-atlas) */\nfunction ntAtl(t){var a=NAPP['mapa-tetnic'],i=t&&a&&a.zNazwy?a.zNazwy(t):null;return i?'<button class=\"ntpk ntatl\" data-atlas=\"'+esc(i)+'\"><span>W atlasie</span></button>':''}\nfunction ntSec(c,s){"),
 ("trI(u.h))+'</span><span class=\"ntu-r\">'+(u.s?", "trI(u.h))+'</span><span class=\"ntu-r\">'+ntAtl(u.h)+(u.s?"),
 ("+'<span class=\"nts-r\">'+(!st.all", "+'<span class=\"nts-r\">'+ntAtl(s.t)+(!st.all"),
],
'anatomium/build_hub.py': [
 ("shutil.copy(S + '/serduszkarum/site/fonts.css', OUT + '/serduszkarum/fonts.css')\n",
  "shutil.copy(S + '/serduszkarum/site/fonts.css', OUT + '/serduszkarum/fonts.css')\n# tablice atlasu (atlas/<tablica>.json i .webp) doczytują się na żądanie\nshutil.rmtree(OUT + '/serduszkarum/atlas', ignore_errors=True)\nif os.path.isdir(S + '/serduszkarum/site/atlas'):\n    shutil.copytree(S + '/serduszkarum/site/atlas', OUT + '/serduszkarum/atlas')\n    print('serduszkarum/atlas: plików', len(os.listdir(OUT + '/serduszkarum/atlas')))\n"),
],
}
def zmien(plik, tekst):
    """Każda para: jeśli jest „ma być” – już zrobione; jeśli jest „było” – zamień; pary wariantowe (dwa stany wyjściowe) wystarczy, że zadziała jedna."""
    for a, b in L.get(plik, []):
        if b in tekst: continue
        if tekst.count(a) == 1: tekst = tekst.replace(a, b); continue
        if any(a2 != a and b2.strip() == b.strip() for a2, b2 in L[plik]) or WARIANT.get(a[:30]): continue      # drugi wariant stanu wyjściowego
        raise SystemExit('BŁĄD łatki %s: fragment występuje %d razy: %s' % (plik, tekst.count(a), a[:80]))
    return tekst
WARIANT = {k[:30]: 1 for k in ("/* „W atlasie” przy tytule o tętnicy: NAPP['mapa-tetnic']", "app code: tools/app_mapa_tetnic.js + .css, injected")}
def sprawdz():
    for p, w in (('serduszkarum/tools/build_site.py', "'js': 'app_atlas2.js', 'css': 'app_atlas2.css'"), ('serduszkarum/tools/template.html', 'function ntAtl(t)'), ('anatomium/build_hub.py', "/serduszkarum/site/atlas'")):
        assert w in zmien(p, open(REPO+'/'+p, encoding='utf8').read()), p
if __name__ == '__main__':
    os.makedirs(TU+'/latki', exist_ok=True)
    sprawdz()
    for p in L:
        s = open(REPO+'/'+p, encoding='utf8').read(); n = zmien(p, s); f = TU+'/latki/'+p.replace('/', '_')+'.patch'
        open(f, 'w', encoding='utf8').write(''.join(difflib.unified_diff(s.splitlines(1), n.splitlines(1), 'a/'+p, 'b/'+p))); print(f, 'zmienionych fragmentów:', len(L[p]))
