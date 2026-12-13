
/* ---------- interfejs: pasek, regiony, narzędzia, panel / arkusz, wyszukiwarka, sprawdzian, pamięć stanu ---------- */
var root=null,pan=null,stage=null,hintT=0,BUILT=0,SAVE_T=0,SHEET={h:0,snap:'peek',drag:null},lastFocus=null;
var XI='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var ICO={plus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  minus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>',
  fit:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
  lab:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
  num:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><path d="M11 9l2-1v8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  q:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.1-1.5 2.1v.4"/><circle cx="12" cy="18" r=".6" fill="currentColor"/></svg>',
  exp:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M12 8l-6-4M12 8l6-4M12 14l-6-3M12 14l6-3"/></svg>',
  col:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M12 3v18M12 8l-2.6-1.7M12 8l2.6-1.7M12 14l-2.6-1.5M12 14l2.6-1.5"/></svg>',
  map:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>'};
function wide(){return window.matchMedia('(min-width:900px)').matches}
function nb(n,cls,pre){return '<button class="mt-ch'+(cls?' '+cls:'')+'" data-mt="go" data-v="'+esc(n.id)+'">'+(pre||'')+esc(n.n)+'</button>'}
function hint(t){var e=root&&$('.mt-hint',root);if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(hintT);hintT=setTimeout(function(){e.classList.remove('on')},2600)}
function build(){root=document.createElement('div');root.className='mt';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',D.tytul||'Mapa tętnic');
  root.innerHTML='<div class="mt-top"><button class="mt-x" data-mt="close" aria-label="Zamknij atlas i wróć">'+(I.back||'')+'<span>Wróć</span></button>'
   +'<div class="mt-search">'+(I.search||'')+'<input type="search" placeholder="'+(HASV?'Szukaj naczynia…':'Szukaj tętnicy…')+'" aria-label="'+(HASV?'Szukaj naczynia po nazwie':'Szukaj tętnicy po nazwie')+'" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-autocomplete="list"><div class="mt-res" role="listbox" hidden></div></div></div>'
   +'<div class="mt-regs" role="toolbar" aria-label="Okolice ciała"><button data-mt="reg" data-v="all" aria-pressed="false">Całość</button>'+D.regiony.map(function(r){return '<button data-mt="reg" data-v="'+esc(r.id)+'" aria-pressed="false">'+esc(r.n)+'</button>'}).join('')+'</div>'
   +'<div class="mt-stage"><div class="mt-lay" aria-hidden="true"></div><canvas class="mt-ov" aria-hidden="true"></canvas><div class="mt-in" tabindex="0" role="img" aria-label="Rycina: tętnice całego ciała. Przeciągnij, aby przesunąć; kółko lub dwa palce – przybliżenie; dotknij naczynia, aby zobaczyć opis."></div>'
   +'<div class="mt-tools" role="toolbar" aria-label="Widok">'+(SYSL.length>1?'<span class="mt-seg mt-sys" role="group" aria-label="'+SYSL.map(function(q){return SYSN[q]}).concat('Wszystko').join(' / ')+'">'+SYSL.concat('all').map(function(q,i){return '<button data-mt="sys" data-v="'+q+'" aria-pressed="'+(i?'false':'true')+'"><i class="mt-dot '+q+'" aria-hidden="true"></i><span>'+(SYSN[q]||'Wszystko')+'</span></button>'}).join('')+'</span>':'')+'<button data-mt="expall" aria-pressed="false" aria-label="Rozwiń wszystko">'+ICO.exp+'<span>Rozwiń<i class="mt-w"> wszystko</i></span></button><button data-mt="colall" aria-pressed="false" aria-label="Zwiń">'+ICO.col+'<span>Zwiń</span></button>'
   +'<span class="mt-seg" role="group" aria-label="Opisy na rycinie"><button data-mt="lab" data-v="n" aria-pressed="true" aria-label="Podpisy">'+ICO.lab+'<span>Podpisy</span></button><button data-mt="lab" data-v="num" aria-pressed="false" aria-label="Numerki">'+ICO.num+'<span>Numerki</span></button></span>'
   +'<button data-mt="quiz" aria-pressed="false" aria-label="Sprawdź się">'+ICO.q+'<span>Sprawdź się</span></button></div>'
   +'<div class="mt-zoom" role="group" aria-label="Powiększenie"><button data-mt="zin" aria-label="Powiększ">'+ICO.plus+'</button><button data-mt="zout" aria-label="Pomniejsz">'+ICO.minus+'</button><button data-mt="fit" aria-label="Pokaż całość">'+ICO.fit+'</button></div>'
   +'<div class="mt-qbar" hidden><span class="mt-qn"></span><button data-mt="revall" aria-label="Odsłoń wszystkie">Odsłoń<i class="mt-w"> wszystkie</i></button><button data-mt="again">Od nowa</button><button class="mt-qx" data-mt="quiz" aria-label="Zakończ sprawdzian">'+XI+'</button></div>'
   +'<div class="mt-hint" role="status" aria-live="polite"></div>'
   +'<aside class="mt-panel" aria-label="Opis tętnicy"></aside></div>';
  stage=$('.mt-stage',root);pan=$('.mt-panel',root);V.el=stage;V.lay=$('.mt-lay',root);V.ov=gxAdopt($('.mt-ov',root),'','overlay');V.oc=null;V.in=$('.mt-in',root);gxInit();hlInit();
  /* przełącznik układów: na telefonie w strefie kciuka (lewy dół, nad arkuszem), na szerokim ekranie na początku paska narzędzi */
  var sw=$('.mt-sys',root);if(sw){var bx=document.createElement('div');bx.className='mt-sysb';stage.appendChild(bx);V.sysb=bx;V.sysw=sw}
  root.addEventListener('click',onClick);root.addEventListener('keydown',onKey);
  var inp=$('.mt-search input',root);inp.addEventListener('input',function(){search(inp.value)});inp.addEventListener('keydown',searchKey);
  inp.addEventListener('focus',function(){if(inp.value)search(inp.value)});
  inp.addEventListener('blur',function(){setTimeout(function(){if(!root||root.contains(document.activeElement)&&document.activeElement.closest('.mt-res'))return;var b=$('.mt-res',root);if(b){b.hidden=true;inp.setAttribute('aria-expanded','false')}},150)});
  var ov=V.in;ov.addEventListener('pointerdown',ptrDown);ov.addEventListener('pointermove',ptrMove);ov.addEventListener('pointerup',function(e){ptrUp(e,false)});
  ov.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'&&!PTR[e.pointerId])hoverOff()});
  ov.addEventListener('wheel',onWheel,{passive:false});ov.addEventListener('contextmenu',function(e){e.preventDefault()});
  ov.addEventListener('dblclick',function(e){e.preventDefault()});ov.addEventListener('pointercancel',function(e){ptrUp(e,true)});ov.addEventListener('lostpointercapture',function(e){if(PTR[e.pointerId])ptrUp(e,true)});
  document.addEventListener('visibilitychange',function(){if(document.hidden&&V.open&&NP){ptrsReset();settle()}});window.addEventListener('blur',function(){if(V.open&&NP){ptrsReset();settle()}});
  /* iOS Safari: szczypanie strony i gest „wstecz” – blokowane na całej mapie; szczypanie mapy idzie zdarzeniami wskaźnika */
  root.addEventListener('gesturestart',gStart,{passive:false});root.addEventListener('gesturechange',gChange,{passive:false});root.addEventListener('gestureend',gEnd,{passive:false});
  pan.addEventListener('pointerdown',sheetDown);pan.addEventListener('pointermove',sheetMove);pan.addEventListener('pointerup',sheetUp);pan.addEventListener('pointercancel',function(e){sheetUp(e,true)});
  window.addEventListener('resize',onResize);if(window.visualViewport)window.visualViewport.addEventListener('resize',onResize);
  BUILT=1}
