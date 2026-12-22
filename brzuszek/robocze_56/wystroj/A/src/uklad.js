/* plakat sam pilnuje, żeby wycinanki nie wchodziły pod litery (inny tytuł, język, szerokość ekranu): sprawdza sylwetki we wszystkich
   wychyleniach i – tylko gdy trzeba – odsuwa tekst w dół (telefon) albo zmniejsza scenę; w ostateczności ścisza ją do tonu pasa */
var WYF=null,WYFK=[1,.92,.84,.76,.68,.6,.52,.44],WYFD=[0,16,32,48,64];
function wyPlan(lead,box,cur,ph,push){try{
  var br=box.getBoundingClientRect(),ink=[],rg=document.createRange(),D=Math.PI/180,t,i,q,ty,ps=[],el=box.children;
  function words(root,skip,mv){var tw=document.createTreeWalker(root,4,null);while((t=tw.nextNode())){var pe=t.parentNode;if(!/\S/.test(t.nodeValue)||!pe||!pe.closest||pe.closest(skip))continue;ty=0;
    if(mv){while(pe.parentNode!==root)pe=pe.parentNode;if(pe.wyT!==wyPlan.n){pe.wyT=wyPlan.n;ty=/matrix\(([^)]+)\)/.exec(getComputedStyle(pe).transform);pe.wyY=ty?parseFloat(ty[1].split(',')[5])||0:0}ty=pe.wyY+cur.d}
    rg.selectNodeContents(t);var rs=rg.getClientRects();for(i=0;i<rs.length;i++){q=rs[i];if(q.width>1&&q.height>1)ink.push([q.left,q.top-ty,q.right,q.bottom-ty,mv])}}}
  words(lead,'.wyc,.tiles,svg',1);$$('.seg,.bzsw,.goback',lead).forEach(function(e){q=e.getBoundingClientRect();if(q.width)ink.push([q.left,q.top-cur.d,q.right,q.bottom-cur.d,1])});
  var gb=lead.previousElementSibling;if(gb)words(gb,'svg',0);var bw=$('.top .brand .bw');if(bw&&ph)words(bw,'svg',0);
  wyPlan.ink=ink;if(!ink.length)return {k:1,d:0,cmp:false};
  for(i=0;i<el.length;i++){var p=el[i];if(p.classList.contains('k-disk'))continue;
    var st=p.style,L=parseFloat(st.left),T=parseFloat(st.top),W=parseFloat(st.width),H=parseFloat(st.height),to=st.transformOrigin.split(' '),ox=L+W*parseFloat(to[0])/100,oy=T+H*parseFloat(to[1])/100,
      r=(parseFloat(st.getPropertyValue('--r'))||0)*D,a=(parseFloat(st.getPropertyValue('--a'))||0)*D,X=[],Y=[],far=0;
    [[L,T],[L+W,T],[L,T+H],[L+W,T+H]].forEach(function(c){var dx=c[0]-ox,dy=c[1]-oy;X.push(ox+dx*Math.cos(r)-dy*Math.sin(r));Y.push(oy+dx*Math.sin(r)+dy*Math.cos(r));far=Math.max(far,Math.sqrt(dx*dx+dy*dy))});
    far*=Math.sin(a);var vb=p.viewBox.baseVal;ps.push({el:p,L:L,T:T,W:W,H:H,ox:ox,oy:oy,A:a?[r,r+a,r-a]:[r],x0:Math.min.apply(0,X)-far,x1:Math.max.apply(0,X)+far,y0:Math.min.apply(0,Y)-far,y1:Math.max.apply(0,Y)+far,
      m:5+(WYFINE&&!WYCALM?8*(parseFloat(st.getPropertyValue('--d'))||0):0),s:p.querySelector('.sil'),fl:p.classList.contains('fl'),vx:vb.x,vy:vb.y,k:vb.width/W,pt:p.createSVGPoint()})}
  function on(P,x,y){var dx=x-P.ox,dy=y-P.oy,n,c,s,px,py;if(!P.s)return false;
    for(n=0;n<P.A.length;n++){c=Math.cos(P.A[n]);s=Math.sin(P.A[n]);px=dx*c+dy*s+P.ox-P.L;py=dy*c-dx*s+P.oy-P.T;if(px<0||py<0||px>P.W||py>P.H)continue;
      P.pt.x=P.vx+(P.fl?P.W-px:px)*P.k;P.pt.y=P.vy+py*P.k;if(P.s.isPointInFill(P.pt))return true}
    return false}
  /* k – skala sceny (wokół zaczepienia), d – odsunięcie tekstu; rachunek w układzie bieżącego rysunku (g przelicza ekran na ten układ) */
  function hit(k,d){var g=cur.k/k,step=4*g,j,n,P,I,m,x0,x1,y0,y1,x,y,e;
    for(j=0;j<ps.length;j++){P=ps[j];m=P.m;for(n=0;n<ink.length;n++){I=ink[n];e=I[4]?d:0;
      x0=Math.max((I[0]-m-br.left)*g,P.x0);x1=Math.min((I[2]+m-br.left)*g,P.x1);y0=Math.max((I[1]+e-m-br.top)*g,P.y0);y1=Math.min((I[3]+e+m-br.top)*g,P.y1);if(x0>x1||y0>y1)continue;
      for(y=y0;;y+=step){if(y>y1)y=y1;for(x=x0;;x+=step){if(x>x1)x=x1;if(on(P,x,y))return true;if(x>=x1)break}if(y>=y1)break}}}
    return false}
  var C=[];(push?WYFD:[0]).forEach(function(d){WYFK.forEach(function(k){C.push([d/16+(1-k)*14.01,k,d])})});C.sort(function(u,v){return u[0]-v[0]});
  for(i=0;i<C.length;i++)if(!hit(C[i][1],C[i][2]))return {k:C[i][1],d:C[i][2],cmp:false};
  return {k:WYFK[WYFK.length-1],d:0,cmp:true}}catch(e){return null}}
