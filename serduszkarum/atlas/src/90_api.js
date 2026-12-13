
/* ---------- start, karta w notatce (podgląd ryciny), rejestracja aplikacji i interfejs testowy ---------- */
var INIT=0;
function init(){if(INIT)return;INIT=1;buildWorld()}
function openApp(){init();open()}
/* podgląd: tułów z pniami tętnic narysowany tym samym silnikiem. Przy otwartej mapie podgląd się nie przerysowuje (strona pod mapą
   jest ukryta; rysunek podglądu odczytywałby jej układ i zmieniał wersję ryciny – bump() – czyli przemalowanie całej mapy): odkładany
   do zamknięcia mapy (teaserFlush w close()) */
var TZ=[];
function teaserFlush(){TZ.forEach(function(T){if(T.dirty)setTimeout(T.draw,300)})}
function teaser(el){if(!el)return;var c=gxAdopt(document.createElement('canvas'),'','teaser');c.removeAttribute('aria-hidden');el.appendChild(c);var T={dirty:0,draw:draw};TZ.push(T);
  function draw(){if(V.open){T.dirty=1;return}T.dirty=0;try{init()}catch(e){return}var w=el.clientWidth||320,h=el.clientHeight||210,d=Math.min(2,window.devicePixelRatio||1);if(w<10)return;c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.width=w+'px';c.style.height=h+'px';
    colors(el);var b=[-190,250,330,1000],k=Math.min(w/(b[2]-b[0]),h/(b[3]-b[1]))*1.02,tx=w/2-(b[0]+b[2])/2*k,ty=h/2-(b[1]+b[3])/2*k,x=c.getContext('2d');if(!x)return;
    x.setTransform(k*d,0,0,k*d,tx*d,ty*d);x.lineCap='round';x.lineJoin='round';var clip=[-tx/k,-ty/k,(w-tx)/k,(h-ty)/k],save=ST.mode;ST.mode='trunks';bump();
    paintItems(x,k,d,clip,true);
    drawGhosts(x,k,clip);ST.mode=save;bump();if(V.open)colors(root)}
  /* rysunek podglądu (i budowa geometrii) dopiero, gdy karta zbliża się do ekranu, po załadowaniu czcionek */
  function kick(){if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);else draw()}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)if(es[i].isIntersecting){io.disconnect();kick();return}},{rootMargin:'400px'});io.observe(el)}else kick();
  var t=0;window.addEventListener('resize',function(){clearTimeout(t);if(c.width)t=setTimeout(draw,200)});
  /* kontekst odtworzony po utracie (40_view.js: gxAdopt) – podgląd rysowany od nowa */
  c.addEventListener('contextrestored',function(){clearTimeout(t);if(c.width)t=setTimeout(draw,50)})}
