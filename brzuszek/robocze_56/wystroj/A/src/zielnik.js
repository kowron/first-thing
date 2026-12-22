/* ---------- WYSTRÓJ „Zielnik narządów” ----------
   ZI = okazy: wycinanki narysowane arkusz po arkuszu (warsztat: wystroj/A/rys/okazy.py). Zapis okazu:
     v:[x,y,szer,wys] · a:[x,y] kotwica (skąd rośnie i wokół czego się kołysze) · h: zgrubna sylwetka · g: ruchome części {cx,cy,a,t}
     l: arkusze od spodu [kolor, wysokość 0–3, ścieżka, {s: nacięcia ×7, t: drobne nacięcia ×7, o: dziurki ×3, g: część, f: drobiazg}]
   Kolory arkuszy: 1–5 = --w1…--w5 świata, 6 = krem, a = 1+2, b = 2+3, c = 3+4, d = 4+krem, e = 5+2, f = 5+krem, k = najciemniejszy, h/s = rozjaśnienie/przyciemnienie połówki. */
var ZI=/*ZI>*/{}/*<ZI*/;
var ZID=0,ZX={};
function zR(n){return Math.round(n*10)/10}
/* nacięcia (oczka z dwóch łuków) i dziurki dopisywane do ścieżki arkusza: prawdziwe otwory, widać przez nie warstwę niżej */
function zHoles(s,m){var d='',i;if(s)for(i=0;i<s.length;i+=7){var x=s[i],y=s[i+1],cx=x+s[i+2],cy=y+s[i+3],a=s[i+4],b=s[i+5],L=Math.sqrt(a*a+b*b)||1,p=Math.round(-b/L*s[i+6]*m),q=Math.round(a/L*s[i+6]*m);
    d+='M'+x+' '+y+'Q'+(cx+p)+' '+(cy+q)+' '+(x+a)+' '+(y+b)+'Q'+(cx-p)+' '+(cy-q)+' '+x+' '+y+'z'}return d}
