/* ---------- nagroda „Przerobione → Umiem”: papier złożony w harmonijkę rozkłada się w gwiozdę działu. Jedna fałda = jedno pytanie;
   płatek tego pytania był bursztynowy (do powtórki), a teraz zostaje nacięty. Sam CSS (transform, opacity); przy ograniczonym ruchu – nieruchoma gwiozda. ---------- */
var NAGO={ustna:['m_zab',0,-18,.54],przewod:['zoladek',-9,-7,.62],watroba:['watroba',3,0,.56],otrzewna:['petle',1,-8,.80],'naczynia-pok':['zolc',-3,-4,.56],nerka:['nerka',5,0,.66],meskie:['pisanka_j',3,1,.90],zenskie:['macica',4,-14,.36,-14],miednica:['macica',4,-14,.36,-14]};
function nagroda(q){var bt=$('.bzact .bzu'),M=NAGO[q.cat];if(!bt||!M)return false;$$('.nag').forEach(function(x){x.remove()});
  var C=bzOrdQs(BZD.q.filter(function(x){return x.cat===q.cat})),n=C.length,me=C.indexOf(q),kn=C.filter(function(x){return BZ.u[x.id]}).length,t=document.body.getAttribute('data-t')||'m',e=document.createElement('div');
  WY.need(t);
  var R=100,g=n<10?Math.max(2,Math.round(15/n)):1,st=2*Math.PI/n,w=Math.min(2*Math.PI*R*.93/(n*g),R*.42),r1=R*.78,rd=R*.885,o={t:t,sh:.9},U=-Math.PI/2,h='',i,j;
  function pl(s){var P='',H='';for(j=0;j<g;j++){var a=U-st/2+st*(j+.5)/g;P+=WY.pol(WY.petal(r1,R+(s==='k'?4:0),w*.95),a);if(s!=='n')H+=WY.pol(WY.dropP(r1+(R-r1)*(s==='k'?.34:.44),R-(R-r1)*(s==='k'?.06:.16),w*(s==='k'?.38:.27)),a)}return WY.layer(s==='k'?2:s==='m'?'g':5,WY.exp(P+H),o,1)}
  var hs=st/2+.006,pc=function(a,r){return (r*Math.cos(a)*10).toFixed(0)+' '+(r*Math.sin(a)*10).toFixed(0)},
    kl='M0 0L'+pc(U-hs,rd)+'A'+rd*10+' '+rd*10+' 0 0 1 '+pc(U+hs,rd)+'z'+WY.exp('O'+pc(U,rd*.905)+' '+Math.max(9,Math.min(20,w*1.1)).toFixed(0)),vw=Math.max(R*Math.sin(Math.min(hs,1.5))+14,20)*10,V=[-vw,-1080,2*vw,1100].map(Math.round);
  function sv(x,c){return '<svg class="'+(c||'')+'" viewBox="'+V.join(' ')+'" style="left:'+(V[0]/10*1.18)+'px;top:'+(V[1]/10*1.18)+'px;width:'+(V[2]/10*1.18)+'px;height:'+(V[3]/10*1.18)+'px">'+x+'</svg>'}
  for(i=0;i<n;i++){var s=i===me?'m':(BZ.u[C[i].id]?'k':BZ.p[C[i].id]?'m':'n');
    h+='<i class="fa'+(i===me?' me':'')+'" style="--a:'+(i*360/n).toFixed(2)+'deg">'+sv(pl(s),'pt')+(i===me?sv(pl('k'),'nw'):'')+sv('<path class="yp" d="'+kl+'" style="fill:url(#yg-'+t+'5)"/>')+'</i>'}
  /* środek: jasny papier z koronką, na nim narząd działu otwierany jak kartka złożona na pół */
  var K='',m=30;for(i=0;i<m;i++)K+='O'+Math.round(570*Math.cos(i/m*2*Math.PI))+' '+Math.round(570*Math.sin(i/m*2*Math.PI))+' 62';
  var kr='';for(i=0;i<m;i++)kr+='O'+Math.round(585*Math.cos(i/m*2*Math.PI))+' '+Math.round(585*Math.sin(i/m*2*Math.PI))+' 17';
  var P=WY.P[M[0]],tr='translate('+M[1]*10+' '+M[2]*10+') rotate('+(M[4]||0)+') scale('+M[3]+')',bd='<g transform="'+tr+'">'+WY.inner(P,{t:t,sh:.55/M[3]})+'</g>',z=1.18/10;
  function pol2(c,x,wd){return '<svg class="hf '+c+'" viewBox="'+x+' -900 '+wd+' 1800" style="left:'+(x*z)+'px;top:'+(-900*z)+'px;width:'+(wd*z)+'px;height:'+(1800*z)+'px">'+bd+'</svg>'}
  var sr='<div class="srd"><svg viewBox="-660 -660 1320 1320" style="left:'+(-660*z)+'px;top:'+(-660*z)+'px;width:'+(1320*z)+'px;height:'+(1320*z)+'px">'+WY.layer(1,WY.exp(K)+WY.exp('O0 0 580').replace(/z$/,'z'),{t:t,sh:.8},1)+WY.layer(4,WY.exp('O0 0 545'),{t:t,sh:.5},0)+'<path d="'+WY.exp(kr)+'" style="fill:var(--p5)"/></svg>'+pol2('l',-900,900)+pol2('r',0,900)+'</div>';
  /* ścinki z nacięcia */
  var a=(me*360/n-90)*Math.PI/180,sc='';for(i=0;i<11;i++){var b=a+(i-5)*.23,d=34+(i*29%46);sc+='<i class="sk" style="left:'+(Math.cos(a)*108).toFixed(0)+'px;top:'+(Math.sin(a)*108).toFixed(0)+'px;--k:var(--p'+['g',5,2,3,'g',2][i%6]+');--x:'+(Math.cos(b)*d).toFixed(0)+'px;--y:'+(Math.sin(b)*d+26).toFixed(0)+'px;--o:'+((i%2?-1:1)*(120+i*37))+'deg;--z:'+(6+i*5%7)+'px"></i>'}
  var r=bt.getBoundingClientRect(),fx=getComputedStyle($('.bzact')).position==='fixed',top=(fx?$('.bzact .bzn').getBoundingClientRect().top:r.top)-146,cx=Math.max(136,Math.min(innerWidth-136,r.left+r.width/2));
  e.className='nag pal-'+t;e.setAttribute('aria-hidden','true');e.style.left=cx+'px';e.style.top=Math.max(150,top)+'px';
  e.innerHTML='<div class="nk"><div class="wa">'+h+'</div>'+sr+sc+'<b class="lb"><span>umiem '+kn+' z '+n+'</span></b></div>';
  document.body.appendChild(e);nagroda.t=setTimeout(function(){e.remove()},RM?1700:2750);return true}
window.addEventListener('hashchange',function(){$$('.nag').forEach(function(x){x.remove()})});
