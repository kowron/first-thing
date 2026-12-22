/* ---------- sceny plakatów ----------
   Każda scena ma dwa układy: k – szeroki ekran, t – telefon (inna kompozycja, nie pomniejszenie).
   Element: [okaz, x, y, skala, obrót°, wychył°, okres s, {…}] – (x, y) to miejsce, w którym staje kotwica okazu (skąd rośnie i wokół czego się kołysze).
   Opcje: m – podmiana kolorów, c – ile górnej części okazu schować (0–1; reszta wychodzi zza paska zakładek), f:1 – odbicie w poziomie, b:1 – tło (tarcza słońca; tekst może na nią wejść), d – głębia 0–1 (paralaksa), j – kolejność wzrastania,
          u – pokazuje się od postępu u, n – znika od postępu n (pąk → kwiat).
   Układ k plakatu: początek = dno wiaderka, jednostka = 1 px przy skali 1; w,h – pole, cx – przesunięcie środka, yb – wysokość nad falbanką.
   Układ k nagłówka (c:1): początek = prawy brzeg treści i linia falbanki, w px przy 1280.
   tm – poniżej tej szerokości ekranu obowiązuje układ t (domyślnie 700).
   Układ t: początek = prawa krawędź ekranu i dolny brzeg paska zakładek, w px przy szerokości 390. */
