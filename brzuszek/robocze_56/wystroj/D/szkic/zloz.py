# składa szablon D: czysty szablon + moduł wielkich wycinanek + zmiany widoków
import json,re,subprocess,sys
W='/tmp/claude-0/s/560123589124/scratchpad/brz56/';D=W+'wystroj/D/';K=D+'szkic/'
t=open(W+'tools/template.html',encoding='utf8').read()
def sub(a,b,n=1):
    global t
    if t.count(a)<1: sys.exit('BRAK: '+a[:120])
    if n and t.count(a)!=n: sys.exit('LICZBA %d: %s'%(t.count(a),a[:120]))
    t=t.replace(a,b)
o=json.load(open(K+'dane.json'))
# żołądek z dwunastnicą jako jeden kawałek papieru
o['zol']['d'].update(w=o['dwu']['d']['o'],g=o['dwu']['d']['f'],k=o['dwk']['d']['o'],h=o['dwk']['d']['f'])
a,b=o['zol']['b'],o['dwu']['b'];o['zol']['b']=[min(a[0],b[0]),min(a[1],b[1]),max(a[2],b[2]),max(a[3],b[3])]
for k in ('dwu','dwk'): o.pop(k,None)
# wspólne fałdy – raz w pliku
for k in ('zolt','zolk'): o[k]['d']['f']='@f'
js=open(K+'wielkie.js',encoding='utf8').read().replace('/*@@WWDANE@@*/{}',json.dumps(o,separators=(',',':')))
sub('/* ---------- wystrój (tylko wygląd): plakat z wycinankami',js+'\n/* ---------- wystrój (tylko wygląd): plakat z wycinankami')
css=open(K+'wielkie.css',encoding='utf8').read()
sub('.eyebrow{display:inline-flex',css+'\n.eyebrow{display:inline-flex')
# ziarno papieru widoczne i na jasnym, i na ciemnym papierze
sub("  color-scheme:only light;","  --grain2:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .04 0 0 0 0 .16 0 0 0 0 .1 1.3 0 0 0 -.62'/%3E%3C/filter%3E%3Cfilter id='m'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 .94 1.3 0 0 0 -.62'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.13'/%3E%3Crect width='100%25' height='100%25' filter='url(%23m)' opacity='.3'/%3E%3C/svg%3E\");\n  color-scheme:only light;")
# dopasowanie sceny do plakatu
sub("function wyComp(){","var WYCH=null; /* rozdział notatek (ustawia notes()) */\nfunction wyScene(){if(view==='bazum'&&BZV!=='q')return BZS==='mp'?'mp':'pok';if(view==='notes'&&BZW()){return BZW()}return null}\nfunction BZW(){var k=WYCH?'r-'+WYCH:'spis';return WW.S[k]?k:null}\nfunction wyComp(){")
sub("  for(i=0;i<el.length;i++){var p=el[i],cl=p.getAttribute('class')||'';if(cl.indexOf('k-disk')>=0)continue;","  for(i=0;i<el.length;i++){var p=el[i],cl=p.getAttribute('class')||'';if(cl.indexOf('k-disk')>=0||cl.indexOf('wyp')<0)continue;")
sub("function hit(k,d){var g=cur.k/k,left=br.right-bw/g,top=br.top,","function hit(k,d){var g=cur.k/k,left=br.right-bw/g,top=cur.bot?br.bottom-br.height/g:br.top,")
# rozkwit (klasa roz) zmienia macierz ścieżek w pierwszej klatce – dla tych warstw licz ją z viewBox, inaczej plakat mierzy zwinięte płatki
sub("for(n=0;n<ns.length;n++){var s=ns[n],m=s.getCTM();","var vb=P.el.classList.contains('roz')&&P.el.viewBox.baseVal,zk=vb&&P.W/vb.width;\n    for(n=0;n<ns.length;n++){var s=ns[n],m=vb?P.el.createSVGMatrix().scale(zk).translate(-vb.x,-vb.y):s.getCTM();")
sub("var bb=s.getBBox(),sk=s.classList.contains('st')","if(s.closest('clipPath,.sh'))continue;var bb=s.getBBox(),sk=s.classList.contains('st')||P.el.classList.contains('ln')")
sub("  function put(w){box.style.width=w+'px'","""  var sn=wyScene(),S=sn&&WW.S[sn],H=r.bottom+window.scrollY;if(S)S=ph?S.t:S.p&&H/S.p.u(vw,H)>1000?S.p:S.k;b.classList.toggle('ww',!!S);
  if(S){var y0=app.getBoundingClientRect().top+window.scrollY-31,u=S.u(vw,H),pl;
    b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-(r.top+window.scrollY))+'px';b.classList.remove('cmp');b.classList.toggle('still',!!still);b.style.setProperty('--ph',((WY0-Date.now())/1000).toFixed(2)+'s');
    var puts=function(k){box.style.width=S.w*u*k+'px';box.style.height=S.h*u*k+'px';box.style.top=(S.bot!=null?H-S.h*u*k+S.bot*u*k:ph?y0+S.y*u*k:S.y*u*k)+'px';
      var ax=S.ab?(S.ab*u*k)+'px':'200vw';box.style.clipPath=ph?'polygon(-99vw 0,'+ax+' 0,'+ax+' -400px,200vw -400px,200vw 3000px,-99vw 3000px)':'none';WW.render(box,S,u*k)};
    puts(1);wyPlan.n++;pl=wyPlan(lead,box,{k:1,d:0,bot:S.bot!=null},false)||{k:1,d:0,cmp:false};WYF={k:pl.k,d:pl.d,cmp:pl.cmp,bot:S.bot!=null,sc:1};
    if(WYF.d)lead.style.paddingTop=(parseFloat(getComputedStyle(lead).paddingTop)+WYF.d)+'px';if(WYF.k!==1)puts(WYF.k);if(WYF.cmp)b.classList.add('cmp');
    WYP.sy=-1;wyDrift();wyPar(1);WYSC=Math.max(8,lead.getBoundingClientRect().bottom+window.scrollY-74);return}
  box.style.clipPath='';
  function put(w){box.style.width=w+'px'""")
