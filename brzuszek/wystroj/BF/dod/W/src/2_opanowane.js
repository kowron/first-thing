/* całe Wiaderko opanowane: zakwita paproć (kwiat paproci zdarza się raz), a z wiaderka wychodzą kwiaty; na stronie pytania – wstęgi pod gwiozdą opanowanego działu */
var WKW=[{x:-70,y:-12,s:.44,r:-12},{x:70,y:-10,s:.46,r:9},{x:-46,y:-25,s:.33,r:20},{x:47,y:-27,s:.34,r:-16},{x:-93,y:-27,s:.30,r:4},{x:95,y:-26,s:.31,r:-6}],WKM=[{x:86,y:-9,s:.38,r:9},{x:104,y:-28,s:.29,r:-6}];
function wJak(q,z){var n={},k;for(k in q)n[k]=q[k];for(k in z)n[k]=z[k];return n}
/* L – warstwy, o – ułożenie {k,x0}, vw – szerokość pola, ok(q) – czy kształt nie wchodzi na tekst */
function wKwit(sn,L,o,vw,ok){var N=[],D=Math.PI/180;L.forEach(function(q){
  if(q.k==='paproc'){var n=wJak(q,{k:'w_pkw',h:null}),X=o.x0+q.x*o.k,F=q.s*o.k,pr=(q.r>0?vw-X:X-(o.l||0)),z=(pr-5-24*F)/(200*F),r=z<1?Math.asin(Math.max(0,z))/D:90;
    /* kwiat nie może być ucięty krawędzią ekranu: łodyga staje bardziej pionowo, a gdy to nie wystarcza, zostaje zwykły liść */
    if(Math.abs(q.r)>r)n.r=q.r>0?r:-r;N.push(r>22&&(sn!=='mp'||q.r<0)&&ok(n)?n:o.l?wJak(q,{s:Math.min(q.s,pr/(190*o.k*Math.abs(Math.sin(q.r*D))))}):q);return}
  if(q.k==='fill')(sn==='mp'?WKW.filter(function(w){return w.x<0}).concat(WKM):WKW).forEach(function(w,j){var n=wJak(w,{k:'w_kw',a:1.2,T:7+j,d:.4});if(ok(n))N.push(n)});N.push(q)});return N}
var wyLay0=wyLay;wyLay=function(sn,lead,vw){var o=wyLay0(sn,lead,vw),W=null,L,C={},i,q,ph=vw<700,m=ph?5:14,G=null;
  function pola(){return G=G||wyInk(lead).map(function(r){return [r[0]-m,r[1]-m*.6,r[2]+m,r[3]+m*.6]})}
  function wolne(q){return !WY.clash([q],o,pola())}
  /* bardzo długi tytuł: lepsza mała gwiozda nad tekstem niż duża, przygaszona pod nim */
  if(o.mut){for(i=0;i<16;i++){q=o.k*.31*Math.pow(.96,i);q={k:q,x0:vw-(o.C.pr||0)-o.C.r*q,y0:o.y0+o.C.top*(o.k-q),C:o.C,cut:o.cut};if(!WY.clash(o.C.L,q,pola()))return q}return o}
  if(sn==='pyt'){W=(WY.S.pyt.w||[]).filter(wolne);if(!W.length)return o;L=W.concat(o.C.L)}
  else if((sn==='pok'||sn==='mp')&&wyProg(sn).fill===1)L=wKwit(sn,o.C.L,o,vw,wolne);
  else return o;
  for(i in o.C)C[i]=o.C[i];C.L=L;o.C=C;return o};
/* ---------- nagroda za cały dział: gwiozda rozkłada się na środku ekranu, robi obrót i rozwija wstęgi; za całe Wiaderko: dyplom ---------- */
function wCaly(q){return BZD.q.every(function(x){return x.cat!==q.cat||BZ.u[x.id]})}
function wCaleW(sys){return bzPool(sys).every(function(x){return BZ.u[x.id]})}
nagroda=(function(zwykla){return function(q){var sys=bzSysOf(q),dz=wCaly(q),al=dz&&wCaleW(sys);nagroda.w=dz;NAGO[q.cat]=NAGO[q.cat]||NAGO.przewod;if(!zwykla(q))return false;if(!dz)return true;
  var e=$$('.nag').pop(),t=/pal-(\w)/.exec(e.className)[1],W=innerWidth,H=innerHeight,z=Math.min(1.5,(W-34)/262,(H-150)/420),h='';
  if(al)setTimeout(function(){if(view==='bazum'&&BZ.last===q.id)wDyp(sys)},RM?500:2250);
  else{clearTimeout(nagroda.t);nagroda.t=setTimeout(function(){wZdejmij(e)},RM?3200:4900)}
  [[-40,60,16,.58],[40,60,-16,.58],[0,66,0,.68]].forEach(function(w,i){var u=.118*w[3];h+='<i style="left:'+w[0]*1.18+'px;top:'+w[1]*1.18+'px;rotate:'+w[2]+'deg;--i:'+i+'">'+WY.svg('w_wst',{t:t,sh:.9,st:'left:'+(-296*u).toFixed(1)+'px;top:'+(-90*u).toFixed(1)+'px;width:'+(592*u).toFixed(1)+'px;height:'+(2255*u).toFixed(1)+'px'})+'</i>'});
  e.classList.add('w-cd');if(al)e.classList.add('w-al');e.style.left='50%';e.style.top=Math.round(Math.max(140*z,(H-60-405*z)/2+127*z))+'px';e.style.scale=z;
  $('.nk',e).insertAdjacentHTML('afterbegin','<div class="w-ws">'+h+'</div>');e.insertAdjacentHTML('afterbegin','<div class="w-bl"></div>');$('.lb span',e).textContent='umiem cały dział';
  return true}})(nagroda);
