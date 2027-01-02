/* ===== L: ŁACINA I FISZKI ===== */
/* plakaty sześciu światów: każdy to inna leluja. Klucz = id świata w lacina.json */
var LSW={ustna:1,przewod:1,gruczoly:1,moczowy:1,plciowy:1,preparaty:1};
(function(){var P=WY.P,S=WY.S;
  function w(q,o){var r={},i;for(i in q)r[i]=q[i];for(i in o)r[i]=o[i];return r}
  function dwa(q){var o=w(q,{x:-q.x,r:-(q.r||0),a:-(q.a||0)});if(q.h)o.h=-q.h;return [q,o]}
  var pap={k:'paproc',x:-30,y:0,r:-46,s:1.12,a:1.6,T:9,rc:{3:4},h:-1,d:.25},lis={k:'lisc',x:-20,y:0,r:-74,s:.92,a:1.4,T:11,h:-1,d:.35};
  function sun(R,x,y){return {k:'sun',R:R,x:x,y:y,d:.05}}
  /* 1. jama ustna i gardło: bukiet zębów na własnych nerwach; wazonem jest gardło, łodygą przełyk, liśćmi – języki */
  var us=[{k:'bukiet',x:0,y:0,a:.5,T:13,py:40},{k:'kielich',x:0,y:44,s:.84}];us[0].y=40;
  function jz(s,r,x,y){var q={k:'m_jezyk',x:x,y:y,py:-98,s:s,r:r,a:1.1,T:11,d:.4};return [q,w(q,{x:-x,r:-r,a:-1.1})]}
  S['sw-ustna']={t:{L:[sun(150,0,-40)].concat(jz(.46,-104,10,146),us),top:-184,bot:204,l:180,r:166,ax:'r',ay:'t',pr:0},
    k:{L:[sun(176,0,-46)].concat(dwa(w(pap,{x:-20,y:140,r:-58,s:1.9})),jz(.84,-112,10,150),us),top:-222,bot:196,l:290,r:290,ax:'c',ay:'b'}};
  /* 2. przewód pokarmowy: pnącze zwisające zza paska – przełyk, żołądek, a pod nim pętle jelita na krezce jak wachlarz */
  var pr=[{k:'cienkie',x:4,y:168,s:.96},{k:'przelyk_d',x:0,y:-104,s:1.24},{k:'zoladek',x:0,y:-98,s:1,a:.6,py:-98,T:12}];
  S['sw-przewod']={t:{L:[sun(132,8,10)].concat(dwa(w(lis,{x:-70,y:70,r:-66,s:.62})),pr),top:-112,bot:272,l:170,r:168,ax:'r',ay:'t',pr:0},
    k:{L:[sun(150,8,10)].concat(dwa(w(pap,{x:-80,y:110,r:-62,s:1.6})),dwa(w(lis,{x:-80,y:90,r:-68,s:1.1})),pr),top:-112,bot:270,l:290,r:290,ax:'c',ay:'t'}};
  /* 3. wielkie gruczoły: drzewko – korona to wątroba, pień to triada w więzadle, donicą jest dwunastnica z trzustką */
  var gr=[{k:'triada',x:-10,y:-42,s:1.08},{k:'trzustka',x:-6,y:104,s:.98},{k:'watroba',x:6,y:-78,s:1.12,a:.6,T:12,py:30,rc:{2:1,1:3}}];
  S['sw-gruczoly']={t:{L:[sun(140,0,-60)].concat(dwa(w(lis,{x:-10,y:30,r:-84,s:.80})),gr),top:-200,bot:206,l:152,r:156,ax:'r',ay:'t',pr:0},
    k:{L:[sun(168,0,-50)].concat(dwa(w(pap,{x:-40,y:60,r:-72,s:1.8})),dwa(w(lis,{x:-20,y:40,r:-84,s:1.25})),gr),top:-214,bot:206,l:280,r:280,ax:'c',ay:'t'}};
  /* 4. układ moczowy: pęcherz jak cebulka (poziom moczu = postęp), z niej na moczowodzie nerka, a na cewce zbiorczej nefron */
  function mo(o){return [{k:'nefron',x:o.nx,y:o.ny,s:o.ns,r:o.nr,a:.7,T:11},{k:'nerka_l',x:o.kx,y:o.ky,px:-52,py:196,s:o.ks,r:o.kr,a:.5,T:13},{k:'pecherz_t',x:0,y:o.py,s:o.ps},{k:'mocz',x:0,y:o.py,s:o.ps},{k:'pecherz',x:0,y:o.py,s:o.ps}]}
  /* telefon: lustrzanie – nerka u góry w wolnym polu, cebulka w prawym dolnym rogu */
  S['sw-moczowy']={t:{L:[sun(128,-52,-178),w(lis,{x:2,y:52,r:78,s:.62,a:-1.4,h:1}),{k:'nefron',m:-1,x:12,y:4,s:.84,r:12,a:.7,T:11},{k:'nerka_l',m:-1,x:-14,y:14,px:-52,py:196,s:1.1,r:-7,a:.5,T:13},
      {k:'pecherz_t',x:0,y:0,s:.62},{k:'mocz',x:0,y:0,s:.62},{k:'pecherz',x:0,y:0,s:.62}],top:-318,bot:88,l:180,r:134,ax:'r',ay:'t',pr:0},
    k:{L:[sun(168,10,-100)].concat(dwa(w(pap,{x:-40,y:70,r:-60,s:1.7})),dwa(w(lis,{x:-10,y:104,r:-76,s:1.1})),mo({nx:-30,ny:46,ns:1.0,nr:-24,kx:30,ky:56,ks:1.12,kr:20,py:44,ps:.80})),top:-272,bot:152,l:250,r:250,ax:'c',ay:'b'}};
  /* 5. narządy płciowe: serce z papieru złożonego na pół – lewa połowa żeńska, prawa męska */
  S['sw-plciowy']={t:{L:[sun(150,0,20)].concat(dwa(w(lis,{x:-4,y:196,r:-64,s:.70})),[{k:'serce',x:0,y:200,a:.6,py:200,T:12}]),top:-132,bot:216,l:178,r:176,ax:'r',ay:'t',pr:0},
    k:{L:[sun(186,0,20)].concat(dwa(w(pap,{x:-30,y:170,r:-54,s:1.9})),dwa(w(lis,{x:-4,y:192,r:-66,s:1.2})),[{k:'serce',x:0,y:200,a:.6,py:200,T:12}]),top:-164,bot:214,l:290,r:290,ax:'c',ay:'b'}};
  /* 6. na preparatach: słoje jak przetwory na półce z papierową koronką, w środku narządy ze szpilkami */
  function sl(x,s,q,qs,qy,qx){return [{k:'sloj_t',x:x,y:-6-115*s,s:s},{k:q,x:x+(qx||0),y:-6-115*s+qy*s,s:qs*s,a:.8,T:11,rc:{1:2,2:1}},{k:'sloj_p',x:x,y:-6-115*s,s:s}]}
  var pz={k:'polka',x:0,y:0},pt={k:'polka',x:74,y:0},bg=sl(16,1,'zoladek',.44,18,4).concat([{k:'szpila',x:34,y:-124,s:.95,r:-6},{k:'szpila',x:-22,y:-86,s:.95,r:-24},{k:'etyk',x:16,y:-40,s:1.0,c:'l-e1'}]);
  S['sw-preparaty']={t:{L:[sun(120,10,-128)].concat(sl(-96,.62,'nerka',.60,24,-2),bg,[pt]),top:-256,bot:40,l:150,r:118,ax:'r',ay:'t',pr:0},
    k:{L:[sun(150,16,-130)].concat(sl(-124,.76,'nerka',.60,24,-2),sl(150,.70,'pisanka_j',.78,28,0),bg,[pz]),top:-262,bot:40,l:222,r:222,ax:'c',ay:'b'}};
  /* poziom moczu w pęcherzu: v = część opanowanych nazw (przy zerze zostaje trochę na dnie) */
  var W=[17,43,57,64,69,71,73,73,72,70,68,64,58,52,44,35,25,18,13];
  P.mocz={b:P.pecherz_t.b,L:[[5,'','']]};
  P.mocz.ust=function(v){var y=66-Math.max(0,Math.min(1,v))*118,i0=Math.min(W.length-2,Math.floor((y+60)/8)),f=(y+60)/8-i0,X=(W[i0]+(W[i0+1]-W[i0])*f)*10,q=X*2/24,d='M'+Math.round(-X)+' '+Math.round(y*10),i,Q=[],cx=X,cy=y*10;
    for(i=0;i<6;i++)d+='c'+[q,i%2?22:-22,q*3,i%2?22:-22,q*4,0].map(Math.round).join(' ');
    for(i=i0+1;i<W.length;i++)Q.push([W[i]*10,(i*8-60)*10]);Q=Q.concat(Q.slice().reverse().map(function(z){return [-z[0],z[1]]}));Q.forEach(function(z){d+='l'+Math.round(z[0]-cx)+' '+Math.round(z[1]-cy);cx=z[0];cy=z[1]});
    P.mocz.L=[[5,d+'z','']];P.mocz.D=P.mocz.O=null};P.mocz.ust(0);
  /* napis na etykiecie słoja */
  WY.scene=(function(o){return function(L,op){var h=o(L,op);if(h.indexOf('l-e1')<0)return h;return h.replace(/(<svg class="wyq w-etyk l-e1"[\s\S]*?)<\/svg>/,function(_,x){return x+'<text class="l-et" x="0" y="98" text-anchor="middle">'+(isF()?'stomach':'ventriculus')+'</text></svg>'})}})(WY.scene);
})();
/* który plakat i jakie barwy */
wyScene=(function(o){return function(){if(view==='home'&&U.kind&&WY.S['sw-'+U.kind])return 'sw-'+U.kind;return o()}})(wyScene);
wyProg=(function(o){return function(sn){if(sn.indexOf('sw-'))return o(sn);var I=kindItems(KBY[sn.slice(3)]||curKind()),st=lPlatki(I.map(function(x){return stOf(x.key)}),48);
  var v=I.length?counts(I).k/I.length:0;WY.P.mocz.ust(v);return {sun:{n:st.length,st:st},fill:v}}})(wyProg);
/* n stanów (k/m/n) zebranych w co najwyżej m płatków: płatek jest nacięty, gdy opanowane jest wszystko, co obejmuje */
function lPlatki(a,m){if(a.length<=m)return a.slice();var o=[],i,j,k,q,n=a.length;for(i=0;i<m;i++){k=0;q=0;for(j=Math.floor(i*n/m);j<Math.floor((i+1)*n/m);j++){q++;if(a[j]==='k')k++;else if(a[j]==='m')k-=.01}o.push(k>=q?'k':k>0||k%1?'m':'n')}return o}