var SCENY={
 /* Wiaderko z brzuszka: z wiaderka wyrasta brzuch – okrężnica z jelitem cienkim, nad nią żołądek, po lewej wątroba z pęcherzykiem */
 b:{k:{w:640,h:700,cx:4,yb:26,p:[
   ['slonce',14,-352,1.72,0,0,14,{b:1,d:.12,j:1}],
   ['paproc',-44,-142,.86,-60,1.8,9,{d:.3,j:4}],
   ['lisc',52,-146,.92,56,1.6,11,{d:.3,j:5}],
   ['lodyga',-26,-140,1.12,-18,.8,12,{d:.45,j:2}],
   ['lodyga',36,-140,1.12,12,.8,13,{d:.45,j:3,f:1}],
   ['wiadro-tyl',0,0,1.16,0,0,9,{d:.5,j:0}],
   ['jelito-grube',4,-126,.70,0,.6,12,{d:.5,j:3}],
   ['jelito-cienkie',12,-358,.46,0,1.4,9,{d:.6,j:6}],
   ['zoladek',118,-392,.62,2,1.1,11,{d:.8,j:7}],
   ['watroba',-66,-366,.74,-3,1,13,{d:.9,j:8}],
   ['kwiatek',-82,-186,.74,8,3,8,{d:.45,j:10,u:.1}],
   ['kwiatek',96,-178,.66,-14,3,9,{d:.45,j:11,u:.25}],
   ['kwiatek',-176,-226,.60,20,3,7,{d:.35,j:12,u:.4}],
   ['kwiatek',172,-262,.70,-6,3,8,{d:.35,j:13,u:.55}],
   ['kwiatek',226,-392,.56,30,3,9,{d:.8,j:14,u:.7}],
   ['kwiatek',-214,-400,.62,-20,3,8,{d:.9,j:15,u:.85}],
   ['wiadro',0,0,1.16,0,0,9,{d:.5,j:0}],
   ['kwiatek',-46,-134,.86,0,2,9,{d:.5,j:13,u:1}],
   ['kwiatek',50,-134,.80,24,2,8,{d:.5,j:14,u:1}]]},
  t:{p:[
   ['slonce',-92,132,.82,0,0,14,{b:1,d:.12,j:1}],
   ['lisc',-70,238,.40,62,1.6,11,{d:.3,j:5}],
   ['wiadro-tyl',-92,321,.75,0,0,9,{d:.5,j:0}],
   ['jelito-grube',-90,240,.405,0,.6,12,{d:.5,j:3}],
   ['jelito-cienkie',-86,107,.27,0,1.4,9,{d:.6,j:6}],
   ['zoladek',-68,102,.355,2,1.1,11,{d:.8,j:7}],
   ['watroba',-151,106,.42,-3,1,13,{d:.9,j:8}],
   ['kwiatek',-130,226,.40,8,3,8,{d:.45,j:10,u:.1}],
   ['kwiatek',-46,222,.38,-14,3,9,{d:.45,j:11,u:.25}],
   ['kwiatek',-24,150,.36,30,3,9,{d:.8,j:12,u:.45}],
   ['kwiatek',-226,86,.38,-20,3,8,{d:.9,j:13,u:.65}],
   ['wiadro',-92,321,.75,0,0,9,{d:.5,j:0}],
   ['kwiatek',-112,240,.46,20,3,8,{d:.5,j:14,u:.85}],
   ['kwiatek',-66,240,.50,0,3,8,{d:.5,j:15,u:1}]]}},
 /* Wiaderko z 😏: jedna wielka nerka kwitnie na różowym moczowodzie; na gałęzi para wiśni (lewa niżej), a nasiona lecą łukiem do kwiatu jajowodu */
 bw:{k:{w:640,h:700,cx:4,yb:26,p:[
   ['slonce',-6,-400,1.62,0,0,14,{b:1,d:.12,j:1}],
   ['siew',0,0,1,0,.4,13,{d:.2,j:11}],
   ['lisc-waski',70,-140,.86,58,1.6,11,{d:.3,j:5}],
   ['wiadro-tyl',0,0,1.16,0,0,9,{d:.5,j:0,m:{e:1}}],
   ['galaz',-44,-112,1.02,0,.8,12,{d:.45,j:3}],
   ['nerka',4,-112,1.27,0,.7,12,{d:.6,j:4}],
   ['jajnik-jajowod',52,-134,.80,-15,1.1,11,{d:.75,j:7}],
   ['stokrotka',-112,-292,.50,0,3,9,{d:.5,j:9,u:.1}],
   ['stokrotka',-52,-176,.46,20,3,8,{d:.5,j:10,u:.3}],
   ['stokrotka',168,-226,.52,-10,3,9,{d:.4,j:11,u:.5}],
   ['stokrotka',-150,-306,.40,14,3,8,{d:.5,j:12,u:.75}],
   ['wiadro',0,0,1.16,0,0,9,{d:.5,j:0}],
   ['wisnie',-208,-302,.80,0,2.2,5.5,{d:.8,j:8}],
   ['stokrotka',294,-170,.84,0,4,8,{d:.8,j:13}],
   ['stokrotka',-40,-136,.56,0,2,9,{d:.5,j:12,u:1}],
   ['stokrotka',42,-136,.60,18,2,8,{d:.5,j:13,u:1}]]},
  t:{p:[
   ['slonce',-96,112,.84,0,0,14,{b:1,d:.12,j:1}],
   ['siew-t',0,0,1,0,0,13,{d:.2,j:11}],
   ['lisc-waski',-62,236,.36,54,1.6,11,{d:.3,j:5}],
   ['wiadro-tyl',-78,321,.74,0,0,9,{d:.5,j:0}],
   ['nerka',-101,247,.62,0,.7,12,{d:.6,j:4}],
   ['stokrotka',-134,206,.34,0,3,9,{d:.6,j:11,u:.1}],
   ['stokrotka',-34,222,.36,20,3,8,{d:.4,j:12,u:.35}],
   ['wiadro',-78,321,.74,0,0,9,{d:.5,j:0}],
   ['wisnie',-330,-8,.42,0,2.2,5.5,{d:.8,j:8}],
   ['stokrotka',-191,64,.52,0,4,8,{d:.8,j:13}],
   ['stokrotka',-102,236,.40,0,3,9,{d:.5,j:13,u:.7}],
   ['stokrotka',-55,237,.38,20,3,8,{d:.5,j:14,u:1}]]}},
 /* rozdział Nerka: na telefonie moczowód ucieka za prawą krawędź, na komputerze nerka wyrasta zza falbanki */
 'r-nerka':{tm:1120,k:{c:1,p:[
   ['slonce',-132,-124,1.0,0,0,14,{b:1,d:.12,j:0}],
   ['pak',-36,20,.66,12,2,9,{d:.4,j:3}],
   ['nerka',-164,58,.70,0,.8,11,{d:.7,j:1}],
   ['kwiatek',-24,-34,.72,10,3,8,{d:.4,j:5,u:.5}],
   ['kwiatek',-196,-14,.62,-12,3,8,{d:.7,j:6,u:1}]]},
  t:{p:[
   ['slonce',-70,82,.72,0,0,14,{b:1,d:.12,j:0}],
   ['nerka',18,172,.55,-36,.8,11,{d:.7,j:1,f:1}],
   ['kwiatek',-16,150,.44,10,3,8,{d:.7,j:5,u:.5}],
   ['kwiatek',-132,40,.40,-12,3,8,{d:.7,j:6,u:1}]]}},
 /* rozdział Żołądek: na telefonie pasek zakładek jest przeponą – przełyk wychodzi zza niego */
 'r-zoladek':{tm:1120,k:{c:1,p:[
   ['slonce',-122,-134,1.06,0,0,14,{b:1,d:.12,j:0}],
   ['pak',-36,20,.60,10,2,9,{d:.4,j:3}],
   ['zoladek',-186,2,.61,0,.7,11,{d:.7,j:1}],
   ['kwiatek',-27,-31,.68,10,3,8,{d:.4,j:5,u:.5}],
   ['kwiatek',-254,-24,.60,-12,3,8,{d:.7,j:6,u:1}]]},
  t:{p:[
   ['slonce',-72,80,.74,0,0,14,{b:1,d:.12,j:0}],
   ['zoladek',-101,124,.435,0,.7,11,{d:.7,j:1,c:.2}],
   ['kwiatek',-24,124,.42,10,3,8,{d:.7,j:5,u:.5}],
   ['kwiatek',-160,96,.38,-12,3,8,{d:.7,j:6,u:1}]]}},
 /* spis treści: grządka – okazy wyrastają zza falbanki jeden obok drugiego */
 spis:{k:{c:1,p:[
   ['slonce',-352,-116,1.06,0,0,14,{b:1,d:.12,j:0}],
   ['drogi-zolciowe',-566,16,.47,0,.8,12,{d:.5,j:1}],
   ['paproc',-468,24,.46,10,1.6,10,{d:.3,j:2}],
   ['lodyga',-358,24,.40,3,.8,12,{d:.5,j:3}],
   ['watroba',-360,-64,.48,-3,1,13,{d:.6,j:5}],
   ['galazka',-276,24,.42,-12,1.6,10,{d:.3,j:4}],
   ['zoladek',-240,6,.45,0,.8,11,{d:.7,j:6}],
   ['nerka',-104,34,.575,4,.8,12,{d:.7,j:4}]]},
  t:{p:[
   ['slonce',-88,38,.62,0,0,14,{b:1,d:.12,j:0}],
   ['watroba',-86,96,.38,-2,1,13,{d:.7,j:1}]]}}
};
var ART=(function(){
  function render(el,P,s,pr,was){var h='',i,n=P.length,dpr=Math.min(3,window.devicePixelRatio||1);
    for(i=0;i<n;i++){var c=P[i],q=c[7]||{},dp=q.d==null?zR((i+1)/n*10)/10:q.d,vr='--r:'+c[4]+'deg;--a:'+c[5]+'deg;--t:'+c[6]+'s;--i:'+i+';--j:'+(q.j==null?i:q.j)+';--d:'+dp;
      if((q.u&&!(pr>=q.u))||(q.n!=null&&pr>=q.n))continue;
      var o=ZI[c[0]];if(!o)continue;
      if(q.c)vr+=';-webkit-clip-path:inset('+zR(q.c*100)+'% -30% -30% -30%);clip-path:inset('+zR(q.c*100)+'% -30% -30% -30%)';
      var k=s*c[3]/4,v=o.v,w=v[2]*k,H=v[3]*k,ax=q.f?v[2]-(o.a[0]-v[0]):o.a[0]-v[0],ay=o.a[1]-v[1],lod=w*dpr>230?2:w*dpr>120?1:0,B=zInner(o,1/k,lod,q.m,q.f?-1:1);
      if(q.f)B='<g transform="matrix(-1 0 0 1 '+(2*v[0]+v[2])+' 0)">'+B+'</g>';
      h+='<svg class="wyp zi'+(q.u&&was!=null&&was<q.u?' nw':'')+(q.b?' k-disk':'')+(q.f?' fl':'')+' o-'+c[0]+'" viewBox="'+v.join(' ')+'" aria-hidden="true" focusable="false" style="left:'+zR(c[1]*s-ax*k)+'px;top:'+zR(c[2]*s-ay*k)+'px;width:'+zR(w)+'px;height:'+zR(H)+'px;transform-origin:'+zR(ax/v[2]*100)+'% '+zR(ay/v[3]*100)+'%;'+vr+'">'+B+'</svg>'}
    el.innerHTML=h}
  return {render:render}
})();
var ZIROZ={'jama-ustna':'luk-zebowy',podniebienie:'luk-zebowy','narzady-meskie':'wisnie'}; /* rozdziały, których okaz nazywa się inaczej */
/* okazy bez własnej sceny: rozdział notatek ma okaz o tej samej nazwie, dział pytań i świat Łaciny – z tej listy */
/* okaz, który ma już własną scenę rozdziału, używa jej także w nagłówku pytania */
var ZIKAT={ustna:'luk-zebowy',przewod:'zoladek',watroba:'watroba',otrzewna:'otrzewna','naczynia-pok':'jelito-cienkie',nerka:'nerka',zenskie:'jajnik-jajowod',meskie:'wisnie',m:'luk-zebowy',t:'jelito-grube',k:'watroba',p:'otrzewna',s:'drogi-moczowe',w:'jajnik-jajowod'};
/* zwykła scena nagłówka: jeden okaz na tle słońca (k – po prawej nad falbanką, t – w wolnym rogu pod paskiem zakładek) */
function zProsta(n){var o=ZI[n];if(!o)return null;var v=o.v,W=v[2]/4,H=v[3]/4,ax=(o.a[0]-v[0])/4,ay=(o.a[1]-v[1])/4,k=Math.min(.66,206/H,250/W),t=Math.min(.5,150/H,150/W);
  return {tm:1120,k:{c:1,p:[['slonce',-124,-122,.96,0,0,14,{b:1,d:.12,j:0}],[n,-124-W*k/2+ax*k,-16-H*k+ay*k,k,0,1,11,{d:.7,j:2}]]},
          t:{p:[['slonce',-74,84,.62,0,0,14,{b:1,d:.12,j:0}],[n,-10-W*t+ax*t,10+ay*t,t,0,1,11,{d:.7,j:2}]]}}}
