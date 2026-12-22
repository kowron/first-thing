# Składa szablon prototypu C: czysty tools/template.html + src/* (python3 zloz.py; potem tools/build_site.py)
import re,sys
W='/tmp/claude-0/s/560123589124/scratchpad/brz56/';C=W+'wystroj/C/';K=C+'src/'
t=open(W+'tools/template.html',encoding='utf8').read();n0=len(t)
rd=lambda f:open(K+f,encoding='utf8').read()
def sub(a,b,n=1):
    global t
    if t.count(a)!=n: sys.exit('LICZBA %d (ma być %d): %s'%(t.count(a),n,a[:140]))
    t=t.replace(a,b)
def cut(a,b,new):  # zastąp wszystko od a do b (bez b)
    global t
    if t.count(a)!=1 or t.count(b)<1: sys.exit('BRAK: '+a[:100]+' / '+b[:60])
    i=t.index(a);j=t.index(b,i);t=t[:i]+new+t[j:]
# --- CSS: stary plakat z wycinankami → scena, rampa, książka, miniatury
cut('/* ---------- plakat: pas koloru działu z wyciętą falbanką','.eyebrow{display:inline-flex',rd('te.css')+'\n')
# --- JS: stary generator wycinanek i jego obsługa → silnik papieru, narządy, sceny, strona
JS=''.join(rd(f).rstrip()+'\n' for f in ['te_silnik.js','te_narzady.js','te_dodatki.js','te_scena.js','te_scena_mp.js','te_pop.js','te_strona.js','te_nagroda.js'])
cut('/* ---------- wycinanki: żywe formy',"var view='', tab='lacina'",JS)
# --- rozdział notatek znany, zanim ubierze się nagłówek
sub("  if(!c){ntSetLast(null);\n","  WYCH=c?c.id:null;\n  if(!c){ntSetLast(null);\n")
# --- spis treści: miniatura w każdym wierszu
sub("""<span class="no">'+ntChIdx(x)+'</span>""","""<span class="no">'+ntChIdx(x)+'</span><span class="te-mini" data-o="'+esc(x.id)+'" data-p="'+pc+'" aria-hidden="true"></span>""")
# --- po zaznaczeniu „powtórzone” wachlarz i rampa od razu pokazują nowy stan
sub("var el=$('#nttn');if(el)el.innerHTML=ntCnt(c)}","var el=$('#nttn');if(el)el.innerHTML=ntCnt(c);wyPostep()}")
# --- nagroda
sub("bzSave();bzQ(BZQ[v],true);toast(bt);break;","bzSave();bzQ(BZQ[v],true);if(!teNagroda(BZQ[v],bs==='m'&&BZ.u[v]?2:bs==='n'?1:0,function(){toast(bt)}))toast(bt);break;")
open(C+'template.html','w',encoding='utf8').write(t)
print('szablon %d KB (%+d KB)'%(len(t)//1024,(len(t)-n0)//1024))