wyPlan.n=0;
/* ile już zrobione (0–1): od tego zależy, co w scenie rozkwitło i jak pełne jest wiaderko */
function wyProg(){try{if(view==='bazum'){var P=bzPool(BZS);return P.length?P.filter(function(q){return BZ.u[q.id]}).length/P.length:0}
  if(view==='notes'){var c=ntCur(),w=0,wo=0;(c?[c]:NTD.ch).forEach(function(x){x.secs.forEach(function(s){var t=ntSt(x,s);w+=t.w;wo+=t.wo})});return w?wo/w:0}
  if(view==='home'){var k=curKind(),I2=kindItems(k),n=counts(I2);return I2.length?n.k/I2.length:0}}catch(e){}return 0}
/* tarcza słońca leży pod wycinankami, ale nigdy pod napisem: gdy brakuje miejsca, maleje albo znika */
function wySlonce(box,d){var q=box.getBoundingClientRect(),I=wyPlan.ink||[];$$('.k-disk',box).forEach(function(e){var st=e.style,W=parseFloat(st.width),L=parseFloat(st.left),T=parseFloat(st.top),R=W/2,cx=q.left+L+R,cy=q.top+T+R,m=1e4,k;
  I.forEach(function(r){var dy=r[4]?d:0,x=Math.max(r[0]-cx,0,cx-r[2]),y=Math.max(r[1]+dy-cy,0,cy-r[3]-dy);m=Math.min(m,Math.sqrt(x*x+y*y))});
  k=(m-5)/(R*1.02);if(k>=1)return;if(k<.45){e.remove();return}st.width=st.height=zR(W*k)+'px';st.left=zR(L+R*(1-k))+'px';st.top=zR(T+R*(1-k))+'px'})}
/* co rośnie w tym nagłówku: scena o nazwie widoku albo zwykła scena z okazem rozdziału, działu, świata */
var WYO=null,WYWAS={};
function wySc(){var t=document.body.getAttribute('data-t')||'m',n;
  if(view==='bazum'&&BZV!=='q')return SCENY[BZS==='mp'?'bw':'b'];
  if(view==='notes')return SCENY[WYO?'r-'+WYO:'spis']||zProsta(ZIROZ[WYO]||WYO)||zProsta('galazka');
  n=view==='bazum'&&WYO?WYO:t;n=ZIKAT[n]||ZIKAT[t]||'zoladek';return SCENY['r-'+n]||zProsta(n)||SCENY.b}
