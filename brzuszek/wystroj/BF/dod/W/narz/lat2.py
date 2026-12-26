# jednorazowo: klasa kierunku od razu w opakowaniu strony (bez drugiego przeliczania stylów)
p = '/tmp/claude-0/s/560123589124/scratchpad/brz56/wystroj/BF/dod/W/src/4_calosc.js'
s = open(p, encoding='utf8').read()


def z(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:80])
    s = s.replace(a, b)


z("bazum=(function(o){return function(id,sys){var b=view===", """var WPK='';page2=(function(o){return function(h,s,r,st,kp,sc,wc){return o(h,s,r,st,kp,sc,(wc||'')+(WPK&&!st?(wc?' ':'')+WPK:''))}})(page2);
/* pomiar tekstu w nagłówku nie może złapać przesunięcia z początku tego wejścia */
wyInk=(function(o){return function(lead){var R=o(lead),h=$('h1',lead),m=h&&/matrix\\(([^)]+)\\)/.exec(getComputedStyle(h).transform),d=m?parseFloat(m[1].split(',')[4])||0:0;if(d)R.forEach(function(r){r[0]-=d;r[2]-=d});return R}})(wyInk);
bazum=(function(o){return function(id,sys){var b=view===""")
z("  o(id,sys);wDor();s=$('.duo',app);if(k&&s&&!s.classList.contains('still'))s.classList.add(k);\n", "  WPK=k;o(id,sys);WPK='';wDor();\n")
open(p, 'w', encoding='utf8').write(s)
print('ok')
