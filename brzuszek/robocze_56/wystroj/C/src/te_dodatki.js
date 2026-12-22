/* ---------- gotowe rysunki: pamięć wycinanek, podkład, miniatury ---------- */
(function(T){
  var RY={},LI=[];
  /* rysunek narządu na płótnie: id, dłuższy bok w px, paleta; pad = miejsce na cień; wynik zapamiętany */
  T.rys=function(id,size,pal,o){o=o||{};var d=T.O[id]||T.O.zoladek,pad=o.pad==null?14:o.pad,D=o.k||Math.min(T.DPR,3),key=[id,Math.round(size),pal.id,D,pad,o.lq?1:0].join('|');if(RY[key])return RY[key];
    var k=size/Math.max(d.w,d.h);pal.px=D;var s=new T.Sheet((d.w*k+pad*2)*D,(d.h*k+pad*2)*D,k*D,pad/k,pad/k,pal,7);s.lq=!!o.lq;s.hk=Math.min(1,Math.pow(size/330,.55));d.f(s);
    var c=s.c;c.pad=pad;c.cw=d.w*k+pad*2;c.ch=d.h*k+pad*2;c.iw=d.w*k;c.ih=d.h*k;LI.push(key);if(LI.length>90){delete RY[LI.shift()]}return RY[key]=c};
  T.kopia=function(c){var n=T.cv(c.width,c.height);n.getContext('2d').drawImage(c,0,0);['pad','cw','ch','iw','ih'].forEach(function(a){n[a]=c[a]});return n};
  /* zgrubna maska rysunku (n×n pól: 1 = coś tam jest) – do omijania tekstu */
  T.maska=function(c,n){if(c.ms)return c.ms;var m=T.cv(n,n),x=m.getContext('2d',{willReadFrequently:true}),D,i,o=[];x.drawImage(c,0,0,n,n);D=x.getImageData(0,0,n,n).data;for(i=0;i<n*n;i++)o.push(D[i*4+3]>70?1:0);return c.ms=o};
})(TE);
