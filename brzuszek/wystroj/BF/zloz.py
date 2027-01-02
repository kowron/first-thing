"""Składa ostateczny wystrój B: baza.html (obecna strona z poprawkami funkcji) + prototyp B (gen/) + dodatki (dod/<litera>/).
   python3 zloz.py N L W     -> out/NLW/template.html i out/NLW/site/   (litery = które dodatki włączyć; bez liter = sam prototyp B)
Dodatek dod/X/ może mieć (wszystko opcjonalne):
   motywy.json – {"nazwa": {"b":[x,y,szer,wys], "L":[...]}} w tym samym zapisie co proby/wszystko.json (nadpisuje motyw o tej samej nazwie)
   bierz.txt   – nazwy gotowych motywów z proby/wszystko.json, które mają trafić na stronę (jedna w wierszu)
   kod.js      – wstawiany zaraz po gen/str/mini.js (WY, WY.S, WY.M, ntMini są już zdefiniowane)
   styl.css    – wstawiany po gen/str/wyglad.css
   latki.py    – wywołania sub('stary tekst','nowy tekst') na złożonym szablonie; każdy stary tekst musi wystąpić dokładnie raz"""
import json,os,sys,subprocess,re
H=os.path.dirname(os.path.abspath(__file__));W=os.path.abspath(H+'/../..')+'/';B=H+'/';K=H+'/gen/str/'
DOD=[a for a in sys.argv[1:] if a in('N','L','W')];OUT=B+'out/'+(''.join(DOD) or 'B')+'/'
base=open(B+'baza.html',encoding='utf8').read();t=base
rd=lambda n:open(K+n,encoding='utf8').read()
def sub(a,b,n=1):
    global t
    c=t.count(a)
    if c<1: sys.exit('BRAK: '+a[:140])
    if n and c!=n: sys.exit('LICZBA %d: %s'%(c,a[:140]))
    t=t.replace(a,b)
D=json.load(open(B+'proby/strona.json'))
ALL=json.load(open(B+'proby/wszystko.json'))
for X in DOD:
    p=B+'dod/'+X+'/bierz.txt'
    if os.path.exists(p):
        for n in open(p,encoding='utf8').read().split():
            if n not in D: D[n]=ALL[n]
for X in DOD:
    p=B+'dod/'+X+'/motywy.json'
    if os.path.exists(p): D.update(json.load(open(p,encoding='utf8')))
D={k:{'b':v['b'],'L':v['L']} for k,v in D.items()}
dod=lambda n:''.join('\n/* ==== dodatek %s ==== */\n'%X+open(B+'dod/'+X+'/'+n,encoding='utf8').read()+'\n' for X in DOD if os.path.exists(B+'dod/'+X+'/'+n))
rt=rd('rt.js').replace('/*@@WYDANE@@*/{}',json.dumps(D,separators=(',',':')))
sub('/* ---------- wystrój (tylko wygląd): plakat z wycinankami',rt+rd('sceny.js')+rd('mini.js')+dod('kod.js')+'\n/* ---------- wystrój (tylko wygląd): plakat z wycinankami')
sub('.eyebrow{display:inline-flex',rd('wyglad.css')+dod('styl.css')+'\n.eyebrow{display:inline-flex')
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
_sub=sub
for X in DOD:
    p=B+'dod/'+X+'/latki.py'
    if os.path.exists(p):
        try: exec(compile(open(p,encoding='utf8').read(),p,'exec'))
        except SystemExit as e: sys.exit('dodatek %s: %s'%(X,e))
os.makedirs(OUT,exist_ok=True);open(OUT+'template.html','w',encoding='utf8').write(t)
print('%s: szablon %d KB (+%d KB)'%(''.join(DOD) or 'B',len(t.encode())//1024,(len(t.encode())-len(base.encode()))//1024))
DANE=os.environ.get('DANE') or os.path.abspath(W+'../work/brz/pod_data')
r=subprocess.run([sys.executable,'-I',W+'final/tools/build_site.py','--data',DANE,'--template',OUT+'template.html','--out',OUT+'site'],capture_output=True,text=True)
o=(r.stdout+r.stderr).strip().split('\n');print('\n'.join(l for l in o if re.search('error|Error|Traceback|MISSING|WARN|wrote',l)) or o[-1]);sys.exit(r.returncode)