function zDots(o,m){var d='',i;if(o)for(i=0;i<o.length;i+=3){var r=Math.round(o[i+2]*m);d+='M'+(o[i]-r)+' '+o[i+1]+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0z'}return d}
/* arkusz: miękki cień, cień przy krawędzi, jasny brzeg (grubość papieru), papier, światło i ziarno. u = jednostek rysunku na 1 px ekranu,
   lod: 0 – ikonka (bez drobiazgów, grubsze nacięcia), 1 – mała, 2 – plakat; fx = −1 przy lustrzanym odbiciu (światło zawsze z lewej u góry) */
function zSheet(a,u,lod,map,fx){var k=a[3]||{},c=a[0],z=a[1],D=a[2]+zHoles(k.s,lod<1?1.45:1)+(lod<1?'':zHoles(k.t,1))+zDots(k.o,lod<1?1.25:1),id='z'+(++ZID),h='',s='<use href="#'+id+'" ';if(map&&map[c])c=map[c];
  if(z){var p=(z>2?2.6:z>1?1.7:1)*u*(lod<1?.8:1);
    if(lod>0)h+=s+'class="za" transform="translate('+zR(p*fx)+' '+zR(2*p)+')" style="stroke-width:'+zR(2.6*p)+'"/>';
    h+=s+'class="zc" transform="translate('+zR(.5*p*fx)+' '+zR(.95*p)+')"/>'}
  h+='<g class="q'+c+'">'+(z?s+'class="zr" transform="translate('+zR(-.45*u*fx)+' '+zR(-.6*u)+')"/>':'')+'<path id="'+id+'" fill-rule="evenodd" d="'+D+'"/></g>';
  if(lod>1&&z&&a[2]&&a[2].length>150)h+=s+'fill="url(#zlg)"/>';
  return h}
function zInner(o,u,lod,map,fx){var h='',g=null,pat='zpap',i,k;fx=fx||1;
  if(lod>1){pat='zp'+(++ZID);h+='<defs><pattern id="'+pat+'" href="#zpap" patternTransform="scale('+zR(u*5)/10+')"/></defs>'}
  /* cień całości na podłożu: obrys rozmyty dziewięcioma coraz szerszymi, prawie przezroczystymi kreskami (lżejsze od filtra; przy mniejszej liczbie widać stopnie).
     Sylwetka sama jest niewidoczna przez otoczkę .nic, a nie przez regułę na .sil – w Safari kopie <use> dziedziczą reguły oryginału */
  if(lod>0){i='z'+(++ZID);h+='<g class="nic"><path class="sil" id="'+i+'" d="'+o.h+'"/></g>';var kn=lod>1?9:5,ks=8/(kn-1);for(k=0;k<kn;k++)h+='<use href="#'+i+'" class="zb" transform="translate('+zR((.6+k*ks*.27)*u*fx)+' '+zR((2+k*ks*.62)*u)+')" style="stroke-width:'+zR((.6+k*ks*1.9)*u)+(kn<9?';opacity:.03':'')+'"/>'}
  o.l.forEach(function(a){var q=a[3]||{},n=q.g||null;if(q.f&&lod<1)return;
    if(n!==g){if(g)h+='</g>';if(n){var G=(o.g||{})[n]||{};h+='<g class="zg zg-'+n+(G.a?' zsw':'')+'" style="transform-origin:'+(G.cx||0)+'px '+(G.cy||0)+'px'+(G.a?';--a:'+G.a+'deg;--t:'+(G.t||8)+'s':'')+'">'}g=n}
    h+=zSheet(a,u,lod,map,fx)});
  if(g)h+='</g>';
  /* ziarno: jeden arkusz faktury na całej sylwetce (nie na każdej warstwie z osobna – dużo lżejsze, a wygląda tak samo) */
  if(lod>1&&i&&o.h)h+='<use href="#'+i+'" fill="url(#'+pat+')"/>';
  return h}
/* gotowy obrazek o szerokości w px (opcjonalnie: wysokość kadru, klasa, podmiana kolorów) */
function zSvg(n,w,lod,cls,map){var o=ZI[n];if(!o)return '';var v=o.v;return '<svg class="zi'+(cls?' '+cls:'')+'" viewBox="'+v.join(' ')+'" width="'+zR(w)+'" height="'+zR(w*v[3]/v[2])+'" aria-hidden="true" focusable="false">'+zInner(o,v[2]/w,lod==null?(w<76?0:w<150?1:2):lod,map)+'</svg>'}
/* obrazek wpisany w pole w×h px */
function zFit(n,w,h,lod,cls,map){var o=ZI[n];if(!o)return '';return zSvg(n,Math.min(w,h*o.v[2]/o.v[3]),lod,cls,map)}
/* ziarno papieru: kafelek szumu z włóknami, rysowany raz na płótnie (zero wagi w pliku) */
function zGrain(S){var a=7;function R(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
  var c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data,i,n=S*S,v=new Float32Array(n);for(i=0;i<n;i++)v[i]=R()-.5;
  for(var y=0;y<S;y++)for(var X=0;X<S;X++){var s=0;for(var b=-1;b<2;b++)for(var e=-1;e<2;e++)s+=v[((y+b+S)%S)*S+(X+e+S)%S]*(e||b?1:2);i=y*S+X;var t=s*.11+v[i]*.7,l=t>0;d[4*i]=d[4*i+1]=d[4*i+2]=l?255:10;d[4*i+3]=Math.min(255,Math.abs(t)*(l?54:42))}
  x.putImageData(im,0,0);
  for(i=0;i<S*.5;i++){var p=R()*S,q=R()*S,k=R()*6.28,L=5+R()*13;x.strokeStyle=R()<.55?'rgba(255,255,255,.12)':'rgba(10,30,20,.07)';x.lineWidth=.5+R()*.5;x.beginPath();x.moveTo(p,q);x.quadraticCurveTo(p+Math.cos(k)*L*.5+R()*4-2,q+Math.sin(k)*L*.5+R()*4-2,p+Math.cos(k)*L,q+Math.sin(k)*L);x.stroke()}
  return c.toDataURL('image/png')}
(function(){var S=220,g='';try{g=zGrain(S)}catch(e){}
  document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><linearGradient id="zlg" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#00140a" stop-opacity=".13"/></linearGradient>'
    +'<pattern id="zpap" patternUnits="userSpaceOnUse" width="'+S+'" height="'+S+'">'+(g?'<image href="'+g+'" width="'+S+'" height="'+S+'"/>':'')+'</pattern></defs></svg>')})();