function onResize(){if(!V.open)return;var r=stage.getBoundingClientRect(),cx=null;if(V.W){var s=V.safe;cx=s2w((s[0]+s[2])/2,(s[1]+s[3])/2)}
  V.W=Math.max(1,r.width);V.H=Math.max(1,r.height);syncOff();
  /* pula płócien (40_view.js): skala rastra, okna, podkład, nakładka, podświetlenie – w budżecie zależnym tylko od rozmiaru sceny */
  gxResize();placeSys();
  layoutPan();if(cx){var s2=V.safe;V.tx=(s2[0]+s2[2])/2-cx[0]*V.k;V.ty=(s2[1]+s2[3])/2-cx[1]*V.k}req()}
/* bezpieczny obszar ryciny (bez narzędzi, panelu i arkusza) + prostokąty interfejsu, których podpisy nie mogą zasłaniać */
function uiRects(){UIR=[];if(!stage)return;var sr=stage.getBoundingClientRect();
  ['.mt-tools','.mt-zoom','.mt-qbar','.mt-panel','.mt-hint.on','.mt-sysb','.mt-sch'].forEach(function(sel){var e=$(sel,root);if(!e||e.hidden||e.offsetParent===null)return;
    if(sel==='.mt-tools'){$$('button',e).forEach(function(b){var q=b.getBoundingClientRect();UIR.push([q.left-sr.left-4,q.top-sr.top-4,q.right-sr.left+4,q.bottom-sr.top+4])});return}
    var q=e.getBoundingClientRect();UIR.push([q.left-sr.left-4,q.top-sr.top-4,q.right-sr.left+4,q.bottom-sr.top+4])});
  var t=$('.mt-tools',root),tb=t.getBoundingClientRect(),top=tb.bottom-sr.top+4,s=[0,top,V.W,V.H];
  if(!pan.hidden){var pr=pan.getBoundingClientRect();if(wide())s[2]=pr.left-sr.left-6;else s[3]=Math.min(V.H,pr.top-sr.top)}
  var z=$('.mt-zoom',root).getBoundingClientRect();if(wide()){s[2]=Math.min(s[2],z.left-sr.left-2)}
  /* telefon: przełącznik układów w lewym dole – obszar ryciny kończy się nad nim (wybrane naczynie nie chowa się pod przyciskami) */
  if(!wide()&&V.sysb&&V.sysb.firstChild){var sb=V.sysb.getBoundingClientRect();if(sb.height)s[3]=Math.min(s[3],sb.top-sr.top-6)}
  /* schemat: na telefonie (pigułka albo karta) to część interfejsu jak pasek – rycina (kadr lotów i okolic) zaczyna się pod nim */
  if(SX.el&&!wide()&&(sxDev()==='phone'||sxIsOpen())){var xb=SX.el.getBoundingClientRect();if(xb.height&&(sxDev()==='phone'||xb.width>V.W*.6))s[1]=Math.max(s[1],xb.bottom-sr.top+4)}
  var mh=Math.min(V.H,Math.max(160,V.H*.3)),mw=Math.min(V.W,Math.max(160,V.W*.3));
  if(s[3]-s[1]<mh){s[3]=Math.min(V.H,s[1]+mh);s[1]=Math.max(0,s[3]-mh)}if(s[2]-s[0]<mw){s[2]=Math.min(V.W,s[0]+mw);s[0]=Math.max(0,s[2]-mw)}
  V.safe=s}
