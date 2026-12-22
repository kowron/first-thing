/* ---------- WIELKIE WYCINANKI: jeden narząd, dwa spojrzenia – nad krawędzią z zewnątrz (gładki), za krawędzią od środka (deseń) ----------
   WW.P – kształty (własny rysunek; układ własny każdego kształtu, ścieżki tylko M L C Z), WW.S – sceny.
   Scena: {u: skala (px na jednostkę pola), w: szerokość pola, y|bot: zaczepienie, L: [warstwy od tyłu]}; k – komputer, t – telefon, p – wysoki plakat (niekonieczny)
   Warstwa: {o: kształt, d: [nazwy ścieżek], x,y: miejsce osi obrotu w polu, px,py: ta oś w układzie kształtu, s: skala, r: obrót, c: kolor 1..6, a: wychył, t: okres, m: ruch 0..1, e: wejście [x,y], n: faza kołysania
     (ta sama liczba = warstwy ruszają się razem), di: inne ścieżki po stronie „od środka”}
   Krawędź (wiaderko, arkusz): {k:1, …} zasłania warstwy spod spodu i pokazuje je w środku drugim kolorem (in: numery warstw, ic: kolor, p: ścieżki desenia, pc: kolor desenia). */
var WW=(function(){
  var P=/*@@WWDANE@@*/{};
  function f(n){return Math.round(n*10)/10}
  function xf(d,g){return d.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,function(m,x,y){var q=g(+x,+y);return f(q[0])+','+f(q[1])})}
  function geo(c,sc){var b=P[c.o].b,pad=10,vx=b[0]-pad,vy=b[1]-pad,vw=b[2]-b[0]+2*pad,vh=b[3]-b[1]+2*pad,s=sc*(c.s||1),px=c.px||0,py=c.py||0;
    return {s:s,vb:f(vx)+' '+f(vy)+' '+f(vw)+' '+f(vh),st:'left:'+f(c.x*sc+(vx-px)*s)+'px;top:'+f(c.y*sc+(vy-py)*s)+'px;width:'+f(vw*s)+'px;height:'+f(vh*s)+'px;transform-origin:'+f((px-vx)/vw*100)+'% '+f((py-vy)/vh*100)+'%;'}}
  function sh(c,s,x,y){var q=(c.r||0)*Math.PI/180;return 'translate('+f((x*Math.cos(q)+y*Math.sin(q))/s)+' '+f((y*Math.cos(q)-x*Math.sin(q))/s)+')'}
  function pth(c,names,at){return names.map(function(n){return '<path d="'+P[c.o].d[n]+'"'+(at||'')+'/>'}).join('')}
  var UID=0;
  /* warstwa z zewnątrz: twardy cień (bez filtrów) i kształt; w środku krawędzi: cień wycięcia, kształt, deseń */
  function layer(c,i,sc,ins,K){var g=geo(c,sc),n=ins&&c.di||c.d||['o'],q=ins?K.ic||5:c.c,h,id;
    if(!ins)h=(c.flat?'':'<g class="sh" transform="'+sh(c,g.s,2.2,3.6)+'">'+pth(c,n)+'</g>')+pth(c,n)+(c.w?'<g class="zz">'+pth(c,c.w)+'</g>':'');
    else{id='ww'+(++UID);h='<clipPath id="'+id+'">'+pth(c,n)+'</clipPath><g class="cd">'+pth(c,n)+'</g><g clip-path="url(#'+id+')"><g transform="'+sh(c,g.s,2,3.4)+'">'+pth(c,n)+'</g>'+(c.p?'<g class="cd" transform="'+sh(c,g.s,2,3.4)+'">'+pth(c,c.p)+'</g><g class="ps">'+pth(c,c.p)+'</g>'+(c.p2?pth(c,c.p2):''):'')+'</g>'}
    return '<svg class="wyp big q'+q+(c.k?' kk':'')+(c.cl?' '+c.cl:'')+(ins?' ins':'')+'" viewBox="'+g.vb+'" aria-hidden="true" style="'+g.st+'--r:'+(c.r||0)+'deg;--a:'+(c.a||0)+'deg;--t:'+(c.t||12)+'s;--i:'+(c.n==null?i:c.n)+';--j:'+(c.j==null?i*70:c.j)+'ms;--d:'+(c.m==null?.6:c.m)+';--ex:'+((c.e||[0,0])[0])+';--ey:'+((c.e||[0,0])[1])+(ins&&K.pc?';--pc:var(--w'+K.pc+')':'')+'">'+h+'</svg>'}
  function render(el,S,sc){var h='';
    S.L.forEach(function(c,i){h+=layer(c,i,sc);
      if(c.k){var q=(c.r||0)*Math.PI/180,s=sc*(c.s||1),co=Math.cos(q),si=Math.sin(q),px=c.px||0,py=c.py||0;
        var d=xf(P[c.o].d[(c.d||['o'])[0]],function(x,y){x=(x-px)*s;y=(y-py)*s;x*=1.003;y-=.8;return [c.x*sc+x*co-y*si,c.y*sc+x*si+y*co]});
        h+='<div class="wyw" style="-webkit-clip-path:path(\''+d+'\');clip-path:path(\''+d+'\')">'+c.in.map(function(j){return layer(S.L[j],j,sc,true,c)}).join('')+'</div>'}});
    el.innerHTML=h}
  P.zolt.d.f=P.zolk.d.f=P.zol.d.f;
  var BAIL='M-214,2C-212,-318 212,-318 216,8';
  P.pal={d:{o:BAIL},b:[-226,-268,228,20]};
  var up=function(vw,H){return Math.max(.58,Math.min(1.3,vw*.5/640,H/694))},uc=function(vw){return Math.max(.72,Math.min(1.3,vw/1280))},ut=function(vw){return Math.max(.82,Math.min(1.45,vw/390))};
  var S={
   /* Wiaderko z brzuszka: przełyk, żołądek i dwunastnica jednym cięciem, od góry plakatu przez wiaderko aż poza kadr */
   pok:{k:{w:640,h:700,bot:6,u:up,L:[
      {o:'pec',x:302,y:232,px:46,py:0,s:.92,r:12,c:5,a:1.6,t:9,m:.4,j:620,e:['0','-260%']},
      {o:'wat',x:268,y:178,px:260,py:150,s:.88,r:-3,c:3,a:.5,t:15,m:.35,w:['s'],j:160,e:['-20%','-100%']},
      {o:'pal',cl:'ln',x:384,y:398,r:4,c:1,m:0,flat:1,j:0,e:['0','420px']},
      {o:'zol',d:['o','w'],p:['f','g'],x:392,y:-46,px:160,py:-70,s:1.12,r:3,c:2,a:.7,t:11,m:.7,j:430,e:['0','-52%']},
      {o:'kubw',k:1,x:384,y:398,r:4,c:1,m:0,flat:1,in:[3],ic:5,pc:1,j:0,e:['0','420px']}]},
    t:{w:390,h:362,y:0,u:ut,L:[
      {o:'pec',x:120,y:62,px:46,py:0,s:.44,r:20,c:5,a:1.6,t:9,m:1,j:640,e:['0','-160%']},
      {o:'wat',x:134,y:26,px:260,py:150,s:.6,r:-2,c:3,a:.5,t:15,m:1,w:['s'],j:120,e:['-110%','0']},
      {o:'pal',cl:'ln',x:319,y:188,s:.5,r:-3,c:1,m:0,flat:1,j:0,e:['230px','0']},
      {o:'zolt',p:['f'],x:291,y:1,px:160,py:-70,s:.545,r:1,c:2,a:.8,t:11,m:.7,j:430,e:['0','-100%']},
      {o:'kub',k:1,x:319,y:188,s:.5,r:-3,c:1,m:0,flat:1,in:[3],ic:5,pc:1,j:0,e:['230px','0']}]}},
   /* Wiaderko z 😏: „moczowo-” i „płciowy” w jednym bukiecie. Wielka nerka zanurzona w wiaderku (pod krawędzią piramidy, miedniczka, moczowód),
      obok wyrasta jajowód: łodyga z fałdami śluzówki, a nad krawędzią lejek, który rozkwita strzępkami. Pałąk idzie przed nerką, więc widać, że siedzi w środku.
      Trzy warstwy kwiatu mają wspólną oś i fazę (n). Bez twarzy i zwierząt: jedna nerka (nie dwie), łodyga krótka i prosta (długa i wygięta robi się szyją ptaka). */
   mp:{k:{w:640,h:700,bot:6,u:up,L:[
      {o:'moci',d:['k'],p:['sk'],x:452,y:414,px:160,py:196,s:1.8,r:-10,c:3,a:.5,t:12,n:2,m:.4,j:240,e:['0','-1060px']},
      {o:'nerb',p:['p','m'],p2:['r'],x:452,y:414,px:160,py:196,s:1.8,r:-10,c:2,a:.5,t:12,n:2,m:.4,j:240,e:['0','-1060px']},
      {o:'pal',cl:'ln',x:384,y:398,r:4,c:1,m:0,flat:1,j:0,e:['0','420px']},
      {o:'jajw',cl:'ros roz',x:222,y:412,px:28.7,py:168.4,s:1,r:-16,c:5,a:1,t:9,n:4,m:.8,j:380},
      {o:'jajw',cl:'ros roz rz2',d:['u'],x:222,y:412,px:28.7,py:168.4,s:1,r:-16,c:2,a:1,t:9,n:4,m:.8,j:380},
      {o:'jajw',cl:'ros',d:['k','f'],di:['k'],p:['fk'],x:222,y:412,px:28.7,py:168.4,s:1,r:-16,c:3,a:1,t:9,n:4,m:.8,j:380},
      {o:'kubw',k:1,x:384,y:398,r:4,c:1,m:0,flat:1,in:[0,1,5],ic:5,pc:1,j:0,e:['0','420px']}]},
    /* wysoki plakat (tablet w pionie): nerka na całą wysokość, z widoczną wnęką i moczowodem */
    p:{w:640,h:700,bot:6,u:up,L:[
      {o:'moci',d:['p'],p:['sp'],x:456,y:215,px:160,py:196,s:2.3,r:-10,c:3,a:.5,t:12,n:2,m:.4,j:240,e:['0','-1060px']},
      {o:'nerb',p:['p','m'],p2:['r'],x:456,y:215,px:160,py:196,s:2.3,r:-10,c:2,a:.5,t:12,n:2,m:.4,j:240,e:['0','-1060px']},
      {o:'pal',cl:'ln',x:384,y:398,r:4,c:1,m:0,flat:1,j:0,e:['0','420px']},
      {o:'jajw',cl:'ros roz',x:228,y:412,px:28.7,py:168.4,s:1,r:-16,c:5,a:1,t:9,n:4,m:.8,j:380},
      {o:'jajw',cl:'ros roz rz2',d:['u'],x:228,y:412,px:28.7,py:168.4,s:1,r:-16,c:2,a:1,t:9,n:4,m:.8,j:380},
      {o:'jajw',cl:'ros',d:['k','f'],di:['k'],p:['fk'],x:228,y:412,px:28.7,py:168.4,s:1,r:-16,c:3,a:1,t:9,n:4,m:.8,j:380},
      {o:'kubw',k:1,x:384,y:398,r:4,c:1,m:0,flat:1,in:[0,1,5],ic:5,pc:1,j:0,e:['0','420px']}]},
    /* tu widać dno wiaderka, dlatego paralaksa (m) prawie stoi: nerka i łodyga nie mogą wyjechać pod spód przy przewijaniu */
    t:{w:390,h:362,y:0,u:function(vw){return Math.min(1.02,ut(vw))*.9},L:[
      {o:'moci',d:['t'],di:['ti'],p:['st'],x:320,y:180,px:160,py:196,s:.8,r:-13,c:3,a:.6,t:12,n:2,m:1.154,j:240,e:['0','-340px']},
      {o:'nerb',p:['p','m'],p2:['r'],x:320,y:180,px:160,py:196,s:.8,r:-13,c:2,a:.6,t:12,n:2,m:1.154,j:240,e:['0','-340px']},
      {o:'pal',cl:'ln',x:322,y:190,s:.5,r:-2,c:1,m:0,flat:1,j:0,e:['230px','0']},
      {o:'jajw',cl:'ros roz',x:231,y:195,px:16.1,py:177.5,s:.52,r:-15,c:5,a:1,t:9,n:4,m:.95,j:380},
      {o:'jajw',cl:'ros roz rz2',d:['u'],x:231,y:195,px:16.1,py:177.5,s:.52,r:-15,c:2,a:1,t:9,n:4,m:.95,j:380},
      {o:'jajw',cl:'ros',d:['t','f'],di:['ti'],p:['ft'],x:231,y:195,px:16.1,py:177.5,s:.52,r:-15,c:3,a:1,t:9,n:4,m:.95,j:380},
      {o:'kubm',k:1,x:322,y:190,s:.5,r:-2,c:1,m:0,flat:1,in:[0,1,5],ic:5,pc:1,j:0,e:['230px','0']}]}},
   /* rozdziały notatek: pół narządu z zewnątrz, pół od środka; krawędź = arkusz wsunięty z prawej */
   'r-nerka':{k:{w:560,h:320,y:0,u:uc,L:[
      {o:'mie',x:392,y:214,px:150,py:196,s:.83,r:8,c:3,a:.8,t:12,m:.5,e:['-30%','60%']},
      {o:'ner',x:394,y:218,px:142,py:196,s:.83,r:-11,c:2,p:['p'],p2:['r'],a:.8,t:12,m:.5,e:['0','90%']},
      {o:'ark',k:1,x:400,y:0,r:0,c:2,m:0,flat:1,in:[1],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:290,y:0,ab:300,u:ut,L:[
      {o:'miek',x:296,y:100,px:150,py:196,s:.41,r:9,c:3,a:.8,t:12,m:.8,e:['0','60%']},
      {o:'ner',x:297,y:102,px:142,py:196,s:.41,r:-9,c:2,p:['p'],p2:['r'],a:.8,t:12,m:.8,e:['0','-90%']},
      {o:'arkt',k:1,x:302,y:0,r:0,c:2,m:0,flat:1,in:[1],ic:5,pc:2,e:['60%','0']}]}},
   'r-zoladek':{k:{w:560,h:320,y:0,u:uc,L:[
      {o:'zol',x:392,y:48,px:250,py:-20,s:.6,r:2,c:2,p:['f'],a:.8,t:12,m:.5,e:['0','-90%']},
      {o:'ark',k:1,x:400,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:290,y:0,ab:300,u:ut,L:[
      {o:'zolt',x:300,y:22,px:250,py:-20,s:.315,r:2,c:2,p:['f'],a:.8,t:12,m:.8,e:['0','-90%']},
      {o:'arkt',k:1,x:302,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]}},
   /* spis treści: pętla jelita, a w niej – od środka – treść */
   spis:{k:{w:640,h:300,y:0,u:uc,L:[
      {o:'jel',x:440,y:176,px:420,py:146,s:.92,r:-3,c:2,p:['f'],a:.4,t:13,m:.5,e:['70%','0']},
      {o:'ark',k:1,x:478,y:0,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]},
    t:{w:390,h:250,y:0,ab:300,u:ut,L:[
      {o:'jel',x:300,y:74,px:420,py:146,s:.36,r:-3,c:2,p:['f'],a:.4,t:13,m:.8,e:['70%','0']},
      {o:'arkt',k:1,x:302,y:-58,r:0,c:2,m:0,flat:1,in:[0],ic:5,pc:2,e:['60%','0']}]}}
  };
  return {P:P,S:S,render:render,layer:layer}
})();