sub("var p=wyPlan(b.parentNode,b.firstChild,WYF,document.documentElement.clientWidth<700);","var p=wyPlan(b.parentNode,b.firstChild,WYF,document.documentElement.clientWidth<700&&!WYF.sc);")
# rozdział znany już przy ubieraniu strony
sub("  if(!c){ntSetLast(null);\n","  WYCH=c?c.id:null;\n  if(!c){ntSetLast(null);\n")
# plakat świata „nerka i drogi moczowe” (Łacina i strony pytań): dwie nerki nad żółtym kołem i pęcherz pośrodku dołu składały się w misia (uszy, głowa, nos)
sub("""    {k:'disk',p:{r:150},x:440,y:390,r:0,c:5,a:0,t:14},
    {k:'wave',p:{n:4,l:40,amp:34,sw:15,taper:.3},x:392,y:190,r:66,c:3,a:.8,t:9},
    {k:'wave',p:{n:4,l:40,amp:34,sw:15,taper:.3},x:494,y:190,r:114,c:3,a:.8,t:10},
    {k:'bean',p:{s:178,tall:1.16},x:384,y:160,r:-78,c:2,a:1.2,t:11},
    {k:'bean',p:{s:178,tall:1.16},x:504,y:150,r:80,c:1,a:1.2,t:12},
    {k:'pebble',p:{rx:48,ry:41,j:.12},x:444,y:406,r:0,c:2,a:1.5,t:8},
    {k:'drop',p:{r:15},x:262,y:330,r:8,c:6,a:6,t:8.5},""","""    /* jedna nerka z moczowodem i pęcherzem: para nerek nad kołem i pęcherz pośrodku czytały się jak głowa misia */
    {k:'disk',p:{r:150},x:476,y:376,r:0,c:5,a:0,t:14},
    {k:'wave',p:{n:2,l:80,amp:30,sw:20,taper:.12},x:494,y:170,r:122,c:3,a:.8,t:9},
    {k:'bean',p:{s:240,tall:1.16},x:468,y:182,r:82,c:2,a:1.2,t:11},
    {k:'pebble',p:{rx:64,ry:50,j:.14},x:388,y:408,r:-6,c:1,a:1.5,t:8},
    {k:'drop',p:{r:15},x:258,y:300,r:8,c:6,a:6,t:8.5},""")
exec(open(K+'zloz_dod.py',encoding='utf8').read())
open(D+'template.html','w',encoding='utf8').write(t)
print('szablon',len(t)//1024,'KB (+%d KB)'%((len(t)-len(open(W+'tools/template.html',encoding='utf8').read()))//1024))