NAPP['mapa-tetnic']={title:D.tytul||'Mapa tętnic',sub:'interaktywna · '+NART+' tętnic'+(HASV?' · '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):' · od aorty po łuk podeszwowy'),cta:'Otwórz mapę',teaser:teaser,open:openApp,
  _t:{pos:function(id,t){var L=IBY[id];if(!L||!V.open)return null;var I=L[0],p=instAt(I,t!=null?t:(I.o.la!=null?I.o.la:.5));return w2s(p.x,p.y)},
    poss:function(id){var L=IBY[id];if(!L||!V.open)return [];return L.map(function(I){var p=instAt(I,I.o.la!=null?I.o.la:.5);return w2s(p.x,p.y)})},
    geo:function(id){var n=BY[id];if(!n)return null;return sxKids(n).map(function(c){return {id:c.id,g:sxGeo(c)}})},
    state:function(){return {k:V.k,tx:V.tx,ty:V.ty,sel:ST.sel,mode:ST.mode,lab:ST.lab,quiz:ST.quiz,open:V.open,anim:!!(CAM.fl||CAM.ph||CAM.wz||V.anim||JOB&&!JOB.quiet),hl:ST.hl||1,ready:V.ready,z:V.z,ver:VER,sys:ST.sys,hasv:HASV,tiles:NT,sc:WF&&WF.z!=null?V.k/WF.kz:1,W:V.W,H:V.H,safe:V.safe,qa:QZN.a,qb:QZN.b,labs:Object.keys(LB).length,fb:V.fbOn?1:0,cen:V.cen?1:0}},
    vis:function(id){var n=BY[id];return !!(n&&V.open&&shown(n,kzOf(V.z)))},act:function(id){var n=BY[id];return !!(n&&act(n))},
    sys:function(m){setSys(m)},sysOf:function(id){var n=BY[id];return n?n.sys:null},nzyl:function(){return NZYL},
    path:function(id){var n=BY[id];return n?pathOf(n).filter(function(q){return !q.g}).map(function(q){return q.id}):null},
    hit:function(x,y,tol){var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),tol||9);return I?I.n.id:null},
    panel:function(){return pan&&!pan.hidden?pan.innerText:''},lab:function(id){return !!LB[id]},
    look:function(id){select(id,'fly')},sel:function(id,how){select(id,how||'silent')},reg:function(r){regFly(r)},
    plate:function(f){if(FR[f])flyPlate(FR[f])},fly:function(k,cx,cy,dur){var s=V.safe;flyTo({k:k,tx:(s[0]+s[2])/2-cx*k,ty:(s[1]+s[3])/2-cy*k},dur)},cam:function(k,cx,cy){var s=V.safe;V.k=k;V.tx=(s[0]+s[2])/2-cx*k;V.ty=(s[1]+s[3])/2-cy*k;stopCam();req()},
    ident:function(sy){init();sy=sy||'a';var kz=V.open?kzOf(V.z):99;return ALL.filter(function(n){return n.sys===sy&&(n.art?(IBY[n.id]&&shown(n,kz)):true)}).map(function(n){return [n.id,n.n,n.la||'',n.p?n.p.id:''].join('\t')}).sort()},
    nart:function(){return NART},shown:function(sy){var kz=kzOf(V.z);return (sy==='v'?ZYL:sy==='all'?VES:ART).filter(function(n){return shown(n,kz)}).length},
    cover:function(sy){init();var miss=[],bad=[],fr={},LST=sy==='v'?ZYL:ART;LST.forEach(function(n){var L=IBY[n.id];if(!L){miss.push(n.id);return}L.forEach(function(I){fr[I.f.id]=(fr[I.f.id]||0)+1;
        if(!(I.cl&&I.cl.length>=2)||!isFinite(I.s1-I.s0)||I.s1-I.s0<=0)bad.push(n.id);if(I.n.rp&&I.n.rp.art&&I.og!=null&&!I.par)bad.push(n.id+':noparent')})});
      var r={nart:LST.length,authored:LST.length-miss.length,missing:miss,bad:bad,frames:fr,instances:INS.filter(function(I){return I.n.sys===(sy==='v'?'v':'a')}).length,organs:ORG.length};
      if(sy!=='v'&&HASV)r.veins=this.cover('v');return r},
    inPlate:function(id,f){var L=IBY[id]||[];for(var i=0;i<L.length;i++)if(L[i].f.id===f)return true;return false},
    plates:function(){return FRL.filter(function(f){return f.plate}).map(function(f){return {id:f.id,key:f.key,bb:f.bb}})},
    boxOf:function(id){var L=IBY[id];if(!L)return null;var I=L[0],b=instBody(I,9).bb;return [b[0]*V.k+V.tx,b[1]*V.k+V.ty,b[2]*V.k+V.tx,b[3]*V.k+V.ty]},
    dump:function(sy){sy=sy||'a';return INS.filter(function(I){return sy==='all'||I.n.sys===sy}).map(function(I){return [I.n.id,I.f.id,Math.round(I.s1-I.s0)]})},
    hits:function(){return HITS.map(function(h){return {t:h.t,id:h.n?h.n.id:h.f.id,r:h.r}})},
    labov:function(){var r=[];for(var id in LB){var L=LB[id];var nc=(Math.floor(L.r[2]/10)-Math.floor(L.r[0]/10)+1)*(Math.floor(L.r[3]/10)-Math.floor(L.r[1]/10)+1);r.push([id,+(L.ov/nc).toFixed(2),L.Ln,Math.round(L.r[0]),Math.round(L.r[1]),L.imp|0])}return r},perf:function(on){if(on===true){V.pf=[];return 1}var r=V.pf||[];if(on===false)V.pf=null;return r},
    diag:function(o){return dgApi(o)},budget:function(){return V.open&&GX.ok?GX.budget:0},
    hl:function(n){return hlSet(n)},find:function(q){search(q);return $$('.mt-res button',root).map(function(b){return b.getAttribute('data-v')})},pick:function(id){pick(id);return ST.sel},hlv:function(){return HLV.map(function(v,i){return (i+1)+': '+v.name})},sheet:function(){return pan&&!pan.hidden?(pan.classList.contains('full')?'full':'peek'):'none'},
    vel:function(){var P=CAM.ph;return P?[P.vx,P.vy,P.vk]:null},gesture:function(){return {m:GES?GES.m+(GES.go?':go':''):null,np:NP,ptr:Object.keys(PTR)}},
    /* schemat rozgałęzień */
    schem:function(){if(!SX.el)return null;var L=SX.lay,b=SX.el.getBoundingClientRect();return {rt:SX.rt||null,hov:HOV?HOV.id:null,open:sxIsOpen(),dev:sxDev(),focus:SX.F?SX.F.id:null,auto:SX.auto,why:SX.why||'',sel:ST.sel,hist:SX.hist.slice(),ms:SX.ms,n:SX.n,maxH:SX.maxH,
      box:[b.left,b.top,b.right,b.bottom],H:L?L.H:0,W:L?L.W:0,rows:L?L.rows.map(function(q){return {t:q.t,id:q.n?q.n.id:null,top:q.top,h:q.h,lines:q.lines,hide:!!q.hide}}):[],lm:L?L.lm.map(function(q){return q.e.cap}):[]}},
    schemLayout:function(id,o){o=o||{};var n=BY[id];if(!n)return null;var L=sxLayout(n,o.W||344,o.dev||'desktop',o.maxH||1e4,o.ex||{});
      return {H:L.H,W:L.W,ms:L.ms,step:L.step,tb:L.tb.map(function(t){return t.b.concat([t.r,t.badge?1:0])}),fs:L.rows.filter(function(q){return q.fs}).map(function(q){return q.fs}),
        rows:L.rows.map(function(q){return {t:q.t,side:q.side||null,share:q.share?q.share.i:null,id:q.n?q.n.id:null,d:q.d,top:q.top,h:q.h,lines:q.lines,ids:q.ids||null,nh:q.nh||0,hid:q.hid?q.hid.map(function(z){return z.id}):null,cap:q.e?q.e.cap:null,lmv:q.e?q.e.v:null}}),
        arcs:L.arcs.map(function(a){return [a[0].n.id,a[1].n.id]}),sides:L.GS.list.map(function(it){return [it.c.id,it.side,+it.at.toFixed(3),it.mirror?1:0,Math.round(it.lenL||0),Math.round(it.lenR||0),it.ls||'']}),kids:sxKids(n).map(function(c){return c.id}),path:pathOf(n).filter(function(q){return !q.g}).map(function(q){return q.id})}},
    schemSvg:function(id,o){o=o||{};var n=BY[id];if(!n)return null;return sxSvg(sxLayout(n,o.W||344,o.dev||'desktop',o.maxH||1e4,o.ex||{}))},
    schemSet:function(o){if(o&&o.open!=null&&o.open!==sxIsOpen())sxSetOpen(!!o.open);return sxIsOpen()},
    schemAct:function(i){var L=SX.lay;if(L&&L.rows[i])sxAct(L.rows[i])},schemBack:function(){sxBack()},schemAuto:function(){sxAutoNow();return SX.auto},
    schemScore:function(){var r=sxScore();var o=[];if(r.S){for(var k in r.S)o.push([k,Math.round(r.S[k])]);o.sort(function(a,b){return b[1]-a[1]})}return {id:r.id,why:r.why,top:o.slice(0,6)}},
    lmk:function(){return LMK.map(function(e){return {v:e.v,at:e.at,before:e.before||null,cap:e.cap,src:e.src,q:e.q}})},
    labels:function(){var o=[];for(var id in LB)o.push({id:id,r:LB[id].r,A:LB[id].A,al:LB[id].al});return o}}};
window.__mapaTetnic=NAPP['mapa-tetnic']._t;
