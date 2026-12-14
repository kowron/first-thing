/* ---------- wystrój (tylko wygląd): plakat z wycinankami w nagłówku strony, kolor paska systemowego, cień paska po przewinięciu ---------- */
var WY0=Date.now(),WYB=null,WYSC=8,WYTL=0,WYR=0,WYP={x:0,y:0,tx:0,ty:0,q:0,sy:-1};
var WYCALM=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches),WYFINE=!!(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches);
var WYBAND={m:'#d3eedb',t:'#d9efc4',k:'#e7f1bd',p:'#cfeae1',s:'#cfebf1',w:'#f1dcf1'},WYPAGE={m:'#eff6e9',t:'#eff6e9',k:'#eff6e9',p:'#eff6e9',s:'#eaf5f4',w:'#f8eef6'};
function wyComp(){if(view==='notes')return 'n';if(view==='bazum'&&BZV!=='q')return 'b';return document.body.getAttribute('data-t')||'m'}
/* plakat sam pilnuje, żeby wycinanki nie wchodziły pod litery (inny tytuł, język, szerokość ekranu): sprawdza rzeczywiste kształty we wszystkich
   wychyleniach i – tylko gdy trzeba – odsuwa tekst w dół albo zmniejsza wycinanki (najtańsza zmiana wygrywa); w ostateczności ścisza je do tonu pasa */
