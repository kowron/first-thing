/* ---------- całość: przejścia między widokami, okno języka, stopka, lista nazw, puste stany ---------- */
/* w głąb (lista → pytanie, następne pytanie) treść wchodzi z prawej, wstecz – z lewej; w obrębie działu gwiozda zostaje na miejscu
   (tylko dopasowuje wielkość), a kartka z narządem otwiera się od nowa, gdy pytanie dotyczy innego narządu */
var WPK='';page2=(function(o){return function(h,s,r,st,kp,sc,wc){return o(h,s,r,st,kp,sc,(wc||'')+(WPK&&!st?(wc?' ':'')+WPK:''))}})(page2);
/* pomiar tekstu w nagłówku nie może złapać przesunięcia z początku tego wejścia */
wyInk=(function(o){return function(lead){var R=o(lead),h=$('h1',lead),m=h&&/matrix\(([^)]+)\)/.exec(getComputedStyle(h).transform),d=m?parseFloat(m[1].split(',')[4])||0:0;if(d)R.forEach(function(r){r[0]-=d;r[2]-=d});return R}})(wyInk);
bazum=(function(o){return function(id,sys){var b=view==='bazum'&&BZV==='q'?WYQ:null,q=id?BZQ[id]:null,k='',g=null,s,n,x;
  if(q&&b&&b!==q){var S=bzSeq(bzSysOf(q)),i=S.indexOf(b);k=i>=0&&S.indexOf(q)<i?'w-cof':'w-dal';s=$('.wyc .w-sun',app);
    if(b.cat===q.cat&&s&&!RM&&!WYL.mut){g=s.getBoundingClientRect();if(g.bottom<60)g=null}}
  else if(q&&!b&&view==='bazum')k='w-dal';
  WPK=k;o(id,sys);WPK='';wDor();
  if(g&&WYL&&!WYL.mut&&WYB&&(n=$('.w-sun',WYB))&&n.animate){WYB.classList.add('w-ta');if(JSON.stringify(wMini(b))===JSON.stringify(wMini(q)))WYB.classList.add('w-tn');
    x=n.getBoundingClientRect();s=WYB.firstChild;var c=s.getBoundingClientRect();s.style.transformOrigin=(x.left+x.width/2-c.left)+'px '+(x.top+x.height/2-c.top)+'px';
    s.animate([{transform:'translate('+(g.left+g.width/2-x.left-x.width/2).toFixed(1)+'px,'+(g.top+g.height/2-x.top-x.height/2).toFixed(1)+'px) scale('+(g.width/x.width).toFixed(4)+')'},{transform:'none'}],{duration:420,easing:'cubic-bezier(.25,1,.35,1)'})}}})(bazum);
/* koniec odpowiedzi: numer pytania jak pagina w książce, między dwiema gałązkami (na komputerze ta informacja stoi z boku) */
function wFol(i,n){return '<div class="w-fol w-gal"><span>pytanie '+i+' z '+n+'</span></div>'}
/* okno języka: pierwsza rzecz, jaką widzi nowa osoba – kartka z przypiętą gwiozdą */
langBox=(function(o){return function(first){o(first);var b=$('#langbox .lbox'),n=24,st=[],i;if(!b||$('.w-pcz',b))return;for(i=0;i<n;i++)st.push('k');WY.need('m');
  b.insertAdjacentHTML('beforeend','<span class="w-pcz pal-m" aria-hidden="true"><svg class="wym w-ps" viewBox="-1180 -1180 2360 2360">'+WY.sun({n:n,R:108,st:st,t:'m',sh:1.6,lite:1})+'</svg><svg class="wym" viewBox="-1180 -1180 2360 2360">'+wMotG(WDZ.przewod,1,{t:'m',sh:1.4,lite:1})+'</svg></span>')}})(langBox);
/* puste wiaderko w pustych stanach */
function wWiad(t){WY.need(t);return '<svg class="w-wi pal-'+t+'" viewBox="-930 -240 1860 1680" aria-hidden="true">'+WY.inner(WY.P.wiadro_t,{t:t,lite:1})+'<path class="yp" d="M-690 500H690L600 1330H-600z" style="fill:var(--p4)"/>'+WY.inner(WY.P.wiadro,{t:t,lite:1})+'</svg>'}
/* nagłówki bez własnej kompozycji: „Lista nazw” – gwiozda z narządem wybranego świata (płatki = nazwy z zaznaczonych działów), reszta – sama gwiozda z liśćmi */
var WLN={ustna:'ustna',przewod:'przewod',gruczoly:'watroba',moczowy:'nerka',plciowy:'zenskie',preparaty:'meskie'};
function wPl(a,m){if(a.length<=m)return a;var o=[],i,j,k,l;for(i=0;i<m;i++){k=0;l=0;for(j=Math.floor(i*a.length/m);j<Math.floor((i+1)*a.length/m);j++){l++;if(a[j]==='k')k++;else if(a[j]==='m')k-=99}o.push(k===l?'k':k<0?'m':'n')}return o}
(function(){var z=1.155,D={k:'sun',R:116,x:0,y:0,d:.05},pa={k:'paproc',x:0,y:118,r:0,s:1.02,a:1.2,T:10,d:.35},ls={k:'lisc',x:-2,y:118,r:-58,s:.56,a:1.4,T:11,h:-1,d:.5};
  function roslina(q){return [D,wJak(pa,q),wJak(ls,q),wJak(wJak(ls,q),{x:2,r:58,a:-1.4,h:1})]}
  WY.S.og={t:{L:roslina({}),top:-122,bot:126,l:124,r:124,ax:'r',ay:'t',min:.2,pr:8},k:{L:roslina({}),top:-122,bot:126,l:124,r:140,ax:'r',ay:'t',pr:24,min:.3}};
  function lista(){var M=WDZ[WLN[U.kind]]||WDZ.przewod,L=[{k:'sun',R:120,x:0,y:0,d:.05}].concat(M.map(function(m,i){return {k:m[0],x:m[1]*z,y:m[2]*z,s:m[3]*z,r:m[4]||0,a:i?0:.7,T:12}}));
    WY.S.lista={t:{L:L,top:-126,bot:127,l:126,r:130,ax:'r',ay:'t',min:.27,pr:10},k:{L:L,top:-126,bot:127,l:126,r:150,ax:'r',ay:'t',pr:24,min:.5}};return 'lista'}
  wyScene=(function(o){return function(){return o()||(view==='list'?lista():'og')}})(wyScene);
  wyProg=(function(o){return function(sn){var st=[];if(sn==='og')return {sun:{n:24,st:st},fill:0};if(sn!=='lista')return o(sn);
    var k=curKind(),sel=U.sel[k.id]||[];k.sections.forEach(function(s){if(sel.indexOf(s.id)>=0||!sel.length)s.items.forEach(function(it){st.push(stOf(it.key))})});st=wPl(st,48);return {sun:{n:Math.max(st.length,8),st:st},fill:0}}})(wyProg)})();
