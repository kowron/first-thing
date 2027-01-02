"""składa template.html wersji B: czysty szablon + moduł wycinanek + wpięcia w widoki. python3 gen/zloz.py"""
import json,os,sys
H=os.path.dirname(os.path.abspath(__file__));W=os.path.abspath(H+'/../../..')+'/';B=W+'wystroj/B/';K=H+'/str/'
base=open(W+'tools/template.html',encoding='utf8').read();t=base
rd=lambda n:open(K+n,encoding='utf8').read()
def sub(a,b,n=1):
    global t
    c=t.count(a)
    if c<1: sys.exit('BRAK: '+a[:140])
    if n and c!=n: sys.exit('LICZBA %d: %s'%(c,a[:140]))
    t=t.replace(a,b)
D=json.load(open(B+'proby/strona.json'));D={k:{'b':v['b'],'L':v['L']} for k,v in D.items()}
rt=rd('rt.js').replace('/*@@WYDANE@@*/{}',json.dumps(D,separators=(',',':')))
sub('/* ---------- wystrój (tylko wygląd): plakat z wycinankami',rt+rd('sceny.js')+rd('mini.js')+'\n/* ---------- wystrój (tylko wygląd): plakat z wycinankami')
sub('.eyebrow{display:inline-flex',rd('wyglad.css')+'\n.eyebrow{display:inline-flex')
# ziarno na samym papierze wycinanek (ciemne i jasne drobiny; tło zostaje jak było)
sub("  color-scheme:only light;","  --grain2:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .02 0 0 0 0 .1 0 0 0 0 .06 0 0 0 .9 -.42'/%3E%3C/filter%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 .95 0 0 0 .9 -.42'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.10'/%3E%3Crect width='100%25' height='100%25' filter='url(%23m)' opacity='.17'/%3E%3C/svg%3E\");\n  color-scheme:only light;")
# dopasowanie: kompozycja zamiast roślin tam, gdzie jest przygotowana
sub("  b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-(r.top+window.scrollY))+'px';\n","""  var sn=wyScene();b.classList.toggle('wyl',!!sn);WYL=null;
  if(sn){var pr=wyProg(sn);WYL=wyLay(sn,lead,vw);WYL.sn=sn;var pal=WYL.mut?'c':sn==='mp'?'w':sn==='pyt'?document.body.getAttribute('data-t')||'m':'m';WY.need(pal);b.className='wyc wyl pal-'+pal;
    b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-(r.top+window.scrollY))+'px';b.classList.toggle('still',!!still);b.style.setProperty('--ph',((WY0-Date.now())/1000).toFixed(2)+'s');
    box.style.cssText='';box.innerHTML=WY.scene(WYL.C.L,{k:WYL.k,x0:WYL.x0,y0:WYL.y0,t:pal,sun:pr.sun,fill:pr.fill,lite:vw<700});box.style.clipPath='polygon(-60px '+WYL.cut+'px,'+(vw+60)+'px '+WYL.cut+'px,'+(vw+60)+'px 4000px,-60px 4000px)';WYF={k:1,d:0,cmp:false};wyPar(1);
    WYSC=Math.max(8,lead.getBoundingClientRect().bottom+window.scrollY-74);return}
  box.style.clipPath='';b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-(r.top+window.scrollY))+'px';
""")
sub("function wyCheck(){var b=WYB;if(!b||!b.parentNode||!WYF||!b.parentNode.classList.contains('pst'))return;wyPlan.n++;","""function wyCheck(){var b=WYB;if(!b||!b.parentNode||!WYF)return;
  if(WYL){var l=wyLay(WYL.sn,b.parentNode,document.documentElement.clientWidth);if(Math.abs(l.k-WYL.k)>.004||Math.abs(l.x0-WYL.x0)>1||Math.abs(l.y0-WYL.y0)>1){wyFit(true);wyScroll()}return}
  if(!b.parentNode.classList.contains('pst'))return;wyPlan.n++;""")
sub("  if(!c){ntSetLast(null);\n","  WYCH=c?c.id:null;\n  if(!c){ntSetLast(null);\n")
# miniatury w spisie treści (gradienty muszą być w dokumencie, zanim powstanie lista)
sub("<span class=\"no\">'+ntChIdx(x)+'</span>","<span class=\"no\">'+ntChIdx(x)+'</span>'+ntMini(x,pc)+'")
sub("    {k:'wave',p:{n:4,l:40,amp:34,sw:15,taper:.3},x:392,y:190,r:66,c:3,a:.8,t:9},\n","")
sub("    {k:'bean',p:{s:178,tall:1.16},x:384,y:160,r:-78,c:2,a:1.2,t:11},\n","")
sub("    {k:'pebble',p:{rx:48,ry:41,j:.12},x:444,y:406,r:0,c:2,a:1.5,t:8},\n","")
# moment nagrody
sub("/* --- WYMIENIANKA: fiszki",rd('nagroda.js')+"/* --- WYMIENIANKA: fiszki")
sub("bzSave();bzQ(BZQ[v],true);toast(bt);break;","bzSave();bzQ(BZQ[v],true);if(BZ.u[v]&&nagroda(BZQ[v]))setTimeout(function(){if($('.bzu[data-v=\"'+v+'\"]'))toast(bt)},RM?1500:2350);else toast(bt);break;")
if os.path.exists(H+'/zloz_dod.py'): exec(open(H+'/zloz_dod.py',encoding='utf8').read())
open(B+'template.html','w',encoding='utf8').write(t)
print('szablon %d KB (+%d KB)'%(len(t.encode())//1024,(len(t.encode())-len(base.encode()))//1024))
