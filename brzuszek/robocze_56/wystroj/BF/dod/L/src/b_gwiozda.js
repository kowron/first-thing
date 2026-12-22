/* ---------- gwiozda Łaciny: wspólna dla fiszek, wyniku, kafelków, karty postępu i działów ---------- */
/* narząd działu albo świata; kilka nazw = pierwsza, której motyw jest na stronie (część dokłada dodatek N) */
var LMZ={'ustna-sciana':'usta m_luk','ustna-zeby':'m_zab','ustna-sliniaki':'slinianki m_jezyk','ustna-podniebienie':'podniebienie m_luk','ustna-gardlo':'l_kielich','przewod-zoladek':'zoladek','przewod-cienkie':'petle','przewod-slepe':'grube','przewod-odbytnica':'grube',
  'watroba-powierzchnie':'watroba','watroba-naczynia':'zolc','otrzewna-ogolne':'cienkie','otrzewna-zachylki':'siec cienkie','nerka-zewn':'nerka',nefron:'l_nefron','drogi-moczowe':'nerka_l',pecherz:'l_pech','cewka-moczowa':'moczowody l_pech','jadro-zewn':'pisanka_j',najadrze:'jadro pisanka_j',
  'pracie-zewn':'przekroj l_serce',jajnik:'jajnik macica',macica:'macica',pochwa:'srom macica',krocze:'dno l_serce','prep-jama-ustna':'m_jezyk','prep-zoladek':'zoladek','prep-jelito-grube':'grube','prep-watroba':'watroba','prep-nerka':'nerka','prep-jadro':'jadro pisanka_j','prep-macica':'macica',
  ustna:'m_zab',przewod:'zoladek',gruczoly:'watroba',moczowy:'nerka',plciowy:'l_serce',preparaty:'l_sloj'};
function lMot(id){var a=(LMZ[id]||LMZ[(KBY[id]||(ITEM[id]||{})).id]||'m_zab').split(' ');for(var i=0;i<a.length;i++)if(a[i] in WY.P)return a[i];return 'm_zab'}
/* narząd wpisany w koło o promieniu r (jednostki motywu), środek w (0,0) */
var LZM={l_nefron:1.16,nerka_l:1.12,l_kielich:1.1,macica:1.12,l_pech:1.05};
function lNarz(k,r,o){var p=WY.P[k],b=p.b,s=r*10*(LZM[k]||1)/Math.hypot((b[2]-b[0])/2,(b[3]-b[1])/2);return '<g transform="translate('+(-(b[0]+b[2])/2*s).toFixed(0)+' '+(-(b[1]+b[3])/2*s).toFixed(0)+') scale('+s.toFixed(3)+')">'+WY.inner(p,{t:o.t,sh:(o.sh||1.4)/s,lite:o.lite!==0})+'</g>'}
/* płatki: st – stany k/m/n po kolei zgodnie z zegarem od góry; i – bieżący (wtedy to on stoi na dwunastej); przy małej liczbie każdy stan dostaje kilka płatków */
function lPl(st,R,i,r1,osobno){var n=st.length||1,g=n<20?Math.max(2,Math.round(27/n)):1,N=n*g,w=Math.min(2*Math.PI*R*.93/N,R*.42),D={k:'',m:'',n:'',c:'',a:[]},j,a,s,x,y,ph=-Math.PI/2-(i>=0?(i+.5)*2*Math.PI/n:0);r1=r1||R*.8;
  for(j=0;j<N;j++){a=ph+(j+.5)*2*Math.PI/N;s=Math.floor(j/g);s=s===i?'c':st[s]||'n';x=WY.pol(WY.petal(r1,R*(s==='k'||s==='c'?1.035:1),w*.96),a);
    y=s==='k'?WY.pol(WY.dropP(r1+(R-r1)*.30,R-(R-r1)*.10,w*.36),a):s==='m'?WY.pol(WY.dropP(r1+(R-r1)*(osobno?.34:.42),R-(R-r1)*(osobno?.12:.16),w*(osobno?.36:.26)),a):'';
    if(osobno)D.a.push(s==='m'?[s,x,y]:[s,x+y,'']);else D[s]+=x+y}
  var kr='';for(j=0;j<N;j++){a=ph+j*2*Math.PI/N;kr+='O'+Math.round(R*9.25*.88*Math.cos(a))+' '+Math.round(R*9.25*.88*Math.sin(a))+' '+Math.max(9,Math.min(w*1.3,R*.2)).toFixed(0)}
  D.d=WY.exp('O0 0 '+Math.round(R*8.85)+kr);return D}
/* gwiozda z papieru w barwach świata: o = {st, i, k: narząd, t: litera palety, R, c: barwa tarczy, cls} */
function lGw(o){var t=o.t||document.body.getAttribute('data-t')||'m',D=lPl(o.st,108,o.i),L={t:t,sh:o.sh||1.6,lite:1},c=o.c||5,h='';WY.need(t);
  if(D.n)h+=WY.layer(o.n||4,D.n,L,1);if(D.m)h+=WY.layer('g',D.m,L,1);if(D.k)h+=WY.layer(2,D.k,L,1);if(D.c)h+=WY.layer(o.cc||c,D.c,L,1);h+=WY.layer(c,D.d,L,0);
  return '<span class="l-gw pal-'+t+(o.cls?' '+o.cls:'')+'" aria-hidden="true"><svg class="wym l-gs" viewBox="-1180 -1180 2360 2360">'+h+'</svg>'+(o.k?'<svg class="wym l-go" viewBox="-1180 -1180 2360 2360">'+lNarz(o.k,o.r||90,{t:t})+'</svg>':'')+(o.w||'')+'</span>'}
/* motywy złożone z gotowych: pęcherz (cebulka z moczem), słoik z żołądkiem */
(function(){var P=WY.P;
  function skl(d,s,x,y){return d.replace(/([MOclhv])([^MOclhvz]*)/g,function(_,c,a){return c+a.match(/-?\d+/g).map(function(v,i){return Math.round(v*s+((c==='M'||c==='O')&&i<2?[x,y][i]:0))}).join(' ')})}
  function leniwy(k,f){Object.defineProperty(P,k,{configurable:true,enumerable:true,get:function(){var v=f();Object.defineProperty(P,k,{value:v,writable:true,configurable:true,enumerable:true});return v}})}
  function mot(p,s,x,y){return p.L.map(function(l){return [l[0],skl(l[1],s,x,y)+(l[2]?skl(l[2],s,x,y)+skl(lMir(l[2]),s,x,y):''),'',l[3]]})}
  function lMir(d){return d.replace(/([MOclhv])([^MOclhvz]*)/g,function(_,c,a){if(c==='v')return c+a;return c+a.match(/-?\d+/g).map(function(v,i){return c==='h'||(c==='O'?!i:i%2===0)?-v:+v}).join(' ')})}
  leniwy('l_pech',function(){P.l_mocz.ust(.5);return {b:P.l_pecherz_t.b,L:P.l_pecherz_t.L.concat([P.l_mocz.L[0].slice()],P.l_pecherz.L)}});
  leniwy('l_sloj',function(){return {b:P.l_sloj_t.b,L:P.l_sloj_t.L.concat(mot(P.zoladek,.5,30,270),P.l_sloj_p.L)}});
})();