function wZdejmij(e){if(e&&e.parentNode)e.parentNode.removeChild(e)}
/* dyplom: cały ekran, plakat w pełnym rozkwicie; zamyka go dotknięcie, krzyżyk albo Esc */
function wDyp(sys){if($('.w-dyp'))return;
  var mp=sys==='mp',t=mp?'w':'m',W,H,Q=bzPool(sys),n=Q.length,d=0,S=BZSYS.filter(function(x){return x.id===sys})[0],e=document.createElement('div'),po=document.activeElement;
  Q.forEach(function(q){d=Math.max(d,+BZ.u[q.id]||0)});WY.need(t);
  e.className='w-dyp pal-'+t;e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-labelledby','wdyp');e.setAttribute('data-t',t);
  e.innerHTML='<div class="w-dr"></div><div class="w-ds" aria-hidden="true"></div><div class="w-dt"><h2 id="wdyp">Umiem całe wiaderko</h2>'+(S?'<em>'+esc(S.name)+'</em>':'')+'<b class="w-dw"><span>'+n+' z '+n+' '+pl(n,'pytania','pytań','pytań')+'</span></b><small>'+MARK+esc(CFG.name)+(d>1e12?'<i>'+new Date(d).toLocaleDateString('pl-PL',{day:'numeric',month:'long',year:'numeric'})+'</i>':'')+'</small></div><button class="w-dx" type="button" aria-label="Zamknij">'+I.x+'</button>';
  document.body.appendChild(e);
  function rys(){W=document.documentElement.clientWidth;H=innerHeight;var lz=H<540&&W>H*1.25,ph=!lz&&W<700,T;e.classList.toggle('w-lz',lz);T=$('.w-dt',e);
    var C=WY.S[sys][!mp&&W<700?'t':'k'],up=parseFloat(getComputedStyle($('.w-dr',e)).top)+18,x1=lz?20:0,x2=lz?W*.53:W,y2=lz?H-30:T.offsetTop-(ph?12:16),hw=mp?(ph?314:330):C===WY.S.pok.t?206:330,ha=C.bot-C.top+(mp?ph?10:34:16),
      k=Math.min((x2-x1-(ph?12:80))/(2*hw),(y2-up)/ha,1.4),x0=(x1+x2)/2+(mp?28*k:0),y0=y2-C.bot*k-(y2-up-ha*k)*.36,L=wKwit(sys,C.L,{k:k,x0:x0,l:x1+30},x2-30,function(){return true});
    $('.w-ds',e).innerHTML=WY.scene(L,{k:k,x0:x0,y0:y0,t:t,sun:{n:n,st:Q.map(function(){return 'k'})},fill:1,lite:ph})}
  rys();function inny(){if(document.documentElement.clientWidth!==W||Math.abs(innerHeight-H)>90){e.classList.add('stoi');rys()}}
  function koniec(){document.removeEventListener('keydown',kl,true);window.removeEventListener('hashchange',koniec);window.removeEventListener('resize',inny);app.inert=topEl.inert=false;e.classList.add('out');setTimeout(function(){wZdejmij(e)},RM?0:240);try{if(po&&po.focus)po.focus({preventScroll:true})}catch(x){}}
  function kl(ev){if(ev.key==='Escape'||ev.key==='Tab'){ev.preventDefault();if(ev.key==='Escape')koniec()}}
  e.addEventListener('click',koniec);document.addEventListener('keydown',kl,true);window.addEventListener('hashchange',koniec);window.addEventListener('resize',inny);
  app.inert=topEl.inert=true;$('.w-dx',e).focus({preventScroll:true})}
document.addEventListener('click',function(ev){if(ev.target.closest&&ev.target.closest('[data-w="dyp"]'))wDyp(BZS)});
