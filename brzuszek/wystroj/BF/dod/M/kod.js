/* ---------- M: spokojniejszy wystrój. Nic tu nie rysuje od nowa – zmniejsza i przerzedza gotowe kompozycje dodatków N, L, W ---------- */
(function(){
  var WISI={'r-slinianki':1,'r-jezyk':1,'r-przelyk':1,'r-zoladek':1,'r-narzady-meskie':1,'sw-przewod':1,'r-otrzewna':1}; /* zwisa zza paska: górny brzeg zostaje na miejscu */
  var LISCIE={'r-przelyk':1,'r-jezyk':1,'r-gardlo':1}; /* na telefonie liść jest tu częścią rośliny */
  function kop(q,o){var r={},i;for(i in q)r[i]=q[i];for(i in o)r[i]=o[i];return r}
  /* na widoku kołysze się jeden narząd (ten, który leży na wierzchu); na telefonie bez paproci, na komputerze paprocie tylko przy plakatach i mniejsze */
  function przerzedz(sn,L,ph){if((sn==='pok'||sn==='mp')&&wyProg(sn).fill===1)return L; /* całe Wiaderko opanowane: rozkwitła roślina to nagroda, zostaje cała */
    var plakat=!/^r-|^spis|^pyt/.test(sn),N=[],i,q,byl=false,l;
    for(i=L.length-1;i>=0;i--){q=L[i];l=q.k==='lisc'||q.k==='paproc';
      if(q.k==='paproc'&&(ph||sn!=='r-podniebienie')){if(ph||!plakat)continue;q=kop(q,{s:q.s*.8})}
      if(q.k==='lisc'){if(ph&&sn.indexOf('r-')===0&&!LISCIE[sn]||sn==='r-podniebienie')continue;q=kop(q,{s:q.s*.9})}
      if(q.a){if(l||byl)q=kop(q,{a:0});else byl=true}
      N.unshift(q)}
    return N}
  wyLay=(function(l0){return function(sn,lead,vw){var o=l0(sn,lead,vw),C=o.C,ph=vw<700,z,k,n;if(o.mut||sn==='og')return o;
    z=/^(spis|pyt|lista|sw-lista)$/.test(sn)?.92:sn.indexOf('r-')===0?.9:/^(pok|mp)$/.test(sn)?.9:.87;k=o.k*z;n={k:k,x0:o.x0,y0:o.y0,cut:o.cut,mut:o.mut};
    if(C.ax==='r')n.x0+=C.r*(o.k-k);
    if(C.ay==='b')n.y0+=C.bot*(o.k-k)-(ph?(C.bot-C.top)*(o.k-k)*.4:0);
    n.C=kop(C,{L:przerzedz(sn,C.L,ph)});if(C.ay==='b')return n;
    /* mniejszy rysunek staje w połowie zwolnionego miejsca; gdyby miał wejść pod tekst – wyżej, a w ostateczności jeszcze trochę mniejszy */
    var P=wyInk(lead).map(function(q){return [q[0]-3,q[1]-2,q[2]+3,q[3]+2]}),i,y;
    for(i=0;i<10;i++){n.k=k*(i<3?1:Math.pow(.96,i-2));y=WISI[sn]?0:i<3?.5-.25*i:0;if(C.ax==='r')n.x0=o.x0+C.r*(o.k-n.k);n.y0=o.y0+C.top*(o.k-n.k)+(C.bot-C.top)*(o.k-n.k)*y;if(!WY.clash(n.C.L,n,P))break}
    return n}})(wyLay);
  /* gwiozda w tle plakatów: 30 szerszych płatków zamiast 48–75 drobnych; kolejno zgodnie z zegarem: opanowane, do powtórki, nowe – w prawdziwych proporcjach */
  function udzial(a){var c={k:0,m:0,n:0},o=[],k,m,i;a.forEach(function(x){c[x]++});k=Math.floor(c.k/a.length*30);if(c.k&&!k)k=1;m=Math.min(30-k,c.m?Math.max(1,Math.round(c.m/a.length*30)):0);for(i=0;i<30;i++)o.push(i<k?'k':i<k+m?'m':'n');return o}
  wyProg=(function(o){return function(sn){var p=o(sn);if(p.sun.st.length>30&&/^(pok|mp|sw-|lista)/.test(sn)){p.sun.st=udzial(p.sun.st);p.sun.n=30}return p}})(wyProg);
  /* plansza między zestawami: mniejsza gwiozda; przy dziale „Pochwa, srom i łechtaczka” wyraźnie mniejsza i bledsza */
  interlude=(function(o){return function(a,b,c){o(a,b,c);var e=$$('.intro').pop(),w=e&&$('.l-wsch',e),k=T&&(T.q&&T.q[0]||T.pend&&T.pend[0]&&T.pend[0].c);if(!w)return;
    var s=k&&lSek(k.it)==='pochwa';w.style.setProperty('--r',Math.round(parseFloat(w.style.getPropertyValue('--r'))*(s?.62:.82))+'px');if(s)w.classList.add('m-cich')}})(interlude);
})();