function placeSys(){if(!V.sysw)return;var w=wide(),t=$('.mt-tools',root);if(w&&V.sysw.parentNode!==t)t.insertBefore(V.sysw,t.firstChild);else if(!w&&V.sysw.parentNode!==V.sysb)V.sysb.appendChild(V.sysw);root.classList.toggle('mt-hsb',!w)}
function layoutPan(){if(!root)return;var ph=(!pan.hidden&&!wide())?pan.offsetHeight:0;root.style.setProperty('--mt-ph',ph+'px');if(SX.el&&V.open){sxPlace();sxRender()}uiRects();V.dirty=1;
  /* przyciski i panel przesuwają się z animacją – po jej końcu odśwież obszary zajęte przez interfejs */
  clearTimeout(V.urt);V.urt=setTimeout(function(){if(SX.el&&V.open){sxPlace();sxRender()}uiRects();var s0=V.kvS;V.kvS=V.safe.join(',');
    /* telefon/tablet: obszar ryciny zmienił się (arkusz, karta schematu) – wybrane naczynie wraca w kadr */
    if(!wide()&&ST.sel&&s0&&s0!==V.kvS&&!GES&&V.safe[3]-V.safe[1]>120){if(CAM.fl)V.kvPend=1;else keepVisible(BY[ST.sel])}req()},280)}

/* ---------- wybór ---------- */
function select(id,how){var n=id&&BY[id];if(n&&!n.art&&!n.ox){var ks=kids(n);if(n.g&&n.rp)n=n.rp;else if(ks.length)n=ks[0]}
  if(n&&!IBY[n.id]&&!n.ox)n=null;if(n&&!act(n))setSys(n.sys,1);var prev=ST.sel;ST.sel=n?n.id:null;clearTimeout(SHEET.dT);
  /* stuknięcie palcem: podświetlenie od razu, arkusz (i dosunięcie) dopiero po oknie dwukliku – inaczej wysuwający się arkusz
     przechwytuje drugie stuknięcie; dwuklik cofa ten wstępny wybór (patrz ptrDown) */
  var dfr=!!(n&&how==='tap'&&V.tapT&&V.tapT!=='mouse'&&!wide()&&(n.id!==prev||pan.hidden));
  visChange(function(){if(n){/* odsłoń drogę: zdejmij zwinięcia przodków */pathOf(n).forEach(function(q){if(q!==n&&ST.x[q.id]===0)delete ST.x[q.id]})}selSet()});HL.dirty=1;panel();sxRender();if(SX.el&&!wide())uiRects();save();
  if(dfr){pan.hidden=true;layoutPan();SHEET.dT=setTimeout(function(){if(ST.sel===n.id&&pan.hidden){pan.hidden=false;layoutPan();keepVisible(n)}},DTMS+20)}
  else if(n&&how==='fly')flyToNode(n);else if(n&&how==='tap')keepVisible(n);
  if(!n)sxSettle();
  req()}
function homeInst(n){var L=IBY[n.id];return L[0]}
/* najbliższe widokowi wystąpienie naczynia (kopie w tablicach) */
function nearInst(n){var L=IBY[n.id],s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2),best=L[0],bd=1e18;L.forEach(function(I){var p=instAt(I,.5),d=Math.hypot(p.x-c[0],p.y-c[1]);if(d<bd){bd=d;best=I}});return best}
function nodeBox(n,I){var kz=kzOf(V.z),b=instBody(I,Math.max(kz,n.kin||0)).bb.slice();
  kids(n).forEach(function(c){(IBY[c.id]||[]).forEach(function(J){if(J.f!==I.f)return;var q=J.head.T.bb;if(J.head!==J){q=instBody(J,9).bb}b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[2]);b[3]=Math.max(b[3],q[3])})});return b}
function flyToNode(n,I){I=I||homeInst(n);uiRects();var b=nodeBox(n,I),c=camFor(b,40,Math.max(1.2,(n.kin||0)*1.25)),km=Math.max(n.kin||0,.05)*1.05;
  if(c.k<km){var s=V.safe,cx=(b[0]+b[2])/2,cy=(b[1]+b[3])/2;c={k:km,tx:(s[0]+s[2])/2-cx*km,ty:(s[1]+s[3])/2-cy*km}}
  if(c.k>7)c.k=7;var s2=V.safe,cx2=(b[0]+b[2])/2,cy2=(b[1]+b[3])/2;
  /* pole naczynia z gałęziami nie mieści się w obszarze ryciny (np. telefon z arkuszem i schematem) – środek na samym naczyniu */
  if((b[3]-b[1])*c.k>s2[3]-s2[1]-20||(b[2]-b[0])*c.k>s2[2]-s2[0]-20){var ob=instBody(I,Math.max(kzOf(V.z),n.kin||0)).bb;cx2=(ob[0]+ob[2])/2;cy2=(ob[1]+ob[3])/2}c.tx=(s2[0]+s2[2])/2-cx2*c.k;c.ty=(s2[1]+s2[3])/2-cy2*c.k;flyTo(c)}
function keepVisible(n){uiRects();var I=nearInst(n),p=instAt(I,.5),q=w2s(p.x,p.y),s=V.safe,m=30;if(q[0]>s[0]+m&&q[0]<s[2]-m&&q[1]>s[1]+m&&q[1]<s[3]-m)return;
  var dx=clamp(q[0],s[0]+m*2,s[2]-m*2)-q[0],dy=clamp(q[1],s[1]+m*2,s[3]-m*2)-q[1];flyTo({k:V.k,tx:V.tx+dx,ty:V.ty+dy},380)}
function tapAt(x,y,type){var o=ovPt(x,y);for(var i=HITS.length-1;i>=0;i--){var h=HITS[i],r=h.r;if(o[0]>=r[0]&&o[0]<=r[2]&&o[1]>=r[1]&&o[1]<=r[3]){
      if(h.t==='plate'){flyPlate(h.f);return}
      if(h.t==='lab'){if(ST.quiz&&!QR[h.n.id]){QR[h.n.id]=1;save();req();sxRender();if(QZN.b&&QZN.a+1>=QZN.b)hint('Wszystkie gałęzie odsłonięte');return}select(h.n.id,'tap');return}}}
  var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),type==='mouse'?9:17);
  if(I){if(ST.quiz&&!QR[I.n.id]&&LB[I.n.id]){QR[I.n.id]=1;save()}select(I.n.id,'tap')}
  else{var f=plateAt(w[0],w[1]),act0=f&&V.k*(f.bb[2]-f.bb[0])<V.W*.45?function(){flyPlate(f)}:ST.sel?function(){select(null)}:null;if(!act0)return;
    /* dotyk: papier/tablica działa dopiero, gdy nie ma drugiego stuknięcia (dwuklik tylko przybliża) */
    if(type==='mouse')act0();else{var lt=LASTTAP;setTimeout(function(){if(lt&&lt.dbl)return;act0()},DTMS+10)}}}
