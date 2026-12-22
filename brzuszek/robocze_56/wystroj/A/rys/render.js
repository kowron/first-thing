/* ===== ZIELNIK: rysowanie wycinanek z arkuszy =====
   ZI[nazwa] = {v:[x,y,w,h], l:[[kolor, wysokość, ścieżka, {f:drobiazg, g:część}], …], g:{część:{cx,cy}}}
   Każdy arkusz: miękki cień, cień przy krawędzi, jasny brzeg (grubość papieru), papier, ziarno. */
var ZID=0;
/* nacięcia (oczka z dwóch łuków, po 7 liczb) i dziurki (po 3) dopisywane do ścieżki arkusza jako prawdziwe otwory */
function zHoles(s,m){var d='',i;if(s)for(i=0;i<s.length;i+=7){var x=s[i],y=s[i+1],cx=x+s[i+2],cy=y+s[i+3],a=s[i+4],b=s[i+5],L=Math.sqrt(a*a+b*b)||1,p=Math.round(-b/L*s[i+6]*m),q=Math.round(a/L*s[i+6]*m);
    d+='M'+x+' '+y+'Q'+(cx+p)+' '+(cy+q)+' '+(x+a)+' '+(y+b)+'Q'+(cx-p)+' '+(cy-q)+' '+x+' '+y+'z'}return d}
function zDots(o,m){var d='',i;if(o)for(i=0;i<o.length;i+=3){var r=Math.round(o[i+2]*m);d+='M'+(o[i]-r)+' '+o[i+1]+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0z'}return d}
function zSheet(a,u,lod){var k=a[3]||{},c=a[0],z=a[1],D=a[2]+zHoles(k.s,lod<1?1.5:1)+(lod<1?'':zHoles(k.t,1))+zDots(k.o,lod<1?1.25:1),id='z'+(++ZID),h='',f=function(n){return Math.round(n*10)/10},s='<use href="#'+id+'" ';
  if(z){var p=[0,1,1.7,2.6][z]*u,q=lod<1?1.25:1;
    if(lod>0)h+=s+'class="za" transform="translate('+f(1*p)+' '+f(2*p)+')" style="stroke-width:'+f(2.6*p)+'"/>'
    h+=s+'class="zc" transform="translate('+f(.5*p*q)+' '+f(.95*p*q)+')"/>'}
  h+='<g class="q'+c+'">'+(z?s+'class="zr" transform="translate('+f(-.45*u)+' '+f(-.6*u)+')"/>':'')+'<path id="'+id+'" fill-rule="evenodd" d="'+D+'"/></g>';
  if(lod>1&&a[2]&&c!=='h'&&c!=='s')h+=s+'fill="url(#zlg)"/>'+s+'fill="url(#zpap)"/>';
  return h}
/* u – ile jednostek rysunku przypada na 1 px ekranu; lod: 0 ikonka, 1 mała, 2 plakat */
function zInner(o,u,lod){var h='',g=null;o.l.forEach(function(a){var k=a[3]||{};if(k.f&&lod<1)return;var n=k.g||null;
    if(n!==g){if(g)h+='</g>';if(n){var G=(o.g||{})[n]||{};h+='<g class="zg zg-'+n+'" style="transform-origin:'+(G.cx||0)+'px '+(G.cy||0)+'px'+(G.a?';--a:'+G.a+'deg':'')+(G.t?';--t:'+G.t+'s':'')+'">'}g=n}
    h+=zSheet(a,u,lod)});if(g)h+='</g>';return h}
function zSvg(o,w,lod,cls){var v=o.v,u=v[2]/w;return '<svg class="zi '+(cls||'')+'" viewBox="'+v.join(' ')+'" width="'+w+'" height="'+Math.round(w*v[3]/v[2]*10)/10+'" aria-hidden="true">'+zInner(o,u,lod==null?2:lod)+'</svg>'}
/* ziarno papieru: mały kafelek szumu z włóknami, rysowany raz na płótnie */
function zGrain(S){var R=(function(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})(7);
  var c=document.createElement('canvas');c.width=c.height=S;var x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data,i,n=S*S,v=new Float32Array(n),w=new Float32Array(n);
  for(i=0;i<n;i++)v[i]=R()-.5;
  /* lekkie rozmycie = grudki masy papierowej, nie telewizyjny śnieg */
  for(var y=0;y<S;y++)for(var X=0;X<S;X++){var s=0;for(var b=-1;b<2;b++)for(var a=-1;a<2;a++)s+=v[((y+b+S)%S)*S+(X+a+S)%S]*(a||b?1:2);w[y*S+X]=s/10}
  for(i=0;i<n;i++){var t=w[i]*1.1+v[i]*.7,l=t>0;d[4*i]=d[4*i+1]=d[4*i+2]=l?255:10;d[4*i+3]=Math.min(255,Math.abs(t)*(l?52:40))}
  x.putImageData(im,0,0);
  for(i=0;i<S*.55;i++){var p=R()*S,q=R()*S,k=R()*6.28,L=5+R()*13;x.strokeStyle=R()<.55?'rgba(255,255,255,.13)':'rgba(10,30,20,.08)';x.lineWidth=.5+R()*.5;x.beginPath();x.moveTo(p,q);x.quadraticCurveTo(p+Math.cos(k)*L*.5+R()*4-2,q+Math.sin(k)*L*.5+R()*4-2,p+Math.cos(k)*L,q+Math.sin(k)*L);x.stroke()}
  return c.toDataURL('image/png')}
function zDefs(u){var S=220,g;try{g=zGrain(S)}catch(e){g=''}
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="zlg" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".13"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#00140a" stop-opacity=".13"/></linearGradient>'
   +'<pattern id="zpap" patternUnits="userSpaceOnUse" width="'+S+'" height="'+S+'" patternTransform="scale('+(u/2)+')">'+(g?'<image href="'+g+'" width="'+S+'" height="'+S+'"/>':'')+'</pattern></defs></svg>'}
