/* ---------- NOTATKI: narządy wszystkich rozdziałów ----------
   Motywy tego dodatku są zapisane zwięźle (generator: dod/N/robocze, zapis: pak.py) i rozwijane dopiero przy pierwszym użyciu;
   potem to zwykłe WY.P[nazwa]. Kompozycje nagłówków: WY.S['r-<id rozdziału>'], miniatury spisu: WY.M[<id rozdziału>]. */
@@ROZ@@
(function(){
  function leniwy(k,f){Object.defineProperty(WY.P,k,{configurable:true,enumerable:true,get:function(){var v=f();Object.defineProperty(WY.P,k,{value:v,writable:true,configurable:true,enumerable:true});return v}})}
  /* motyw złożony z gotowych: [[nazwa, dx, dy], …] we wspólnym układzie */
  function zloz(Q){var L=[],b=null,O='';Q.forEach(function(q){var p=WY.P[q[0]],dx=q[1]*10,dy=q[2]*10,m=function(d){return d&&d.replace(/([MO])(-?\d+) ?(-?\d+)/g,function(_,c,x,y){return c+(+x+dx)+' '+(+y+dy)})},c=[p.b[0]+dx,p.b[1]+dy,p.b[2]+dx,p.b[3]+dy];
      b=b?[Math.min(b[0],c[0]),Math.min(b[1],c[1]),Math.max(b[2],c[2]),Math.max(b[3],c[3])]:c;p.L.forEach(function(l,i){var n=[l[0],m(l[1]),m(l[2]),l[3]];if(!i)O+=WY.exp(n[1]);L.push(n)})});
    var r={b:b,L:L};if(window.Path2D)r.O=new Path2D(O);return r}
  var D=/*@@DANE@@*/{};
  Object.keys(D).forEach(function(k){leniwy(k,function(){return nRoz(D[k])})});
  leniwy('jadro',function(){return zloz([['jadro_s',0,0],['pisanka_j',0,152]])});

  /* liście i paprocie (op:1) nie decydują o skali: najpierw narząd dostaje największą skalę, jaka mieści się obok tekstu,
     potem każda gałązka tyle miejsca, ile zostało (w pełnej wielkości, mniejsza albo wcale) */
  var lay0=wyLay;wyLay=function(sn,lead,vw){var Z=WY.S[sn],v=Z&&Z[vw<700?'t':'k'];if(!v||!v.L.some(function(q){return q.op}))return lay0(sn,lead,vw);
    var A=v.L,o,m=vw<700?5:16,G;v.L=A.filter(function(q){return !q.op});try{o=lay0(sn,lead,vw)}finally{v.L=A}
    G=wyInk(lead).map(function(q){return [q[0]-m,q[1]-m*.6,q[2]+m,q[3]+m*.6]});
    var N=[];A.forEach(function(q){if(!q.op){N.push(q);return}for(var i=0;i<5;i++){var z=w(q,{s:q.s*(1-.13*i)});if(!WY.clash([z],o,G)){N.push(z);return}}});
    o.C=w(o.C,{L:N});return o};

  /* ---------- kompozycje nagłówków rozdziałów ---------- */
  function w(q,o){var r={},i;for(i in q)r[i]=q[i];for(i in o)r[i]=o[i];return r}
  function para(q){return w(q,{x:-q.x,r:-(q.r||0),a:-(q.a||0),h:q.h?-q.h:0})}
  function dwa(q){return [q,para(q)]}
  function S(R,x,y){return {k:'sun',R:R,x:x,y:y,d:.05}}
  function K(L,top,bot,l,r,o){return w({L:[].concat.apply([],L),top:top,bot:bot,l:l,r:r,ax:'r',ay:'t'},o||{})}
  var pap={k:'paproc',x:0,y:0,s:1.3,a:1.6,T:9,rc:{3:4},h:-1,d:.25},lis={k:'lisc',x:0,y:0,s:.8,a:1.4,T:11,h:-1,d:.35};
  function p(x,y,r,s,o){return w(pap,w({x:x,y:y,r:r,s:s,h:r<0?-1:1,a:r<0?1.6:-1.6,op:1},o||{}))}
  function l(x,y,r,s,o){return w(lis,w({x:x,y:y,r:r,s:s,h:r<0?-1:1,a:r<0?1.4:-1.4,op:1},o||{}))}
  function m(k,x,y,s,o){return w({k:k,x:x,y:y,s:s,a:.7,T:12},o||{})}
  var Q={
   /* 1. cały przewód na jednej łodydze; obok przekrój ściany */
   'przewod-ogolnie':{
     t:K([S(110,4,10),m('sciana',-134,26,.74,{a:0}),l(-196,60,-104,.62),{k:'przelyk_d',x:9,y:-96,s:.62},m('zoladek',9,-92,.56,{py:-98}),m('petle',2,40,.57,{a:0}),m('grube',0,46,.62,{a:0})],-92,132,200,110),
     k:K([S(124,0,8),p(-200,70,-82,1.1),l(66,80,72,.95),l(-190,90,-110,.8),m('sciana',-150,36,.84,{a:0}),{k:'przelyk_d',x:10,y:-100,s:.68},m('zoladek',10,-96,.60,{py:-98}),m('petle',2,46,.61,{a:0}),m('grube',0,52,.66,{a:0})],-108,146,330,170,{pr:16})},
   /* 2. przekrój poziomy jamy ustnej */
   'jama-ustna':{
     t:K([S(126,0,-4),l(-40,70,-112,.7),l(40,70,112,.7),m('usta',0,0,1,{a:.5})],-124,122,124,130),
     k:K([S(128,0,-4),p(-60,40,-84,1.35),p(60,40,84,1.35),l(-50,70,-108,.95),l(50,70,108,.95),m('usta',0,0,1.02,{a:.5})],-124,122,300,190,{pr:16})},
   /* 3. bukiet zębów: siekacz, kieł, trzonowiec w zębodole */
   zeby:{
     t:K([S(120,0,0),m('zab_s',-152,40,.84,{r:-32,py:70,a:.8}),m('zab_k',-104,34,.96,{r:-18,py:80,a:.8}),m('m_zab',0,-22,1,{a:.5})],-126,124,212,124),
     k:K([S(124,0,0),p(-120,70,-70,1.3),l(70,80,74,1),m('zab_s',-176,60,.92,{r:-36,py:70,a:.8}),m('zab_k',-120,40,1.06,{r:-20,py:80,a:.8}),m('zab_k',112,46,.98,{r:17,py:80,a:-.8}),m('m_zab',0,-22,1.02,{a:.5})],-126,126,330,196,{pr:10})},
   /* 4. trzy kiście jarzębiny różnej wielkości: przyuszna, podżuchwowa, podjęzykowa */
   slinianki:{
     t:K([S(104,-14,70),m('slinianki',-196,-26,.56,{a:1.2,T:9}),m('slinianki',-116,-22,.78,{a:1,T:10}),m('slinianki',0,-14,1.12,{a:.7,T:12})],-4,206,250,92),
     k:K([S(128,-30,96),p(-60,10,-96,1.5),m('slinianki',-262,-34,.72,{a:1.2,T:9}),m('slinianki',-156,-28,1,{a:1,T:10}),m('slinianki',0,-18,1.34,{a:.7,T:12}),l(78,52,112,.9)],0,240,340,150,{pr:16})},
   /* 5. język zwisa zza paska jak liść */
   jezyk:{
     t:K([S(112,0,34),l(-50,-66,-104,.92),l(54,70,112,.8),m('m_jezyk',0,-104,1.12,{py:-104,a:.9})],-90,150,130,122),
     k:K([S(124,0,34),p(-60,-10,-92,1.5),l(-58,-48,-112,1.15),l(60,64,110,1),m('m_jezyk',0,-108,1.16,{py:-104,a:.9})],-92,160,320,170,{pr:26})},
   /* 6. brama do gardła, po bokach paprocie jak drzewka przy bramie */
   podniebienie:{
     t:K([S(124,0,0),p(-104,146,-10,1.14),p(104,146,10,1.14),l(-84,128,-74,.8),m('podniebienie',0,2,1,{a:0})],-128,144,124,130),
     k:K([S(130,0,6),p(-112,142,-7,1.22),p(-126,142,-34,.98),p(112,142,7,1.22),p(126,142,34,.98),l(-92,136,-76,.8),l(92,136,76,.8),m('podniebienie',0,0,1,{a:0})],-128,142,260,200,{pr:16})},
   /* 7. gardło jak lilia na łodydze przełyku */
   gardlo:{
     t:K([S(110,0,-20),l(0,150,-52,1),l(0,150,52,1),m('gardlo',0,150,1,{py:150,a:.5})],-122,160,130,126),
     k:K([S(124,0,-10),p(0,150,-58,1.7),p(0,150,58,1.7),l(0,150,-50,1.25),l(0,150,50,1.25),m('gardlo',0,150,1,{py:150,a:.5})],-122,164,330,200,{pr:16})},
   /* 8. przełyk jak dzwonek zwisający zza paska */
   przelyk:{
     t:K([S(104,6,150),l(-28,12,-114,1),l(34,104,116,.74),m('przelyk',0,-30,1.1,{a:1.2,T:10})],6,274,124,114),
     k:K([S(124,8,150),p(-30,60,-98,1.5),l(-30,20,-116,1.2),l(38,112,112,1),m('przelyk',0,-36,1.18,{a:1.2,T:10})],0,290,330,180,{pr:26})},
   /* 10. falbana jelita na wachlarzu krezki */
   'jelito-cienkie':{
     t:K([S(144,0,-16),m('cienkie',0,-96,1,{py:-96,a:.6})],-100,130,168,150),
     k:K([S(128,0,12),p(-90,-10,-98,1.5),p(90,-10,98,1.5),m('cienkie',0,-96,1.08,{py:-96,a:.6})],-104,140,330,190,{pr:10})},
   /* 11. jelito grube jest ramą, gwiozda postępu – obrazem */
   'jelito-grube':{
     t:K([l(-90,60,-112,.8),l(100,40,96,.8),S(55,0,-2),m('grube',0,0,1,{a:0})],-106,152,120,124),
     k:K([p(-90,40,-86,1.3),p(110,40,84,1.3),l(-96,90,-112,1),l(112,90,110,1),S(57,0,-2),m('grube',0,0,1.04,{a:0})],-110,158,330,190,{pr:16})},
   /* 12. wątroba: największy gruczoł, największa skala */
   watroba:{
     t:K([S(110,24,14),l(70,40,118,.8),m('watroba',0,0,1.06,{a:.6})],-96,128,146,132),
     k:K([S(128,20,10),p(-90,40,-88,1.3),l(90,40,112,1.05),m('watroba',0,0,1.2,{a:.6})],-112,136,330,190,{pr:0})},
   /* 13. pęcherzyk jak gruszka na gałązce */
   'drogi-zolciowe':{
     t:K([S(108,2,72),l(46,150,104,.86),m('pecherzyk',0,0,1,{a:.6})],-56,196,106,130),
     k:K([S(122,0,70),p(-74,130,-88,1.4),p(60,150,84,1.3),l(-74,2,-72,.9),l(94,2,70,.86),l(38,172,116,.92),m('pecherzyk',0,0,1.02,{a:.6})],-60,200,330,190,{pr:16})},
   /* 14. trzustka w podkowie dwunastnicy */
   trzustka:{
     t:K([S(110,-30,0),l(60,-20,60,.8),m('trzustka',0,0,1,{a:.5})],-116,112,130,164),
     k:K([S(124,-30,4),p(-100,30,-88,1.3),l(70,40,110,1),l(60,-20,58,.9),m('trzustka',0,0,1.1,{a:.5})],-122,122,330,190,{pr:0})},
   /* 15. sieć większa jak zapaska */
   otrzewna:{
     t:K([S(120,0,30),l(-70,60,-100,.8),l(70,60,100,.8),m('siec',0,-76,1,{py:-76,a:.6})],-78,136,130,124),
     k:K([S(136,0,26),p(-80,50,-90,1.4),p(80,50,90,1.4),l(-80,70,-104,1.05),l(80,70,104,1.05),m('siec',0,-82,1.08,{py:-76,a:.6})],-84,144,330,190,{pr:16})},
   /* 17. drogi moczowe: kwiat z kielichów, łodyga, pęcherz */
   'drogi-moczowe':{
     t:K([S(88,36,78),m('moczowody',0,0,1,{a:0})],-112,166,186,124),
     k:K([S(106,36,70),p(-90,60,-84,1.3),p(90,110,78,1.3),l(90,110,88,1),l(-60,90,-104,.9),m('moczowody',0,0,1.04,{a:0})],-122,176,320,190,{pr:20})},
   /* 18. jądro na powrózku */
   'narzady-meskie':{
     t:K([S(98,0,136),m('jadro',0,-20,1,{a:1,T:10})],-6,232,104,104),
     k:K([S(122,0,130),p(-40,40,-98,1.5),l(-40,130,-104,1.05),l(40,130,104,1.05),m('jadro',0,-28,1.12,{a:1,T:10})],-10,248,330,180,{pr:26})},
   /* 19. przekrój prącia */
   'meskie-zewnetrzne':{
     t:K([S(124,0,0),l(-84,34,-98,1.14),m('przekroj',0,0,1,{a:.6})],-126,126,250,130),
     k:K([S(128,0,0),p(-80,20,-84,1.5),p(80,20,84,1.5),l(-90,50,-104,1.05),l(90,50,104,1.05),m('przekroj',0,0,1.02,{a:.6})],-126,128,330,190,{pr:16})},
   /* 20. pisanka w gnieździe z liści */
   'jajnik-jajowod':{
     t:K([S(118,4,14),l(44,148,72,.98),l(-56,150,-66,.7),m('jajnik',0,0,1,{a:.5})],-110,162,120,130),
     k:K([S(126,4,16),p(-60,152,-82,1.35),p(70,152,80,1.35),l(-24,154,-64,1.12),l(40,154,66,1.12),m('jajnik',0,0,1,{a:.5})],-112,164,330,190,{pr:16})},
   /* 21. macica z jajowodami */
   'macica-pochwa':{
     t:K([S(118,0,24),m('macica',0,0,1,{a:.4})],-104,194,222,224),
     k:K([S(124,0,30),p(0,170,-66,1.9),p(0,170,66,1.9),m('macica',0,0,1.04,{a:.4})],-104,200,330,250,{pr:0})},
   /* 22. srom jak pąk z liśćmi */
   srom:{
     t:K([S(116,0,-6),l(0,128,-50,1.06),l(0,128,50,1.06),m('srom',0,0,1,{a:0})],-126,134,136,130),
     k:K([S(130,0,-4),p(0,130,-62,1.8),p(0,130,62,1.8),l(0,130,-54,1.35),l(0,130,54,1.35),m('srom',0,0,1.02,{a:0})],-130,140,330,210,{pr:16})},
   /* 23. dno miednicy: romb, liście tylko po przekątnej (cztery w narożach wyglądały jak łapy) */
   'dno-miednicy':{
     t:K([S(120,0,2),l(-50,62,-114,.84),l(54,-44,62,.72),m('dno',0,0,1,{a:0})],-124,130,124,130),
     k:K([S(126,0,2),p(-70,20,-84,1.35),p(70,60,100,1.3),l(-60,62,-112,1.05),l(58,-46,62,.98),m('dno',0,0,1.02,{a:0})],-126,132,320,190,{pr:16})}
  };
  Object.keys(Q).forEach(function(k){WY.S['r-'+k]=Q[k]});
})();
