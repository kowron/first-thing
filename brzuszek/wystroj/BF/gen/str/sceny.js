/* kompozycje: jednostka = 1/138 wysokości wiaderka, (0,0) = środek otworu wiaderka (albo wnęka narządu); t – telefon, k – od 700 px
   L – warstwy, top/bot – od której do której jednostki kompozycja ma się zmieścić między paskiem a tekstem, l/r – zasięg w bok,
   ax: 'r' = od prawej krawędzi (pr px odstępu), 'c' = środek wolnego pola; ay: 'b' = stoi na dole, 't' = wisi od góry */
WY.S=(function(){
  function para(q,m){var o={},i;for(i in q)o[i]=q[i];o.x=-q.x;o.r=-(q.r||0);o.a=-(q.a||0);if(q.h)o.h=-q.h;if(m)o.m=-1;return o}
  function dwa(q){return [q,para(q)]}
  /* Wiaderko z brzuszka: przewód pokarmowy jak leluja – łodygą na dole jest odbytnica, na górze przełyk */
  function trawi(sun,bok,s){return [sun].concat(bok,[
    {k:'wiadro_t',x:0,y:0},
    {k:'przelyk_d',x:15,y:-392,s:1,a:0},
    {k:'zoladek',x:15,y:-374,s:.84,px:0,py:-98,a:.6,T:11},
    {k:'watroba',x:-30,y:-384,s:.86,px:20,py:-60,a:.7,T:12,rc:{2:1,1:3}},
    {k:'petle',x:3,y:-146},{k:'grube',x:0,y:-134,s:1.02},
    {k:'fill',x:0,y:0},{k:'wiadro',x:0,y:0}])}
  var pap={k:'paproc',x:-30,y:0,r:-46,s:1.12,a:1.6,T:9,rc:{3:4},h:-1,d:.25},lis={k:'lisc',x:-20,y:0,r:-74,s:.92,a:1.4,T:11,h:-1,d:.35};
  function w(q,o){var r={},i;for(i in q)r[i]=q[i];for(i in o)r[i]=o[i];return r}
  return {
   pok:{t:{L:trawi({k:'sun',R:160,x:0,y:-300,d:.05},dwa(pap).concat(dwa(w(lis,{s:.88})))),top:-448,bot:140,l:170,r:166,ax:'r',ay:'b',pr:0},
        k:{L:trawi({k:'sun',R:200,x:0,y:-296,d:.05},dwa(w(pap,{s:2,r:-50,x:-40,y:30})).concat(dwa(w(lis,{s:1.4,r:-76})))),top:-478,bot:140,l:290,r:290,ax:'c',ay:'b'}},
   mp:{t:{L:[{k:'sun',R:160,x:6,y:-286,d:.05}].concat(dwa(pap),dwa(w(lis,{s:.88})),[{k:'wiadro_t',x:0,y:0},
          {k:'nerka_l',x:-12,y:14,px:-52,py:196,s:1.37,r:-8,a:.5,T:12},{k:'pisanka_j',x:44,y:-30,s:.74,r:16,a:.8,T:10},{k:'fill',x:0,y:0},{k:'wiadro',x:0,y:0}]),top:-452,bot:140,l:110,r:152,ax:'r',ay:'b',pr:0},
       k:{L:[{k:'sun',R:200,x:56,y:-280,d:.05}].concat([para(w(pap,{s:2,r:-54,x:-40,y:20})),w(pap,{s:1.5,r:-6,x:-90,y:-150})],dwa(w(lis,{s:1.4,r:-78})),[{k:'wiadro_t',x:0,y:0},
          {k:'macica',x:-32,y:0,px:0,py:181,s:1.03,r:-31,a:.5,T:13},{k:'nerka_l',x:2,y:16,px:-52,py:196,s:1.52,r:14,a:.5,T:12},{k:'pisanka_j',x:52,y:-32,s:.8,r:16,a:.8,T:10},{k:'fill',x:0,y:0},{k:'wiadro',x:0,y:0}]),top:-456,bot:140,l:326,r:270,ax:'c',ay:'b',dx:30}},
   /* spis treści: z książki wyrasta drzewo żółciowe */
   spis:{t:{L:[{k:'sun',R:112,x:0,y:-70,d:.05}].concat(dwa(w(lis,{x:-20,y:16,r:-66,s:.66})),[{k:'zolc',x:-6,y:2,s:.92,a:.6,py:90,T:12},{k:'ksiazka',x:0,y:22,s:.94,skip:[5,6]}]),top:-205,bot:100,l:126,r:130,ax:'r',ay:'t'},
      k:{L:[{k:'sun',R:124,x:0,y:-66,d:.05}].concat(dwa(w(pap,{x:-60,y:24,r:-74,s:1.5})),dwa(w(lis,{x:-30,y:20,r:-72,s:1.0})),[{k:'zolc',x:-6,y:4,s:.98,a:.6,py:90,T:12},{k:'ksiazka',x:0,y:24,s:1.05,skip:[5,6]}]),top:-214,bot:108,l:300,r:200,ax:'r',ay:'t',pr:20}},
   'r-nerka':{t:{L:[{k:'sun',R:120,x:4,y:0,d:.05}].concat(dwa(w(lis,{x:-30,y:30,r:-100,s:.72})),[{k:'nerka',x:4,y:0,s:1.03,a:.8,T:12}]),top:-120,bot:122,l:130,r:126,ax:'r',ay:'t'},
      k:{L:[{k:'sun',R:122,x:0,y:0,d:.05}].concat(dwa(w(pap,{x:-60,y:30,r:-82,s:1.35})),dwa(w(lis,{x:-30,y:30,r:-100,s:.95})),[{k:'nerka',x:0,y:0,s:1.04,a:.8,T:12}]),top:-120,bot:118,l:300,r:186,ax:'r',ay:'t',pr:16}},
   'r-zoladek':{t:{L:[{k:'sun',R:120,x:6,y:4,d:.05}].concat(dwa(w(lis,{x:-30,y:30,r:-100,s:.72})),[{k:'przelyk_d',x:0,y:-104,s:1.24},{k:'zoladek',x:0,y:-98,s:1,a:.6,py:-98,T:12}]),top:-112,bot:128,l:126,r:133,ax:'r',ay:'t'},
      k:{L:[{k:'sun',R:124,x:6,y:4,d:.05}].concat(dwa(w(pap,{x:-60,y:30,r:-82,s:1.35})),dwa(w(lis,{x:-30,y:30,r:-100,s:.95})),[{k:'przelyk_d',x:0,y:-104,s:1.24},{k:'zoladek',x:0,y:-98,s:1,a:.6,py:-98,T:12}]),top:-112,bot:130,l:300,r:140,ax:'lsw',ay:'t'}}
  }})();
