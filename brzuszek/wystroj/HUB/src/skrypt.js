{
// Działy w kolejności zaliczeń. Nowy dział = nowy wpis tutaj (+ opcjonalnie <template id="art-ID"> z ilustracją).
// c – kolor tablicy i paska, l – jasny kolor działu, dk – ciemny kolor działu.
@@DZIALY@@
const HOME='Ciałko';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);
const grid=$('grid'),hub=$('hub'),view=$('view'),fr=$('fr'),bar=$('bar'),load=$('load'),bt=$('bt');
const ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

grid.innerHTML=D.map((x,i)=>'<li style="--e:'+(.55+i*.1).toFixed(2)+'s"><a class="card" href="#'+esc(x.id)+'" data-id="'+esc(x.id)+'" style="--c:'+esc(x.c)+';--l:'+esc(x.l)+';--dk:'+esc(x.dk)+'">'+
  '<span class="art" data-art="'+esc(x.id)+'" aria-hidden="true"></span>'+
  '<span class="top"><span class="no" aria-hidden="true">'+(i+1)+'</span><i class="lat" lang="la">'+esc(x.lat)+'</i><span class="go" aria-hidden="true">'+ARROW+'</span></span>'+
  '<span class="n">'+esc(x.n)+'</span>'+
  '<span class="d">'+esc(x.d)+'</span>'+
  '<span class="k">'+x.k.map(t=>'<span>'+esc(t)+'</span>').join('')+'</span>'+
'<i class="noc" aria-hidden="true"></i></a><span class="cap" aria-hidden="true"></span></li>').join('');
for(const el of grid.querySelectorAll('.art')){const t=$('art-'+el.dataset.art);if(t)el.append(t.content.cloneNode(true))}

@@JEZYK_I_TRASY@@
}