var WYF=null,WYFK=[1,.9,.8,.7,.6,.5],WYFD=[0,16,32,48,64];
function wyPlan(lead,box,cur,ph){try{
  var br=box.getBoundingClientRect(),bw=br.width,ink=[],tw=document.createTreeWalker(lead,4,null),rg=document.createRange(),D=Math.PI/180,t,i,q,ty,ps=[],el=box.children;if(!bw)return null;
  while((t=tw.nextNode())){var pe=t.parentNode;if(!/\S/.test(t.nodeValue)||!pe||!pe.closest||pe.closest('.wyc,.tiles'))continue;
    while(pe.parentNode!==lead)pe=pe.parentNode;if(pe.wyT!==wyPlan.n){pe.wyT=wyPlan.n;ty=/matrix\(([^)]+)\)/.exec(getComputedStyle(pe).transform);pe.wyY=ty?parseFloat(ty[1].split(',')[5])||0:0}
    ty=pe.wyY+cur.d;rg.selectNodeContents(t);var rs=rg.getClientRects();for(i=0;i<rs.length;i++){q=rs[i];if(q.width>1&&q.height>1)ink.push([q.left,q.top-ty,q.right,q.bottom-ty])}}
  if(!ink.length)return {k:1,d:0,cmp:false};
  for(i=0;i<el.length;i++){var p=el[i],cl=p.getAttribute('class')||'';if(cl.indexOf('k-disk')>=0)continue;
    var st=p.style,L=parseFloat(st.left),T=parseFloat(st.top),W=parseFloat(st.width),H=parseFloat(st.height),to=st.transformOrigin.split(' '),ox=L+W*parseFloat(to[0])/100,oy=T+H*parseFloat(to[1])/100,
      r=(parseFloat(st.getPropertyValue('--r'))||0)*D,a=(parseFloat(st.getPropertyValue('--a'))||0)*D,X=[],Y=[],far=0;
    [[L,T],[L+W,T],[L,T+H],[L+W,T+H]].forEach(function(c){var dx=c[0]-ox,dy=c[1]-oy;X.push(ox+dx*Math.cos(r)-dy*Math.sin(r));Y.push(oy+dx*Math.sin(r)+dy*Math.cos(r));far=Math.max(far,Math.sqrt(dx*dx+dy*dy))});
    far*=Math.sin(a);ps.push({el:p,L:L,T:T,W:W,H:H,ox:ox,oy:oy,A:a?[r,r+a,r-a]:[r],x0:Math.min.apply(0,X)-far,x1:Math.max.apply(0,X)+far,y0:Math.min.apply(0,Y)-far,y1:Math.max.apply(0,Y)+far,
      m:(/q4|q6/.test(cl)?2:5)+(WYFINE&&!WYCALM?10*(parseFloat(st.getPropertyValue('--d'))||0):0),sh:null,pt:null})}
  function shapes(P){if(P.sh)return P.sh;var out=[],ns=P.el.querySelectorAll('path,ellipse,circle'),n;P.pt=P.el.createSVGPoint();
    for(n=0;n<ns.length;n++){var s=ns[n],m=s.getCTM();if(!m||s.classList.contains('bolus'))continue;
      var bb=s.getBBox(),sk=s.classList.contains('st'),sw=sk?(parseFloat(getComputedStyle(s).strokeWidth)||0)/2+1:0,U=[],V=[];
      [bb.x-sw,bb.x+bb.width+sw].forEach(function(x){[bb.y-sw,bb.y+bb.height+sw].forEach(function(y){U.push(m.a*x+m.c*y+m.e);V.push(m.b*x+m.d*y+m.f)})});
      out.push({s:s,inv:m.inverse(),st:sk,x0:Math.min.apply(0,U),x1:Math.max.apply(0,U),y0:Math.min.apply(0,V),y1:Math.max.apply(0,V)})}
    return P.sh=out}
  function on(P,x,y){var dx=x-P.ox,dy=y-P.oy,n,j,c,s,px,py,S,sh,lp;
    for(n=0;n<P.A.length;n++){c=Math.cos(P.A[n]);s=Math.sin(P.A[n]);px=dx*c+dy*s+P.ox-P.L;py=dy*c-dx*s+P.oy-P.T;if(px<-2||py<-2||px>P.W+2||py>P.H+2)continue;
      sh=shapes(P);for(j=0;j<sh.length;j++){S=sh[j];if(px<S.x0||px>S.x1||py<S.y0||py>S.y1)continue;P.pt.x=px;P.pt.y=py;lp=P.pt.matrixTransform(S.inv);if(S.st?S.s.isPointInStroke(lp):S.s.isPointInFill(lp))return true}}
    return false}
  /* k – skala wycinanek, d – odsunięcie tekstu; rachunek w układzie bieżącego rysunku (g przelicza ekran na ten układ) */
  function hit(k,d){var g=cur.k/k,left=br.right-bw/g,top=br.top,step=4*g,j,n,P,I,m,x0,x1,y0,y1,x,y;
    for(j=0;j<ps.length;j++){P=ps[j];m=P.m;for(n=0;n<ink.length;n++){I=ink[n];
      x0=Math.max((I[0]-m-left)*g,P.x0);x1=Math.min((I[2]+m-left)*g,P.x1);y0=Math.max((I[1]+d-m-top)*g,P.y0);y1=Math.min((I[3]+d+m-top)*g,P.y1);if(x0>x1||y0>y1)continue;
      for(y=y0;;y+=step){if(y>y1)y=y1;for(x=x0;;x+=step){if(x>x1)x=x1;if(on(P,x,y))return true;if(x>=x1)break}if(y>=y1)break}}}
    return false}
  var C=[];(ph?WYFD:[0]).forEach(function(d){WYFK.forEach(function(k){C.push([d/16+(1-k)*15.01,k,d])})});C.sort(function(u,v){return u[0]-v[0]});
  for(i=0;i<C.length;i++)if(!hit(C[i][1],C[i][2]))return {k:C[i][1],d:C[i][2],cmp:false};
  return {k:1,d:0,cmp:true}}catch(e){return null}}
wyPlan.n=0;
function wyFit(still){var b=WYB;if(!b||!b.parentNode)return;
  var lead=b.parentNode,vw=document.documentElement.clientWidth,full=lead.classList.contains('pst'),comp=wyComp(),box=b.firstChild;lead.style.paddingTop='';
  var r=lead.getBoundingClientRect(),ph=vw<700,bw=full?(ph?Math.max(300,Math.min(430,vw*.92)):Math.max(430,Math.min(940,vw*.46))):(ph?Math.max(220,Math.min(300,vw*.64)):Math.max(320,Math.min(520,vw*.32)));
  function put(w){box.style.width=w+'px';box.style.height=w*.75+'px';ART.render(box,comp,w,w*.75,still)}
  b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-(r.top+window.scrollY))+'px';
  box.style.top=(ph?(full?54:78):0)+'px';b.classList.toggle('cmp',!full);
  b.classList.toggle('still',!!still);b.style.setProperty('--ph',((WY0-Date.now())/1000).toFixed(2)+'s');
  put(bw);wyPlan.n++;WYF=(full&&wyPlan(lead,box,{k:1,d:0},ph))||{k:1,d:0,cmp:false};
  if(WYF.d)lead.style.paddingTop=(parseFloat(getComputedStyle(lead).paddingTop)+WYF.d)+'px';if(WYF.k!==1)put(bw*WYF.k);if(WYF.cmp)b.classList.add('cmp');
  WYP.sy=-1;wyDrift();wyPar(1);
  WYSC=Math.max(8,lead.getBoundingClientRect().bottom+window.scrollY-74)}
