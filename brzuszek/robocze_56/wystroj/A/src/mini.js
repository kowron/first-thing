/* ---------- spis treści: przy każdym rozdziale okaz; za okazem wschodzi słońce (tyle, ile już powtórzone), na końcu rozkwita kwiat.
   Rozdział bez okazu ma pąk. Okazy wyrastają dopiero, gdy wiersz zbliża się do ekranu, więc lista otwiera się od razu. ---------- */
var ZIMINI={'jama-ustna':'luk-zebowy','narzady-meskie':'wisnie'};
function ntMini(x,pc){return '<span class="mi" aria-hidden="true" data-o="'+(ZIMINI[x.id]||x.id)+'" data-p="'+pc+'"></span>'}
function ntMiniW(e){var n=e.getAttribute('data-o'),pc=+e.getAttribute('data-p'),w=document.documentElement.clientWidth>=1040,W=w?92:58,H=w?90:62,p=!ZI[n];if(e.firstChild)return;if(p)e.classList.add('pk');
  e.innerHTML=(pc?'<i class="sl" style="--p:'+(.42+.58*Math.sqrt(pc/100)).toFixed(3)+'"></i>':'')+(p?zFit('pak',W*.62,H*.62,0):zFit(n,W,H,1))+(pc>=100?zSvg('kwiatek',w?34:24,0,'kw'):'')}
function ntMiniGo(){var L=$$('.ntchr .mi',app),io;if(!('IntersectionObserver' in window)){L.forEach(ntMiniW);return}
  io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){ntMiniW(x.target);io.unobserve(x.target)}})},{rootMargin:'420px 0px'});L.forEach(function(e){io.observe(e)})}
