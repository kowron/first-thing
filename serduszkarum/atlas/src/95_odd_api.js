
/* ===== układ oddechowy: liczba struktur w karcie notatki i hak testowy (dopisuje do obiektu z 90_api.js; bez danych DO – nic) ===== */
if(HASO)(function(){var A=NAPP['mapa-tetnic'];A.sub=A.sub+' · '+NODD+' '+plN(NODD,'struktura','struktury','struktur')+' układu oddechowego';var T=A._t;
  /* punkt na rysunku elementu: kotwica obszaru, środek znacznika, środek osi rury, środek łamanej linii */
  function wpt(it){if(it.k==='A')return it.anc;if(it.k==='M')return [it.x,it.y];if(it.k==='T'){var q=it.TB.at(.5);return [q.x,q.y]}var pl=it.pl,h=(pl.length>>2)<<1;return [pl[h],pl[h+1]]}
  function cen(it){var p=wpt(it);return w2s(p[0],p[1])}
  T.nodd=function(){return NODD};
  T.ohas=function(){return HASO};
  /* pokrycie: węzły z własnym rysunkiem, złożone (rysowane przez części), bez rysunku; liczba wystąpień w ramkach */
  T.ocover=function(){init();var own=0,comp=0,miss=[],fr={},cid=[],nf={};OX.items.forEach(function(it){fr[it.f.id]=(fr[it.f.id]||0)+1;var q=nf[it.n.id]=nf[it.n.id]||{};q[it.f.id]=1});
    ALL.forEach(function(n){if(!n.ox||n===ROOTO)return;if(OX.by[n.id])own++;else if(OX.inst(n).length){comp++;cid.push(n.id)}else miss.push(n.id)});
    var unk=MTLO.X.filter(function(a){return !BY[a[1]]||!BY[a[1]].ox}).map(function(a){return a[1]});
    var fby={};for(var q in nf)fby[q]=Object.keys(nf[q]).join('+');
    return {nodes:NODD,own:own,composite:comp,missing:miss,unknown:unk,items:OX.items.length,frames:fr,hidden:OX.hidden||[],compIds:cid,framesBy:fby}};
  T.oinst=function(id){var n=BY[id];return n?OX.inst(n).map(function(it){var w=wpt(it);return {f:it.f.id,k:it.k,c:cen(it).map(Math.round),w:[+w[0].toFixed(2),+w[1].toFixed(2)],bb:it.bb.map(Math.round),k0:it.o.k0||0,k1:it.o.k1||0,nohit:!!it.o.nohit,own:!!(OX.by[id]&&OX.by[id].indexOf(it)>=0),pts:(function(){var o=[];if(it.k==='T'){[.15,.3,.42,.58,.7,.85].forEach(function(t){var q=it.TB.at(t);o.push([+q.x.toFixed(2),+q.y.toFixed(2)])});return o}
    if(it.k==='L'){var pl=it.pl,n=pl.length>>1;[.12,.25,.38,.62,.75,.88].forEach(function(t){var i=Math.min(n-1,Math.round(t*(n-1)));o.push([+pl[2*i].toFixed(2),+pl[2*i+1].toFixed(2)])});return o}
    if(it.k!=='A')return o;var S=[];it.samp(function(x,y){S.push([x,y])});var st=Math.max(1,Math.floor(S.length/14));for(var i=0;i<S.length;i+=st)o.push([+S[i][0].toFixed(2),+S[i][1].toFixed(2)]);return o})()}}):null};
  T.ohit=function(x,y,tol,mode){var w=s2w(x,y),R=OX.pick(w[0],w[1],V.k,kzOf(V.z),tol||9,mode||'hover',x,y);return R?{id:R.n.id,kind:R.kind,stack:R.stack?R.stack.map(function(n){return n.id}):null}:null};
  T.otap=function(x,y,type){tapAt(x,y,type||'mouse');return ST.sel};
  T.oident=function(){return ALL.filter(function(n){return n.ox}).map(function(n){return [n.id,n.n,n.la||'',n.p?n.p.id:''].join('\t')}).sort()};
  /* narządy kontekstu (nie-oddechowe) w ramce i prostokącie świata – do dobierania ukrywania/przyciemniania */
  T.octx=function(f,x0,y0,x1,y1){var F0=FR[f],o=[];ITEMS.forEach(function(it){if(!it.org||it.f!==F0)return;var b=it.bb||(it.B&&it.B.bb)||(it.T&&it.T.bb);if(!b)return;var p0=F0.x,q0=F0.y,s=F0.s,B=[(b[0]-p0)/s,(b[1]-q0)/s,(b[2]-p0)/s,(b[3]-q0)/s];if(B[2]<x0||B[0]>x1||B[3]<y0||B[1]>y1)return;o.push([it.ix,it.kind||'',it.tube?'T':'',it.z,B.map(Math.round).join(',')])});return o};
  T.olabs=function(){var o=[];for(var id in LB){var n=LB[id].n;if(n&&n.ox)o.push(id)}return o}})();