function plateAt(x,y){for(var i=0;i<FRL.length;i++){var f=FRL[i];if(f.plate&&x>=f.bb[0]&&x<=f.bb[2]&&y>=f.bb[1]&&y<=f.bb[3])return f}return null}
function flyPlate(f){uiRects();flyTo(camFor(f.bb,14,8))}
function hoverAt(x,y,type){if(type!=='mouse')return;var w=s2w(x,y),I=hitAt(w[0],w[1],V.k,kzOf(V.z),8),n=I?I.n:null,over=false;
  for(var i=0;i<HITS.length;i++){var r=HITS[i].r;if(x>=r[0]&&x<=r[2]&&y>=r[1]&&y<=r[3]){over=true;break}}
  if(!n&&!over){var f=plateAt(w[0],w[1]);over=!!(f&&V.k*(f.bb[2]-f.bb[0])<V.W*.45)}
  V.in.style.cursor=n||over?'pointer':'';if(n!==HOV){HOV=n;hvDraw();sxHoverSync()}}
function hoverOff(){if(HOV){HOV=null;hvDraw();sxHoverSync()}if(V.in)V.in.style.cursor=''}

/* ---------- panel ---------- */
function platesOf(n){var o=[];(IBY[n.id]||[]).forEach(function(I){if(I.f.plate&&o.indexOf(I.f)<0)o.push(I.f)});kids(n).forEach(function(c){(IBY[c.id]||[]).forEach(function(I){if(I.f.plate&&o.indexOf(I.f)<0)o.push(I.f)})});return o}
function childrenShown(n){var kz=kzOf(V.z);return kids(n).some(function(c){return IBY[c.id]&&shown(c,kz)})}
function panel(){if(!pan)return;var n=ST.sel&&BY[ST.sel],h='';pan.classList.toggle('mt-solo',!n);
  if(!n){pan.classList.remove('mt-v');if(!wide()){pan.hidden=true;layoutPan();return}pan.hidden=false;pan.classList.remove('full');
    h='<div class="mt-pb mt-intro"><span class="eyebrow">'+(I.spark||'')+'Mapa tętnic</span><h2>Od serca po łuk podeszwowy</h2>'
     +'<p><b>'+NART+' tętnic</b>'+(HASV?' i <b>'+NZYL+' '+plN(NZYL,'żyła','żyły','żył')+'</b>':'')+' z notatki i z Bochenka na jednej rycinie. Dotknij naczynia, aby zobaczyć opis i drogę krwi'+(HASV?'':' od serca')+'. Przybliż, a odsłonią się mniejsze gałęzie; kółka z literą prowadzą do tablic szczegółów.</p>'
     +'<ul class="mt-leg"><li><i class="k1"></i>linia przerywana – naczynie ukryte za narządem</li><li><i class="k2"></i>przecięty koniec – naczynie biegnie dalej, poza rycinę lub w głąb</li></ul>';
    if(ST.lab==='num'&&NUMS.length)h+=legendHtml();
    h+='<p class="mt-src">Tętnice parzyste pokazano po jednej stronie ciała (lewej). Źródło: '+esc(D.zrodlo||'Bochenek')+'.</p></div>';
    pan.innerHTML=h;pan.removeAttribute('data-id');layoutPan();return}
  var VZ=n.sys==='v',chain=pathOf(n).filter(function(q){return !q.g}),par=n.rp,grp=n.p&&n.p.g?n.p:null,ks=kids(n),la=n.la?trI('<i class="la">'+esc(n.la)+'</i>'):'';
  h+='<div class="mt-ph" data-mt="sheet"><span class="mt-grab" aria-hidden="true"></span><div class="mt-pt"><span class="mt-reg">'+esc(REGN[n.r]||'')+(n.typ==='luk'||n.typ==='kolo'?' · zespolenie':'')+'</span><h2>'+esc(cap(n.full))+'</h2>'+(la?'<p class="mt-la">'+la+'</p>':'')+'</div>'
    +'<button class="mt-pc" data-mt="pclose" aria-label="Zamknij opis">'+XI+'</button></div><div class="mt-pb">';
  /* droga krwi: tętnice – od serca do naczynia; żyły – od naczynia z prądem krwi do serca */
  var PK=VZ?'Droga krwi do serca':'Droga krwi od serca';if(VZ)chain.reverse();
  if(chain.length>1)h+='<nav class="mt-path" aria-label="'+PK+'"><span class="mt-k">'+PK+'</span><div class="mt-pw">'+chain.map(function(q){return q===n?'<b>'+esc(q.n)+'</b>':nb(q,'pth')}).join('<i aria-hidden="true">›</i>')+'</div></nav>';
  if(par)h+='<p class="mt-row"><span class="mt-k">'+(VZ?'Uchodzi do':'Odchodzi od')+'</span>'+nb(par)+(grp?'<em>'+esc(grp.n)+'</em>':'')+(n.u==='dalej'?'<em>przedłużenie</em>':'')+'</p>';
  if(n.zr2&&BY[n.zr2])h+='<p class="mt-row"><span class="mt-k">Drugie źródło</span>'+nb(BY[n.zr2])+(BY[n.zr2].rp?'<em>z: '+esc(BY[n.zr2].rp.n)+'</em>':'')+'</p>';
  if(n.do&&BY[n.do])h+='<p class="mt-row"><span class="mt-k">Współtworzy</span>'+nb(BY[n.do])+'</p>';
  if(TWORZY[n.id])h+='<p class="mt-row"><span class="mt-k">Współtworzy</span>'+TWORZY[n.id].map(function(q){return nb(q)}).join('')+'</p>';
  if(n.jak&&BY[n.jak])h+='<p class="mt-row"><span class="mt-k">Dalej jak</span>'+nb(BY[n.jak])+'</p>';
  if(n.i)h+='<p class="mt-i">'+esc(n.i)+'</p>';
  if(n.tworza)h+='<div class="mt-brs"><span class="mt-k">Tworzą je</span><div class="mt-bl">'+n.tworza.map(function(id){return BY[id]?nb(BY[id],'br'):''}).join('')+'</div></div>';
  if(n.zesp)h+='<p class="mt-row"><span class="mt-k">Zespolenie</span>'+n.zesp.map(function(id){return BY[id]?nb(BY[id]):''}).join('')+'</p>';
  if(ks.length){var item=function(c){return nb(c,'br'+(c.u==='dalej'||c.u==='tor'?' big':''),c.u==='dalej'?'<small>dalej: </small>':'')};
    h+='<div class="mt-brs"><span class="mt-k">'+(VZ?'Dopływy':'Gałęzie')+' <b>'+ks.length+'</b></span>';var plain=[],out='';
    n.c.forEach(function(c){if(c.typ==='kolo')return;if(c.g){if(plain.length){out+='<div class="mt-bl">'+plain.join('')+'</div>';plain=[]}
        out+='<div class="mt-bg"><em>'+esc(c.n)+(c.d?' – '+esc(c.d):'')+'</em><div class="mt-bl">'+c.c.map(item).join('')+'</div></div>'}else plain.push(item(c))});
    if(plain.length)out+='<div class="mt-bl">'+plain.join('')+'</div>';h+=out+'</div>'}
  (n.c||[]).forEach(function(c){if(c.typ==='kolo')h+='<p class="mt-row"><span class="mt-k">Zespolenie</span><button class="mt-ch" data-mt="go" data-v="'+esc(c.id)+'">'+esc(c.n)+'</button></p>'});
  h+='<div class="mt-act">';
  if(ks.length)h+='<button class="mt-b" data-mt="tog">'+(childrenShown(n)?(VZ?'Zwiń dopływy na mapie':'Zwiń gałęzie na mapie'):(VZ?'Rozwiń dopływy na mapie':'Rozwiń gałęzie na mapie'))+'</button>';
  platesOf(n).forEach(function(f){var kn=BY[f.key];h+='<button class="mt-b pl" data-mt="plate" data-v="'+esc(f.id)+'">Tablica '+esc(f.id)+(kn?': '+esc(f.t||kn.n):'')+'</button>'});
  h+='<button class="mt-b" data-mt="show">Pokaż na rycinie</button>';
  if(ks.length)h+='<button class="mt-b" data-mt="q1">'+(VZ?'Sprawdź się z dopływów':'Sprawdź się z gałęzi')+'</button>';
  h+='</div>';
  if(n.pg)h+='<p class="mt-src">'+(I.book||'')+'<span>'+esc(srcOf(n))+', s. '+esc(n.pg)+(n.s?'':' (rozdział)')+'</span></p>';
  h+='</div>';
  var keepFull=pan.classList.contains('full')&&pan.getAttribute('data-id')===n.id;
  pan.hidden=false;pan.innerHTML=h;pan.setAttribute('data-id',n.id);pan.classList.toggle('mt-v',VZ);pan.classList.toggle('full',keepFull);pan.scrollTop=0;layoutPan()}
