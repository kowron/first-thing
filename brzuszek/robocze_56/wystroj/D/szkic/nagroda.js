/* ---------- nagroda „Przerobione → Umiem”: dwa podejścia = dwie połówki narządu; druga domyka całość i wpada do wiaderka ---------- */
var NAGO={nerka:'ner',przewod:'zolk'};
function nagroda(q){if(RM)return false;var bar=$('.bzact');if(!bar)return false;$$('.nag').forEach(function(x){x.remove()});
  var ph=getComputedStyle(bar).position==='fixed',ref=ph?$('.bzn',bar):bar,r=ref.getBoundingClientRect(),o=NAGO[q.cat]||(bzSysOf(q)==='mp'?'ner':'zolk'),S=WW.P[o],b=S.b,
    H=134,s=H/(b[3]-b[1]),cx=o==='ner'?142:236,cy=(b[1]+b[3])/2,e=document.createElement('div'),D=S.d,K=WW.P.kub.d.o;
  function half(sd,ins){var id='ng'+sd+(ins?1:0),x0=sd==='a'?b[0]-20:cx-(ins?2:0),x1=sd==='a'?cx+(ins?2:.6):b[2]+20,deep=ins||sd==='b';
    var g=deep?'<path class="q5" d="'+D.o+'"/><path class="dp" d="'+(D.p||D.f)+'"/>'+(D.r?'<path class="q5" d="'+D.r+'"/>':''):'<path class="q2" d="'+D.o+'"/>';
    return '<div class="hf '+sd+'"><svg style="left:'+((b[0]-cx)*s)+'px;top:'+(-H/2)+'px;width:'+((b[2]-b[0])*s)+'px;height:'+H+'px" viewBox="'+b[0]+' '+b[1]+' '+(b[2]-b[0])+' '+(b[3]-b[1])+'"><clipPath id="'+id+'"><path d="M'+x0+','+(b[1]-20)+'H'+x1+'V'+(b[3]+20)+'H'+x0+'Z"/></clipPath>'
      +(ins?'':'<g clip-path="url(#'+id+')" transform="translate(6 11)"><path class="sh" d="'+D.o+'"/></g>')+'<g clip-path="url(#'+id+')">'+g+'</g></svg></div>'}
  var k=.43,kp=K.replace(/(-?[\d.]+)[ ,](-?[\d.]+)/g,function(m,x,y){return (100+x*k).toFixed(1)+','+(5+y*k).toFixed(1)}),sc='',C=['var(--w5)','var(--w2)','var(--w3)','var(--w4)','var(--w1)'],P=['polygon(0 20%,100% 0,60% 100%)','polygon(10% 0,100% 40%,0 100%)','ellipse(50% 24%)','polygon(0 0,100% 12%,88% 60%,6% 44%)'];
  for(var i=0;i<16;i++){var a=i/16*2*Math.PI+.2,d=74+(i*37%50);sc+='<i style="--z:'+(9+i*7%11)+'px;--k:'+C[i%5]+';--cp:'+P[i%4]+';--x:'+(Math.cos(a)*d*1.25).toFixed(0)+'px;--y:'+(Math.sin(a)*d+46).toFixed(0)+'px;--o:'+(i%2?-1:1)*(160+i*23)+'deg"></i>'}
  e.className='nag';e.setAttribute('aria-hidden','true');e.style.left=Math.max(6,Math.min(innerWidth-206,r.left+r.width/2-100))+'px';e.style.top=(r.top-300+(ph?26:0))+'px';
  e.innerHTML='<div class="dk"></div><div class="nk"><svg class="kb" viewBox="0 0 200 150"><path class="bl" d="M8,6C10,-92 190,-92 192,8"/></svg><div class="on">'+half('a')+half('b')+'</div><div class="sc">'+sc+'</div><svg class="kb" viewBox="0 0 200 150"><path d="'+kp+'"/></svg><div class="wn" style="-webkit-clip-path:path(\''+kp+'\');clip-path:path(\''+kp+'\')"><div class="on">'+half('a',1)+half('b',1)+'</div></div></div>';
  document.body.appendChild(e);setTimeout(function(){e.remove()},2500);return true}