function wyFit(still){var b=WYB;if(!b||!b.parentNode)return;
  var lead=b.parentNode,vw=document.documentElement.clientWidth,full=lead.classList.contains('pst'),box=b.firstChild,pr=wyProg();lead.style.paddingTop='';
  var r=lead.getBoundingClientRect(),ph=vw<700,Q=wySc(),S=Q[vw<(Q.tm||700)?'t':'k'],top=r.top+window.scrollY,H=top+r.height,s,x,y;
  b.style.left=(-r.left)+'px';b.style.width=vw+'px';b.style.top=(-top)+'px';b.style.setProperty('--lvl',pr.toFixed(3));
  if(S===Q.t){s=Math.max(.8,Math.min(ph?1.07:1.24,vw/390));x=vw;y=app.getBoundingClientRect().top+window.scrollY-7}
  else if(S.c){s=Math.max(.86,Math.min(1.15,vw/1280));x=Math.min(vw,Math.max(r.right,vw/2+564*s)+76*s);y=H}
  else{var tr=Math.min(r.left+r.width*.52,r.left+560),rw=Math.min(vw,r.right+90)-tr;s=Math.min(1.2,rw/S.w,(H-(vw<1040?112:48))/S.h);x=tr+rw/2-S.cx*s;y=H-S.yb*s}
  var kl=view+(view==='bazum'?BZV+BZS:'')+(WYO||''),was=WYWAS[kl];
  function put(k){box.style.left=x+'px';box.style.top=y+'px';ART.render(box,S.p,s*k,pr,was)}
  b.classList.remove('cmp');b.classList.toggle('still',!!still);b.style.setProperty('--ph',((WY0-Date.now())/1000).toFixed(2)+'s');
  put(1);wyPlan.n++;WYF=wyPlan(lead,box,{k:1,d:0},ph,ph&&full)||{k:1,d:0,cmp:false};
  if(WYF.d)lead.style.paddingTop=(parseFloat(getComputedStyle(lead).paddingTop)+WYF.d)+'px';if(WYF.k!==1)put(WYF.k);if(WYF.cmp)b.classList.add('cmp');wySlonce(box,WYF.d);
  WYWAS[kl]=pr;b.setAttribute('data-p',pr);WYF.H=lead.getBoundingClientRect().bottom+window.scrollY;b.setAttribute('data-k',WYF.k+'/'+WYF.d+(WYF.cmp?'/c':''));WYP.sy=-1;wyDrift();wyPar(1);
  WYSC=Math.max(8,lead.getBoundingClientRect().bottom+window.scrollY-74)}
/* po doczytaniu krojów pisma wiersze mogą się ułożyć inaczej – sprawdź jeszcze raz, a rysuj od nowa tylko przy innym wyniku */
function wyCheck(){var b=WYB;if(!b||!b.parentNode||!WYF)return;if(Math.abs(b.parentNode.getBoundingClientRect().bottom+window.scrollY-WYF.H)>1){wyFit(true);wyScroll();return}wyPlan.n++;var ph=document.documentElement.clientWidth<700,full=b.parentNode.classList.contains('pst');
  var p=wyPlan(b.parentNode,b.firstChild,WYF,ph,ph&&full);if(p&&(p.k!==WYF.k||p.d!==WYF.d||p.cmp!==WYF.cmp)){wyFit(true);wyScroll()}}
/* postęp zmienił się na tej samej stronie: rozkwita to, co właśnie dojrzało */
function wyWzrost(){var b=WYB;if(!b||!b.parentNode)return;var a=+b.getAttribute('data-p'),p=wyProg(),Q=wySc(),n=0;if(a===p)return;[Q.k,Q.t].forEach(function(S){S.p.forEach(function(c){var u=(c[7]||{}).u;if(u&&(a>=u)!==(p>=u))n=1})});if(n){wyFit(true);wyScroll()}else{b.style.setProperty('--lvl',p.toFixed(3));b.setAttribute('data-p',p)}}
/* poza ekranem ruch staje */
var WYIO=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('off',!e.isIntersecting)})}):null;
document.addEventListener('visibilitychange',function(){document.documentElement.classList.toggle('hid',document.hidden)});