function legendHtml(){return '<div class="mt-legend"><span class="mt-k">Numerki na rycinie</span><ol>'+NUMS.map(function(n,i){return '<li><button data-mt="go" data-v="'+esc(n.id)+'"><b>'+(i+1)+'</b>'+esc(n.n)+'</button></li>'}).join('')+'</ol></div>'}
function legend(){if(!pan||ST.sel)return;if(!wide()){var e=$('.mt-legsheet',root);return}var key=NUMS.map(function(n){return n.id}).join(',');if(pan._lk===key)return;pan._lk=key;panel()}
/* arkusz na telefonie: przeciąganie palcem (uchwyt; w stanie „podgląd” także treść), dwa progi: podgląd i pełny; zamknięcie w dół.
   W trakcie tylko transformacja (kompozytor), wysokość i obszar mapy zmieniane raz – po dociągnięciu do progu; potem wybrane naczynie
   wraca nad arkusz. Stuknięcie w uchwyt przełącza podgląd / pełny. */
function sheetDown(e){if(wide()||pan.hidden||e.button>0||!ST.sel)return;var hd=e.target.closest('.mt-ph'),bd=e.target.closest('.mt-pb');if(!hd&&!(bd&&!pan.classList.contains('full')))return;
  if(SHEET.anim)return;var t=evT(e);SHEET.drag={y0:e.clientY,t0:t,id:e.pointerId,go:0,hd:!!hd&&!e.target.closest('button'),S:[[t,e.clientY]]}}
function sheetMove(e){var d=SHEET.drag;if(!d||e.pointerId!==d.id)return;var t=evT(e),dy=e.clientY-d.y0;pushS(d.S,[t,e.clientY]);
  if(!d.go){if(Math.abs(dy)<7)return;d.go=1;try{pan.setPointerCapture(e.pointerId)}catch(_){}
    var FH=Math.round(stage.offsetHeight*.88),h0=pan.offsetHeight,full=pan.classList.contains('full'),PH=h0;
    if(full){pan.style.transition='none';pan.classList.remove('full');PH=pan.offsetHeight;pan.classList.add('full');void pan.offsetHeight;pan.style.transition=''}
    d.FH=FH;d.PH=Math.min(PH,FH);d.full=full;d.base=FH-h0;d.y0+=dy>0?7:-7;dy=e.clientY-d.y0;pan.classList.add('drag');pan.style.height=FH+'px';pan.style.transform='translate3d(0,'+d.base+'px,0)'}
  var off=d.base+dy;if(off<0)off=-(1-1/(-off*.55/80+1))*80;d.off=off;pan.style.transform='translate3d(0,'+off.toFixed(1)+'px,0)'}
