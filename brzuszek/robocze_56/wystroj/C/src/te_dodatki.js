/* ---------- gotowe rysunki: pamięć wycinanek, podkład, miniatury ---------- */
(function(T){
  /* kolejka rysowania: zadanie f(do kiedy) oddaje false, gdy nie skończyło; na jedną klatkę przypada ok. 14 ms, więc strona się nie zacina
     (gdy przeglądarka i tak robi długie klatki, kawałki rosną, żeby nie czekać bez końca).
     w = właściciel (gdy ma .dead, zadanie przepada), pr = pierwszeństwo (0 nagłówek, 1 miniatury) */
  var Q=[],ON=0,T0=0;
  function tik(){ON=0;var t=performance.now(),dl=t+Math.max(14,Math.min(100,(t-T0<500?t-T0:0)*.65));T0=t;do{var z=Q[0];if(!z)break;if(z.w&&z.w.dead){Q.shift();continue}var ok=true;try{ok=z.f(dl)}catch(e){if(window.console)console.warn('wycinanka:',e)}if(ok!==false&&Q[0]===z)Q.shift();else if(ok!==false){var i=Q.indexOf(z);if(i>=0)Q.splice(i,1)}}while(performance.now()<dl);if(Q.length&&!ON){ON=1;requestAnimationFrame(tik)}}
  T.zlec=function(w,f,pr){pr=pr||0;var i=Q.length;while(i>0&&Q[i-1].pr>pr)i--;Q.splice(i,0,{w:w,f:f,pr:pr});if(!ON){ON=1;requestAnimationFrame(tik)}};
  /* rysunek na raty: ta sama funkcja f(g) rusza od kartki, na której poprzednio skończył się czas */
  T.kawalek=function(g,f,dl){g.nr=0;g.od=g.stop||0;g.stop=0;g.dl=dl||0;f(g);return !g.stop};
  var RY={},LI=[];
  /* rysunek narządu na płótnie: id, dłuższy bok w px, paleta; pad = miejsce na cień; wynik zapamiętany */
  T.rys=function(id,size,pal,o,dl){o=o||{};var d=T.O[id]||T.O.zoladek,pad=o.pad==null?14:o.pad,D=o.k||Math.min(T.DPR,3),key=[id,Math.round(size),pal.id,D,pad,o.lq?1:0].join('|'),s;if(RY[key])return RY[key];
    var k=size/Math.max(d.w,d.h);if(dl&&T.rys.w&&T.rys.w.key===key)s=T.rys.w.s;else{pal.px=D;s=new T.Sheet((d.w*k+pad*2)*D,(d.h*k+pad*2)*D,k*D,pad/k,pad/k,pal,7);s.lq=!!o.lq;s.hk=Math.min(1,Math.pow(size/330,.55))}
    if(!T.kawalek(s,d.f,dl)){T.rys.w={key:key,s:s};return null}T.rys.w=null;
    var c=s.c;c.pad=pad;c.cw=d.w*k+pad*2;c.ch=d.h*k+pad*2;c.iw=d.w*k;c.ih=d.h*k;LI.push(key);if(LI.length>90){delete RY[LI.shift()]}return RY[key]=c};
  T.kopia=function(c){var n=T.cv(c.width,c.height);n.getContext('2d').drawImage(c,0,0);['pad','cw','ch','iw','ih'].forEach(function(a){n[a]=c[a]});return n};
  /* zgrubna maska rysunku (n×n pól: 1 = coś tam jest) – do omijania tekstu */
  T.maska=function(c,n){if(c.ms)return c.ms;var m=T.cv(n,n),x=m.getContext('2d',{willReadFrequently:true}),D,i,o=[];x.drawImage(c,0,0,n,n);D=x.getImageData(0,0,n,n).data;for(i=0;i<n*n;i++)o.push(D[i*4+3]>70?1:0);return c.ms=o};
})(TE);