var WYCH=null,WYL=null; /* WYCH – rozdział notatek na ekranie (ustawia notes()), WYL – bieżące ułożenie kompozycji */
/* strona pytania: gwiozda działu (płatek = pytanie) z narządem działu – ta sama, która rozkłada się w nagrodzie */
function wyPyt(){var q=BZQ[BZ.last],M=q&&NAGO[q.cat];if(!M)return null;var L=[{k:'sun',R:120,x:0,y:0,d:.05},{k:M[0],x:M[1]*1.5,y:M[2]*1.5,s:M[3]*1.5,a:.7,T:12,r:M[4]||0}],C={L:L,top:-126,bot:127,l:126,r:130,ax:'r',ay:'t',min:.27,pr:10};
  WY.S.pyt={t:C,k:{L:L,top:-126,bot:127,l:126,r:150,ax:'r',ay:'t',pr:24,min:.66}};WYQ=q;return 'pyt'}
var WYQ=null;
function wyScene(){if(view==='bazum')return BZV==='q'?wyPyt():BZS==='mp'?'mp':'pok';if(view==='notes'){var k=WYCH?'r-'+WYCH:'spis';return WY.S[k]?k:null}return null}
/* postęp pokazywany na kompozycji: płatki gwiozdy i poziom w wiaderku */
function wyProg(sn){var st=[];if(sn==='pyt')st=bzOrdQs(BZD.q.filter(function(q){return q.cat===WYQ.cat})).map(function(q){return bzSt(q.id)});else if(sn==='pok'||sn==='mp')st=bzPool(BZS).map(function(q){return bzSt(q.id)});else if(WYCH&&NTC[WYCH])st=NTC[WYCH].secs.map(function(s){return ntSt(NTC[WYCH],s).all?'k':'n'});else st=NTD.ch.map(function(c){return ntDone(c)===c.secs.length?'k':'n'});
  return {sun:{n:st.length||24,st:st},fill:st.length?st.filter(function(x){return x==='k'}).length/st.length:0}}