function sheetUp(e,cancel){var d=SHEET.drag;if(!d||e.pointerId!==d.id)return;SHEET.drag=null;var t=evT(e);
  if(!d.go){if(d.hd&&!cancel&&t-d.t0<400){pan.classList.toggle('full');layoutPan();sheetKeep()}return}
  SHEET.endT=performance.now();var v=velOf(d.S,t,1),off=d.off!=null?d.off:d.base,FH=d.FH,PH=d.PH,vis=FH-off,to;
  /* próg wg położenia rzutowanego (jak w iOS): widoczna wysokość − v·200 ms, najbliższy z: pełny, podgląd, zamknięty */
  var pj=vis-v*200;if(cancel)to=d.full?'full':'peek';else to=Math.abs(pj-FH)<Math.abs(pj-PH)?'full':pj>PH*.5||d.full?'peek':'close';/* z pełnego najwyżej do podglądu (jak w iOS) */
  var target=to==='full'?0:to==='peek'?FH-PH:FH+40,dur=RM?0:Math.round(clamp(Math.abs(target-off)/Math.max(.9,Math.abs(v))+120,180,320));
  SHEET.anim=1;pan.style.transition=dur?'transform '+dur+'ms cubic-bezier(.2,.85,.25,1)':'none';pan.style.transform='translate3d(0,'+target+'px,0)';
  clearTimeout(SHEET.T);SHEET.T=setTimeout(function(){SHEET.anim=0;pan.style.transition='';
    if(to==='close'){pan.classList.remove('full','drag');pan.style.height='';pan.style.transform='';select(null);return}
    pan.classList.toggle('full',to==='full');pan.classList.remove('drag');pan.style.height='';pan.style.transform='';layoutPan();sheetKeep()},dur+20)}
/* po zmianie wysokości arkusza wybrane naczynie wraca nad arkusz (jeśli jest miejsce) */
function sheetKeep(){var n=ST.sel&&BY[ST.sel];if(!n||wide())return;setTimeout(function(){uiRects();if(V.safe[3]-V.safe[1]>120)keepVisible(n)},30)}
/* ---------- wyszukiwarka ---------- */
function search(q){var box=$('.mt-res',root),inp=$('.mt-search input',root),t=norm(q).split(' ').filter(Boolean),t0=fold0(q).trim();if(!box)return;
  if(t0===':diag'){inp.value='';box.hidden=true;dgShow(!DG.on);return}
  if(!t.length&&!t0){box.hidden=true;box.innerHTML='';inp.setAttribute('aria-expanded','false');return}
  var res=[];ALL.forEach(function(n){if(n.typ==='serce'||(!n.art&&!n.g&&n.typ!=='kolo'&&!n.ox))return;if(n.g&&!(n.rp&&n.rp.art&&IBY[n.rp.id]))return;var sc=0,ws=n.key.split(' ');
    if(t0&&n.key0.indexOf(t0)>=0)sc+=n.key0.indexOf(t0)===0?60:30;
    for(var i=0;i<t.length;i++){var w=t[i],hit=0;for(var j=0;j<ws.length;j++){if(ws[j]===w){hit=3;break}if(ws[j].indexOf(w)===0)hit=Math.max(hit,2);else if(ws[j].indexOf(w)>=0)hit=Math.max(hit,1)}if(!hit){sc=-1;break}sc+=hit*10}
    if(sc>0)res.push({n:n,s:sc-n.dep*.2-(n.g?5:0)+(n.w||0)*2+(act(n)?3:0)})});
  res.sort(function(a,b){return b.s-a.s});res=res.slice(0,14);
  box.innerHTML=res.length?res.map(function(r,i){var n=r.n;return '<button role="option" id="mt-r'+i+'" data-mt="res" data-v="'+esc(n.id)+'"'+(i?'':' class="def"')+'><b>'+esc(cap(n.full))+(SYSL.length>1?' <em class="mt-sy '+n.sys+'">'+SYSN[n.sys]+'</em>':'')+'</b><small>'+(n.la?'<i>'+esc(n.la)+'</i> · ':'')+(n.g?'grupa gałęzi · ':'')+(n.rp?(n.sys==='v'?'uchodzi do: ':n.ox?'część: ':'od: ')+esc(n.rp.n):'')+'</small></button>'}).join('')
    :'<p class="mt-nores">'+(HASV?'Brak naczynia o takiej nazwie':'Brak tętnicy o takiej nazwie')+'</p>';
  box.hidden=false;inp.setAttribute('aria-expanded','true')}
function searchKey(e){var box=$('.mt-res',root),inp=e.target;if(e.key==='Escape'){if(!box.hidden){box.hidden=true;inp.setAttribute('aria-expanded','false');e.stopPropagation();e.preventDefault()}else if(inp.value){inp.value='';e.stopPropagation();e.preventDefault()}return}
  if(box.hidden)return;var bs=$$('button',box),i=bs.findIndex(function(b){return b.classList.contains('cur')});
  /* klawiatura (wzorzec listy z podpowiedzią): pierwszy wynik jest domyślny dla Enter; strzałka w dół zaznacza pierwszy, potem kolejne;
     wyniki obu układów w jednej liście – kolejność to trafność (z lekką premią układu czynnego), bez przeskakiwania między układami */
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!bs.length)return;if(i>=0){bs[i].classList.remove('cur');bs[i].removeAttribute('aria-selected')}
    i=i<0?(e.key==='ArrowDown'?0:bs.length-1):(i+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs.forEach(function(b){b.classList.remove('def')});bs[i].classList.add('cur');bs[i].setAttribute('aria-selected','true');inp.setAttribute('aria-activedescendant','mt-r'+i);bs[i].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();var j=i>=0?i:0;if(bs[j])pick(bs[j].getAttribute('data-v'))}}
