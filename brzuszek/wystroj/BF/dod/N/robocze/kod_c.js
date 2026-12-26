/* ---------- NOTATKI: zakończenie rozdziału, miniatury sąsiednich rozdziałów, cały rozdział powtórzony ----------
   Wpięte w notes() i ntPaint() przez dod/N/latki.py. Gwiozda na końcu i w nagłówku: jeden wycinek = jeden podrozdział. */
var nMn,nKon,nPo;
(function(){
  function stan(c){return c.secs.map(function(s){return ntSt(c,s).all?'k':'n'})}
  function gw(c){var st=stan(c);return nMi(c.id,{n:st.length,st:st,all:st.indexOf('n')<0})}
  /* miniatura w karcie „poprzedni / następny rozdział” (rysowana, gdy karta jest widoczna) */
  nMn=function(c){return ntMini(c,ntPct(c),1)||'<span class="mi" aria-hidden="true"></span>'};
  /* koniec rozdziału stoi od razu (miejsce i podpis), rysunek dochodzi, gdy tekst już jest na ekranie */
  nKon=function(c){nPo.b=stan(c).indexOf('n')<0?null:c.id;setTimeout(function(){rys(c)},350);
    return '<div class="n-kon" data-k="'+c.id+'"><span class="n-ga a" aria-hidden="true"></span><span class="n-ga b" aria-hidden="true"></span><span class="mi" aria-hidden="true"></span><p class="ntt-n">'+ntCnt(c)+'</p></div>'};
  function rys(c){var k=$('.n-kon[data-k="'+c.id+'"]',app),m=k&&$('.mi',k),g;if(!m)return;
    if(!m.firstChild){g=WY.svg('paproc',{t:'m',rc:{3:4},lite:1,pad:20});$$('.n-ga',k).forEach(function(e){e.innerHTML=g})}
    m.className='mi'+(stan(c).indexOf('n')<0?' n-go':'');m.innerHTML=gw(c);$('.ntt-n',k).innerHTML=ntCnt(c)}
  /* po zaznaczeniu „powtórzone”: winieta podrozdziału, gwiozda w nagłówku i na końcu; ostatni podrozdział – nagroda */
  nPo=function(c,only){var all=stan(c).indexOf('n')<0,e,q,P;rys(c);
    if(WYL&&WYB&&(e=$('.w-sun',WYB))&&(q=WYL.C.L.filter(function(x){return x.k==='sun'})[0])){P=wyProg(WYL.sn).sun;e.innerHTML=WY.sun({n:P.n,st:P.st,R:q.R,t:'m',sh:1.2*Math.min(1.5,.62/(Math.sqrt(WYL.k)+.12)),lite:document.documentElement.clientWidth<700})}
    if(!only)return;e=document.getElementById('nt-'+only);if(e&&e.classList.contains('rd'))e.classList.add('n-now');
    if(all&&nPo.b===c.id)nagr(c);nPo.b=all?null:c.id};
  function nagr(c){$$('.nag').forEach(function(x){x.remove()});var e=document.createElement('div');WY.need('m');e.className='nag n-nag pal-m';e.setAttribute('aria-hidden','true');
    e.style.left='50%';e.style.top=Math.max(170,innerHeight-300)+'px';e.innerHTML='<div class="nk"><span class="mi n-go">'+gw(c)+'</span><b class="lb"><span>rozdział powtórzony</span></b></div>';
    document.body.appendChild(e);setTimeout(function(){e.remove()},RM?1700:2750)}
})();
