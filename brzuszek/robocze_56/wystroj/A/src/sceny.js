/* ---------- sceny plakatów ----------
   Początek układu sceny = jej punkt zaczepienia (np. dno wiaderka); jednostka = 1 px przy skali 1.
   w,h – zajmowane pole, cx – przesunięcie środka pola względem zaczepienia, yb – jak wysoko nad falbanką stoi (szeroki ekran),
   t:[od prawej krawędzi, od góry strony, skala] – telefon 390 px.
   Element: [okaz, x, y, skala, obrót°, wychył°, okres s, {m: podmiana kolorów, u: od jakiego postępu 0–1, b: tło (tekst może na to wejść)}] */
var SCENY={
 b:{w:600,h:690,cx:0,yb:26,t:[84,430,.50],p:[
   ['slonce',10,-330,1.62,0,0,14,{b:1}],
   ['paproc',-30,-160,1.02,-52,1.8,9],
   ['lisc',40,-160,1.05,46,1.6,11],
   ['galazka',62,-160,1.0,20,1.6,10,{m:{2:'b',b:'c',3:4}}],
   ['lodyga',-22,-150,1.05,-14,.8,12],
   ['lodyga',30,-150,1.1,10,.8,13],
   ['wiadro-tyl',0,0,1.16,0,0,9],
   ['jelito-grube',0,-128,.66,0,.7,12],
   ['jelito-cienkie',12,-345,.42,0,1.6,9],
   ['zoladek',118,-398,.56,2,1.3,11],
   ['watroba',-64,-372,.66,-4,1.2,13],
   ['wiadro',0,0,1.16,0,0,9]
 ]}
};
var ART=(function(){
  var W0={};
  function render(el,sc,s,still,pr){var R=SCENY[sc]||SCENY.b,h='',i,n=R.p.length,dpr=Math.min(3,window.devicePixelRatio||1);
    for(i=0;i<n;i++){var c=R.p[i],o=ZI[c[0]],q=c[7]||{};if(!o||(q.u&&!(pr>=q.u)))continue;
      var k=s*c[3]/4,v=o.v,w=v[2]*k,H=v[3]*k,ax=o.a[0]-v[0],ay=o.a[1]-v[1],lod=w*dpr>230?2:w*dpr>120?1:0;
      h+='<svg class="wyp zi'+(q.b?' k-disk':'')+' o-'+c[0]+'" viewBox="'+v.join(' ')+'" aria-hidden="true" focusable="false" style="left:'+zR(c[1]*s-ax*k)+'px;top:'+zR(c[2]*s-ay*k)+'px;width:'+zR(w)+'px;height:'+zR(H)+'px;transform-origin:'+zR(ax/v[2]*100)+'% '+zR(ay/v[3]*100)+'%;--r:'+c[4]+'deg;--a:'+c[5]+'deg;--t:'+c[6]+'s;--i:'+i+';--d:'+zR((i+1)/n)+'">'+zInner(o,1/k,lod,q.m)+'</svg>'}
    el.innerHTML=h}
  return {render:render}
})();
