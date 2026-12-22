/* ---------- część W: Wiaderko, strona pytania i całość strony ---------- */
/* wspólne kształty: listki stanu pytania (gładki – nowe, bursztynowy – do powtórki, zielony z wyciętym ptaszkiem – umiem) */
document.body.insertAdjacentHTML('afterbegin',(function(){
  var L='M1.1 21.9C.5 21.6.2 20.900.2 20V11A10.800 10.800 0 1 1 11 21.800H2.200C1.800 21.900 1.400 22 1.100 21.900Z',ck='M6.700 11.700l3.050 3.050 5.900-6.300',
    rp='M16.100 10.200a5.250 5.250 0 0 0-9.450-2.950L5.700 8.400M5.500 5.300v3.100h3.100M5.900 11.800a5.250 5.250 0 0 0 9.450 2.950l.95-1.150M16.500 16.700v-3.100h-3.100';
  function s(id,b){return '<symbol id="w-'+id+'" viewBox="-1 -1 24 25">'+b+'</symbol>'}
  function p(d,st,t){return '<path d="'+d+'"'+(t?' transform="translate(0 '+t+')"':'')+' style="'+st+'"/>'}
  function i(d,w,c,t){return '<path d="'+d+'" fill="none" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(t?' transform="translate(0 '+t+')"':'')+' style="stroke:'+c+'"/>'}
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
   +'<symbol id="w-og" viewBox="-6 -1 29 31"><path d="M3.400 19.600C1.200 21.900-1.200 23.800-4.600 25.600" fill="none" stroke-width="2.300" stroke-linecap="round" style="stroke:var(--wog)"/></symbol>'
   +s('n',p(L,'fill:#03150c;opacity:.13',1.1)+p(L,'fill:var(--wl2,var(--line2))')+'<path d="M2.600 20.100C2 19.900 1.900 19.400 1.900 18.800V11A9.100 9.100 0 1 1 11 20.100H3.300C3 20.100 2.800 20.200 2.600 20.100Z" style="fill:var(--wl1,var(--paper))"/>')
   +s('m',p(L,'fill:#03150c;opacity:.20',1.3)+p(L,'fill:#ffd97a',-.5)+p(L,'fill:var(--gold)')+i(rp,2.05,'#3d2a00'))
   +s('k',p(L,'fill:#03150c;opacity:.24',1.3)+p(L,'fill:color-mix(in srgb,var(--good) 62%,#fff)',-.5)+p(L,'fill:var(--good)')+i(ck,2.9,'color-mix(in srgb,var(--good) 55%,#000)',-.45)+i(ck,2.7,'#fffdf3',.35))
   +'</defs></svg>'})());
function wUse(id,c){return '<svg viewBox="-1 -1 24 25"'+(c?' class="'+c+'"':'')+' aria-hidden="true"><use href="#w-'+id+'"/></svg>'}
bzDot=function(id){var s=bzSt(id);return '<span class="d w-d'+(s==='n'?'':' '+s)+'"'+(s==='k'?' role="img" aria-label="umiem"':s==='m'?' role="img" aria-label="do powtórzenia"':'')+'><svg class="og" viewBox="-6 -1 29 31" aria-hidden="true"><use href="#w-og"/></svg>'+wUse(s,'lk')+'</span>'};
/* narząd na gwieździe: listy warstw [motyw, x, y, skala, obrót] na gwieździe o promieniu 108 (ten sam zapis co miniatury WY.M w spisie treści).
   WDZ – działy pytań; WQM – które pytania mają własny narząd: rozdział notatek → pytania (miniatura rozdziału z WY.M, a gdy jej nie ma, z WMZ) */
var WDZ={ustna:[['m_zab',0,-20,.70]],przewod:[['zoladek',-9,-9,.80]],watroba:[['watroba',5,-1,.74]],otrzewna:[['siec',0,-13,.78]],'naczynia-pok':[['w_nacz',0,-9,.82]],nerka:[['nerka',6,0,.86]],meskie:[['pisanka_j',4,2,1.24]],zenskie:[['macica',0,-19,.47]],miednica:[['w_dno',-6,0,.80]]};
var WMZ={podniebienie:[['m_luk',0,12,.92]],'drogi-zolciowe':[['zolc',-3,-5,.72]],'jelito-cienkie':[['petle',2,-9,1.06]],'jelito-grube':[['petle',2,-11,.80],['grube',0,-8,.82]]};
var WQM={'jama-ustna':/^(szczelina|przedsionek-j|jama-ustna)/,zeby:/^wzor/,slinianki:/^slinianki/,jezyk:/jezyka?(-|$)/,podniebienie:/^(ciesn|a-migd|podnieb|unaczynienie-podn)/,gardlo:/gardl|trabki|lykanie/,'przewod-ogolnie':/^(droga-pok|eponimy)/,przelyk:/przelyk(u|-)/,'jelito-cienkie':/^(przejscia|dwunast|czcze|uchylek|mikrok)/,'jelito-grube':/^(jelito-grube|a-wyrostek|okreznica|odbytnica|zwieracze|katnica)/,'drogi-zolciowe':/zolci|dwunastnicze$|oddiego/,trzustka:/^trzustka/,'drogi-moczowe':/kielichy|moczowod|pecherz-|pecherza$|cewka|cewnik/,'meskie-zewnetrzne':/oslonk[ie](-j|k$)|osloneks?$|moszny|powrozek|pracia|krokowy/,'jajnik-jajowod':/jajnika|jajowodu/,srom:/^srom/};
function wMini(q){var k,c=q.cat;if(!/^(naczynia-pok|miednica)$/.test(c))for(k in WQM)if(WQM[k].test(q.id)&&(c!=='nerka'||k==='drogi-moczowe')&&(c!=='meskie'||k==='meskie-zewnetrzne')&&(c!=='otrzewna'||k==='jelito-grube')){var M=WY.M[k]||WMZ[k];if(M&&M.every(function(m){return WY.P[m[0]]}))return M;break}return WDZ[c]}
function wMotG(M,z,o){return M.map(function(m){return '<g transform="translate('+(m[1]*10*z).toFixed(1)+' '+(m[2]*10*z).toFixed(1)+') rotate('+(m[4]||0)+') scale('+(m[3]*z).toFixed(3)+')">'+WY.inner(WY.P[m[0]],{t:o.t,sh:o.sh/(m[3]*z),lite:o.lite})+'</g>'}).join('')}
function wGwSt(id){return bzOrdQs(BZD.q.filter(function(q){return q.cat===id})).map(function(q){return bzSt(q.id)})}
function wGw(id,t,cls){var M=WDZ[id],st=wGwSt(id);if(!M)return '';WY.need(t);
  var cal=cls==='w-ini'&&st.every(function(x){return x==='k'});
  return '<span class="mi w-gw pal-'+t+(cls?' '+cls:'')+'" aria-hidden="true">'+(cal?'<svg class="wym w-gr" viewBox="-1180 -1180 2360 2360">'+[[-440,24],[-130,8]].map(function(q){return '<g transform="translate('+q[0]+' 600) rotate('+q[1]+') scale(.52)">'+WY.inner(WY.P.w_wst,{t:t,sh:2.2,lite:1})+'</g>'}).join('')+'</svg>':'')+'<svg class="wym w-gs" viewBox="-1180 -1180 2360 2360">'+WY.sun({n:st.length,R:108,st:st,t:t,sh:1.7,lite:1})+'</svg><svg class="wym w-go" viewBox="-1180 -1180 2360 2360">'+wMotG(M,1,{t:t,sh:1.5,lite:1})+'</svg></span>'}
/* nagłówek strony pytania: gwiozda działu z narządem, o który pyta pytanie; po opanowaniu całego działu dostaje wstęgi */
wyPyt=function(){var q=BZQ[BZ.last];if(!q||!WDZ[q.cat])return null;WYQ=q;var z=1.155,st=wGwSt(q.cat),cal=st.every(function(x){return x==='k'}),
  L=[{k:'sun',R:120,x:0,y:0,d:.05}].concat(wMini(q).map(function(m,i){return {k:m[0],x:m[1]*z,y:m[2]*z,s:m[3]*z,r:m[4]||0,a:i?0:.7,T:12}})),W2=[{k:'w_wst',x:-40,y:58,s:.46,r:21,a:1.4,T:7,d:.02},{k:'w_wst',x:40,y:58,s:.46,r:-20,a:1.4,T:8,d:.02},{k:'w_wst',x:0,y:72,s:.54,r:1,a:1,T:9,d:.02}],bt=cal?190:127,
  C={L:L,top:-126,bot:bt,l:126,r:130,ax:'r',ay:'t',min:.27,pr:10};
  WY.S.pyt={t:C,k:{L:L,top:-126,bot:bt,l:126,r:150,ax:'r',ay:'t',pr:24,min:.66},w:cal?W2:null};return 'pyt'};
/* całe Wiaderko opanowane: zakwita paproć (kwiat paproci zdarza się raz), a z wiaderka wychodzą kwiaty; na stronie pytania – wstęgi pod gwiozdą opanowanego działu */
var WKW=[{x:-70,y:-12,s:.44,r:-12},{x:70,y:-10,s:.46,r:9},{x:-46,y:-25,s:.33,r:20},{x:47,y:-27,s:.34,r:-16},{x:-93,y:-27,s:.30,r:4},{x:95,y:-26,s:.31,r:-6}];
var wyLay0=wyLay;wyLay=function(sn,lead,vw){var o=wyLay0(sn,lead,vw),W=null,L=o.C.L,C={},i,ph=vw<700;if(o.mut)return o;
  var m=ph?5:14,G=null;function wolne(q){G=G||wyInk(lead).map(function(r){return [r[0]-m,r[1]-m*.6,r[2]+m,r[3]+m*.6]});return !WY.clash([q],o,G)}
  function jak(q,z){var n={},k;for(k in q)n[k]=q[k];for(k in z)n[k]=z[k];return n}
  if(sn==='pyt'){W=(WY.S.pyt.w||[]).filter(wolne);if(!W.length)return o;L=W.concat(L)}
  else if((sn==='pok'||sn==='mp')&&wyProg(sn).fill===1){L=[];o.C.L.forEach(function(q){if(q.k==='paproc'){var n=jak(q,{k:'w_pkw',h:null});L.push(wolne(n)?n:q);return}
      if(q.k==='fill')WKW.forEach(function(w,j){var n=jak(w,{k:'w_kw',a:1.2,T:7+j,d:.4});if(wolne(n))L.push(n)});L.push(q)})}
  else return o;
  for(i in o.C)C[i]=o.C[i];C.L=L;o.C=C;return o};
/* znaczek „analogiczne”: bliźniaczy listek – jeden pełny (pytanie z bazy), drugi tylko obrysowany (jego odpowiednik) */
var WAN='<svg class="w-an" viewBox="0 0 16 13" aria-hidden="true"><path d="M7.700 12.600C7.700 9 6.900 6.400 5.200 4.600M8 12.600C8.100 9.600 9 7.300 10.800 5.500" fill="none" stroke="currentColor" stroke-width="1.300" stroke-linecap="round"/><path d="M6.600 6.900C3 7.300.7 5 .4.500 4.700.3 7.100 2.800 6.600 6.900Z" fill="currentColor"/><path d="M9.700 6.700C9.600 3.400 11.600 1.400 15.200 1.300 15.200 4.900 13.100 6.900 9.700 6.700Z" fill="none" stroke="currentColor" stroke-width="1.200" stroke-linejoin="round"/></svg>';
/* pasek postępu jako rozwinięta gwiozda: opanowane | do powtórki | nowe; --t1 ząbków na szerokim ekranie, --t2 na telefonie */
function wPas(k,m,n){return [['b',k],['i',m],['u',n-k-m]].map(function(x){return x[1]>0?'<'+x[0]+' style="width:'+(x[1]/n*100).toFixed(3)+'%;--t1:'+x[1]+';--t2:'+Math.max(1,Math.round(x[1]/2))+'"></'+x[0]+'>':''}).join('')}
