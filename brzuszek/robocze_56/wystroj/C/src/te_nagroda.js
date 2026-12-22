/* ---------- nagroda: zza paska przycisków rozkłada się papierowa rozeta, a z niej wstaje narząd z tego pytania ----------
   etap 1 = „Przerobione” (pół rozety w bursztynie, narząd tylko wygląda), etap 2 = „Umiem” (cała rozeta, narząd w pełnym świetle).
   Trwa ok. 2 s, niczego nie blokuje (pointer-events:none), znika sama; przy ograniczonym ruchu nie pokazuje się wcale.
   Rysuje się wcześniej, w wolnych chwilach po otwarciu pytania (nagGotuj), więc po dotknięciu przycisku rusza od razu. */
var NAG=null;
function nagZrob(q,etap,sync){var bar=$('.bzact');if(!bar||!q||!etap||WYCALM)return null;
  var ph=getComputedStyle(bar).position==='fixed',r=(ph?$('.bzn',bar):bar).getBoundingClientRect(),vw=document.documentElement.clientWidth,t=wyT(),pal=tePal(t),id=wyMotyw(q),d=TE.O[id]||TE.O.zoladek,pe=etap===2,key=[q.id,etap,t,Math.round(r.width),ph?1:0].join('|');
  if(NAG&&NAG.key===key){if(sync)while(NAG.zad.length)NAG.zad.shift()(0);return NAG}if(NAG){NAG.dead=1;NAG=null}
  var N=NAG={key:key,zad:[],pe:pe},R=Math.min(ph?vw*.40:172,190)*(pe?1:.74),W=R*2+40,H=R*1.5+30,k=Math.min(TE.DPR,2),e=N.e=TE.el('te-nag '+(pe?'te-n2':'te-n1')),cx=W/2,cy=H,B=TE.hex('#eeae1f'),B2=TE.hex('#fdf0c6');
  e.setAttribute('aria-hidden','true');e.style.width=W+'px';e.style.height=H+'px';N.ust=function(){var r=(ph?$('.bzn',$('.bzact')):$('.bzact')).getBoundingClientRect();e.style.left=(r.left+r.width/2-W/2)+'px';e.style.top=(r.top-H+(ph?22:14))+'px'};
  function zl(f){N.zad.push(f)}
  function fan(R2,n,a0,a1,c,dl){e.appendChild(new TE.Wachlarz({zl:zl,x:cx,y:cy,r:R2,n:n,a0:a0,a1:a1,pal:pal,k:k,c:c,dl:dl,st:9}).root)}
  if(pe){fan(R,11,181,359,function(i){return i%2?['2>3:.55','2>3:.2']:['3>4:.35','3']},0);fan(R*.76,9,181,359,function(i){return i%2?['6','6>4:.55']:['5>6:.3','5>3:.18']},90)}
  else fan(R,6,181,300,function(i){return i%2?[TE.mix(B,B2,.55),TE.mix(B,B2,.2)]:[TE.mix(B,B2,.2),B]},0);
  zl(function(dl){var z=(pe?R*1.16:R*.92)/Math.max(d.w*.9,d.h),L=TE.plany(id,Math.max(d.w,d.h)*z,pal,k,dl);if(!L)return false;var o=TE.el('te-nag-o',e);
    o.style.cssText='left:'+(cx-d.w*z/2-L[0].pad)+'px;top:'+(cy-d.h*z-L[0].pad-(pe?R*.10:-R*.30))+'px;width:'+L[0].cw+'px;height:'+L[0].ch+'px';
    L.forEach(function(c,i){var v=TE.el('te-pv te-pl'+i,o);c.className='te-k';v.appendChild(c)});if(N.konf)e.appendChild(N.konf)});
  /* konfetti: krążki wycięte dziurkaczem */
  if(pe){var C=['var(--w5)','#fffdf3','var(--w3)','var(--w4)'],h='',i,a,s;for(i=0;i<18;i++){a=(196+i*8.7+(i*37%7))*Math.PI/180;s=R*(.95+(i*53%40)/100);h+='<i style="--x:'+(Math.cos(a)*s).toFixed(0)+'px;--y:'+(Math.sin(a)*s*1.12).toFixed(0)+'px;--z:'+(7+(i*29%5))+'px;--k:'+C[i%4]+';--r:'+(i%2?-1:1)*(200+i*31)+'deg;--d:'+(430+i*47%160)+'ms"></i>'}
    N.konf=TE.el('te-konf');N.konf.style.cssText='left:'+cx+'px;top:'+(cy-R*.35)+'px';N.konf.innerHTML=h}
  if(sync)while(N.zad.length)N.zad.shift()(0);
  else TE.zlec(N,function(dl){do{if(!N.zad.length)return true;if(N.zad[0](dl)===false)return false;N.zad.shift()}while(performance.now()<dl);return !N.zad.length},2);
  return N}
/* po otwarciu pytania: przygotuj to, co pokaże następne dotknięcie przycisku */
function nagGotuj(q){if(WYCALM||!q)return;var s=bzSt(q.id);try{nagZrob(q,s==='n'?1:s==='m'&&BZJ!==q.id?2:0)}catch(e){}}
function teNagroda(q,etap,po){try{var N=nagZrob(q,etap,true);if(!N)return false;NAG=null;$$('.te-nag').forEach(function(x){x.remove()});N.ust();document.body.appendChild(N.e);
    setTimeout(function(){N.e.classList.add('te-zam')},N.pe?1750:1050);setTimeout(function(){N.e.remove();if(po)po();if(view==='bazum'&&BZV==='q')nagGotuj(BZQ[BZ.last])},N.pe?2160:1440);return true}
  catch(x){return false}}