function pick(id){var box=$('.mt-res',root),inp=$('.mt-search input',root);box.hidden=true;inp.setAttribute('aria-expanded','false');inp.blur();var n=BY[id];if(!n)return;
  if(n.typ==='kolo'){var f=FRL.filter(function(f){return f.key===n.id||f.kolo})[0];if(f){flyPlate(f)}hint(n.n);return}
  /* grupa gałęzi: rozwiń i pokaż naczynie, od którego odchodzi; grupa bez narysowanego rodzica – pierwsze naczynie z grupy */
  if(n.g){var p=n.rp;if(p&&p.art&&IBY[p.id]){ST.x[p.id]=1;bump();select(p.id,'fly')}else{var k0=kids(n).filter(function(c){return IBY[c.id]})[0];if(k0)select(k0.id,'fly')}return}
  select(id,'fly')}

/* ---------- sprawdzian ---------- */
function setQuiz(on,scope){ST.quiz=on?1:0;QR={};var b=$('[data-mt=quiz]',root);if(b)b.setAttribute('aria-pressed',on?'true':'false');$('.mt-qbar',root).hidden=!on;
  if(on&&ST.lab==='num')setLab('n');layoutPan();sxRender();save();req()}
function quizBar(){var e=$('.mt-qn',root);if(!e)return;var t=QZN.b?('<i class="mt-w">Odsłonięte </i><b>'+QZN.a+'</b> z '+QZN.b):'Przybliż rycinę – pojawią się pytajniki';if(e._t!==t){e._t=t;e.innerHTML=t}}
function setLab(v){ST.lab=v;$$('[data-mt=lab]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===v?'true':'false')});if(v==='num'&&ST.quiz)setQuiz(false);if(v==='num'&&!wide())hint('Dotknij numerka, aby zobaczyć nazwę');pan._lk=null;if(!ST.sel)panel();save();req()}
function setMode(m){ST.mode=ST.mode===m?'auto':m;ST.x={};$('[data-mt=expall]',root).setAttribute('aria-pressed',ST.mode==='all'?'true':'false');$('[data-mt=colall]',root).setAttribute('aria-pressed',ST.mode==='trunks'?'true':'false');
  bump();if(ST.sel)panel();save();req();if(ST.mode==='all')hint(ST.sys==='v'?'Rozwinięto wszystkie dopływy – '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):'Rozwinięto wszystkie gałęzie – '+NART+' tętnic'+(ST.sys==='all'?', '+NZYL+' '+plN(NZYL,'żyła','żyły','żył'):''))}
/* tryb układów: Tętnice / Żyły / Wszystko (wyciszony układ zostaje bladym cieniem); keep – wybór zaraz ustawi select() */
function setSys(m,keep){if(SYSL.indexOf(m)<0&&!(m==='all'&&SYSL.length>1))m='a';var ch=ST.sys!==m;ST.sys=m;
  if(root)$$('[data-mt=sys]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===m?'true':'false')});if(!ch)return;
  var n=ST.sel&&BY[ST.sel];if(!keep&&n&&!act(n)){ST.sel=null;selSet();bump();panel()}if(HOV&&!act(HOV))HOV=null;
  if(V.open)useSet(m);else LSK=m;V.relab=1;HL.dirty=1;hvDraw();if(pan)pan._lk=null;if(!keep){save();req()}if(SX.el&&V.open){if(!ST.sel)sxAutoNow();sxRender()}}

/* ---------- zdarzenia ---------- */
function onClick(e){if(SHEET.endT&&performance.now()-SHEET.endT<80)return;var b=e.target.closest('[data-mt]');if(!b||!root.contains(b))return;var a=b.getAttribute('data-mt'),v=b.getAttribute('data-v');
  if(a==='close'){close();return}
  if(a==='reg'){if(v==='all')dgTap();regFly(v);return}
  if(a==='zin'){zoomBy(1.6);return}if(a==='zout'){zoomBy(1/1.6);return}if(a==='fit'){regFly('all');return}
  if(a==='expall'){setMode('all');return}if(a==='colall'){setMode('trunks');return}
  if(a==='lab'){setLab(v);return}if(a==='sys'){setSys(v);return}
  if(a==='quiz'){setQuiz(!ST.quiz);if(ST.quiz)hint('Dotknij znaku zapytania, aby odsłonić nazwę');return}
  if(a==='revall'){for(var id in LB)QR[id]=1;save();req();sxRender();return}if(a==='again'){QR={};save();req();sxRender();return}
  if(a==='go'){select(v,'fly');return}if(a==='res'){pick(v);return}
  if(a==='pclose'){select(null);return}
  if(a==='plate'){var f=FR[v];if(f)flyPlate(f);if(!wide())pan.classList.remove('full');layoutPan();return}
  if(a==='show'){var n=BY[ST.sel];if(n){if(!wide())pan.classList.remove('full');layoutPan();flyToNode(n,nearInst(n))}return}
  if(a==='tog'){var n2=BY[ST.sel];if(!n2)return;var on=!childrenShown(n2);ST.x[n2.id]=on?1:0;bump();panel();save();req();if(on)flyToNode(n2,nearInst(n2));return}
  if(a==='q1'){var n3=BY[ST.sel];if(!n3)return;ST.x[n3.id]=1;bump();setQuiz(true);kids(n3).forEach(function(c){delete QR[c.id]});flyToNode(n3,nearInst(n3));return}}
function regFly(v){$$('[data-mt=reg]',root).forEach(function(b){var on=b.getAttribute('data-v')===v;b.setAttribute('aria-pressed',on?'true':'false');
    /* wybrany przycisk okolicy zawsze widoczny w przewijanym pasku */
    if(on){var cr=b.parentNode,q=b.getBoundingClientRect(),w=cr.getBoundingClientRect(),dx=q.right>w.right-14?q.right-w.right+14:q.left<w.left+14?q.left-w.left-14:0;if(dx)try{cr.scrollBy({left:dx,behavior:RM?'auto':'smooth'})}catch(e){cr.scrollLeft+=dx}}});uiRects();
  if(v==='all'){flyTo(camFor(WB.slice(),14,4));return}/* na szerokim ekranie okolica razem z tablicą szczegółów */var b=(wide()&&MTL.R[v+'W'])||MTL.R[v];if(b)flyTo(camFor(b,16,6))}
function BODYB(){var f=FR.body;return [f.bb[0],f.bb[1],f.bb[2],f.bb[3]]}
function onKey(e){if(e.key==='Escape'){if(e.target.closest&&e.target.closest('.mt-search'))return;e.preventDefault();if(ST.sel){select(null);return}if(ST.quiz){setQuiz(false);return}close();return}
  if(e.key==='Tab'){var f=$$('button:not([disabled]),input,canvas[tabindex]',root).filter(function(x){return x.offsetParent!==null});if(!f.length)return;var a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}return}
  if(e.target.tagName==='INPUT')return;
  if(e.key==='+'||e.key==='='){zoomBy(1.6);e.preventDefault()}else if(e.key==='-'||e.key==='_'){zoomBy(1/1.6);e.preventDefault()}else if(e.key==='0'){regFly('all');e.preventDefault()}
  else if(e.key==='/'){var i=$('.mt-search input',root);i.focus();e.preventDefault()}
  else if(/^Arrow/.test(e.key)&&e.target===V.in){var d=80,dx=e.key==='ArrowLeft'?d:e.key==='ArrowRight'?-d:0,dy=e.key==='ArrowUp'?d:e.key==='ArrowDown'?-d:0;var b=bounds(V.k,0,0);flyTo({k:V.k,tx:clamp(V.tx+dx,b[0],b[1]),ty:clamp(V.ty+dy,b[2],b[3])},220);e.preventDefault()}}

/* ---------- pamięć stanu (bez adresu URL) ---------- */
function save(){clearTimeout(SAVE_T);SAVE_T=setTimeout(function(){try{var s=V.safe,c=s2w((s[0]+s[2])/2,(s[1]+s[3])/2);
  localStorage.setItem(KEY,JSON.stringify({x:ST.x,mode:ST.mode,lab:ST.lab,sel:ST.sel,quiz:ST.quiz,qr:QR,sys:ST.sys,hl:ST.hl||1,cam:[Math.round(c[0]),Math.round(c[1]),+V.k.toFixed(4)]}))}catch(_){}},250)}
function restore(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(!s)return null;ST.x=s.x||{};ST.mode=s.mode||'auto';ST.lab=s.lab==='num'?'num':'n';ST.sel=s.sel&&BY[s.sel]&&(IBY[s.sel]||BY[s.sel].ox)?s.sel:null;ST.quiz=s.quiz?1:0;QR=s.qr||{};
  ST.sys=SYSL.indexOf(s.sys)>0||s.sys==='all'&&SYSL.length>1?s.sys:'a';ST.hl=s.hl>=1&&s.hl<=3?s.hl:ST.hl||1;if(ST.sel&&!act(BY[ST.sel]))ST.sys=BY[ST.sel].sys;return s}catch(_){return null}}