/* po doczytaniu krojów pisma wiersze mogą się ułożyć inaczej – sprawdź jeszcze raz, a rysuj od nowa tylko przy innym wyniku */
function wyCheck(){var b=WYB;if(!b||!b.parentNode||!WYF||!b.parentNode.classList.contains('pst'))return;wyPlan.n++;
  var p=wyPlan(b.parentNode,b.firstChild,WYF,document.documentElement.clientWidth<700);if(p&&(p.k!==WYF.k||p.d!==WYF.d||p.cmp!==WYF.cmp)){wyFit(true);wyScroll()}}
function wyTiles(){var tl=$('.tiles',app);if(!tl)return;var sel=$('.tile[aria-pressed="true"]',tl);tl.scrollLeft=WYTL;
  if(sel&&tl.scrollWidth>tl.clientWidth+2){var a=tl.getBoundingClientRect(),c=sel.getBoundingClientRect();if(c.left<a.left+12)tl.scrollLeft+=c.left-a.left-18;else if(c.right>a.right-12)tl.scrollLeft+=c.right-a.right+18}
  WYTL=tl.scrollLeft;tl.addEventListener('scroll',function(){WYTL=tl.scrollLeft},{passive:true})}
/* paralaksa: wycinanki z przodu idą za kursorem mocniej niż te z tyłu, a przy przewijaniu tło zostaje w tyle */
function wyDrift(){if(WYCALM||!WYB||!WYB.parentNode)return;var y=Math.max(0,Math.min(window.scrollY||0,WYSC+160));if(y!==WYP.sy){WYP.sy=y;WYB.firstChild.style.setProperty('--sy',y+'px')}}
function wyPar(now){WYP.q=0;if(WYCALM||!WYB||!WYB.parentNode)return;var k=now===1?1:.1;WYP.x+=(WYP.tx-WYP.x)*k;WYP.y+=(WYP.ty-WYP.y)*k;
  var st=WYB.firstChild.style;st.setProperty('--mx',WYP.x.toFixed(2)+'px');st.setProperty('--my',WYP.y.toFixed(2)+'px');
  if(Math.abs(WYP.tx-WYP.x)>.06||Math.abs(WYP.ty-WYP.y)>.06)WYP.q=requestAnimationFrame(wyPar)}
function wyScroll(){var y=window.scrollY||0,s=y>WYSC,o=y>6,H=document.documentElement;if(s!==wyScroll.s){wyScroll.s=s;H.classList.toggle('scrolled',s)}if(o!==wyScroll.o){wyScroll.o=o;H.classList.toggle('offtop',o)}wyDrift()}
function dress(still){var lead=$('.lead',app),t=document.body.getAttribute('data-t')||'m',mt=document.querySelector('meta[name="theme-color"]');WYB=null;WYSC=8;
  document.documentElement.classList.toggle('noband',!lead);
  if(mt)mt.setAttribute('content',(lead?WYBAND[t]:WYPAGE[t])||WYBAND.m);
  if(lead){var full=!lead.previousElementSibling&&!lead.classList.contains('bzh')&&!lead.classList.contains('wres');
    lead.classList.add(full?'pst':'pst-c');
    var b=document.createElement('div');b.className='wyc';b.setAttribute('aria-hidden','true');b.innerHTML='<div class="wyb"></div>';lead.insertBefore(b,lead.firstChild);WYB=b;wyFit(still)}
  wyTiles();wyScroll()}
window.addEventListener('scroll',wyScroll,{passive:true});
if(WYFINE&&!WYCALM)window.addEventListener('pointermove',function(e){if(!WYB||e.pointerType==='touch')return;var H=document.documentElement;WYP.tx=-(e.clientX/H.clientWidth-.5)*30;WYP.ty=-(e.clientY/H.clientHeight-.5)*20;if(!WYP.q)WYP.q=requestAnimationFrame(wyPar)},{passive:true});
window.addEventListener('resize',function(){clearTimeout(WYR);WYR=setTimeout(function(){wyFit(true);wyScroll()},140)});
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',function(){clearTimeout(wyCheck.t);wyCheck.t=setTimeout(wyCheck,60)});