/* prostokąty wierszy tekstu w nagłówku, we współrzędnych dokumentu i bez animacji wejścia */
function wyInk(lead){var tw=document.createTreeWalker(lead,4,null),rg=document.createRange(),t,R=[],sy=window.scrollY||0,memo=new Map();
  function dy(e){while(e.parentNode&&e.parentNode!==lead)e=e.parentNode;if(!memo.has(e)){var m=/matrix\(([^)]+)\)/.exec(getComputedStyle(e).transform);memo.set(e,m?parseFloat(m[1].split(',')[5])||0:0)}return memo.get(e)}
  while((t=tw.nextNode())){var pe=t.parentNode;if(!/\S/.test(t.nodeValue)||!pe.closest||pe.closest('.wyc'))continue;rg.selectNodeContents(t);var d=dy(pe),rs=rg.getClientRects(),b=pe.closest('button'),inP=pe.closest('p');
    if(b){var q=b.getBoundingClientRect();if(q.width>1)R.push([q.left,q.top-d+sy,q.right,q.bottom-d+sy]);continue}
    for(var i=0;i<rs.length;i++)if(rs[i].width>1&&rs[i].height>1){R.push([rs[i].left,rs[i].top-d+sy,rs[i].right,rs[i].bottom-d+sy]);if(inP)R.p=Math.min(R.p||1e9,rs[i].top-d+sy)}}
  var g=$('.goback',app);if(g){var z=g.getBoundingClientRect();R.push([z.left,z.top+sy,z.right,z.bottom+sy])}
  return R}
/* największa skala, przy której kompozycja mieści się między paskiem a tekstem i nigdzie nie wchodzi na litery (także wychylona) */
function wyLay(sn,lead,vw){var ph=vw<700,R=wyInk(lead),C=WY.S[sn][ph?'t':'k'],mid=false,sy=window.scrollY||0,A=app.getBoundingClientRect().top+sy,yT=A-(ph?7:10)+(C.dt||0),r=lead.getBoundingClientRect(),yB=r.bottom+sy-(ph?20:24),tx=0,m=ph?5:16,i;
  R.forEach(function(q){tx=Math.max(tx,q[2])});if(ph&&C.ay==='b'&&R.p)yB=R.p-7;
  /* tablet w pionie: wolne pole obok tekstu jest wąskie i wysokie – węższa kompozycja z telefonu, wyśrodkowana */
  if(!ph&&C.ay==='b'&&(vw-tx)/(yB-yT)<.8){C=WY.S[sn].t;mid=true}
  var lq=$('.top .lsw'),lb=lq&&lq.getBoundingClientRect(),lw=lb&&lb.width?(lb.left+lb.right)/2-9:0;
  var G=R.map(function(q){return [q[0]-m,q[1]-m*.6,q[2]+m,q[3]+m*.6]}),k0=(yB-yT)/(C.bot-C.top),o=null;if(mid)k0=Math.min(k0,(vw-tx-34)/(C.l+C.r));else if(!ph&&C.ax==='c')k0=Math.min(k0,(vw-10-tx-20)/(C.l*.62+C.r*.62));
  for(i=0;i<34;i++){var k=k0*Math.pow(.965,i);o={k:k,x0:mid?tx+17+(vw-tx-34-(C.l+C.r)*k)/2+C.l*k:C.ax==='lsw'&&lw?lw:C.ax!=='c'?vw-(C.pr||0)-C.r*k:Math.max(tx+14+C.l*.62*k,(tx+vw)/2+(C.dx||0)),y0:C.ay==='b'?yB-C.bot*k:yT-C.top*k};if(!WY.clash(C.L,o,G))break}
  if(C.min&&o.k<k0*C.min)o={k:k0,x0:vw-(C.pr||0)-C.r*k0,y0:yT-C.top*k0,mut:1};
  o.C=C;o.cut=A-(ph?31:34);return o}