/* ---------- otwieranie i zamykanie ---------- */
var HIST=0;
function open(){if(V.open)return;lastFocus=document.activeElement;if(!WB||!INS.length)return;if(!BUILT)build();document.body.appendChild(root);V.open=1;document.documentElement.classList.add('mt-on');
  colors(root);var st=restore();selSet();bump();
  $$('[data-mt=sys]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===ST.sys?'true':'false')});useSet(ST.sys);
  $('[data-mt=expall]',root).setAttribute('aria-pressed',ST.mode==='all'?'true':'false');$('[data-mt=colall]',root).setAttribute('aria-pressed',ST.mode==='trunks'?'true':'false');
  $$('[data-mt=lab]',root).forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-v')===ST.lab?'true':'false')});
  $('[data-mt=quiz]',root).setAttribute('aria-pressed',ST.quiz?'true':'false');$('.mt-qbar',root).hidden=!ST.quiz;
  panel();onResize();uiRects();
  if(st&&st.cam){var s=V.safe,L=kLim(),k=clamp(st.cam[2],L[0],L[1]);V.k=k;V.tx=(s[0]+s[2])/2-st.cam[0]*k;V.ty=(s[1]+s[3])/2-st.cam[1]*k}
  else{var c=startCam();V.k=c.k;V.tx=c.tx;V.ty=c.ty}
  try{history.pushState({mt:1},'');HIST=1}catch(_){}window.addEventListener('popstate',onPop);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){TW={};SXW={};SXWR={};sxRender(true);req()});
  sxOpenApp();if(dgWanted())dgShow(true);
  V.in.focus({preventScroll:true});req()}
function startCam(){uiRects();var b=BODYB();return camFor([b[0],b[1]-10,b[2],b[3]+10],10,3)}
function onPop(){if(V.open)close(true)}
function close(fromPop){if(!V.open)return;V.open=0;save();stopCam();if(V.raf){cancelAnimationFrame(V.raf);V.raf=0}window.removeEventListener('popstate',onPop);
  if(!fromPop&&HIST){HIST=0;try{history.back()}catch(_){}}HIST=0;if(DG.on){clearInterval(DG.t);if(DG.el)DG.el.remove();DG.el=null;DG.on=0}root.remove();document.documentElement.classList.remove('mt-on');dropTiles();teaserFlush();
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(_){}}
